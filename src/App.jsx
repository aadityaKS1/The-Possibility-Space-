import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Asterisk, AtSign, Compass,
  Lightbulb, Menu, MoveUpRight, Orbit, Plus, Sparkles, X, Mic, AudioLines, Quote, Headphones, PenLine,
} from 'lucide-react'

const navItems = [
  ['About', 'about'],
  ['Explore', 'explore'],
  ['Sessions', 'sessions'],
  ['Field notes', 'field-notes'],
]

const themes = [
  { number: '01', title: 'People & society', copy: 'Understand the everyday experiences, needs and systems that shape how we live.', tag: 'Human stories', color: 'lilac', icon: '◎' },
  { number: '02', title: 'Business & work', copy: 'Question how value is created, how local businesses grow and where better ideas can begin.', tag: 'New models', color: 'rose', icon: '↗' },
  { number: '03', title: 'Technology & AI', copy: 'Explore useful technology, responsible innovation and tools that solve real problems.', tag: 'Applied thinking', color: 'mint', icon: '⌘' },
  { number: '04', title: 'Learning & opportunity', copy: 'Rethink access to skills, education, meaningful work and the paths available to young people.', tag: 'Future skills', color: 'yellow', icon: '✳' },
  { number: '05', title: 'Place & sustainability', copy: 'Look closer at our communities, resources and the future we are shaping together.', tag: 'Local futures', color: 'blue', icon: '⌁' },
]

const prompts = [
  'What is something people have accepted as normal that deserves to be questioned?',
  'Which everyday problem costs people more time than they realise?',
  'What could become possible if a local business had access to the right tools?',
  'Whose perspective is missing from the conversations that shape our future?',
  'What would you try if the first version was allowed to be small?',
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

function SectionLabel({ children, index }) {
  return <div className="section-label"><span>{index}</span><span>{children}</span><span className="label-line" /></div>
}

function OrbitalMark({ small = false }) {
  return (
    <span className={small ? 'orbital-mark orbital-mark-small' : 'orbital-mark'} aria-hidden="true">
      <i /><b /><em />
    </span>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTheme, setActiveTheme] = useState(0)
  const [promptIndex, setPromptIndex] = useState(0)
  const [contactOpen, setContactOpen] = useState(false)
  const [formStatus, setFormStatus] = useState('')
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setContactOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name')
    const email = data.get('email')
    const interest = data.get('interest')
    const message = data.get('message')
    const subject = encodeURIComponent('Hello from The Possibility Space')
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nInterested in: ${interest}\n\n${message}`)
    setFormStatus('Your email app is opening. Review and send the message there.')
    window.location.href = `mailto:?subject=${subject}&body=${body}`
  }

  return (
    <div className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <header className="site-header">
        <a href="#top" className="brand" aria-label="The Possibility Space home" onClick={closeMenu}>
          <span className="brand-monogram" aria-hidden="true">P<span>.</span>S</span>
          <span className="brand-wordmark">The Possibility<br /><strong>Space</strong></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <button className="header-cta" onClick={() => setContactOpen(true)}>Be part of it <ArrowUpRight size={15} /></button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} aria-label="Mobile navigation">
            {navItems.map(([label, id], index) => <a key={id} href={`#${id}`} onClick={closeMenu}><span>0{index + 1}</span>{label}<ArrowUpRight size={18} /></a>)}
            <button onClick={() => { closeMenu(); setContactOpen(true) }}>Join the space <ArrowUpRight size={17} /></button>
          </motion.nav>
        )}
      </AnimatePresence>

      <main>
        <section className="editorial-hero" id="top">
          <div className="hero-grain" />
          <div className="hero-orbit hero-orbit-one" /><div className="hero-orbit hero-orbit-two" /><div className="hero-orbit hero-orbit-three" />
          <div className="editorial-hero-top"><span><i /> AN INDEPENDENT JOURNAL OF PEOPLE & POSSIBILITIES</span><span>BASED IN KATHMANDU · CURIOUS EVERYWHERE</span></div>
          <div className="hero-story">
            <motion.p className="hero-kicker" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .2 }}>PEOPLE · IDEAS · PERSPECTIVES <span>/ NO. 001</span></motion.p>
            <motion.h1 initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .13 } } }}>
              <motion.span variants={fadeUp}>Before we find</motion.span>
              <motion.span variants={fadeUp}>answers, we <i>listen.</i></motion.span>
              <motion.span className="hero-last-line" variants={fadeUp}>To the <em>stories.</em></motion.span>
            </motion.h1>
            <motion.div className="hero-deck" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .75 }}>
              <span className="deck-rule" /><p>Stories from everyday life. Conversations with curious people. Questions that deserve a closer look.</p>
            </motion.div>
          </div>
          <motion.div className="possibility-art" initial={{ opacity: 0, y: 35, rotate: 3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: .9, delay: .35, ease: [0.22, 1, .36, 1] }}>
            <div className="art-label"><span>IDEAS IN PROGRESS</span><span>FIG. 001</span></div>
            <div className="art-canvas">
              <motion.div className="art-sun" animate={{ rotate: 360 }} transition={{ duration: 38, repeat: Infinity, ease: "linear" }}><span /></motion.div>
              <motion.div className="art-orbit-line" animate={{ rotate: -360 }} transition={{ duration: 52, repeat: Infinity, ease: "linear" }} />
              <motion.div className="art-note art-note-one" animate={{ y: [0, -8, 0], rotate: [-7, -4, -7] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}><span>WHAT IF?</span><strong>Start with<br/>a question.</strong><i>↗</i></motion.div>
              <motion.div className="art-note art-note-two" animate={{ y: [0, 7, 0], rotate: [6, 3, 6] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}><Lightbulb size={27}/><span>NEW<br/>PERSPECTIVE</span></motion.div>
              <motion.div className="art-star" animate={{ rotate: [0, 18, 0], scale: [1, 1.08, 1] }} transition={{ duration: 4, repeat: Infinity }}><Sparkles size={34}/></motion.div>
              <div className="art-pencil"><span /></div>
              <div className="art-scribble">ideas<br/>become<br/>something.</div>
              <motion.div className="art-orb" animate={{ y: [0, -12, 0], scale: [1, 1.04, 1] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} />
              <div className="art-pin"><Compass size={24}/></div>
            </div>
            <div className="art-caption"><span>COLLECT / CONNECT / CREATE</span><span className="art-caption-mark">✳</span></div>
          </motion.div>
          <div className="hero-bottom-editorial"><a href="#about"><span>SCROLL TO BEGIN</span><ArrowDown size={17} /></a><span className="hero-issue">THE POSSIBILITY SPACE · EDITION 01</span><span className="hero-side-index">01 — 05</span></div>
        </section>
        <div className="ticker" aria-label="Our approach">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, i) => <div className="ticker-group" key={i}>
              <span>LISTEN CLOSELY</span><Asterisk /><span>ASK BETTER QUESTIONS</span><Asterisk /><span>FOLLOW THE STORY</span><Asterisk /><span>KEEP A FIELD NOTE</span><Asterisk />
            </div>)}
          </div>
        </div>

        <section className="intro-section section-pad" id="about">
          <div className="intro-aside"><SectionLabel index="01">The starting point</SectionLabel><span className="vertical-note">A DIFFERENT WAY OF LOOKING</span></div>
          <div className="intro-content">
            <Reveal><p className="overline">EVERY PLACE HAS STORIES THAT DESERVE TO BE HEARD.</p></Reveal>
            <Reveal delay={0.1}><h2>The world is full of stories<br />we haven't <span className="text-accent">heard yet.</span></h2></Reveal>
            <div className="intro-columns">
              <Reveal><p className="body-large">A student searching for a first opportunity. A shop owner balancing the books after closing. A hostel owner trying to meet new rules while keeping rooms affordable. These stories begin in different places, but each tells us something about how life works.</p></Reveal>
              <Reveal delay={0.12}><p className="body-muted">They are easy to overlook because they happen every day. We want to spend time with the people living these realities: hear what frustrates them, understand what they have already tried and notice the details that numbers can miss. A story is often the beginning of serious research.</p><a className="text-link" href="#explore">Get to know our approach <ArrowUpRight size={16} /></a></Reveal>
            </div>
          </div>
          <div className="intro-stamp"><OrbitalMark /><span>CURIOUS<br />BY NATURE</span></div>
        </section>

        <section className="manifesto">
          <div className="manifesto-top"><span>OUR POINT OF VIEW</span><span>THINK / QUESTION / EXPLORE</span></div>
          <Reveal><h2>Not another place<br />to have all the <span>answers.</span><br />A place to ask better ones.</h2></Reveal>
          <div className="manifesto-bottom"><span className="manifesto-symbol"><Plus size={18} /></span><p>Different backgrounds. Honest conversations.<br />Ideas worth exploring.</p><span className="manifesto-number">P / S — 001</span></div>
          <div className="manifesto-orb" />
        </section>

        <section className="explore-section section-pad" id="explore">
          <div className="section-heading">
            <SectionLabel index="02">Areas of exploration</SectionLabel>
            <Reveal><h2>A wider view<br /><i>of the world around us.</i></h2></Reveal>
            <p className="heading-note">We start with broad curiosity. These are not boundaries, they are invitations.</p>
          </div>
          <div className="explore-layout">
            <div className="theme-list" role="tablist" aria-label="Areas of exploration">
              {themes.map((theme, index) => (
                <button key={theme.number} className={`theme-tab ${activeTheme === index ? 'active' : ''}`} onClick={() => setActiveTheme(index)} role="tab" aria-selected={activeTheme === index}>
                  <span className="theme-number">{theme.number}</span><span className="theme-name">{theme.title}</span><ArrowUpRight className="theme-arrow" size={18} />
                </button>
              ))}
            </div>
            <div className={`theme-detail ${themes[activeTheme].color}`} role="tabpanel">
              <div className="detail-top"><span>EXPLORE / {themes[activeTheme].number}</span><span>{themes[activeTheme].tag}</span></div>
              <div className="detail-symbol">{themes[activeTheme].icon}</div>
              <div className="detail-bottom"><h3>{themes[activeTheme].title}</h3><p>{themes[activeTheme].copy}</p></div>
              <div className="detail-corner"><Orbit size={22} /></div>
            </div>
          </div>
          <div className="explore-foot"><span>OPEN TO THE UNEXPECTED</span><span>THE SPACE EVOLVES WITH THE PEOPLE IN IT <ArrowUpRight size={14} /></span></div>
        </section>

        <section className="approach-section section-pad">
          <div className="approach-heading"><SectionLabel index="03">How we explore</SectionLabel><Reveal><h2>Listen closely.<br />Ask <span>carefully.</span></h2></Reveal></div>
          <div className="steps-grid">
            {[
              ['01', 'Conversations', 'We listen, share experiences and bring different viewpoints into the same room.', '↗'],
              ['02', 'Design sessions', 'We work together to understand a challenge, reframe it and imagine possible responses.', '✳'],
              ['03', 'Field notes', 'We document what we learn, what surprised us and which questions deserve more attention.', '⌁'],
              ['04', 'Experiments', 'We take promising ideas into small, practical tests and learn from what happens.', '◎'],
            ].map(([number, title, copy, symbol], index) => (
              <Reveal key={number} delay={index * 0.07}><article className="step-card"><div className="step-top"><span>{number} / 04</span><span className="step-symbol">{symbol}</span></div><div><h3>{title}</h3><p>{copy}</p></div><span className="step-line" /></article></Reveal>
            ))}
          </div>
        </section>

        <section className="question-section" id="field-notes">
          <div className="question-left"><SectionLabel index="04">A prompt to think with</SectionLabel><span className="question-orbit"><PenLine size={27} /></span><span className="question-index">THE NOTEBOOK / QUESTION 0{promptIndex + 1}</span></div>
          <div className="question-right">
            <p className="overline">TAKE A MOMENT. THINK IT THROUGH.</p>
            <AnimatePresence mode="wait"><motion.h2 key={promptIndex} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.35 }}>{prompts[promptIndex]}</motion.h2></AnimatePresence>
            <button className="next-question" onClick={() => setPromptIndex((promptIndex + 1) % prompts.length)}>Another question <span><ArrowRight size={18} /></span></button>
          </div>
        </section>

        <section className="sessions-section section-pad" id="sessions">
          <div className="sessions-heading"><div><SectionLabel index="05">Come into the room</SectionLabel><Reveal><h2>Good conversations<br /><i>start with curiosity.</i></h2></Reveal></div><p>We bring people together to exchange experiences, question assumptions and explore ideas. Come with a point of view, or simply come ready to listen.</p></div>
          <div className="session-feature">
            <div className="session-visual"><div className="session-grid" /><span className="session-orbit session-orbit-a" /><span className="session-orbit session-orbit-b" /><div className="session-visual-copy"><span>THE POSSIBILITY SPACE</span><strong>SESSION<br /><i>01</i></strong><span>AN OPEN INVITATION TO EXPLORE</span></div><span className="session-cross">+</span></div>
            <div className="session-info"><div className="session-meta"><span>FIRST GATHERING</span><span>COMING INTO FOCUS</span></div><h3>Rethinking the<br />everyday.</h3><p>An open conversation about the problems hiding in plain sight, the systems around us and the possibilities we haven't explored yet.</p><div className="session-tags"><span>Conversation</span><span>Multiple perspectives</span><span>Open to all curious minds</span></div><button className="dark-button" onClick={() => setContactOpen(true)}>Get involved <ArrowUpRight size={16} /></button></div>
          </div>
          <div className="sessions-note"><span>MORE SESSIONS WILL TAKE SHAPE WITH THE COMMUNITY.</span><span>STAY CLOSE <Asterisk size={14} /></span></div>
        </section>

        <section className="closing-section">
          <div className="closing-pattern"><span /><span /><span /><span /></div>
          <div className="closing-content"><span className="closing-kicker"><Headphones size={15} /> YOUR VOICE BELONGS IN THE STORY</span><h2>The next idea<br />could begin <i>with you.</i></h2><p>Bring a question. Share an experience. Meet someone who sees things differently. Let's find out what we can make possible.</p><button className="closing-button" onClick={() => setContactOpen(true)}>Find your place in the space <ArrowUpRight size={18} /></button></div>
          <div className="closing-foot"><span>THE NEXT CHAPTER IS OPEN.</span><span>MAKE ROOM FOR WHAT'S POSSIBLE.</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#top" className="footer-brand"><span className="brand-monogram footer-monogram" aria-hidden="true">P<span>.</span>S</span><span className="brand-wordmark">The Possibility<br /><strong>Space</strong></span></a>
        <p>An open space for people, stories<br />and different perspectives.</p>
        <div className="footer-links"><a href="#about">About</a><a href="#explore">Explore</a><a href="#sessions">Sessions</a><button onClick={() => setContactOpen(true)}>Contact</button></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} THE POSSIBILITY SPACE</span><span>MADE FOR THE CURIOUS <Asterisk size={13} /></span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>

      <AnimatePresence>
        {contactOpen && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setContactOpen(false) }}>
            <motion.div className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-title" initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.98 }}>
              <button className="modal-close" onClick={() => setContactOpen(false)} aria-label="Close contact form"><X size={20} /></button>
              <span className="modal-kicker"><AtSign size={14} /> START A CONVERSATION</span>
              <h2 id="contact-title">There's room<br />for <i>your perspective.</i></h2>
              <p>Tell us what you're curious about, what you would like to explore, or how you would like to contribute.</p>
              <form onSubmit={handleSubmit}>
                <div className="form-row"><label>Your name<input name="name" placeholder="What should we call you?" required /></label><label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label></div>
                <label>I'm interested in<select name="interest" defaultValue="Joining a session"><option>Joining a session</option><option>Sharing an idea</option><option>Collaborating</option><option>Volunteering</option><option>Something else</option></select></label>
                <label>A little more about it<textarea name="message" rows="3" placeholder="What would you like to explore?" required /></label>
                <button className="dark-button form-submit" type="submit">Send a note <ArrowUpRight size={16} /></button>
                {formStatus && <span className="form-status" role="status">{formStatus}</span>}
              </form>
              <span className="modal-foot">WE'RE LOOKING FORWARD TO HEARING FROM YOU.</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
