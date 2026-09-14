import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  Bot,
  Boxes,
  Braces,
  Database,
  FormInput,
  Globe2,
  Layers3,
  Palette,
  Server,
  ShieldCheck,
  Smartphone,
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

const pilotDatabases = [
  { name: 'SQL', descriptionKey: 'sqlDescription' },
  { name: 'NoSQL', descriptionKey: 'noSqlDescription' },
]
const architectureText = {
  nxTitle: 'NX Monorepo',
  nxDescription: 'Shared workspace for applications',
  reactTitle: 'React',
  nestTitle: 'NestJS',
  authTitle: 'Authentication and Authorization Service',
  dataTitle: 'Data Services',
  agentTitle: 'Agentic Services',
  ormTitle: 'TypeORM',
  axiosTitle: 'Axios',
  thirdPartyTitle: 'Third-party API',
  frontendCards: ['shadcn/ui', 'Zod', 'RTK Query'],
  reactNativeTitle: 'React Native',
  reactNativeDescription: 'Media and Offline',
}
const applicationCardClassName = 'flex h-20 w-20 shrink-0 justify-self-center flex-col items-center gap-1 rounded-lg border border-[#c6dcff] bg-white p-2 text-center'
const dataLayerGridStyle = { gridTemplateColumns: 'minmax(0, 3fr) minmax(0, 2fr)' }
const databaseActionCardClassName = 'flex h-20 w-24 shrink-0 justify-self-center flex-col items-center justify-center rounded-lg border border-[#c9efd2] bg-white p-2 text-center'
const serviceCardClassName = 'relative flex min-h-20 w-full flex-col items-center justify-center gap-1 rounded-lg border border-[#ddd1ff] bg-white p-2 text-center'
const architectureDescriptionClassName = 'text-[9px] leading-3 text-black/45'

export default function PilotOffer() {
  const { t } = useTranslation()
  const architectureDescription = {
    frontend: t('pricing.pilot.architecture.frontend'),
    designSystem: t('pricing.pilot.architecture.designSystem'),
    forms: t('pricing.pilot.architecture.forms'),
    dataFetching: t('pricing.pilot.architecture.dataFetching'),
    backend: t('pricing.pilot.architecture.backend'),
    databaseLayer: t('pricing.pilot.architecture.databaseLayer'),
    externalHttp: t('pricing.pilot.architecture.externalHttp'),
    nx: t('pricing.pilot.architecture.nxDescription'),
    auth: t('pricing.pilot.architecture.authDescription'),
    data: t('pricing.pilot.architecture.dataDescription'),
    agent: t('pricing.pilot.architecture.agentDescription'),
    thirdParty: t('pricing.pilot.architecture.thirdPartyDescription'),
    sql: t('pricing.pilot.architecture.sqlDescription'),
    noSql: t('pricing.pilot.architecture.noSqlDescription'),
  }

  return (
    <section id="pilot" className="bg-[var(--color-page-background)] px-6 py-5">
      <div className="mx-auto max-w-6xl overflow-hidden border border-[var(--color-primary-border)] bg-[var(--color-primary-light)] shadow-[var(--shadow-card)] soft-reveal">
        <div className="grid lg:grid-cols-2">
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

            <div className="mt-7 flex flex-col flex-wrap gap-4 border-t border-[var(--color-primary-border)] pt-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-[30px] font-semibold tracking-[-0.05em] text-[var(--color-ink)]">
                  R$ 4.900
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

          <div className="flex min-w-0 items-center overflow-x-auto bg-white p-5 md:p-6 lg:p-7">
              <div className="w-full min-w-[480px] rounded-lg border border-[#d9e5fb] bg-white p-4">
              <div className="flex min-h-12 items-center gap-2 pb-4 text-[var(--color-ink)]">
                <Boxes size={17} className="shrink-0" />
                <div>
                  <div className="text-[12px] font-semibold">{architectureText.nxTitle}</div>
                  <div className={architectureDescriptionClassName}>{architectureDescription.nx}</div>
                </div>
              </div>

              <div className="rounded-xl border border-[#c6dcff] bg-[#eff6ff] p-3 shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-2 text-[#2867c7]">
                  <Braces size={17} />
                  <div>
                    <div className="text-[12px] font-semibold">{architectureText.reactTitle}</div>
                    <div className={architectureDescriptionClassName}>{architectureDescription.frontend}</div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-4 gap-3">
                  <div className={applicationCardClassName}>
                    <Palette size={15} className="shrink-0 text-[#2867c7]" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold text-[var(--color-ink)]">{architectureText.frontendCards[0]}</div>
                      <div className={architectureDescriptionClassName}>{architectureDescription.designSystem}</div>
                    </div>
                  </div>

                  <div className={applicationCardClassName}>
                    <FormInput size={15} className="shrink-0 text-[#2867c7]" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold text-[var(--color-ink)]">{architectureText.frontendCards[1]}</div>
                      <div className={architectureDescriptionClassName}>{architectureDescription.forms}</div>
                    </div>
                  </div>

                  <div className={applicationCardClassName}>
                    <Layers3 size={15} className="shrink-0 text-[#2867c7]" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold text-[var(--color-ink)]">{architectureText.frontendCards[2]}</div>
                      <div className={architectureDescriptionClassName}>{architectureDescription.dataFetching}</div>
                    </div>
                  </div>

                  <div className={applicationCardClassName}>
                    <Smartphone size={15} className="shrink-0 text-[#2867c7]" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold text-[var(--color-ink)]">{architectureText.reactNativeTitle}</div>
                      <div className={architectureDescriptionClassName}>{architectureText.reactNativeDescription}</div>
                    </div>
                  </div>


                </div>
              </div>

              <div className="flex justify-center py-4 text-black/30" aria-label="React → NestJS">
                <ArrowDown size={22} />
              </div>

              <div className="rounded-xl border border-[#ddd1ff] bg-[#faf8ff] p-3 shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-2 text-[#6842b8]">
                  <Server size={17} />
                  <div>
                    <div className="text-[12px] font-semibold">{architectureText.nestTitle}</div>
                    <div className={architectureDescriptionClassName}>{architectureDescription.backend}</div>
                  </div>
                </div>

                <div className="mt-3 rounded-lg border border-[#ddd1ff] bg-white p-3">
                  <div className="flex items-center gap-2 text-[var(--color-ink)]">
                    <ShieldCheck size={14} className="shrink-0 text-[#6842b8]" />
                    <div>
                      <div className="text-[12px] font-semibold leading-tight text-[var(--color-ink)]">
                        {architectureText.authTitle}
                      </div>
                      <div className={architectureDescriptionClassName}>{architectureDescription.auth}</div>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
                  <div className="relative mb-2 mr-2">
                    <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-lg border border-[#cfc0f4] bg-[#f1ecff]" />
                    <div aria-hidden="true" className="absolute inset-0 translate-x-1 translate-y-1 rounded-lg border border-[#d7c9f8] bg-[#f7f3ff]" />
                    <div className={serviceCardClassName}>
                      <Database size={14} className="shrink-0 text-[#6842b8]" />
                      <div className="flex flex-col items-center text-center">
                        <div className="text-[10px] font-semibold leading-tight text-[var(--color-ink)]">{architectureText.dataTitle}</div>
                        <div className={architectureDescriptionClassName}>{architectureDescription.data}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center text-black/35" aria-label={t('pricing.pilot.architecture.directConnection')}>
                    <ArrowLeftRight size={18} />
                  </div>

                  <div className="relative mb-2 mr-2">
                    <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-lg border border-[#cfc0f4] bg-[#f1ecff]" />
                    <div aria-hidden="true" className="absolute inset-0 translate-x-1 translate-y-1 rounded-lg border border-[#d7c9f8] bg-[#f7f3ff]" />
                    <div className={serviceCardClassName}>
                      <Bot size={14} className="shrink-0 text-[#6842b8]" />
                      <div className="flex flex-col items-center text-center">
                        <div className="text-[10px] font-semibold leading-tight text-[var(--color-ink)]">{architectureText.agentTitle}</div>
                        <div className={architectureDescriptionClassName}>{architectureDescription.agent}</div>
                      </div>
                    </div>
                  </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 py-4 text-black/30" style={dataLayerGridStyle} aria-hidden="true">
                <ArrowDown size={22} className="mx-auto" />
                <ArrowDown size={22} className="mx-auto" />
              </div>

              <div className="grid gap-3" style={dataLayerGridStyle}>
              <div className="rounded-xl border border-[#c9efd2] bg-[#f4fff7] p-3 shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-2 text-[#2e8a47]">
                  <Database size={17} />
                  <div>
                    <div className="text-[12px] font-semibold">{architectureText.ormTitle}</div>
                    <div className={architectureDescriptionClassName}>{architectureDescription.databaseLayer}</div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-1">
                  {pilotDatabases.map(({ name, descriptionKey }) => (
                    <div key={name} className={databaseActionCardClassName}>
                      <Database size={13} className="mx-auto text-[#2e8a47]" />
                      <div className="mt-1 max-w-full break-words text-[10px] font-semibold leading-tight text-[var(--color-ink)]">{name}</div>
                      <div className={architectureDescriptionClassName}>{architectureDescription[descriptionKey === 'sqlDescription' ? 'sql' : 'noSql']}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#c9efd2] bg-[#f4fff7] p-3 shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-2 text-[#2e8a47]">
                  <Globe2 size={17} />
                  <div>
                    <div className="text-[12px] font-semibold">{architectureText.axiosTitle}</div>
                    <div className={architectureDescriptionClassName}>{architectureDescription.externalHttp}</div>
                  </div>
                </div>
                <div className="mt-3 flex justify-center">
                    <div className={databaseActionCardClassName}>
                    <Globe2 size={13} className="text-[#2e8a47]" />
                    <div className="mt-1 max-w-full break-words text-[10px] font-semibold leading-tight text-[var(--color-ink)]">{architectureText.thirdPartyTitle}</div>
                    <div className={architectureDescriptionClassName}>{architectureDescription.thirdParty}</div>
                  </div>
                </div>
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
