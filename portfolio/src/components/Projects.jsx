import { useEffect, useRef } from 'react'
import './Projects.css'

const projects = [
    { title: 'Grievance Management Module', type: 'Student complaints & review system', mark: 'GMS', desc: 'A full-stack module for students to raise, track, and resolve college complaints and appeals, with Django REST APIs and React status tracking.', tags: ['Python', 'Django', 'React.js', 'REST API'], link: 'https://github.com/darpanhh/grievance-management-module' },
    { title: 'VisionProctor', type: 'AI-based online proctoring system', mark: 'AI', desc: 'Real-time computer-vision checks for face presence, phones, multiple people, gaze, head pose, and tab switching, with evidence capture and admin review.', tags: ['Python', 'Computer Vision', 'FastAPI', 'Next.js'], link: 'https://github.com/darpanhh/minor-project' },
    { title: 'LOCUS 2027 Official Website', type: 'Open-source event website', mark: 'LOCUS', desc: 'Updated the LOCUS 2026 open-source site for the 2027 national tech event, building responsive reusable React components in a pull-request workflow.', tags: ['React.js', 'Tailwind CSS', 'Lucide React'], link: 'https://github.com/locus-ioe/locus-website-2025' },
    { title: 'Krishi Sahayogi', type: 'AI-powered agricultural platform', mark: 'AGRI', desc: 'A Hack-A-Week LOCUS 2026 project with deep-learning crop disease detection and market-price prediction to help farmers make better decisions.', tags: ['Python', 'Machine Learning', 'Deep Learning'], link: 'https://github.com/ishangautam7/KrishiSahayogi' },
    { title: 'Google Play Store Dataset EDA', type: 'Exploratory data analysis', mark: 'PLAY', desc: 'Analyzed Google Play Store data to explore app categories, ratings, installs, and other trends through data cleaning and visualization.', tags: ['Python', 'Pandas', 'Data Analysis', 'Visualization'], link: 'https://github.com/darpanhh/Google-Play-Store-Dataset-EDA' },
    { title: 'Email Spam Detection', type: 'Machine learning project', mark: 'SPAM', desc: 'Built a text classification project that analyzes email content to distinguish spam messages from legitimate email.', tags: ['Python', 'NLP', 'Machine Learning', 'Text Classification'], link: 'https://github.com/darpanhh/Email-spam-detection' },
]

export default function Projects() {
    const ref = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible') }), { threshold: 0.1 })
        ref.current?.querySelectorAll('.fade-up').forEach((element) => observer.observe(element))
        return () => observer.disconnect()
    }, [])

    return (
        <section id="projects" className="projects" ref={ref}>
            <div className="container">
                <h2 className="section-title fade-up">Projects</h2>
                <p className="section-subtitle fade-up">A growing collection of full-stack, AI/ML, data, and open-source work—built to learn by doing.</p>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <a key={project.title} href={project.link} target="_blank" rel="noopener noreferrer" className={`project-card project-${index + 1} fade-up delay-${(index % 5) + 1}`} aria-label={`View ${project.title} project`}>
                            <div className="project-preview">
                                <div className="preview-meta"><span>{String(index + 1).padStart(2, '0')}</span><span>{project.type}</span></div>
                                <div className="preview-window">
                                    <div className="preview-dots"><i /><i /><i /></div>
                                    <div className="preview-layout">
                                        <span className="preview-mark">{project.mark}</span>
                                        <div className="preview-chart"><i /><i /><i /><i /><i /></div>
                                    </div>
                                </div>
                            </div>
                            <div className="project-info">
                                <div className="project-heading"><h3 className="card-title">{project.title}</h3><svg className="card-arrow" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M17 7H7M17 7v10" /></svg></div>
                                <p className="card-desc">{project.desc}</p>
                                <div className="card-tags">{project.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}</div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}
