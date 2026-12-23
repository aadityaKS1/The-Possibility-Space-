import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, AudioLines, Mic2, Headphones, Radio, CircleHelp, NotebookPen, ScanEye, Plus, Menu, X, MessageCircle, MoveUpRight, Sparkles } from "lucide-react";

const questions = [
  "What becomes possible when we really listen?",
  "Who sees a problem differently from us?",
  "What have we accepted without questioning?",
  "What can two strangers discover in one conversation?",
  "Which possibility have we not made room for yet?"
];
const formats = [
  {n:"01",title:"Conversations",tag:"PEOPLE & PERSPECTIVES",desc:"Thoughtful, open conversations with people from different backgrounds. Personal journeys, unexpected opinions, lived experiences and ideas worth hearing.",icon:Mic2},
  {n:"02",title:"Exploration sessions",tag:"QUESTIONS IN COMMON",desc:"Small groups gather around a real situation, bring their different perspectives, and work out what deserves a closer look.",icon:CircleHelp},
  {n:"03",title:"Field explorations",tag:"OUT IN THE WORLD",desc:"We visit businesses, communities, institutions and local places to understand how things actually work.",icon:ScanEye},
  {n:"04",title:"Experiments",tag:"IDEAS IN PRACTICE",desc:"When a possibility feels worth pursuing, we test it in small ways, speak to the people involved and learn from what happens.",icon:AudioLines}
];
const values = [
 ["Listen with intention","Every person carries a perspective that cannot be understood from a distance."],
 ["Make room for difference","Different experiences help us see the parts of a situation we might otherwise miss."],
 ["Question the familiar","Something being common does not mean it cannot be reconsidered."],
 ["Let ideas meet reality","We explore, test, reflect and stay open to changing our minds."]
];
function BrandSeal({className=""}) {
 return <svg className={className} viewBox="0 0 420 430" role="img" aria-label="The Possibility Space symbol: two people in conversation">
  <defs><path id="seal-arc" d="M 40 215 A 170 170 0 0 1 380 215"/></defs>
  <text className="seal-arc-text"><textPath href="#seal-arc" startOffset="50%" textAnchor="middle">THE POSSIBILITY</textPath></text>
  <g fill="none" stroke="currentColor" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round">
   <path d="M112 208c-8-24-1-48 19-53 20-5 36 9 35 29-1 17-12 30-27 30-12 0-22-8-27-6Z"/>
   <path d="M126 213l-7 17c-18 3-35 17-38 38-3 20 5 49 14 66 6 11 14 14 29 15l41 1c9 0 15-6 14-15l-6-42 27 17c8 5 15 3 21-3l30-31-10-12-34 24-31-30c-11-10-23-16-39-18l-10-17"/>
   <path d="M279 207c-5-20 7-39 25-40 20-2 34 12 33 30-1 16-13 28-28 28-14 0-25-9-30-18Z"/>
   <path d="M291 222l-9 15c-17 3-31 16-34 34-4 20-1 43 2 60 2 13 9 18 21 17l37-2c15-1 25-5 31-17 9-17 14-44 11-62-3-20-17-34-35-37l-8-13"/>
   <path d="M258 276l-27-5c-10-2-17 3-18 13l-3 42c-1 9 3 14 11 15l14 2 5-36 38 8"/>
   <path d="M168 249l25 23m-104 60c19 5 38 4 58 1m137-57 21 2"/>
  </g>
  <g fill="currentColor"><path d="M35 313l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/><path d="M385 313l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/></g>
  <text x="210" y="405" textAnchor="middle" className="seal-space">SPACE</text>
 </svg>
}
function Waveform(){return <div className="waveform" aria-hidden="true">{Array.from({length:35},(_,i)=><motion.i key={i} animate={{scaleY:[.25,.45+(i%7)*.11,.25]}} transition={{duration:1.2+(i%5)*.18,repeat:Infinity,repeatType:"mirror",delay:i*.025}}/>)}</div>}
function Header(){
 const [open,setOpen]=useState(false);
 return <header className="header"><a className="brand" href="#top"><span className="brand-symbol"><MessageCircle size={21}/></span><span>THE POSSIBILITY<br/><b>SPACE</b></span></a>
  <nav className={open?"nav-open":""}><a href="#about" onClick={()=>setOpen(false)}>OUR THINKING</a><a href="#formats" onClick={()=>setOpen(false)}>WHAT HAPPENS</a><a href="#questions" onClick={()=>setOpen(false)}>QUESTIONS</a><a className="nav-join" href="#join" onClick={()=>setOpen(false)}>JOIN A CONVERSATION <ArrowUpRight size={14}/></a></nav>
  <button className="menu" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
 </header>
}
function App(){
 const [q,setQ]=useState(0);
 const {scrollYProgress}=useScroll();
 const spin=useTransform(scrollYProgress,[0,1],[0,360]);
 useEffect(()=>{const t=setInterval(()=>setQ(v=>(v+1)%questions.length),4800);return()=>clearInterval(t)},[]);
 return <div id="top" className="site">
  <div className="paper-noise"/>
  <Header/>
  <main>
   <section className="hero">
    <div className="hero-meta"><span><i/> AN INDEPENDENT, YOUTH-LED INITIATIVE</span><span>KATHMANDU / EVERYWHERE</span></div>
    <div className="hero-layout">
     <div className="hero-text"><div className="eyebrow">A SPACE FOR PEOPLE & PERSPECTIVES</div><h1>Every voice<br/>opens a <em>new</em><br/><span className="blue-word">possibility.</span></h1><p>We bring people together to listen, question, explore and discover what might happen next.</p><a href="#about" className="circle-cta"><span>ENTER<br/>THE SPACE</span><ArrowDown size={17}/></a></div>
     <div className="hero-visual">
      <div className="visual-note note-one"><span>01 / LISTEN</span><AudioLines size={19}/></div>
      <motion.div className="seal-wrap" animate={{y:[0,-10,0],rotate:[0,.7,0]}} transition={{duration:8,repeat:Infinity,ease:"easeInOut"}}><BrandSeal className="hero-seal"/></motion.div>
      <motion.div className="orbit orbit-a" style={{rotate:spin}}><span/></motion.div>
      <div className="visual-note note-two"><span>02 / EXCHANGE</span><MessageCircle size={19}/></div>
      <motion.div className="floating-headphones" animate={{y:[0,10,0],rotate:[-8,5,-8]}} transition={{duration:6,repeat:Infinity,ease:"easeInOut"}}><Headphones size={48} strokeWidth={1.2}/></motion.div>
      <div className="visual-caption">TWO PEOPLE. TWO PERSPECTIVES. AN OPEN QUESTION.</div>
     </div>
    </div>
    <div className="hero-foot"><span>THINK BEYOND WHAT YOU KNOW</span><span className="foot-star">✳</span><a href="#about">SCROLL TO EXPLORE ↓</a></div>
   </section>

   <section className="blue-strip"><div className="strip-track">{Array.from({length:4},(_,i)=><span key={i}>LISTEN <b>✳</b> QUESTION <b>✳</b> CONNECT <b>✳</b> EXPLORE <b>✳</b> DISCOVER <b>✳</b></span>)}</div></section>

   <section className="about section" id="about">
    <div className="section-top"><span>01 / WHY THIS SPACE EXISTS</span><span>THE STARTING POINT</span></div>
    <div className="about-grid"><h2>What if the<br/>answer begins<br/>with <em>listening?</em></h2><div className="about-copy"><div className="mini-seal"><BrandSeal/></div><p className="large-copy">The world is full of people experiencing the same things in very different ways.</p><p>We notice problems that have become ordinary, routines that go unquestioned and ideas that never get the room to develop. The Possibility Space creates that room.</p><p>It is a place where people from different backgrounds can meet around a question, understand a situation and see what new directions emerge.</p><a className="under-link" href="#formats">DISCOVER HOW WE EXPLORE <ArrowUpRight size={15}/></a></div></div>
   </section>

   <section className="question-band" id="questions">
    <div className="section-top"><span>02 / QUESTIONS WE'RE CARRYING</span><span>TAKE A MOMENT</span></div>
    <div className="question-inner"><div className="quote-mark">“</div><motion.h2 key={q} initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.65}}>{questions[q]}</motion.h2><div className="question-art"><motion.div animate={{rotate:[0,8,-8,0]}} transition={{duration:9,repeat:Infinity}}><MessageCircle size={76} strokeWidth={.85}/></motion.div><span>AN OPEN<br/>EXCHANGE</span></div></div>
    <div className="question-controls"><span>0{q+1} / 0{questions.length}</span><div><button onClick={()=>setQ(v=>(v+questions.length-1)%questions.length)} aria-label="Previous question">←</button><button onClick={()=>setQ(v=>(v+1)%questions.length)} aria-label="Next question">→</button></div><span>NO ANSWER REQUIRED.</span></div>
   </section>

   <section className="formats section" id="formats">
    <div className="section-top"><span>03 / INSIDE THE SPACE</span><span>DIFFERENT WAYS TO EXPLORE</span></div>
    <div className="formats-intro"><h2>Many ways<br/>to <em>connect.</em></h2><p>Some ideas begin in conversation. Others begin when we step outside, observe something closely or try a small experiment.</p></div>
    <div className="format-list">{formats.map((f,i)=>{const Icon=f.icon;return <motion.article className="format-row" key={f.n} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:.6,delay:i*.08}}><span className="format-num">{f.n}</span><div className="format-icon"><Icon size={28} strokeWidth={1.3}/></div><div className="format-body"><span>{f.tag}</span><h3>{f.title}</h3><p>{f.desc}</p></div><ArrowUpRight className="format-arrow"/></motion.article>})}</div>
   </section>

   <section className="method">
    <div className="method-copy"><span className="light-label">04 / HOW WE MOVE FORWARD</span><h2>Start with<br/>a <em>conversation.</em></h2><p>We don't arrive with a fixed outcome. We follow what we notice, what people share and what deserves a closer look.</p><div className="method-stamp"><NotebookPen size={22}/><span>NOTES, NOT FINAL ANSWERS</span></div></div>
    <div className="steps">{["Notice","Question","Gather","Explore","Experiment","Reflect"].map((s,i)=><motion.div className="step" key={s} initial={{opacity:0,x:22}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.09}}><span>0{i+1}</span><b>{s}</b><Plus size={16}/></motion.div>)}</div>
   </section>

   <section className="beliefs section">
    <div className="section-top"><span>05 / WHAT WE BELIEVE</span><span>OUR SHARED COMPASS</span></div>
    <div className="belief-grid"><h2>Stay open<br/>to <em>another view.</em></h2><div className="belief-list">{values.map((v,i)=><article key={v[0]}><span>0{i+1}</span><div><h3>{v[0]}</h3><p>{v[1]}</p></div></article>)}</div></div>
   </section>

   <section className="join" id="join">
    <div className="join-seal"><BrandSeal/></div><div className="join-copy"><span className="light-label">06 / THERE'S ROOM FOR YOU</span><h2>Come as you are.<br/><em>Bring your perspective.</em></h2><p>You don't need to be an expert or arrive with a finished idea. Bring your curiosity, your experience and a willingness to listen.</p><a href="mailto:hello@thepossibilityspace.org" className="join-button">START A CONVERSATION <ArrowUpRight size={17}/></a></div>
   </section>
  </main>
  <footer><a className="brand" href="#top"><span className="brand-symbol"><MessageCircle size={21}/></span><span>THE POSSIBILITY<br/><b>SPACE</b></span></a><span className="footer-line">A SPACE FOR PEOPLE, QUESTIONS & WHAT'S NEXT.</span><a className="back-top" href="#top">BACK TO TOP ↑</a><div className="copyright">© {new Date().getFullYear()} THE POSSIBILITY SPACE <span>MAKE ROOM FOR WHAT'S POSSIBLE.</span></div></footer>
 </div>
}
export default App;