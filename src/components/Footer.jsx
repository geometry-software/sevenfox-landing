import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-[var(--color-page-background)] px-5 py-10 md:p-10">
      <div className="max-w-6xl mx-auto border border-[var(--color-border)] bg-white soft-reveal">
        <div className="grid gap-8 px-6 py-8 text-center md:px-12 md:py-12 lg:grid-cols-[0.7fr_1.3fr] lg:px-16 lg:py-16 lg:text-left">
          <div className="flex items-center justify-center lg:justify-start">
            <div className="logo">
              <span>Geometry</span>
            </div>
          </div>

          <div className="w-full space-y-5 text-[15px] leading-8 text-[var(--color-muted)] [text-align:justify]">
            <p>{t('footer.description')}</p>
            <p>{t('footer.serviceLimitations')}</p>
          </div>
        </div>

        <div className="border-t border-[var(--color-border)] px-8 py-5 text-center text-[12px] uppercase tracking-[0.16em] text-black/40 md:px-12 lg:px-16">
          © 2025 www.Geometry.Software
        </div>
      </div>
    </footer>
  )
}
