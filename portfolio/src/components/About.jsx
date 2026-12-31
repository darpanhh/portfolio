import { useEffect, useRef } from 'react'
import './About.css'
import profilePhoto from '../assets/profile.jpeg'

const facts = [
    { icon: 'EDU', label: 'Education', value: 'BCT, IOE Pulchowk' },
    { icon: 'AWS', label: 'Certification', value: 'Solutions Architect' },
    { icon: 'AI', label: 'Focus', value: 'AI/ML & Full Stack' },
    { icon: 'LOC', label: 'Location', value: 'Surkhet, Nepal' },
]

export default function About() {
    const ref = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) entry.target.classList.add('visible')
                })
            },
            { threshold: 0.15 }
        )
        ref.current?.querySelectorAll('.fade-up').forEach((element) => observer.observe(element))
        return () => observer.disconnect()
    }, [])

    return (
        <section id="about" className="about" ref={ref}>
            <div className="container">
                <div className="section-line fade-up" />
                <h2 className="section-title fade-up">About me</h2>
                <p className="section-subtitle fade-up">Building thoughtful software from data, models, and well-crafted interfaces.</p>

                <div className="about-grid">
                    <div className="about-avatar-wrap fade-up delay-1">
                        <div className="avatar-bg-ring" />
                        <div className="avatar-card">
                            <img src={profilePhoto} alt="Darpan Giri" className="avatar-photo" />
                            <div className="avatar-glow" />
                        </div>
                        <div className="avatar-tag"><span>AWS certified</span></div>
                    </div>

                    <div className="about-text">
                        <h3 className="about-greeting fade-up delay-1">Hello! I&apos;m <span>Darpan Giri</span></h3>
                        <p className="about-bio fade-up delay-2">
                            I&apos;m a full stack developer who enjoys building <strong>AI-powered products end to end</strong>—from training a model to deploying the API and interface that make it useful.
                        </p>
                        <p className="about-bio fade-up delay-3">
                            I&apos;m studying <strong>Computer Technology at IOE Pulchowk Campus</strong> (2024–2028), with a particular interest in machine learning, data science, cloud, and backend systems.
                        </p>

                        <div className="facts-grid fade-up delay-4">
                            {facts.map((fact) => (
                                <div className="fact-item" key={fact.label}>
                                    <span className="fact-icon">{fact.icon}</span>
                                    <div>
                                        <div className="fact-label">{fact.label}</div>
                                        <div className="fact-value">{fact.value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="about-details fade-up delay-5">
                            <p><strong>Coursework:</strong> Data Structures &amp; Algorithms, DBMS, Probability &amp; Statistics, and Operating Systems.</p>
                            <p><strong>Highlights:</strong> Frontend Lead at LOCUS Open Source Team (LOST) 2027, Hack-A-Week LOCUS 2026 finalist, and Software Fellowship Program 2026 mentor.</p>
                            <div className="credential-list" aria-label="Additional certifications">
                                <span>Machine Learning &amp; Deep Learning Specialization · Coursera</span>
                                <span>Data Science, ML, DL &amp; NLP Bootcamp · Udemy</span>
                            </div>
                        </div>

                        <div className="about-actions fade-up delay-5">
                            <a href="https://github.com/darpanhh" target="_blank" rel="noopener noreferrer" className="btn btn-primary">GitHub profile</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
