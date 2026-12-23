export interface BrandColors {
  /** Badge gradient stops at 0, 55 and 100 % */
  start: string
  mid: string
  end: string
  /** BIATEC wordmark on the color badge */
  tint: string
  /** Emblem gradient on the color badge */
  emblemTop: string
  emblemBottom: string
}

export interface BrandProduct {
  /** File prefix in src/assets/projects: <slug>-v2.svg, <slug>-v2-color.svg, <slug>-icon-v2-color.svg */
  slug: string
  name: string
  url?: string
  colors: BrandColors
}

// Colors mirror the gradient stops in the <slug>-v2-color.svg files and the table in
// public/brand/ai-instructions.md. The brand unit test keeps the three in sync.
export const brandProducts: BrandProduct[] = [
  {
    slug: 'biatec',
    name: 'Biatec',
    url: 'https://www.biatec.io',
    colors: {
      start: '#0b1f5c',
      mid: '#1238a8',
      end: '#1d8fe0',
      tint: '#ffffff',
      emblemTop: '#ffffff',
      emblemBottom: '#a9d4ff'
    }
  },
  {
    slug: 'wallet',
    name: 'Biatec Wallet',
    url: 'https://wallet.biatec.io',
    colors: {
      start: '#03301f',
      mid: '#0a6b43',
      end: '#19b36b',
      tint: '#adf2cd',
      emblemTop: '#f2fff8',
      emblemBottom: '#94edbf'
    }
  },
  {
    slug: 'dex',
    name: 'Biatec DEX',
    url: 'https://dex.biatec.io',
    colors: {
      start: '#1f0a4d',
      mid: '#4a1fa8',
      end: '#8b4df5',
      tint: '#d9c8ff',
      emblemTop: '#faf7ff',
      emblemBottom: '#cdb5ff'
    }
  },
  {
    slug: 'identity',
    name: 'Biatec Identity',
    url: 'https://identity.biatec.io',
    colors: {
      start: '#062b47',
      mid: '#0a5a8f',
      end: '#18a3e6',
      tint: '#b0e2ff',
      emblemTop: '#f2faff',
      emblemBottom: '#96d8ff'
    }
  },
  {
    slug: 'scan',
    name: 'Biatec Scan',
    url: 'https://algorand.scan.biatec.io',
    colors: {
      start: '#0a1220',
      mid: '#0f3a4d',
      end: '#0f93ad',
      tint: '#9aeaf8',
      emblemTop: '#f0fdff',
      emblemBottom: '#7fe3f5'
    }
  },
  {
    slug: 'gold',
    name: 'Biatec Gold',
    url: 'https://www.asa.gold',
    colors: {
      start: '#2b1c03',
      mid: '#7a5208',
      end: '#d9a019',
      tint: '#ffe08a',
      emblemTop: '#fffbea',
      emblemBottom: '#ffd966'
    }
  },
  {
    slug: 'nfts',
    name: 'Biatec NFTs',
    url: 'https://nft.biatec.io',
    colors: {
      start: '#3a0a45',
      mid: '#8a1687',
      end: '#e0358f',
      tint: '#ffc9e6',
      emblemTop: '#fff5fb',
      emblemBottom: '#ffb8de'
    }
  },
  {
    slug: 'scheduler',
    name: 'Biatec Scheduler',
    url: 'https://scheduler.biatec.io',
    colors: {
      start: '#451505',
      mid: '#a3380a',
      end: '#f07a1a',
      tint: '#ffd9ad',
      emblemTop: '#fff8f0',
      emblemBottom: '#ffcf99'
    }
  },
  {
    slug: 'accounting',
    name: 'Biatec Accounting',
    url: 'https://accounting.biatec.io',
    colors: {
      start: '#042f2e',
      mid: '#0b5c58',
      end: '#14a394',
      tint: '#99f1e1',
      emblemTop: '#f0fdfa',
      emblemBottom: '#7ee8d6'
    }
  },
  {
    slug: 'audits',
    name: 'Biatec Audits',
    url: 'https://audits.biatec.io',
    colors: {
      start: '#111433',
      mid: '#262b7a',
      end: '#4f58d6',
      tint: '#c0c6ff',
      emblemTop: '#f5f6ff',
      emblemBottom: '#aab3ff'
    }
  },
  {
    slug: 'studio',
    name: 'Biatec Studio',
    colors: {
      start: '#450a17',
      mid: '#9c1230',
      end: '#ed3b5c',
      tint: '#ffc4ce',
      emblemTop: '#fff5f6',
      emblemBottom: '#ffb3c0'
    }
  }
]
