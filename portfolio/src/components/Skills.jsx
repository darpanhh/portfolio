import { useEffect, useRef } from 'react'
import './Skills.css'

const skillGroups = [
    { category: 'Programming Languages', icon: 'CODE', skills: [{ name: 'Python', icon: 'devicon-python-plain colored' }, { name: 'JavaScript', icon: 'devicon-javascript-plain colored' }, { name: 'SQL', icon: 'devicon-mysql-plain colored brightness-high' }, { name: 'C/C++', icon: 'devicon-cplusplus-plain colored' }] },
    { category: 'Data Science & ML', icon: 'ML', skills: [{ name: 'TensorFlow', icon: 'devicon-tensorflow-original colored' }, { name: 'scikit-learn', icon: 'fa fa-cube' }, { name: 'Pandas', icon: 'devicon-pandas-plain colored brightness-high' }, { name: 'NumPy', icon: 'devicon-numpy-plain colored' }, { name: 'Matplotlib', icon: 'devicon-matplotlib-plain colored' }, { name: 'Seaborn', icon: 'fa fa-chart-area' }, { name: 'LangChain', icon: 'fa fa-chain' }, { name: 'LangGraph', icon: 'fa fa-diagram-project' }, { name: 'LangSmith', icon: 'fa fa-flask-vial' }] },
    { category: 'Web & Backend', icon: 'WEB', skills: [{ name: 'React', icon: 'devicon-react-original colored' }, { name: 'Next.js', icon: 'devicon-nextjs-plain brightness-high' }, { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-original colored' }, { name: 'Django', icon: 'devicon-django-plain brightness-high' }, { name: 'Node.js', icon: 'devicon-nodejs-plain colored' }, { name: 'FastAPI', icon: 'devicon-python-plain colored' }] },
    { category: 'Databases, Cloud & Tools', icon: 'OPS', skills: [{ name: 'MySQL', icon: 'devicon-mysql-plain colored' }, { name: 'Postgres', icon: 'devicon-postgresql-plain colored' }, { name: 'MongoDB', icon: 'devicon-mongodb-plain colored' }, { name: 'AWS', icon: 'devicon-amazonwebservices-plain-wordmark colored' }, { name: 'Docker', icon: 'devicon-docker-plain colored' }, { name: 'Git', icon: 'devicon-git-plain colored' }, { name: 'Streamlit', icon: 'fa fa-chart-line' }] },
]

const careerHighlights = [
    {
        title: 'Education',
        items: [
            { title: 'SEE', detail: 'Shree Jana Model Secondary School, Surkhet', meta: 'GPA: 3.80' },
            { title: 'Class 11', detail: 'Eager Bridge Secondary School, Surkhet', meta: 'GPA: 3.81' },
            { title: 'Class 12', detail: 'Eager Bridge Secondary School, Surkhet', meta: 'GPA: 3.51' },
            { title: 'Bachelor of Computer Technology (BCT)', detail: 'IOE Pulchowk Campus, Tribhuvan University', meta: '2024-2028' },
        ],
    },
    {
        title: 'Certifications',
        items: [
            { title: 'AWS Certified Solutions Architect', detail: '' },
            { title: 'Machine Learning & Deep Learning Specialization', detail: 'Andrew Ng, Coursera' },
            { title: 'Complete Data Science, ML, DL & NLP Bootcamp', detail: 'Krish Naik, Udemy' },
        ],
    },
    {
        title: 'Leadership & achievements',
        items: [
            { title: 'Frontend Lead', detail: 'LOCUS Open Source Team (LOST), 2027' },
            { title: 'Finalist', detail: 'Hack-A-Week, LOCUS 2026' },
            { title: 'Mentor', detail: 'Software Fellowship Program 2026, a pre-event of LOCUS 2026' },
        ],
    },
]

export default function Skills() {
    const ref = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible') }), { threshold: 0.1 })
        ref.current?.querySelectorAll('.fade-up').forEach((element) => observer.observe(element))
        return () => observer.disconnect()
    }, [])

    return (
        <section id="skills" className="skills" ref={ref}>
            <div className="container">
                <h2 className="section-title fade-up">Skills &amp; technologies</h2>
                <p className="section-subtitle fade-up">A growing toolkit shaped by hands-on projects and relentless curiosity.</p>
                <div className="skills-grid">
                    {skillGroups.map((group, index) => (
                        <article className={`skill-group fade-up delay-${index + 1}`} key={group.category}>
                            <div className="skill-group-header"><span className="group-icon">{group.icon}</span><h3 className="group-title">{group.category}</h3></div>
                            <div className="skills-list">{group.skills.map((skill) => <div className="skill-tag" key={skill.name}><i className={skill.icon} /><span className="skill-name">{skill.name}</span></div>)}</div>
                        </article>
                    ))}
                </div>
                <div id="journey" className="career-highlights fade-up delay-5">
                    <div className="career-highlights-heading">
                        <h3 className="section-title">Journey</h3>
                    </div>
                    <div className="career-highlights-grid">
                        {careerHighlights.map((highlight, index) => (
                            <article className="career-highlight" key={highlight.title}>
                                <header className="career-highlight-heading">
                                    <span className="career-highlight-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                                    <h4>{highlight.title}</h4>
                                </header>
                                <ul className="career-highlight-list">
                                    {highlight.items.map((item) => (
                                        <li key={item.title}>
                                            <strong>{item.title}</strong>
                                            {item.detail && <span className="career-highlight-detail">{item.detail}</span>}
                                            {item.meta && <span className="career-highlight-meta">{item.meta}</span>}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
