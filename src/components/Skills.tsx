import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const gradients = [
  'from-[#00e5ff] to-[#304ffe]',
  'from-[#304ffe] to-[#7c4dff]',
  'from-[#7c4dff] to-[#ff4081]',
]

export default function Skills() {
  const { t } = useTranslation()
  const categories = t('skills.categories', { returnObjects: true }) as Array<{
    name: string
    items: string[]
  }>

  return (
    <section id="skills" className="section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
        >
          <div className="section-label">{t('skills.label')}</div>
          <h2 className="section-title">{t('skills.title')}</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 mt-16" style={{ gap: '80px' }}>
          {categories.map((cat, ci) => {
            const g = gradients[ci % gradients.length]
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: ci * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const }}
                className="glass-card relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${g}`} />

                <div className="flex items-center gap-5 mb-12">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${g} flex items-center justify-center`}>
                    <span className="text-[#050a18] font-bold text-sm font-mono">
                      {String(ci + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{cat.name}</h3>
                </div>

                <div className="space-y-6">
                  {cat.items.map((skill, si) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: si * 0.04 }}
                      className="flex items-center gap-4 group"
                    >
                      <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${g} opacity-40 group-hover:opacity-100 transition-opacity`} />
                      <span className="text-white/50 group-hover:text-white transition-colors text-base">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center"
          style={{ marginTop: '160px' }}
        >
          <Link to="/projects" className="btn-ghost">
            下一项 →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
