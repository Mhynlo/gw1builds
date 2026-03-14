export function isDemoMode(): boolean {
  return process.env.DEMO_MODE === '1'
}

export const DEMO_MODE_MESSAGE =
  'Demo mode: this environment is read-only and uses local fixture data.'
