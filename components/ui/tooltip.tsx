'use client'

import { forwardRef, useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import {
  useFloating,
  offset as floatingOffset,
  flip,
  shift,
  useHover,
  useFocus,
  useDismiss,
  useInteractions,
  arrow,
  FloatingArrow,
  autoUpdate,
  FloatingPortal,
  type Placement,
} from '@floating-ui/react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { tooltipVariants } from '@/lib/motion'

type BasePosition = 'top' | 'bottom' | 'left' | 'right'

const tooltipPanelClassName =
  'rounded-md border border-border bg-bg-primary px-2.5 py-1.5 text-sm text-text-primary shadow-lg whitespace-nowrap'

const transformClasses: Record<BasePosition, string> = {
  top: '-translate-x-1/2 -translate-y-full',
  bottom: '-translate-x-1/2',
  left: '-translate-x-full -translate-y-1/2',
  right: '-translate-y-1/2',
}

const arrowClasses: Record<BasePosition, string> = {
  top: 'top-full left-1/2 -translate-x-1/2 border-t-bg-primary',
  bottom: 'bottom-full left-1/2 -translate-x-1/2 border-b-bg-primary',
  left: 'left-full top-1/2 -translate-y-1/2 border-l-bg-primary',
  right: 'right-full top-1/2 -translate-y-1/2 border-r-bg-primary',
}

function getBasePosition(position: Placement): BasePosition {
  return position.split('-')[0] as BasePosition
}

function getLegacyCoords({
  rect,
  position,
  offset,
  offsetX,
}: {
  rect: DOMRect
  position: BasePosition
  offset: number
  offsetX: number
}) {
  switch (position) {
    case 'top':
      return {
        x: rect.left + rect.width / 2 + offsetX,
        y: rect.top - offset,
      }
    case 'bottom':
      return {
        x: rect.left + rect.width / 2 + offsetX,
        y: rect.bottom + offset,
      }
    case 'left':
      return {
        x: rect.left - offset,
        y: rect.top + rect.height / 2,
      }
    case 'right':
      return {
        x: rect.right + offset,
        y: rect.top + rect.height / 2,
      }
  }
}

export interface TooltipProps {
  /** Tooltip content */
  content: React.ReactNode
  /** The element that triggers the tooltip */
  children: React.ReactNode
  /** Tooltip position */
  position?: Placement
  /** Delay before showing (ms) */
  delay?: number
  /** Disable the tooltip */
  disabled?: boolean
  /** Extra offset in pixels (vertical for top/bottom, horizontal for left/right) */
  offset?: number
  /** Horizontal offset adjustment in pixels (positive = right, negative = left) */
  offsetX?: number
  /** Use viewport-aware positioning with flip/shift behavior */
  collisionAware?: boolean
  /** Optional fallback placements when collisionAware is enabled */
  fallbackPlacements?: Placement[]
  /** Optional className for the trigger wrapper */
  className?: string
  /** Optional className for the tooltip panel */
  contentClassName?: string
}

/**
 * Tooltip component for hover information
 * Uses a portal to render outside of overflow containers
 *
 * @example
 * <Tooltip content="Copy to clipboard">
 *   <IconButton icon={<Copy />} />
 * </Tooltip>
 */
export function Tooltip({
  content,
  children,
  position = 'top',
  delay = 200,
  disabled = false,
  offset = 8,
  offsetX = 0,
  collisionAware = false,
  fallbackPlacements,
  className,
  contentClassName,
}: TooltipProps) {
  const basePosition = getBasePosition(position)

  if (collisionAware) {
    return (
      <AdaptiveTooltip
        content={content}
        position={position}
        delay={delay}
        disabled={disabled}
        offset={offset}
        offsetX={offsetX}
        fallbackPlacements={fallbackPlacements}
        className={className}
        contentClassName={contentClassName}
      >
        {children}
      </AdaptiveTooltip>
    )
  }

  const [isVisible, setIsVisible] = useState(false)
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const triggerRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout>(null)

  const updatePosition = () => {
    if (!triggerRef.current) return
    const rect = triggerRef.current.getBoundingClientRect()

    setCoords(
      getLegacyCoords({
        rect,
        position: basePosition,
        offset,
        offsetX,
      })
    )
  }

  const handleMouseEnter = () => {
    if (disabled) return
    updatePosition()
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true)
    }, delay)
  }

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsVisible(false)
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return (
    <div
      ref={triggerRef}
      className={cn('relative inline-block', className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
    >
      {children}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isVisible && (
              <motion.div
                variants={tooltipVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={{ left: coords.x, top: coords.y }}
                className={cn(
                  'fixed z-[9999] pointer-events-none',
                  transformClasses[basePosition]
                )}
              >
                <TooltipSurface
                  content={content}
                  contentClassName={contentClassName}
                  arrowNode={
                    <div
                      className={cn(
                        'absolute border-[5px] border-transparent',
                        arrowClasses[basePosition]
                      )}
                    />
                  }
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  )
}

function AdaptiveTooltip({
  content,
  children,
  position,
  delay,
  disabled,
  offset,
  offsetX,
  fallbackPlacements,
  className,
  contentClassName,
}: Omit<TooltipProps, 'collisionAware'>) {
  const [isVisible, setIsVisible] = useState(false)
  const arrowRef = useRef(null)
  const { refs, floatingStyles, context, isPositioned } = useFloating({
    open: isVisible,
    onOpenChange: setIsVisible,
    placement: position,
    strategy: 'fixed',
    middleware: [
      floatingOffset({
        mainAxis: offset,
        crossAxis:
          position.startsWith('top') || position.startsWith('bottom')
            ? offsetX
            : 0,
      }),
      flip({
        fallbackPlacements,
      }),
      shift({ padding: 12 }),
      // eslint-disable-next-line react-hooks/refs -- Floating UI expects the ref object
      arrow({ element: arrowRef }),
    ],
    whileElementsMounted: autoUpdate,
  })

  const hover = useHover(context, {
    delay: { open: delay, close: 60 },
    enabled: !disabled,
  })
  const focus = useFocus(context, {
    enabled: !disabled,
  })
  const dismiss = useDismiss(context, {
    ancestorScroll: true,
  })
  const { getReferenceProps, getFloatingProps } = useInteractions([
    hover,
    focus,
    dismiss,
  ])

  return (
    <>
      <div
        ref={refs.setReference}
        className={cn('relative inline-block', className)}
        {...getReferenceProps()}
      >
        {children}
      </div>

      <FloatingPortal>
        <AnimatePresence>
          {isVisible && (
            <div
              ref={refs.setFloating}
              style={floatingStyles}
              className={cn(
                'z-[9999] pointer-events-none transition-opacity duration-75',
                isPositioned ? 'opacity-100' : 'opacity-0'
              )}
              {...getFloatingProps()}
            >
              <motion.div
                variants={tooltipVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <TooltipSurface
                  content={content}
                  contentClassName={contentClassName}
                  arrowNode={
                    <FloatingArrow
                      ref={arrowRef}
                      context={context}
                      fill="var(--color-bg-primary)"
                      stroke="var(--color-border)"
                      strokeWidth={1}
                    />
                  }
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </FloatingPortal>
    </>
  )
}

function TooltipSurface({
  content,
  contentClassName,
  arrowNode,
}: {
  content: React.ReactNode
  contentClassName?: string
  arrowNode: React.ReactNode
}) {
  return (
    <div className="relative">
      <div className={cn(tooltipPanelClassName, contentClassName)}>
        {content}
      </div>
      {arrowNode}
    </div>
  )
}

/**
 * Simple tooltip wrapper that uses title attribute for non-critical hints
 */
export const SimpleTooltip = forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement> & { tip: string }
>(({ tip, children, ...props }, ref) => {
  return (
    <span ref={ref} title={tip} {...props}>
      {children}
    </span>
  )
})

SimpleTooltip.displayName = 'SimpleTooltip'
