import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="py-16 border-t border-white/5">
      <div className="section-inner text-center">
        <p className="text-[15px] text-white/25 font-mono">
          {t('footer.copyright')}
        </p>
      </div>
    </footer>
  )
}
