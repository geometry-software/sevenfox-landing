import {
  ArrowRight,
  CalendarDays,
  FileSpreadsheet,
  FolderOpen,
  Mail,
  MessageCircle,
  Zap,
} from 'lucide-react'
import { useId } from 'react'
import { useTranslation } from 'react-i18next'

const featureKeys = [
  'backend',
  'cloud',
  'appsScript',
  'whatsapp',
  'sheets',
]

export default function SmallBusinessCrm() {
  const { t } = useTranslation()
  const arrowId = useId()
  const integrations = [
    { name: 'WhatsApp', icon: <MessageCircle size={20} />, color: 'border-[#bce9ca] bg-[#effff4] text-[#187a35]' },
    { name: 'Gmail', icon: <Mail size={20} />, color: 'border-[#ffd0cb] bg-[#fff3f1] text-[#c23b2f]' },
    { name: 'Sheets / Excel', icon: <FileSpreadsheet size={20} />, color: 'border-[#bce9ca] bg-[#effff4] text-[#187a35]' },
    { name: 'Google Calendar', icon: <CalendarDays size={20} />, color: 'border-[#c6dcff] bg-[#f2f7ff] text-[#2867c7]' },
    { name: 'Drive', icon: <FolderOpen size={20} />, color: 'border-[#b8d4ff] bg-[#edf5ff] text-[#1769c2]' },
  ].map((integration, index) => {
    const angle = (-90 + index * 72) * Math.PI / 180
    return { ...integration, x: Math.cos(angle), y: Math.sin(angle) }
  })

  return (
    <div className="mx-auto mt-8 max-w-6xl overflow-hidden border border-[#dbe8dd] bg-[#fbfdfb] shadow-[var(--shadow-card)] soft-reveal">
        <div className="grid lg:grid-cols-2">
          <div className="border-b border-[#dbe8dd] p-8 md:p-12 lg:border-b-0 lg:border-r lg:p-16">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-black/40">
              {t('lightCrm.eyebrow')}
            </div>

            <h2 className="mt-6 max-w-2xl text-[30px] font-semibold leading-[1] tracking-[-0.045em] text-[var(--color-ink)] md:text-[40px]">
              {t('lightCrm.title')}
            </h2>

            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[var(--color-muted)]">
              {t('lightCrm.description1')}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {featureKeys.map((key) => (
                <span key={key} className="border border-black/10 bg-white/80 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
                  {t(`lightCrm.features.${key}`)}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-col flex-wrap gap-4 border-t border-black/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-[30px] font-semibold tracking-[-0.05em] text-[var(--color-ink)]">
                  R$ 1.900
                </div>
                <div className="mt-1 text-[13px] text-[var(--color-muted)]">
                  {t('lightCrm.timeline')}
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex min-h-14 items-center justify-center gap-2 border-2 border-[var(--color-border-strong)] bg-transparent px-8 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-ink)] transition-all hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
              >
                {t('lightCrm.cta')}
                <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <div className="flex items-center bg-white p-5 md:p-6 lg:p-7">
            <div className="relative z-10 w-full border border-[#dbe8dd] bg-white p-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.12em] text-black/40">
                  {t('lightCrm.flow.environment')}
                </div>
              </div>

              <div className="relative mx-auto mt-5 aspect-square w-full max-w-[440px]">
                <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
                  <defs>
                    <marker id={arrowId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M1 1L9 5L1 9" fill="none" stroke="#94a398" strokeWidth="1.5" />
                    </marker>
                  </defs>
                  <circle cx="200" cy="200" r="145" fill="none" stroke="#dbe8dd" strokeDasharray="3 6" />
                  {integrations.map(({ name, x, y }) => (
                    <line key={name} x1={200 + x * 98} y1={200 + y * 98} x2={200 + x * 73} y2={200 + y * 73} stroke="#94a398" strokeWidth="1.5" markerEnd={`url(#${arrowId})`} />
                  ))}
                </svg>
                {integrations.map(({ name, icon, color, x, y }) => (
                  <div
                    key={name}
                    aria-label={`${name} → Google Apps Script`}
                    style={{ left: `${50 + x * 36.25}%`, top: `${50 + y * 36.25}%` }}
                    className={`absolute flex aspect-square w-[20%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-full border p-2 text-center shadow-[var(--shadow-soft)] ${color}`}
                  >
                    <span className="shrink-0">{icon}</span>
                    <span className="text-[9px] font-semibold leading-tight sm:text-[11px]">{name}</span>
                  </div>
                ))}
                <div className="absolute left-1/2 top-1/2 flex aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-2 rounded-full border border-[#ffe3a5] bg-[#fff9e8] p-3 text-center text-[#8a6100] shadow-[var(--shadow-soft)]">
                  <Zap size={24} className="shrink-0" />
                  <div className="flex flex-col text-[11px] font-semibold leading-tight sm:text-[14px]">
                    <span>Google Apps</span>
                    <span>Script</span>
                  </div>
                </div>
              </div>
              <p className="mx-auto mt-2 max-w-sm text-center text-[11px] leading-relaxed text-[#8a6100]/70">{t('lightCrm.flow.automation')}</p>

            </div>
          </div>
        </div>
    </div>
  )
}
