import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";

const questions = [
  "What if we looked at it differently?",
  "Whose perspective are we missing?",
  "What have we stopped questioning?",
  "What could begin with a conversation?"
];
const activities = [
  ["01", "Conversations", "People, stories and perspectives."],
  ["02", "Exploration", "Questions examined together."],
  ["03", "Field visits", "Understanding things as they are."],
  ["04", "Experiments", "Small ideas put into practice."]
];

function Mark() {
  return <svg viewBox="0 0 420 430" className="mark" aria-label="The Possibility Space logo" role="img">
    <defs><path id="logo-arc" d="M40 215 A170 170 0 0 1 380 215"/></defs>
    <text className="mark-arc"><textPath href="#logo-arc" startOffset="50%" textAnchor="middle">THE POSSIBILITY</textPath></text>
    <g fill="none" stroke="currentColor" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M112 208c-8-24-1-48 19-53 20-5 36 9 35 29-1 17-12 30-27 30-12 0-22-8-27-6Z M126 213l-7 17c-18 3-35 17-38 38-3 20 5 49 14 66 6 11 14 14 29 15l41 1c9 0 15-6 14-15l-6-42 27 17c8 5 15 3 21-3l30-31-10-12-34 24-31-30c-11-10-23-16-39-18l-10-17 M279 207c-5-20 7-39 25-40 20-2 34 12 33 30-1 16-13 28-28 28-14 0-25-9-30-18Z M291 222l-9 15c-17 3-31 16-34 34-4 20-1 43 2 60 2 13 9 18 21 17l37-2c15-1 25-5 31-17 9-17 14-44 11-62-3-20-17-34-35-37l-8-13 M258 276l-27-5c-10-2-17 3-18 13l-3 42c-1 9 3 14 11 15l14 2 5-36 38 8"/>
    </g>
    <g fill="currentColor"><path d="M35 313l5 12 12 5-12 5-5 12-5-12-12-5 12-5zM385 313l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/></g>
    <text x="210" y="405" textAnchor="middle" className="mark-space">SPACE</text>
  </svg>;
}
function Header(){
 const [open,setOpen]=useState(false);
 return <header className="header">
  <a className="wordmark" href="#top"><span className="wordmark-dot">p.</span><span>THE POSSIBILITY<br/>SPACE</span></a>
  <button className="menu" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X size={20}/>:<Menu size={20}/>}</button>
  <nav className={open?"open":""}>
   <a href="#about" onClick={()=>setOpen(false)}>About</a>
   <a href="#work" onClick={()=>setOpen(false)}>What we do</a>
   <a href="#questions" onClick={()=>setOpen(false)}>Questions</a>
   <a href="#join" onClick={()=>setOpen(false)}>Join us <ArrowUpRight size={13}/></a>
  </nav>
 </header>
}
function App(){
 const [question,setQuestion]=useState(0);
 return <div id="top" className="site">
  <Header/>
  <main>
   <section className="hero">
    <div className="hero-copy">
     <span className="eyebrow">AN INDEPENDENT, YOUTH-LED INITIATIVE</span>
     <h1>Make room<br/>for what's <em>possible.</em></h1>
     <p>A space for people, questions and things that haven't happened yet.</p>
     <a href="#about" className="hero-link">Explore the space <ArrowDown size={15}/></a>
    </div>
    <motion.div className="hero-mark" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.8,ease:"easeOut"}}><Mark/></motion.div>
    <span className="hero-index">PEOPLE / QUESTIONS / POSSIBILITIES</span>
   </section>

   <section className="intro section" id="about">
    <div className="section-label">01 / WHY WE EXIST</div>
    <div className="intro-grid">
     <h2>Start by<br/><em>being curious.</em></h2>
     <div className="body-copy">
      <p className="lead">The familiar is worth questioning.</p>
      <p>We bring people with different experiences and ways of thinking together to understand the world around us. Through conversation, observation and experimentation, we explore what could be different.</p>
     </div>
    </div>
   </section>

   <section className="question-section" id="questions">
    <div className="section-label">02 / A QUESTION TO CARRY</div>
    <div className="question-wrap">
     <span className="quote">“</span>
     <AnimatePresence mode="wait"><motion.h2 key={question} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3}}>{questions[question]}</motion.h2></AnimatePresence>
    </div>
    <div className="question-bottom"><span>0{question+1} / 0{questions.length}</span><div><button onClick={()=>setQuestion(v=>(v+questions.length-1)%questions.length)} aria-label="Previous question">←</button><button onClick={()=>setQuestion(v=>(v+1)%questions.length)} aria-label="Next question">→</button></div></div>
   </section>

   <section className="work section" id="work">
    <div className="section-label">03 / INSIDE THE SPACE</div>
    <div className="work-heading"><h2>Ways we<br/><em>explore.</em></h2><p>There is no single format for discovery. We make space for different ways of learning and connecting.</p></div>
    <div className="activity-list">{activities.map(([n,title,desc])=><article key={n}><span>{n}</span><h3>{title}</h3><p>{desc}</p><ArrowUpRight size={17}/></article>)}</div>
   </section>

   <section className="join" id="join">
    <div className="section-label">04 / TAKE PART</div>
    <h2>Bring your<br/><em>perspective.</em></h2>
    <p>You don't need to be an expert or have a finished idea. Just come willing to listen, question and explore.</p>
    <a href="mailto:hello@thepossibilityspace.org">Start a conversation <ArrowUpRight size={16}/></a>
   </section>
  </main>
  <footer><a className="wordmark" href="#top"><span className="wordmark-dot">p.</span><span>THE POSSIBILITY<br/>SPACE</span></a><span>MAKE ROOM FOR WHAT'S POSSIBLE.</span><a href="#top">BACK TO TOP ↑</a></footer>
 </div>
}
export default App;