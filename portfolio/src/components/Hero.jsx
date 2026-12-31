import { useRef } from 'react'
import './Hero.css'
import profilePhoto from '../assets/profile.jpeg'
import resumePdf from '../../cv.pdf'

export default function Hero() {
    const photoRef = useRef(null)
    const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

    const movePhoto = (event) => {
        if (!photoRef.current || event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const { left, top, width, height } = photoRef.current.getBoundingClientRect()
        const x = (event.clientX - left) / width - 0.5
        const y = (event.clientY - top) / height - 0.5
        photoRef.current.style.setProperty('--photo-x', `${x * 10}px`)
        photoRef.current.style.setProperty('--photo-y', `${y * 10}px`)
        photoRef.current.style.setProperty('--photo-rotate-x', `${-y * 5}deg`)
        photoRef.current.style.setProperty('--photo-rotate-y', `${x * 7}deg`)
    }

    const resetPhoto = () => {
        photoRef.current?.style.setProperty('--photo-x', '0px')
        photoRef.current?.style.setProperty('--photo-y', '0px')
        photoRef.current?.style.setProperty('--photo-rotate-x', '0deg')
        photoRef.current?.style.setProperty('--photo-rotate-y', '0deg')
    }

    return (
        <section id="hero" className="hero">
            <div className="container hero-content">
                <div className="hero-copy">
                    <p className="hero-eyebrow hero-enter hero-enter-1">Hello, I&apos;m Darpan <span aria-hidden="true">👋</span></p>
                    <h1 className="hero-title hero-enter hero-enter-2">Full Stack<br />Developer &amp; <em>AI/ML Engineer</em></h1>
                    <p className="hero-desc hero-enter hero-enter-3">I build AI-powered products end to end from training models to shipping and deploying the APIs and interfaces around them. I work across data science, machine learning, and full-stack development as an AWS Certified Solutions Architect studying Computer Engineering at IOE Pulchowk Campus.</p>
                    <div className="hero-actions hero-enter hero-enter-4">
                        <button className="btn btn-primary" onClick={() => scrollTo('projects')}>View my work</button>
                        <a className="btn btn-outline" href={resumePdf} download="Darpan-Giri-CV.pdf">Download CV</a>
                    </div>
                </div>
                <div className="hero-photo-wrap hero-enter hero-enter-photo" ref={photoRef} onPointerMove={movePhoto} onPointerLeave={resetPhoto}>
                    <div className="hero-photo-card"><img src={profilePhoto} alt="Darpan Giri" /></div>

                </div>
            </div>
        </section>
    )
}
