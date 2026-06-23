import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Experience() {
  const { t } = useTranslation()
  const items = t('experience.items', { returnObjects: true }) as Array<{
    company: string
    role: string
    period: string
    description: string
    tech: string[]
  }>

  return (
    <section id="experience" className="section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
        >
          <div className="section-label">{t('experience.label')}</div>
          <h2 className="section-title">{t('experience.title')}</h2>
        </motion.div>

        <div className="relative mt-16">
          <div className="absolute left-[27px] md:left-[31px] top-0 bottom-0 w-px bg-gradient-to-b from-neon-cyan/30 via-neon-purple/20 to-transparent" />

          <div>
            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const }}
                className="relative pl-22 md:pl-26"
                style={{ marginBottom: index < items.length - 1 ? '80px' : '0' }}
              >
                <div className="absolute left-[22px] md:left-[26px] top-10 w-3 h-3 rounded-full bg-neon-cyan shadow-[0_0_16px_rgba(0,229,255,0.5)] z-10" />

                <div className="glass-card">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{item.role}</h3>
                      <p className="text-neon-purple font-medium text-lg">{item.company}</p>
                    </div>
                    <span className="inline-flex items-center px-5 py-2.5 rounded-xl glass text-sm font-mono text-white/30 self-start">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-white/50 text-base leading-[1.9] mb-10">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-3.5">
                    {item.tech.map((tech) => (
                      <span key={tech} className="tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center"
          style={{ marginTop: '160px' }}
        >
          <Link to="/skills" className="btn-ghost">
            下一项 →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
