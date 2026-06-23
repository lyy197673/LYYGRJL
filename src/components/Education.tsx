import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function Education() {
  const { t } = useTranslation()
  const items = t('education.items', { returnObjects: true }) as Array<{
    school: string
    degree: string
    period: string
    description: string
  }>

  return (
    <section id="education" className="section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
        >
          <div className="section-label">{t('education.label')}</div>
          <h2 className="section-title">{t('education.title')}</h2>
        </motion.div>

        <div className="mt-16">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="glass-card"
              style={{ marginBottom: index < items.length - 1 ? '64px' : '0' }}
            >
              <div className="flex items-start gap-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center flex-shrink-0">
                  <FiAward size={24} className="text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{item.school}</h3>
                      <p className="text-neon-cyan font-medium">{item.degree}</p>
                    </div>
                    <span className="inline-flex items-center px-5 py-2.5 rounded-xl glass text-sm font-mono text-white/30 self-start">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-white/50 text-base leading-[1.8]">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center"
          style={{ marginTop: '160px' }}
        >
          <Link to="/contact" className="btn-ghost">
            下一项 →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
