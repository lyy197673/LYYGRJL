import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full opacity-[0.07]"
          style={{ background: 'radial-gradient(circle, #00e5ff, transparent 70%)', top: '5%', left: '-15%' }}
          animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full opacity-[0.05]"
          style={{ background: 'radial-gradient(circle, #7c4dff, transparent 70%)', bottom: '10%', right: '-10%' }}
          animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass" style={{ marginBottom: '60px' }}>
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            <span className="text-[13px] font-mono text-white/40 tracking-wider uppercase">
              available for hire
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-neon-cyan font-mono text-lg"
          style={{ marginBottom: '36px' }}
        >
          {t('hero.greeting')}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-[clamp(48px,10vw,88px)] font-bold text-white leading-[1.1] tracking-[-0.03em]"
          style={{ marginBottom: '36px' }}
        >
          {t('hero.name')}
          <span className="text-neon-cyan">.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-[clamp(20px,3vw,28px)] font-light text-white/50"
          style={{ marginBottom: '36px' }}
        >
          {t('hero.title')}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-lg text-white/30 max-w-lg mx-auto leading-relaxed"
          style={{ marginBottom: '72px' }}
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
          style={{ marginBottom: '80px' }}
        >
          <Link to="/projects" className="btn-primary">{t('hero.cta')}</Link>
          <Link to="/contact" className="btn-ghost">{t('hero.contact')}</Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex items-center justify-center gap-5"
        >
          {[
            { icon: FiGithub, href: 'https://github.com' },
            { icon: FiLinkedin, href: 'https://linkedin.com' },
            { icon: FiMail, href: 'mailto:hello@example.com' },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-white/30 hover:text-neon-cyan hover:border-neon-cyan/20 transition-all duration-300 hover:-translate-y-1"
            >
              <Icon size={20} />
            </a>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <Link
          to="/about"
          className="flex flex-col items-center gap-3 text-white/20 hover:text-neon-cyan transition-colors"
        >
          <span className="text-[11px] font-mono tracking-[0.2em] uppercase">scroll</span>
          <FiArrowDown size={16} />
        </Link>
      </motion.div>
    </section>
  )
}
