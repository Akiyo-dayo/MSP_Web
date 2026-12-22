import guideRaw from '@/data/guide.json'
import helperImg from '@/assets/guide/Helper.webp'
import dfHelpImg from '@/assets/guide/DFHelp.webp'
import jmImg from '@/assets/guide/jmdownloader.webp'
import steamImg from '@/assets/guide/steam-info.webp'

export interface GuideItem {
  name: string
  pluginId: string
  commands: string[]
  description: string
  keywords: string
  image: string
  imageLabel: string
  category: string
}

export interface GuideImageRef {
  src: string
  label: string
}

export interface GuideCategory {
  category: string
  items: GuideItem[]
  cardImages?: GuideImageRef[]
}

export const GUIDE_CATEGORIES = guideRaw as GuideCategory[]
export const ALL_GUIDE_ITEMS: GuideItem[] = GUIDE_CATEGORIES.flatMap((c) => c.items)
export const TOTAL_PLUGINS = ALL_GUIDE_ITEMS.length

const IMAGE_MAP: Record<string, string> = {
  '/assets/img/imgs/Helper.webp': helperImg,
  '/assets/img/imgs/DFHelp.webp': dfHelpImg,
  '/assets/img/imgs/jmdownloader/jmdownloader.webp': jmImg,
  '/assets/img/imgs/steam_info/steam-info.webp': steamImg,
}

export function resolveGuideImage(src: string): string {
  return IMAGE_MAP[src] || src
}

export function getPluginCommands(pluginNames: string[], limit = 4): string[] {
  const out: string[] = []
  for (const name of pluginNames) {
    const found = ALL_GUIDE_ITEMS.find((i) => i.name === name)
    if (!found) continue
    for (const cmd of found.commands) {
      if (!out.includes(cmd)) out.push(cmd)
      if (out.length >= limit) return out
    }
  }
  return out
}

export const EXTERNAL_LINKS = {
  qqGroup: 'https://qm.qq.com/q/MypCVC7ScQ',
  qqGroupPay: 'https://qm.qq.com/q/Zdm8jqr8ek',
  apiPricing: 'https://newapi.akiyo.fun/pricing',
  admin: 'https://akiyo.fun/admin.html',
  botLogin: 'https://bot.akiyo.fun/login',
  guide: 'https://www.akiyo.fun/guide.html',
  pay: 'https://www.akiyo.fun/pay.html',
  status: 'https://www.akiyo.fun/status.html',
  board: 'https://www.akiyo.fun/board.html',
  mcServer: 'https://www.akiyo.fun/NachoMc/index.html',
} as const

export const GROUP_NUMBER = '1085272119'
export const GROUP_NAME = '星炬学院 · 新生部'
