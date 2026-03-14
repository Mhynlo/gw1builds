import {
  EMPTY_TIPTAP_DOC,
  type BuildListItem,
  type BuildWithAuthor,
  type CollaboratorWithUser,
  type TipTapDocument,
  type User,
} from '@/types/database'

function paragraph(text: string): TipTapDocument {
  return {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [{ type: 'text', text }],
      },
    ],
  }
}

const demoUsers: User[] = [
  {
    id: 'demo-user-1',
    provider_id: null,
    username: 'Tahlkora',
    avatar_url: null,
    created_at: '2025-01-05T12:00:00Z',
    updated_at: '2025-01-05T12:00:00Z',
    show_thank_you: false,
  },
  {
    id: 'demo-user-2',
    provider_id: null,
    username: 'Gwen',
    avatar_url: null,
    created_at: '2025-01-10T12:00:00Z',
    updated_at: '2025-01-10T12:00:00Z',
    show_thank_you: false,
  },
  {
    id: 'demo-user-3',
    provider_id: null,
    username: 'Koss',
    avatar_url: null,
    created_at: '2025-01-12T12:00:00Z',
    updated_at: '2025-01-12T12:00:00Z',
    show_thank_you: false,
  },
  {
    id: 'demo-user-4',
    provider_id: null,
    username: 'Razah',
    avatar_url: null,
    created_at: '2025-01-20T12:00:00Z',
    updated_at: '2025-01-20T12:00:00Z',
    show_thank_you: false,
  },
  {
    id: 'demo-user-5',
    provider_id: null,
    username: null,
    avatar_url: null,
    created_at: '2025-01-22T12:00:00Z',
    updated_at: '2025-01-22T12:00:00Z',
    show_thank_you: false,
  },
]

const demoCollaborators: CollaboratorWithUser[] = [
  {
    id: 'demo-collab-1',
    user_id: 'demo-user-2',
    username: 'Gwen',
    avatar_url: null,
    created_at: '2025-02-14T12:00:00Z',
  },
]

const demoBuilds: BuildWithAuthor[] = [
  {
    id: 'demo001',
    author_id: 'demo-user-1',
    name: 'Balanced Hero Support Monk',
    notes: paragraph(
      'Stable PvE support bar for small parties. Keeps condition cleanup and a safe rez without leaning on elite-only hero behavior.'
    ),
    tags: ['PvE', 'Support', 'Hero', 'Beginner'],
    bars: [
      {
        name: 'Support Monk',
        hero: null,
        template: 'OwcTkM/8ZS0lZ4A4A4A4AA',
        primary: 'Monk',
        secondary: 'Mesmer',
        attributes: {
          'Healing Prayers': 12,
          'Protection Prayers': 10,
          'Divine Favor': 8,
        },
        skills: [268, 256, 259, 261, 270, 79, 80, 2],
      },
    ],
    star_count: 62,
    view_count: 481,
    created_at: '2026-02-28T16:00:00Z',
    updated_at: '2026-03-01T16:00:00Z',
    deleted_at: null,
    moderation_status: 'published',
    moderation_reason: null,
    is_private: false,
    author: {
      id: 'demo-user-1',
      username: 'Tahlkora',
      avatar_url: null,
    },
    collaborators: [],
  },
  {
    id: 'demo002',
    author_id: 'demo-user-2',
    name: 'Balanced 8-Man HM Team With Full Profession Spread',
    notes: paragraph(
      'Recent full-party demo team for feed review. Intentionally spans a wide profession mix so the public list always includes a clearly team-oriented build near the top.'
    ),
    tags: ['PvE', 'Team', 'Hard Mode', 'Full Party'],
    bars: [
      {
        name: 'Panic Mesmer',
        hero: 'Gwen',
        template: 'OQdTkYp85QxgD0BVVVVVVA',
        primary: 'Mesmer',
        secondary: 'Elementalist',
        attributes: {
          'Fast Casting': 12,
          'Domination Magic': 12,
          'Inspiration Magic': 3,
        },
        skills: [66, 63, 58, 70, 213, 216, 155, 2],
        playerCount: 1,
        variants: [
          {
            name: 'Anti-Caster',
            template: 'OQdTkYp85QxgD0BVVVVVVB',
            skills: [66, 63, 58, 73, 213, 216, 155, 2],
            attributes: {
              'Fast Casting': 12,
              'Domination Magic': 12,
              'Inspiration Magic': 3,
            },
          },
        ],
      },
      {
        name: 'Curses Necro',
        hero: 'Master of Whispers',
        template: 'OANDYxbs5MTrBVVVVVVVVC',
        primary: 'Necromancer',
        secondary: 'Necromancer',
        attributes: {
          'Soul Reaping': 10,
          Curses: 12,
          'Blood Magic': 8,
        },
        skills: [787, 788, 789, 790, 791, 149, 152, 2],
      },
      {
        name: 'Spirit Support',
        hero: 'Razah',
        template: 'OAmjUwgaZSpVnVVVVVVVVD',
        primary: 'Ritualist',
        secondary: 'Mesmer',
        attributes: {
          'Spawning Power': 10,
          Communing: 12,
          'Channeling Magic': 8,
        },
        skills: [873, 876, 879, 882, 885, 79, 80, 2],
      },
      {
        name: 'ST',
        hero: 'Xandra',
        template: 'OAmjUwgaZSpVnVVVVVVVVE',
        primary: 'Ritualist',
        secondary: 'Monk',
        attributes: {
          'Spawning Power': 12,
          Communing: 10,
          'Restoration Magic': 8,
        },
        skills: [874, 876, 883, 889, 890, 261, 270, 2],
      },
      {
        name: 'Ward Elementalist',
        hero: 'Vekk',
        template: 'OgdUwM5x5x5x5x5x5x5x5F',
        primary: 'Elementalist',
        secondary: 'Mesmer',
        attributes: {
          'Energy Storage': 11,
          'Earth Magic': 12,
          'Inspiration Magic': 3,
        },
        skills: [189, 190, 191, 192, 193, 79, 80, 2],
      },
      {
        name: 'Splinter Barrage',
        hero: 'Pyre',
        template: 'OgATc5x5x5x5x5x5x5x5xG',
        primary: 'Ranger',
        secondary: 'Ritualist',
        attributes: {
          Expertise: 10,
          Marksmanship: 12,
          'Wilderness Survival': 8,
        },
        skills: [296, 301, 305, 873, 879, 80, 215, 2],
      },
      {
        name: 'Save Yourselves',
        hero: null,
        template: 'OQcAQ3lTQxQxQxQxQxQxQH',
        primary: 'Warrior',
        secondary: 'Paragon',
        attributes: {
          Strength: 10,
          Leadership: 8,
          Tactics: 12,
        },
        skills: [333, 334, 335, 336, 337, 338, 339, 2],
      },
      {
        name: 'Avatar Dervish',
        hero: null,
        template: 'OgCjkqqLrLrLrLrLrLrLrI',
        primary: 'Dervish',
        secondary: 'Assassin',
        attributes: {
          Mysticism: 11,
          'Scythe Mastery': 12,
          'Wind Prayers': 8,
        },
        skills: [956, 959, 962, 965, 968, 779, 782, 2],
      },
    ],
    star_count: 211,
    view_count: 1904,
    created_at: '2026-03-14T17:30:00Z',
    updated_at: '2026-03-14T17:30:00Z',
    deleted_at: null,
    moderation_status: 'published',
    moderation_reason: null,
    is_private: false,
    author: {
      id: 'demo-user-2',
      username: 'Gwen',
      avatar_url: null,
    },
    collaborators: demoCollaborators,
  },
  {
    id: 'demo003',
    author_id: 'demo-user-3',
    name: 'Beginner 100 Blades Warrior',
    notes: paragraph(
      'Simple player build with forgiving adrenaline management and no exotic equipment assumptions.'
    ),
    tags: ['PvE', 'Player', 'Beginner', 'Melee'],
    bars: [
      {
        name: '100B Warrior',
        hero: null,
        template: 'OQATE5xWQxWQxWQxWQxWQF',
        primary: 'Warrior',
        secondary: 'Monk',
        attributes: {
          Strength: 10,
          Swordsmanship: 12,
          Tactics: 8,
        },
        skills: [323, 330, 346, 351, 333, 940, 941, 2],
      },
    ],
    star_count: 29,
    view_count: 267,
    created_at: '2026-02-05T08:00:00Z',
    updated_at: '2026-02-06T08:00:00Z',
    deleted_at: null,
    moderation_status: 'published',
    moderation_reason: null,
    is_private: false,
    author: {
      id: 'demo-user-3',
      username: 'Koss',
      avatar_url: null,
    },
    collaborators: [],
  },
  {
    id: 'demo004',
    author_id: 'demo-user-4',
    name: 'Solo Farming Dervish With Safer Utility Variant',
    notes: paragraph(
      'Main setup is the faster route. Variant swaps one damage slot for more safety when pathing or rusty.'
    ),
    tags: ['PvE', 'Solo', 'Farming', 'Variant'],
    bars: [
      {
        name: 'Farm Dervish',
        hero: null,
        template: 'OgCjkqqLrLrLrLrLrLrLrG',
        primary: 'Dervish',
        secondary: 'Assassin',
        attributes: {
          Mysticism: 11,
          'Scythe Mastery': 12,
          'Wind Prayers': 8,
        },
        skills: [956, 959, 962, 965, 968, 779, 782, 2],
        variants: [
          {
            name: 'Safe Pulls',
            template: 'OgCjkqqLrLrLrLrLrLrLrH',
            skills: [956, 959, 962, 965, 968, 779, 791, 2],
            attributes: {
              Mysticism: 11,
              'Scythe Mastery': 12,
              'Wind Prayers': 8,
            },
          },
        ],
      },
    ],
    star_count: 88,
    view_count: 739,
    created_at: '2026-01-20T07:00:00Z',
    updated_at: '2026-02-01T07:00:00Z',
    deleted_at: null,
    moderation_status: 'published',
    moderation_reason: null,
    is_private: false,
    author: {
      id: 'demo-user-4',
      username: 'Razah',
      avatar_url: null,
    },
    collaborators: [],
  },
  {
    id: 'demo005',
    author_id: 'demo-user-5',
    name: 'Anonymous Spirit Spammer',
    notes: EMPTY_TIPTAP_DOC,
    tags: ['PvE', 'Hero', 'Support'],
    bars: [
      {
        name: 'Spirits',
        hero: null,
        template: 'OAmjUwgaZSpVnVVVVVVVVI',
        primary: 'Ranger',
        secondary: 'Ritualist',
        attributes: {
          Expertise: 9,
          'Wilderness Survival': 10,
          Communing: 10,
        },
        skills: [296, 299, 302, 305, 873, 876, 879, 2],
      },
    ],
    star_count: 7,
    view_count: 54,
    created_at: '2025-12-16T11:00:00Z',
    updated_at: '2025-12-16T11:00:00Z',
    deleted_at: null,
    moderation_status: 'published',
    moderation_reason: null,
    is_private: false,
    author: {
      id: 'demo-user-5',
      username: null,
      avatar_url: null,
    },
    collaborators: [],
  },
  {
    id: 'demo006',
    author_id: 'demo-user-1',
    name: 'Shard Fall Elementalist Burst',
    notes: paragraph(
      'Short note example. Good for checking tight cards and sparse detail layouts.'
    ),
    tags: ['PvP', 'Player', 'Burst'],
    bars: [
      {
        name: 'Shard Burst',
        hero: null,
        template: 'OgdUwM5x5x5x5x5x5x5x5J',
        primary: 'Elementalist',
        secondary: 'Mesmer',
        attributes: {
          'Water Magic': 12,
          'Energy Storage': 11,
          'Fast Casting': 3,
        },
        skills: [225, 219, 221, 224, 231, 79, 80, 2],
      },
    ],
    star_count: 104,
    view_count: 830,
    created_at: '2026-03-13T15:00:00Z',
    updated_at: '2026-03-13T15:00:00Z',
    deleted_at: null,
    moderation_status: 'published',
    moderation_reason: null,
    is_private: false,
    author: {
      id: 'demo-user-1',
      username: 'Tahlkora',
      avatar_url: null,
    },
    collaborators: [],
  },
  {
    id: 'demo007',
    author_id: 'demo-user-2',
    name: 'Dual Melee Pressure Core With Fast Backline',
    notes: paragraph(
      'Newer demo team focused on frontloaded pressure. Useful for testing medium-sized team cards with mixed melee and caster bars.'
    ),
    tags: ['PvP', 'Team', 'Pressure', 'Midline'],
    bars: [
      {
        name: 'Shock Axe',
        hero: null,
        template: 'OQcAQ3lTQxQxQxQxQxQxQI',
        primary: 'Warrior',
        secondary: 'Elementalist',
        attributes: {
          Strength: 11,
          AxeMastery: 12,
          AirMagic: 3,
        },
        skills: [341, 342, 343, 344, 345, 221, 80, 2],
        playerCount: 1,
      },
      {
        name: 'Cripshot',
        hero: null,
        template: 'OgATc5x5x5x5x5x5x5x5xK',
        primary: 'Ranger',
        secondary: 'Mesmer',
        attributes: {
          Expertise: 11,
          Marksmanship: 12,
          WildernessSurvival: 6,
        },
        skills: [296, 300, 304, 305, 63, 79, 80, 2],
        playerCount: 1,
      },
      {
        name: 'Backline Monk',
        hero: null,
        template: 'OwcTkM/8ZS0lZ4A4A4A4AB',
        primary: 'Monk',
        secondary: 'Mesmer',
        attributes: {
          HealingPrayers: 12,
          ProtectionPrayers: 10,
          DivineFavor: 8,
        },
        skills: [268, 256, 259, 261, 270, 79, 80, 2],
        playerCount: 1,
      },
    ],
    star_count: 73,
    view_count: 512,
    created_at: '2026-03-14T18:00:00Z',
    updated_at: '2026-03-14T18:00:00Z',
    deleted_at: null,
    moderation_status: 'published',
    moderation_reason: null,
    is_private: false,
    author: {
      id: 'demo-user-2',
      username: 'Gwen',
      avatar_url: null,
    },
    collaborators: [],
  },
  {
    id: 'demo008',
    author_id: 'demo-user-4',
    name: 'General PvE Hero Team With Safer Pulls',
    notes: paragraph(
      'Six-bar hero shell for quick PvE review. Good for seeing another team card near the top of recent without duplicating the full 8-man layout.'
    ),
    tags: ['PvE', 'Team', 'Hero', 'General Use'],
    bars: [
      {
        name: 'Caller Paragon',
        hero: null,
        template: 'OQGjEpmM5x5x5x5x5x5x5L',
        primary: 'Paragon',
        secondary: 'Warrior',
        attributes: {
          Leadership: 11,
          SpearMastery: 12,
          Command: 8,
        },
        skills: [1021, 1022, 1023, 1024, 1025, 333, 80, 2],
        playerCount: 1,
      },
      {
        name: 'Discord Necro',
        hero: 'Livia',
        template: 'OANDYxbs5MTrBVVVVVVVVD',
        primary: 'Necromancer',
        secondary: 'Monk',
        attributes: {
          SoulReaping: 10,
          DeathMagic: 12,
          Curses: 8,
        },
        skills: [787, 792, 793, 794, 795, 261, 80, 2],
      },
      {
        name: 'Panic Hero',
        hero: 'Gwen',
        template: 'OQdTkYp85QxgD0BVVVVVVD',
        primary: 'Mesmer',
        secondary: 'Elementalist',
        attributes: {
          FastCasting: 12,
          DominationMagic: 12,
          InspirationMagic: 3,
        },
        skills: [66, 63, 58, 70, 213, 216, 155, 2],
      },
      {
        name: 'Shelter Rit',
        hero: 'Razah',
        template: 'OAmjUwgaZSpVnVVVVVVVVF',
        primary: 'Ritualist',
        secondary: 'Monk',
        attributes: {
          SpawningPower: 11,
          Communing: 12,
          RestorationMagic: 8,
        },
        skills: [874, 876, 883, 889, 890, 261, 270, 2],
      },
      {
        name: 'Barrage Ranger',
        hero: 'Pyre',
        template: 'OgATc5x5x5x5x5x5x5x5xM',
        primary: 'Ranger',
        secondary: 'Ritualist',
        attributes: {
          Expertise: 10,
          Marksmanship: 12,
          WildernessSurvival: 8,
        },
        skills: [296, 301, 305, 873, 879, 80, 215, 2],
      },
      {
        name: 'Prot Monk',
        hero: 'Tahlkora',
        template: 'OwcTkM/8ZS0lZ4A4A4A4AC',
        primary: 'Monk',
        secondary: 'Mesmer',
        attributes: {
          ProtectionPrayers: 12,
          HealingPrayers: 9,
          DivineFavor: 9,
        },
        skills: [256, 259, 261, 265, 268, 79, 80, 2],
      },
    ],
    star_count: 95,
    view_count: 688,
    created_at: '2026-03-14T12:30:00Z',
    updated_at: '2026-03-14T12:30:00Z',
    deleted_at: null,
    moderation_status: 'published',
    moderation_reason: null,
    is_private: false,
    author: {
      id: 'demo-user-4',
      username: 'Razah',
      avatar_url: null,
    },
    collaborators: demoCollaborators,
  },
  {
    id: 'demo009',
    author_id: 'demo-user-1',
    name: 'Hex Pressure Mesmer Variant Ladder Set',
    notes: paragraph(
      'Single-build fixture with variants and a longer title. Useful for testing card truncation and detail-page variant tabs.'
    ),
    tags: ['PvP', 'Player', 'Variant', 'Control'],
    bars: [
      {
        name: 'Hex Mesmer',
        hero: null,
        template: 'OQdTkYp85QxgD0BVVVVVVE',
        primary: 'Mesmer',
        secondary: 'Necromancer',
        attributes: {
          FastCasting: 12,
          DominationMagic: 11,
          Curses: 6,
        },
        skills: [63, 66, 70, 73, 787, 149, 155, 2],
        variants: [
          {
            name: 'Safer Split',
            template: 'OQdTkYp85QxgD0BVVVVVVF',
            skills: [63, 66, 70, 79, 787, 149, 155, 2],
            attributes: {
              FastCasting: 12,
              DominationMagic: 11,
              Curses: 6,
            },
          },
        ],
      },
    ],
    star_count: 58,
    view_count: 401,
    created_at: '2026-03-14T09:15:00Z',
    updated_at: '2026-03-14T09:15:00Z',
    deleted_at: null,
    moderation_status: 'published',
    moderation_reason: null,
    is_private: false,
    author: {
      id: 'demo-user-1',
      username: 'Tahlkora',
      avatar_url: null,
    },
    collaborators: [],
  },
  {
    id: 'demo010',
    author_id: 'demo-user-3',
    name: 'Speed Clear Utility Team Skeleton',
    notes: paragraph(
      'Lean five-bar team used to review compact team layouts and profession badge combinations in the feed.'
    ),
    tags: ['PvE', 'Team', 'Utility', 'Speed Clear'],
    bars: [
      {
        name: 'Frontline Dervish',
        hero: null,
        template: 'OgCjkqqLrLrLrLrLrLrLrJ',
        primary: 'Dervish',
        secondary: 'Assassin',
        attributes: {
          Mysticism: 11,
          ScytheMastery: 12,
          WindPrayers: 8,
        },
        skills: [956, 959, 962, 965, 968, 779, 782, 2],
        playerCount: 1,
      },
      {
        name: 'Utility Rit',
        hero: 'Razah',
        template: 'OAmjUwgaZSpVnVVVVVVVVG',
        primary: 'Ritualist',
        secondary: 'Mesmer',
        attributes: {
          SpawningPower: 10,
          Communing: 12,
          ChannelingMagic: 8,
        },
        skills: [873, 876, 879, 882, 885, 79, 80, 2],
      },
      {
        name: 'Ward Ele',
        hero: 'Vekk',
        template: 'OgdUwM5x5x5x5x5x5x5x5G',
        primary: 'Elementalist',
        secondary: 'Mesmer',
        attributes: {
          EnergyStorage: 11,
          EarthMagic: 12,
          InspirationMagic: 3,
        },
        skills: [189, 190, 191, 192, 193, 79, 80, 2],
      },
      {
        name: 'Orders Necro',
        hero: 'Master of Whispers',
        template: 'OANDYxbs5MTrBVVVVVVVVE',
        primary: 'Necromancer',
        secondary: 'Monk',
        attributes: {
          SoulReaping: 10,
          BloodMagic: 12,
          Curses: 8,
        },
        skills: [788, 789, 790, 791, 149, 152, 261, 2],
      },
      {
        name: 'Backline Monk',
        hero: 'Tahlkora',
        template: 'OwcTkM/8ZS0lZ4A4A4A4AD',
        primary: 'Monk',
        secondary: 'Mesmer',
        attributes: {
          HealingPrayers: 12,
          ProtectionPrayers: 10,
          DivineFavor: 8,
        },
        skills: [268, 256, 259, 261, 270, 79, 80, 2],
      },
    ],
    star_count: 84,
    view_count: 620,
    created_at: '2026-03-13T18:30:00Z',
    updated_at: '2026-03-13T18:30:00Z',
    deleted_at: null,
    moderation_status: 'published',
    moderation_reason: null,
    is_private: false,
    author: {
      id: 'demo-user-3',
      username: 'Koss',
      avatar_url: null,
    },
    collaborators: [],
  },
  {
    id: 'demo011',
    author_id: 'demo-user-5',
    name: 'Minimal Assassin Spike Bar',
    notes: EMPTY_TIPTAP_DOC,
    tags: ['PvP', 'Player', 'Spike'],
    bars: [
      {
        name: 'Assassin Spike',
        hero: null,
        template: 'OwpiMnlTQxQxQxQxQxQxQN',
        primary: 'Assassin',
        secondary: 'Warrior',
        attributes: {
          CriticalStrikes: 11,
          DaggerMastery: 12,
          ShadowArts: 8,
        },
        skills: [779, 780, 781, 782, 783, 333, 80, 2],
      },
    ],
    star_count: 21,
    view_count: 166,
    created_at: '2026-03-12T14:45:00Z',
    updated_at: '2026-03-12T14:45:00Z',
    deleted_at: null,
    moderation_status: 'published',
    moderation_reason: null,
    is_private: false,
    author: {
      id: 'demo-user-5',
      username: null,
      avatar_url: null,
    },
    collaborators: [],
  },
  {
    id: 'demo012',
    author_id: 'demo-user-2',
    name: 'Broad Utility Team for Mission Mapping',
    notes: paragraph(
      'Newest older-set team fixture. Covers another distinct team composition without replacing the more extreme 8-man full-spread card.'
    ),
    tags: ['PvE', 'Team', 'Mission', 'Utility'],
    bars: [
      {
        name: 'Command Paragon',
        hero: null,
        template: 'OQGjEpmM5x5x5x5x5x5x5M',
        primary: 'Paragon',
        secondary: 'Warrior',
        attributes: {
          Leadership: 10,
          SpearMastery: 12,
          Command: 9,
        },
        skills: [1021, 1022, 1023, 1024, 1025, 333, 80, 2],
        playerCount: 1,
      },
      {
        name: 'Prot Monk',
        hero: 'Tahlkora',
        template: 'OwcTkM/8ZS0lZ4A4A4A4AE',
        primary: 'Monk',
        secondary: 'Mesmer',
        attributes: {
          ProtectionPrayers: 12,
          HealingPrayers: 9,
          DivineFavor: 9,
        },
        skills: [256, 259, 261, 265, 268, 79, 80, 2],
      },
      {
        name: 'Dom Mesmer',
        hero: 'Gwen',
        template: 'OQdTkYp85QxgD0BVVVVVVG',
        primary: 'Mesmer',
        secondary: 'Elementalist',
        attributes: {
          FastCasting: 12,
          DominationMagic: 12,
          InspirationMagic: 3,
        },
        skills: [66, 63, 58, 70, 213, 216, 155, 2],
      },
      {
        name: 'Fire Ele',
        hero: 'Vekk',
        template: 'OgdUwM5x5x5x5x5x5x5x5H',
        primary: 'Elementalist',
        secondary: 'Mesmer',
        attributes: {
          EnergyStorage: 10,
          FireMagic: 12,
          InspirationMagic: 5,
        },
        skills: [200, 201, 202, 203, 204, 79, 80, 2],
      },
    ],
    star_count: 67,
    view_count: 455,
    created_at: '2026-03-11T18:45:00Z',
    updated_at: '2026-03-11T18:45:00Z',
    deleted_at: null,
    moderation_status: 'published',
    moderation_reason: null,
    is_private: false,
    author: {
      id: 'demo-user-2',
      username: 'Gwen',
      avatar_url: null,
    },
    collaborators: demoCollaborators,
  },
]

function toListItem(build: BuildWithAuthor): BuildListItem {
  return {
    id: build.id,
    name: build.name,
    tags: build.tags,
    bars: build.bars.map(bar => ({
      primary: bar.primary,
      secondary: bar.secondary,
      name: bar.name,
      skills: bar.skills,
      playerCount: bar.playerCount,
    })),
    star_count: build.star_count,
    view_count: build.view_count,
    created_at: build.created_at,
    author: build.author
      ? {
          username: build.author.username,
          avatar_url: build.author.avatar_url,
        }
      : null,
  }
}

export function getDemoUsers(): User[] {
  return demoUsers
}

export function getDemoBuildById(id: string): BuildWithAuthor | null {
  return demoBuilds.find(build => build.id === id) ?? null
}

export function getDemoBuilds(sort: 'popular' | 'recent'): BuildListItem[] {
  const builds = demoBuilds.slice().sort((a, b) => {
    if (sort === 'popular') {
      if (b.star_count !== a.star_count) return b.star_count - a.star_count
      if (b.view_count !== a.view_count) return b.view_count - a.view_count
    }
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  })

  return builds.map(toListItem)
}

export function getDemoBuildsPage(
  sort: 'popular' | 'recent',
  offset = 0,
  limit = 20
): { builds: BuildListItem[]; nextOffset: number | null } {
  const builds = getDemoBuilds(sort)
  const page = builds.slice(offset, offset + limit)
  const nextOffset = offset + limit < builds.length ? offset + limit : null
  return { builds: page, nextOffset }
}

export function getDemoBuildsForSearch(): BuildListItem[] {
  return demoBuilds.map(toListItem)
}
