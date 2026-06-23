import { useState, useEffect, useRef, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'

const navItems = ['/', 'about', 'experience', 'skills', 'projects', 'education', 'contact'] as const

const navKeys: Record<string, string> = {
  '/': 'nav.home',
  about: 'nav.about',
  experience: 'nav.experience',
  skills: 'nav.skills',
  projects: 'nav.projects',
  education: 'nav.education',
  contact: 'nav.contact',
}

const MAX_DISTANCE = 50

export default function Navbar() {
  const { i18n, t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const navRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [scales, setScales] = useState<number[]>(navItems.map(() => 1))
  const [mouseX, setMouseX] = useState<number | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const mouseXPos = e.clientX
    setMouseX(mouseXPos)

    const newScales = itemRefs.current.map((ref) => {
      if (!ref) return 1
      const rect = ref.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const distance = Math.abs(mouseXPos - centerX)
      if (distance > MAX_DISTANCE) return 1
      const scale = 1 + (1 - distance / MAX_DISTANCE) * 0.35
      return scale
    })
    setScales(newScales)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setScales(navItems.map(() => 1))
    setMouseX(null)
    setHoveredIndex(null)
  }, [])

  const getItemStyle = (index: number, isActive: boolean): React.CSSProperties => {
    const scale = scales[index]
    const isNear = scale > 1
    return {
      transform: `scale(${scale}) translateY(${isNear ? -((scale - 1) / 0.35) * 3 : 0}px)`,
      transition: 'transform 0.25s cubic-bezier(0.175,0.885,0.32,1.275), color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease',
      color: isNear
        ? isActive ? '#00ffcc' : 'rgba(255,255,255,1)'
        : isActive ? '#00ffcc' : 'rgba(255,255,255,0.4)',
      background: isActive
        ? isNear ? 'rgba(0,255,204,0.15)' : 'rgba(0,255,204,0.08)'
        : isNear ? 'rgba(255,255,255,0.08)' : 'transparent',
      boxShadow: isNear
        ? isActive ? '0 8px 32px rgba(0,255,255,0.3)' : '0 8px 32px rgba(255,255,255,0.08)'
        : 'none',
    }
  }

  const getMobileLinkClass = (path: string) => {
    const isActive = location.pathname === path
    return `block px-8 py-5 transition-all text-lg ${
      isActive
        ? 'text-neon-cyan bg-neon-cyan/10'
        : 'text-white/50 hover:text-white hover:bg-white/5'
    }`
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: 'rgba(5,10,24,0.15)', backdropFilter: 'blur(20px) saturate(1.8)', WebkitBackdropFilter: 'blur(20px) saturate(1.8)', borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '20px 0' }}>
      <div className="hidden md:block relative max-md:px-[18px]" style={{ paddingLeft: '26px', paddingRight: '26px' }}>
        <Link to="/" className="absolute max-md:left-[18px] top-1/2 -translate-y-1/2 text-white font-bold text-2xl tracking-tight" style={{ left: '26px' }}>
          {'<'}
          <span className="text-neon-cyan">Dev</span>
          {' />'}
        </Link>

        <div
          ref={navRef}
          className="flex items-center justify-center gap-8"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {navItems.map((item, index) => (
            <Link
              key={item}
              ref={(el) => { itemRefs.current[index] = el }}
              to={item}
              onMouseEnter={() => setHoveredIndex(index)}
              className="px-6 py-3 text-xl font-medium rounded-2xl will-change-[transform,color,box-shadow]"
              style={getItemStyle(index, location.pathname === item)}
            >
              {t(navKeys[item])}
            </Link>
          ))}
          <button
            onClick={() => i18n.changeLanguage(i18n.language === 'zh' ? 'en' : 'zh')}
            className="ml-4 px-6 py-3 rounded-2xl glass text-xl font-medium text-white/50 hover:text-neon-cyan transition-all duration-300"
          >
            {i18n.language === 'zh' ? 'EN' : '中'}
          </button>
        </div>
      </div>

      <div className="md:hidden flex items-center justify-between" style={{ padding: '0 18px' }}>
        <Link to="/" className="text-white font-bold text-2xl tracking-tight">
          {'<'}
          <span className="text-neon-cyan">Dev</span>
          {' />'}
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-white/50"
        >
          {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden glass mt-3 rounded-3xl overflow-hidden" style={{ margin: '12px 18px 0' }}>
          {navItems.map((item) => (
            <Link
              key={item}
              to={item}
              onClick={() => setIsOpen(false)}
              className={getMobileLinkClass(item)}
            >
              {t(navKeys[item])}
            </Link>
          ))}
          <button
            onClick={() => { i18n.changeLanguage(i18n.language === 'zh' ? 'en' : 'zh'); setIsOpen(false) }}
            className="w-full text-left px-8 py-5 text-neon-cyan hover:bg-white/5 transition-all border-t border-white/5 text-lg"
          >
            {i18n.language === 'zh' ? 'English' : '中文'}
          </button>
        </div>
      )}
    </nav>
  )
}
