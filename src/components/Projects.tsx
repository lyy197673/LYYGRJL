import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function Projects() {
  const { t } = useTranslation()
  const items = t('projects.items', { returnObjects: true }) as Array<{
    name: string
    description: string
    tech: string[]
    github: string
    demo: string
  }>

  return (
    <section id="projects" className="section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
        >
          <div className="section-label">{t('projects.label')}</div>
          <h2 className="section-title">{t('projects.title')}</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 mt-16" style={{ gap: '80px' }}>
          {items.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="glass-card flex flex-col"
            >
              <div className="flex items-start justify-between mb-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-cyan/15 to-neon-blue/15 flex items-center justify-center border border-neon-cyan/10">
                  <span className="text-neon-cyan font-mono font-bold text-lg">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-2xl glass flex items-center justify-center text-white/30 hover:text-neon-cyan transition-all duration-300"
                  >
                    <FiGithub size={17} />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-2xl glass flex items-center justify-center text-white/30 hover:text-neon-purple transition-all duration-300"
                  >
                    <FiExternalLink size={17} />
                  </a>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-5">{project.name}</h3>
              <p className="text-white/40 text-[15px] leading-[1.8] mb-10 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3.5">
                {project.tech.map((tech) => (
                  <span key={tech} className="tag text-[12px] py-1.5 px-3.5">{tech}</span>
                ))}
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
          <Link to="/education" className="btn-ghost">
            下一项 →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
