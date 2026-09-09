import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const contactItems = [
  {
    key: 'email',
    icon: Mail,
    href: 'mailto:hellogeometrysoftware@gmail.com',
    value: 'hellogeometrysoftware@gmail.com',
  },
  {
    key: 'address',
    icon: MapPin,
    href: 'https://www.google.com/maps/search/?api=1&query=Av.+Hercílio+Luz,+639+-+11+Andar,+Centro,+Florianópolis',
    value: 'Coworking XYZ, Av. Hercílio Luz, 639, Florianópolis - SC, Brasil',
  },
  {
    key: 'whatsapp',
    icon: MessageCircle,
    href: 'https://wa.me/5548991081987',
    value: '+55 48 99108-1987',
  },
]

export default function Contact() {
  const { t } = useTranslation()

  return (
    <section id="contact" className="overflow-x-hidden bg-[var(--color-page-background)] px-6 pt-5 pb-0">
      <div className="max-w-6xl mx-auto overflow-hidden border border-[var(--color-border)] bg-white soft-reveal">
        <div className="grid lg:grid-cols-[58fr_42fr]">

          <div className="min-w-0 border-b border-[var(--color-border)] p-8 fade-up md:p-12 lg:border-b-0 lg:border-r lg:p-16">
            <div className="text-[11px] uppercase tracking-[0.22em] text-black/40">
              {t('contact.eyebrow')}
            </div>

            <h2 className="mt-6 text-[32px] leading-[0.98] tracking-[-0.055em] text-[var(--color-ink)] font-semibold md:text-[52px]">
              {t('contact.title')}
            </h2>

            <div className="mt-10 space-y-4">
              {contactItems.map(({ key, icon: Icon, href, value }) => (
                <a
                  key={key}
                  href={href}
                  target={key === 'email' ? undefined : '_blank'}
                  rel={key === 'email' ? undefined : 'noreferrer'}
                  className="block overflow-hidden border border-[var(--color-border)] p-4 transition-colors hover:bg-[var(--color-primary-light)]"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="mt-1 flex h-10 w-10 min-w-10 items-center justify-center border border-[var(--color-primary-border)] bg-white text-[var(--color-primary)] shadow-[var(--shadow-soft)]">
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="text-[12px] uppercase leading-5 tracking-[0.16em] text-black/40">
                        {t(`contact.info.${key}Title`)}
                      </div>

                      <div
                        className={`mt-1 text-[16px] leading-6 text-[var(--color-ink)] ${key === 'email' ? 'break-all' : 'break-words'
                          }`}
                      >
                        {value}
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="relative min-h-[340px] min-w-0 lg:min-h-0">

            <div className="absolute inset-0 p-8 md:p-10 lg:p-12">
              <iframe
                title="Geometry location"
                src="https://www.google.com/maps?q=Av.+Hercílio+Luz,+639+-+11+Andar,+Centro,+Florianópolis&z=16&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
