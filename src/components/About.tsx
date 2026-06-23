import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const stats = [
  { key: 'experience', value: '5+', icon: '⚡', gradient: 'from-[#00e5ff] to-[#304ffe]' },
  { key: 'projects', value: '30+', icon: '🚀', gradient: 'from-[#304ffe] to-[#7c4dff]' },
  { key: 'clients', value: '20+', icon: '🤝', gradient: 'from-[#7c4dff] to-[#ff4081]' },
  { key: 'commits', value: '3K+', icon: '💻', gradient: 'from-[#ff4081] to-[#00e5ff]' },
] as const

export default function About() {
  const { t } = useTranslation()

  return (
    <section id="about" className="section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
        >
          <div className="section-label">{t('about.label')}</div>
          <h2 className="section-title">{t('about.title')}</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const }}
          className="glass-card mt-14"
          style={{ marginBottom: '100px' }}
        >
          <p className="text-lg md:text-xl text-white/60 leading-[1.9]">
            {t('about.description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4" style={{ gap: '80px' }}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="glass-card text-center"
            >
              <div className="text-4xl mb-6">{stat.icon}</div>
              <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-4`}>
                {stat.value}
              </div>
              <div className="text-sm text-white/30">{t(`about.stats.${stat.key}`)}</div>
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
          <Link to="/experience" className="btn-ghost">
            下一项 →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
