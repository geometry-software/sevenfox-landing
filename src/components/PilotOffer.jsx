import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  Braces,
  Database,
  FormInput,
  Layers3,
  Palette,
  Server,
  ShieldCheck,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import SmallBusinessCrm from './LightCrm'

const pilotHighlights = [
  'uiux',
  'frontend',
  'backend',
  'database',
  'validation',
  'performance',
  'integrations',
  'aiAgent',
]

const pilotDatabases = ['PostgreSQL', 'MySQL', 'MongoDB']

export default function PilotOffer() {
  const { t } = useTranslation()

  return (
    <section id="pilot" className="bg-[var(--color-page-background)] px-6 py-5">
      <div className="mx-auto max-w-6xl overflow-hidden border border-[var(--color-primary-border)] bg-[var(--color-primary-light)] shadow-[var(--shadow-card)] soft-reveal">
        <div className="grid lg:grid-cols-[1.25fr_1fr]">
          <div className="border-b border-[var(--color-primary-border)] p-8 md:p-12 lg:border-b-0 lg:border-r lg:p-16">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-black/40">
              {t('pricing.pilot.eyebrow')}
            </div>

            <h2 className="mt-6 max-w-2xl text-[30px] font-semibold leading-[1] tracking-[-0.045em] text-[var(--color-ink)] md:text-[40px]">
              {t('pricing.pilot.title')}
            </h2>

            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[var(--color-muted)]">
              {t('pricing.pilot.description')}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {pilotHighlights.map((key) => (
                <span key={key} className="border border-[var(--color-primary-border)] bg-white/70 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
                  {t(`pricing.pilot.highlights.${key}`)}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-4 border-t border-[var(--color-primary-border)] pt-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-[30px] font-semibold tracking-[-0.05em] text-[var(--color-ink)]">
                  R$ 2.900
                </div>
                <div className="mt-1 text-[13px] text-[var(--color-muted)]">
                  {t('pricing.pilot.timeline')}
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex min-h-14 items-center justify-center gap-2 border-2 border-[var(--color-border-strong)] bg-transparent px-8 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-ink)] transition-all hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
              >
                {t('pricing.pilot.cta')}
                <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <div className="flex items-center bg-white p-5 md:p-6 lg:p-7">
            <div className="w-full border border-[#d9e5fb] bg-white p-3">
              <div className="pb-3">
                <div className="text-[10px] uppercase tracking-[0.12em] text-black/40">Nx monorepo</div>
              </div>

              <div className="mt-3 rounded-xl border border-[#c6dcff] bg-white p-3 shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-2 text-[#2867c7]">
                  <Braces size={17} />
                  <div>
                    <div className="text-[12px] font-semibold">React</div>
                    <div className="text-[10px] text-[#2867c7]/70">{t('pricing.pilot.architecture.frontend')}</div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="flex min-w-0 flex-col items-center gap-1 rounded-lg border border-[#c6dcff] bg-white p-2 text-center text-[10px] font-medium text-[var(--color-muted)]">
                    <Palette size={15} className="shrink-0 text-[#2867c7]" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold text-[var(--color-ink)]">shadcn/ui</div>
                      <div className="text-[9px] text-[var(--color-muted)]">{t('pricing.pilot.architecture.designSystem')}</div>
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-col items-center gap-1 rounded-lg border border-[#c6dcff] bg-white p-2 text-center text-[10px] font-medium text-[var(--color-muted)]">
                    <FormInput size={15} className="shrink-0 text-[#2867c7]" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold text-[var(--color-ink)]">Zod</div>
                      <div className="text-[9px] text-[var(--color-muted)]">{t('pricing.pilot.architecture.forms')}</div>
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-col items-center gap-1 rounded-lg border border-[#c6dcff] bg-white p-2 text-center">
                    <Layers3 size={15} className="shrink-0 text-[#2867c7]" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold text-[var(--color-ink)]">RTK Query</div>
                      <div className="text-[9px] text-[var(--color-muted)]">{t('pricing.pilot.architecture.dataFetching')}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center py-2 text-black/20">
                <ArrowDown size={16} />
              </div>

              <div className="rounded-xl border border-[#ddd1ff] bg-[#faf8ff] p-3 shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-2 text-[#6842b8]">
                  <Server size={17} />
                  <div>
                    <div className="text-[12px] font-semibold">NestJS</div>
                    <div className="text-[10px] text-[#6842b8]/70">{t('pricing.pilot.architecture.backend')}</div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-1.5">
                  <div className="relative mb-2 mr-2">
                    <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-lg border border-[#cfc0f4] bg-[#f1ecff]" />
                    <div aria-hidden="true" className="absolute inset-0 translate-x-1 translate-y-1 rounded-lg border border-[#d7c9f8] bg-[#f7f3ff]" />
                    <div className="relative rounded-lg border border-[#ddd1ff] bg-white p-2 text-center">
                      <Database size={14} className="mx-auto text-[#6842b8]" />
                      <div className="mt-1 text-[9px] font-semibold leading-tight text-[var(--color-ink)]">
                        {t('pricing.pilot.architecture.dataService')}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center text-black/35" aria-label={t('pricing.pilot.architecture.directConnection')}>
                    <ArrowLeftRight size={18} />
                  </div>

                  <div className="rounded-lg border border-[#ddd1ff] bg-white p-2 text-center">
                    <ShieldCheck size={14} className="mx-auto text-[#6842b8]" />
                    <div className="mt-1 text-[9px] font-semibold leading-tight text-[var(--color-ink)]">
                      {t('pricing.pilot.architecture.authService')}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center py-2 text-black/20">
                <ArrowDown size={16} />
              </div>

              <div className="rounded-xl border border-[#bce9ca] bg-[#effff4] p-3 shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-3 text-[#187a35]">
                  <Database size={17} />
                  <div>
                    <div className="text-[12px] font-semibold">TypeORM</div>
                    <div className="mt-0.5 text-[10px] text-[#187a35]/70">{t('pricing.pilot.architecture.databaseLayer')}</div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {pilotDatabases.map((database) => (
                    <div key={database} className="rounded-lg border border-[#bce9ca] bg-white p-2 text-center">
                      <Database size={13} className="mx-auto text-[#187a35]" />
                      <div className="mt-1 text-[9px] font-semibold leading-tight text-[var(--color-ink)]">
                        {database}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SmallBusinessCrm />
    </section>
  )
}
