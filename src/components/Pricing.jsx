import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const plans = [
  { key: 'expertise', price: '900' },
  { key: 'frontend', price: '2.900' },
  { key: 'full', price: '4.900' },
]

export default function Pricing() {
  const { t } = useTranslation()

  return (
    <section id="pricing" className="bg-[var(--color-page-background)] px-6 py-5">
      <div className="mx-auto max-w-6xl overflow-hidden border border-[var(--color-border)] bg-white shadow-[var(--shadow-card)] soft-reveal">
        <div className="border-b border-[var(--color-border)] p-8 fade-up md:p-12 lg:p-16">
          <div className="text-[11px] uppercase tracking-[0.22em] text-black/40">
            {t('pricing.eyebrow')}
          </div>
          <h2 className="mt-6 max-w-4xl text-[34px] font-semibold leading-[0.98] tracking-[-0.055em] text-[var(--color-ink)] md:text-[52px]">
            {t('pricing.title')}
          </h2>
          <p className="mt-6 max-w-3xl text-[15px] leading-8 text-[var(--color-muted)] md:text-[16px]">
            {t('pricing.description')}
          </p>
        </div>

        <div className="grid lg:grid-cols-3">
          {plans.map(({ key, price }, index) => (
            <article
              key={key}
              className={`flex min-w-0 flex-col bg-white p-8 md:p-10 ${index !== plans.length - 1 ? 'border-b border-[var(--color-border)] lg:border-b-0 lg:border-r' : ''}`}
            >
              <h3 className="pricing-heading-type min-h-[2lh] text-[34px] leading-[1.15] text-[var(--color-ink)]">
                {t(`pricing.plans.${key}.title`)}
              </h3>
              <p className="mt-4 min-h-14 text-[14px] leading-7 text-[var(--color-muted)]">
                {t(`pricing.plans.${key}.description`)}
              </p>

              <div className="mt-7 border-y border-[var(--color-border)] py-6">
                <span className="text-[12px] uppercase tracking-[0.14em] text-black/45">
                  {t('pricing.modulePrice')}
                </span>
                <div className="pricing-heading-type mt-1 text-[22px] leading-[1.15] text-[var(--color-ink)]">
                  R$ {price}
                </div>
              </div>

              <ul className="mt-7 flex-1 space-y-4">
                {t(`pricing.plans.${key}.features`, { returnObjects: true }).map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-[14px] leading-6 text-[var(--color-muted)]">
                    <Check className="mt-1 shrink-0 text-[var(--color-primary)]" size={16} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {key === 'expertise' && (
                <div className="mt-8 border-t border-[var(--color-primary-border)] pt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-primary)]">
                      {t('pricing.plans.expertise.designSystemAddon')}
                    </div>
                    <span className="pricing-heading-type shrink-0 text-[16px] leading-[1.15] text-[var(--color-ink)]">+ R$ 2.500</span>
                  </div>
                  <p className="mt-2 text-[13px] leading-5 text-[var(--color-muted)]">
                    {t('pricing.plans.expertise.designSystemAddonDescription')}
                  </p>
                </div>
              )}

              {key === 'frontend' && (
                <div className="mt-8 border-t border-[var(--color-primary-border)] pt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-primary)]">
                      {t('pricing.plans.frontend.mobileAddon')}
                    </div>
                    <span className="pricing-heading-type shrink-0 text-[16px] leading-[1.15] text-[var(--color-ink)]">+ R$ 1.500</span>
                  </div>
                  <p className="mt-2 text-[13px] leading-5 text-[var(--color-muted)]">
                    {t('pricing.plans.frontend.mobileAddonDescription')}
                  </p>
                </div>
              )}

              {key === 'full' && (
                <div className="mt-8 border-t border-[var(--color-primary-border)] pt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-primary)]">
                      {t('pricing.plans.full.productionAddon')}
                    </div>
                    <span className="pricing-heading-type shrink-0 text-[16px] leading-[1.15] text-[var(--color-ink)]">+ R$ 1.000</span>
                  </div>
                  <p className="mt-2 text-[13px] leading-5 text-[var(--color-muted)]">
                    {t('pricing.plans.full.productionAddonDescription')}
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
