'use client'

import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Orbit,
  Sparkles,
  Sun,
  Moon,
} from 'lucide-react'
import type { PortfolioProfile } from '@/v0-cms.config'
import { Starfield } from '@/components/starfield'

const labels = {
  tr: {
    nav: ['Hakkımda', 'Deneyim', 'Projeler', 'Yetkinlikler'],
    contact: 'İletişim', about: 'Hakkımda', experience: 'Deneyim', projects: 'Projeler', skills: 'Teknik yetkinlikler',
    profile: 'Profil', career: 'Kariyer yolculuğu', selectedWork: 'Seçilmiş çalışmalar', tools: 'Araçlar & teknolojiler',
    education: 'Eğitim', languages: 'Diller', interests: 'Merak ettiklerim',
    intro: 'Merhaba, ben', portfolio: 'Kişisel portföy', focus: 'Odak alanlarım',
    focusItems: ['Yapay zekâ & veri', 'Makine öğrenmesi', 'Doğal dil işleme', 'Ürün geliştirme'],
    focusCaption: 'Merakla başlayan, anlamlı sistemlerle devam eden.', explore: 'Projelerimi keşfet', reachOut: 'İletişime geç',
    discover: 'Keşfet', featured: 'Öne çıkan proje', capstone: 'Bitirme projesi',
    dataCollection: 'Veri toplama · Web platformu',
    contactHeadline: <>Birlikte güzel<br />şeyler <span>üretelim.</span></>,
    contactText: 'Staj, iş veya proje fırsatları için bana ulaşabilirsiniz.',
    reply: 'Yanıt vermekten mutluluk duyarım.', backTop: 'Başa dön',
    themeLight: 'Aydınlık moda geç', themeDark: 'Karanlık moda geç', language: 'Dil seçimi',
  },
  en: {
    nav: ['About', 'Experience', 'Projects', 'Skills'],
    contact: 'Contact', about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Technical skills',
    profile: 'Profile', career: 'Career journey', selectedWork: 'Selected work', tools: 'Tools & technologies',
    education: 'Education', languages: 'Languages', interests: 'Areas of interest',
    intro: "Hello, I'm", portfolio: 'Personal portfolio', focus: 'Areas of focus',
    focusItems: ['AI & data', 'Machine learning', 'Natural language processing', 'Product development'],
    focusCaption: 'Driven by curiosity, building meaningful systems.', explore: 'Explore my projects', reachOut: 'Get in touch',
    discover: 'Discover', featured: 'Featured project', capstone: 'CAPSTONE PROJECT',
    dataCollection: 'DATA COLLECTION · WEB PLATFORM',
    contactHeadline: <>Let&apos;s build<br />something <span>great.</span></>,
    contactText: 'Feel free to reach out about internships, roles, or projects.',
    reply: 'I look forward to hearing from you.', backTop: 'Back to top',
    themeLight: 'Switch to light mode', themeDark: 'Switch to dark mode', language: 'Select language',
  },
}

function SectionTitle({ number, kicker, title }: { number: string; kicker: string; title: string }) {
  return (
    <div className="section-title">
      <span className="section-number">{number}</span>
      <div>
        <p className="eyebrow">{kicker}</p>
        <h2>{title}</h2>
      </div>
    </div>
  )
}

export function ResumePortfolio({ profile }: { profile: PortfolioProfile }) {
  const [language, setLanguage] = useState<'tr' | 'en'>('tr')
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const t = labels[language]
  const localizedProfile = language === 'en' && profile.english
    ? { ...profile, ...profile.english }
    : profile

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem('portfolio-language')
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    if (savedLanguage === 'tr' || savedLanguage === 'en') {
      setLanguage(savedLanguage)
      document.documentElement.lang = savedLanguage
    }
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme)
      document.documentElement.classList.toggle('dark', savedTheme === 'dark')
    }
  }, [])

  function changeLanguage(nextLanguage: 'tr' | 'en') {
    setLanguage(nextLanguage)
    window.localStorage.setItem('portfolio-language', nextLanguage)
    document.documentElement.lang = nextLanguage
  }

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    document.documentElement.classList.toggle('dark', nextTheme === 'dark')
    window.localStorage.setItem('portfolio-theme', nextTheme)
  }

  const featuredProject = localizedProfile.projects.find((project) => project.featured)
  const otherProjects = localizedProfile.projects.filter((project) => !project.featured)

  return (
    <main className="portfolio-shell" id="top">
      <Starfield />
      <div className="blueprint-grid" aria-hidden="true" />

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={`${localizedProfile.name} — ${t.backTop}`}>
            <span className="brand-symbol"><Orbit size={17} strokeWidth={1.6} /></span>
            <span>{localizedProfile.name}<i>.</i></span>
          </a>
          <nav className="main-nav" aria-label={language === 'tr' ? 'Ana navigasyon' : 'Main navigation'}>
            <a href="#about">{t.nav[0]}</a>
            <a href="#experience">{t.nav[1]}</a>
            <a href="#projects">{t.nav[2]}</a>
            <a href="#skills">{t.nav[3]}</a>
          </nav>
          <div className="header-actions">
            <div className="language-toggle" role="group" aria-label={t.language}>
              <button type="button" aria-pressed={language === 'tr'} onClick={() => changeLanguage('tr')}>TR</button>
              <span aria-hidden="true">/</span>
              <button type="button" aria-pressed={language === 'en'} onClick={() => changeLanguage('en')}>EN</button>
            </div>
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === 'dark' ? t.themeLight : t.themeDark} title={theme === 'dark' ? t.themeLight : t.themeDark}>
              {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </button>
            <a className="header-contact" href={`mailto:${localizedProfile.email}`}>
              <span>{t.contact}</span><ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <div className="content-wrap">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy-block">
            <div className="hero-overline"><span className="overline-line" /> {t.portfolio} <span className="overline-year">{new Date().getFullYear()}</span></div>
            <p className="hero-intro">{t.intro}</p>
            <h1 id="hero-title">{localizedProfile.name.split(' ')[0]}<br /><span>{localizedProfile.name.split(' ').slice(1).join(' ')}</span><b>.</b></h1>
            <p className="hero-role">{localizedProfile.role}</p>
            <p className="hero-description">{localizedProfile.introduction}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">{t.explore} <ArrowDownRight size={16} /></a>
              <a className="button button-quiet" href={`mailto:${localizedProfile.email}`}>{t.reachOut} <ArrowUpRight size={15} /></a>
            </div>
            <div className="hero-location"><MapPin size={14} aria-hidden="true" />{localizedProfile.location}<span className="location-divider" />{localizedProfile.education.institution}</div>
          </div>

          <aside className="focus-panel" aria-label={t.focus}>
            <div className="focus-panel-top"><span className="panel-mark"><Sparkles size={15} /></span><span>{t.focus}</span><span className="panel-index">01—04</span></div>
            <div className="focus-constellation" aria-hidden="true"><span /><span /><span /><span /><span /><i /><i /><i /></div>
            <ul className="focus-list">
              <li><span>01</span><b>{t.focusItems[0]}</b><ArrowUpRight size={14} /></li>
              <li><span>02</span><b>{t.focusItems[1]}</b><ArrowUpRight size={14} /></li>
              <li><span>03</span><b>{t.focusItems[2]}</b><ArrowUpRight size={14} /></li>
              <li><span>04</span><b>{t.focusItems[3]}</b><ArrowUpRight size={14} /></li>
            </ul>
            <div className="focus-caption"><span className="caption-star">✳</span> {t.focusCaption}</div>
          </aside>
          <a className="scroll-cue" href="#about"><span>{t.discover}</span><ArrowDown size={14} /></a>
        </section>

        <section className="portfolio-section about-section" id="about">
          <SectionTitle number="01" kicker={t.profile} title={t.about} />
          <div className="about-layout">
            <div className="about-story">
              <p className="lead-copy">{localizedProfile.tagline}</p>
              {localizedProfile.about.map((paragraph) => <p className="body-copy" key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="about-side">
              <article className="detail-card">
                <div className="detail-card-heading"><GraduationCap size={16} /><span>{t.education}</span></div>
                <h3>{localizedProfile.education.degree}</h3>
                <p>{localizedProfile.education.institution}</p>
                <span className="detail-meta">{localizedProfile.education.period}</span>
              </article>
              <article className="detail-card languages-card">
                <div className="detail-card-heading"><Languages size={16} /><span>{t.languages}</span></div>
                <div className="language-list">{localizedProfile.languages.map((language) => <span key={language}>{language}</span>)}</div>
              </article>
            </div>
          </div>
        </section>

        <section className="portfolio-section experience-section" id="experience">
          <SectionTitle number="02" kicker={t.career} title={t.experience} />
          <div className="timeline">
            {localizedProfile.experiences.map((experience, index) => (
              <article className="timeline-item" key={`${experience.company}-${experience.period}`}>
                <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
                <div className="timeline-date">{experience.period}</div>
                <div className="timeline-card">
                  <div className="timeline-card-heading"><div><h3>{experience.role}</h3><p>{experience.company}</p></div><BriefcaseBusiness size={17} aria-hidden="true" /></div>
                  <ul>{experience.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-section projects-section" id="projects">
          <SectionTitle number="03" kicker={t.selectedWork} title={t.projects} />
          {featuredProject && (
            <article className="featured-project">
              <div className="featured-top"><span>{t.featured}</span><span><Code2 size={14} /> {t.capstone}</span></div>
              <div className="featured-content"><div><p className="featured-index">01 / PROJE</p><h3>{featuredProject.name}</h3><p>{featuredProject.description}</p></div><span className="featured-icon"><Orbit size={32} strokeWidth={1.1} /></span></div>
              <div className="featured-bottom"><span>{t.dataCollection}</span><ArrowUpRight size={17} /></div>
            </article>
          )}
          <div className="project-grid">
            {otherProjects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className="project-card-top"><span>0{index + 2}</span><ArrowUpRight size={15} /></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-section skills-section" id="skills">
          <SectionTitle number="04" kicker={t.tools} title={t.skills} />
          <div className="skills-layout">
            <div className="skills-groups">
              {localizedProfile.skills.map((group, index) => (
                <div className="skill-row" key={group.category}>
                  <div className="skill-category"><span>0{index + 1}</span><h3>{group.category}</h3></div>
                  <div className="skill-chips">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </div>
              ))}
            </div>
            <aside className="interests-panel">
              <div className="detail-card-heading"><Orbit size={16} /><span>{t.interests}</span></div>
              <div className="interest-list">{localizedProfile.interests.map((interest) => <span key={interest}>{interest}</span>)}</div>
            </aside>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-kicker"><span className="overline-line" /> {t.contact}</div>
          <div className="contact-content"><div><h2>{t.contactHeadline}</h2><p>{t.contactText}</p></div><a className="contact-email" href={`mailto:${localizedProfile.email}`}><span>{localizedProfile.email}</span><ArrowUpRight size={20} /></a></div>
          <div className="contact-bottom"><span><MapPin size={14} />{localizedProfile.location}</span><span>{t.reply}</span></div>
        </section>

        <footer className="site-footer">
          <a className="brand footer-brand" href="#top"><span className="brand-symbol"><Orbit size={16} /></span><span>{localizedProfile.name}<i>.</i></span></a>
          <span>© {new Date().getFullYear()} {localizedProfile.name}</span>
          <div className="footer-links"><a href={localizedProfile.linkedin} target="_blank" rel="noreferrer" aria-label={language === 'tr' ? 'LinkedIn profilim' : 'LinkedIn profile'}>in</a><a href={localizedProfile.github} target="_blank" rel="noreferrer" aria-label="GitHub profilim">GH</a><a href={`mailto:${localizedProfile.email}`} aria-label={language === 'tr' ? 'E-posta' : 'Email'}><Mail size={16} /></a></div>
          <a className="back-top" href="#top">{t.backTop} <ArrowUpRight size={13} /></a>
        </footer>
      </div>
    </main>
  )
}
