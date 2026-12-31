import { useState, useEffect } from 'react'
import './Navbar.css'

const navLinks = [
    { label: 'Skills', href: '#skills' },
    { label: 'Journey', href: '#journey' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
]

export default function Navbar({ theme, onToggleTheme }) {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [active, setActive] = useState('#hero')

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 16)
            let current = '#hero'
            for (const { href } of navLinks) {
                const section = document.getElementById(href.substring(1))
                if (section && section.getBoundingClientRect().top <= 130) {
                    current = href
                }
            }
            setActive(current)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const handleLinkClick = (href) => {
        setActive(href)
        setMenuOpen(false)
        document.getElementById(href.substring(1))?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-inner">
                <a href="#hero" className="nav-logo" onClick={(event) => { event.preventDefault(); handleLinkClick('#hero') }}>
                    <span className="nav-brand"><b>Darpan</b><small>Giri</small></span>
                </a>
                <nav id="primary-navigation" className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
                    {navLinks.map((link) => (
                        <button key={link.href} className={`nav-link ${active === link.href ? 'active' : ''}`} onClick={() => handleLinkClick(link.href)}>{link.label}</button>
                    ))}
                </nav>
                <button
                    className={`theme-toggle ${theme === 'dark' ? 'is-dark' : ''}`}
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                    aria-pressed={theme === 'dark'}
                    title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                >
                    <span className="theme-toggle-thumb" aria-hidden="true">
                        {theme === 'dark' ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z" />
                            </svg>
                        ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                                <circle cx="12" cy="12" r="3.5" />
                                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                            </svg>
                        )}
                    </span>
                </button>
                <button className={`hamburger ${menuOpen ? 'open' : ''}`} type="button" onClick={() => setMenuOpen(open => !open)} aria-label="Toggle navigation" aria-controls="primary-navigation" aria-expanded={menuOpen}>
                    <span /><span /><span />
                </button>
            </div>
        </header>
    )
}
