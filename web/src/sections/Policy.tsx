import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { FourPointStar } from '@/components/BrandMarks'

interface PolicyProps {
  onOpenCredits: () => void
}

const SERVICE_RULES = [
  '购买后需联系管理员授权。',
  '禁止违法违规、色情血腥、赌博等用途。',
  '违规将中止服务，且不退款。',
  'AI 内容仅供参考，请自行判断准确性。',
]

interface Clause {
  lead?: string
  body: string
  linkCredits?: boolean
}

const CLAUSES: Clause[] = [
  { body: '本机器人为个人开发项目，仅用于技术演示与娱乐用途，不代表任何官方立场！' },
  { body: '本机器人收集的验证码仅用于库街区的登录验证，登录时请注意验证码短信内容，以防登录地址被劫持！' },
  { body: '与机器人对话时，应了解机器人需要读取和收集对话上下文以进行回应！' },
  { body: '机器人回复内容均由大模型智能体生成，不代表作者立场。根据搜索结果，智能体可能发送互联网链接，请自行判断链接的安全性！' },
  { body: '本机器人参考的开源插件均已列出，其余功能为私有实现。', linkCredits: true },
  {
    lead: 'AI 生成内容仅供参考：',
    body: '本机器人生成的文本、图片或其他内容基于模型推断，可能存在不准确、片面或过时的信息。用户应对内容的真实性自行判断并承担相应后果。',
  },
  {
    lead: '资源与著作权说明：',
    body: '本机器人页面中展示或引用的游戏人物形象、插图、素材、人设、商标等视觉与文字资源，若来自第三方（例如游戏公司、官方素材库或其他创作者），其著作权和相关权利归原始权利人所有。本页面仅为展示、说明或集成用途，未对这些第三方资源取得独占性权利或进行商业授权。如需商业使用相关素材，请与原权利人联系并获取正式授权。',
  },
  {
    lead: '法律与合规责任：',
    body: '严禁利用本机器人制作、传播或协助违法违规内容（包括但不限于诈骗、煽动暴力、涉政敏感、色情、赌博等）。若因用户违反法律法规导致的任何法律责任、经济损失或其他后果，责任由用户自行承担；我们有权在必要时暂停或终止该用户的服务并不予退款。',
  },
  {
    lead: '第三方服务与链接：',
    body: '本机器人可能集成或引用第三方模型、插件及外部链接。对于第三方提供内容的准确性、可用性或安全性，我们不作保证；因此产生的任何问题或损失应由第三方或使用方承担。',
  },
  {
    lead: '隐私与数据处理：',
    body: '为提供与改善服务，我们可能在合理范围内收集和存储对话记录、使用日志及非敏感性元数据。请勿在对话或上传内容中提供敏感个人信息（例如身份证号、银行卡号、账号密码等）。如需删除相关数据或了解更多隐私事宜，请通过页面联系方式与管理员联系。',
  },
  {
    lead: '服务变更与免责：',
    body: '我们保留在法律允许范围内调整、暂停或终止全部或部分服务的权利。对于因不可抗力、网络故障、第三方服务中断或维护等原因导致的服务中断、数据丢失或其他损失，我们在法律允许的范围内免责。',
  },
  {
    lead: '争议与联系：',
    body: '如对免责声明内容或服务使用有疑问，请通过页面提供的联系方式与我们沟通。我们将尽力解释并处理相关问题。',
  },
]

export function Policy({ onOpenCredits }: PolicyProps) {
  return (
    <section id="policy" className="relative py-[var(--section-pad)]">
      <div className="shell grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-14">
        {/* Left sticky: Service rules */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28" data-reveal>
            <p className="section-kicker">
              <FourPointStar size={10} />
              联合公约
            </p>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-5">
              <h2 className="font-serif text-4xl font-bold leading-tight text-pearl sm:text-5xl">服务条例</h2>
              <span className="font-latin-italic text-2xl text-gold">Charter</span>
            </div>

            <ol className="mt-10 divide-y divide-white/[0.07] border-y border-[rgba(197,174,121,0.2)]">
              {SERVICE_RULES.map((rule, i) => (
                <li key={rule} className="flex items-baseline gap-5 py-5">
                  <span className="font-num text-2xl leading-none text-gold">0{i + 1}</span>
                  <p className="text-[15px] font-medium leading-relaxed text-pearl">{rule}</p>
                </li>
              ))}
            </ol>

            <div className="mt-7 flex flex-col items-start gap-3">
              <a href="#disclaimer" className="inline-flex min-h-[44px] items-center gap-2 text-sm text-gold transition-colors hover:text-gold-bright">
                阅读完整免责声明（12 项条款）
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
              <a href="#contact" className="inline-flex min-h-[44px] items-center gap-2 text-sm text-stone transition-colors hover:text-gold">
                前往联系与入群方式
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Disclaimer codex */}
        <article id="disclaimer" className="border-t border-[rgba(197,174,121,0.28)] pt-8 lg:col-span-8" aria-labelledby="disclaimer-heading" data-reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="disclaimer-heading" className="font-serif text-3xl font-bold text-pearl sm:text-4xl">免责声明</h2>
            <span className="font-latin-italic text-2xl text-gold">Disclaimer</span>
          </div>

          <p className="mt-5 max-w-[70ch] text-sm leading-[1.85] text-stone sm:text-[15px]">
            本机器人为基于第三方模型与开源插件构建的娱乐型 AI 助手，旨在为用户提供便捷的对话与辅助功能。使用本机器人前，请务必阅读并理解以下免责声明条款：
          </p>

          <ol className="mt-7 divide-y divide-white/[0.06] border-y border-white/[0.08]">
            {CLAUSES.map((c, i) => (
              <li key={i} className="grid grid-cols-[44px_1fr] gap-3 py-4 sm:grid-cols-[52px_1fr] sm:gap-4 sm:py-5">
                <span className="font-num text-xl leading-relaxed text-gold">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-sm leading-[1.85] text-stone sm:text-[15px]">
                  {c.lead && <strong className="font-medium text-pearl">{c.lead}</strong>}
                  {c.linkCredits ? (
                    <>
                      本机器人参考的
                      <button
                        type="button"
                        onClick={onOpenCredits}
                        className="mx-0.5 text-gold underline decoration-[rgba(197,174,121,0.55)] underline-offset-4 transition-colors hover:text-gold-bright"
                      >
                        开源插件均已列出
                      </button>
                      ，其余功能为私有实现。
                    </>
                  ) : (
                    c.body
                  )}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 sm:p-6">
            <p className="text-xs leading-relaxed text-stone sm:text-[13px]">
              <strong className="font-medium text-pearl">关于素材使用的温馨提示：</strong>
              若您认为本页面或项目展示的某些素材存在版权问题或需要下架、署名修正等，请通过
              <a href="#contact" className="mx-0.5 text-gold underline underline-offset-4 hover:text-gold-bright">
                页面联系方式
              </a>
              告知我们，我们会在核实后及时处理或移除相关内容。
            </p>
            <p className="mt-3 text-sm font-medium text-pearl">使用本机器人即视为您已阅读并接受上述免责声明条款。</p>
          </div>
        </article>
      </div>
    </section>
  )
}
