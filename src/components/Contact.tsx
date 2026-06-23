import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi'

export default function Contact() {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await fetch('https://contact-form.your-worker.workers.dev', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
    setTimeout(() => setStatus('idle'), 3000)
  }

  return (
    <section id="contact" className="section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
        >
          <div className="section-label">{t('contact.label')}</div>
          <h2 className="section-title">{t('contact.title')}</h2>
          <p className="section-desc mt-4">{t('contact.description')}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const }}
          className="glass-card mt-16 max-w-2xl relative overflow-hidden"
        >
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-gradient-to-bl from-neon-cyan/8 to-transparent rounded-full blur-3xl" />

          <form onSubmit={handleSubmit} className="relative z-10 space-y-9">
            <div className="grid md:grid-cols-2 gap-9">
              <div>
                <label className="block text-sm font-medium text-white/40 mb-3">{t('contact.name')}</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="input"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/40 mb-3">{t('contact.email')}</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="input"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-white/40 mb-3">{t('contact.message')}</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={5}
                className="input resize-none"
                placeholder="Hello, I'd like to..."
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary w-full justify-center py-5 text-base disabled:opacity-50"
            >
              {status === 'sending' ? (
                <><div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />{t('contact.sending')}</>
              ) : status === 'success' ? (
                <><FiCheck size={18} />{t('contact.success')}</>
              ) : (
                <><FiSend size={18} />{t('contact.send')}</>
              )}
            </button>

            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-neon-pink text-sm"
              >
                <FiAlertCircle size={16} />
                {t('contact.error')}
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  )
}
