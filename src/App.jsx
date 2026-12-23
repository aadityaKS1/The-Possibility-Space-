import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowDown, Menu, X } from "lucide-react";

const stories = [
  {num:"01",kind:"CONVERSATION",title:"Every story changes the picture.",sub:"People and the perspectives they carry.",tone:"story-blue"},
  {num:"02",kind:"PERSPECTIVE",title:"There is more than one way to see it.",sub:"Ideas shaped by different lives.",tone:"story-paper"},
  {num:"03",kind:"EXPLORATION",title:"Stay curious about what comes next.",sub:"Questions that take us somewhere new.",tone:"story-ink"}
];
function App(){
 const [menu,setMenu]=useState(false);
 return <div className="site" id="top">
  <header className="header">
   <a className="brand" href="#top"><img src="/tps-original-logo.webp" alt="The Possibility Space logo"/></a>
   <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
   <nav className={menu?"nav-open":""}><a href="#conversations" onClick={()=>setMenu(false)}>Conversations</a><a href="#about" onClick={()=>setMenu(false)}>About</a><a href="#join" onClick={()=>setMenu(false)}>Get involved <ArrowUpRight size={14}/></a></nav>
  </header>
  <main>
   <section className="hero">
    <div className="hero-top"><span>THE SPACE FOR OPEN MINDS</span><span>EST. WITH CURIOSITY</span></div>
    <div className="hero-layout">
     <div className="hero-copy">
      <motion.h1 initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.7}}>A conversation<br/>can change<br/>your <em>point of view.</em></motion.h1>
      <motion.p initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.2,duration:.6}}>People. Stories. Perspectives.</motion.p>
      <a className="hero-cta" href="#conversations">Step inside <ArrowDown size={16}/></a>
     </div>
     <motion.div className="hero-image" initial={{opacity:0,scale:.97}} animate={{opacity:1,scale:1}} transition={{duration:.9,ease:"easeOut"}}>
      <img src="/tps-original-logo.webp" alt="The Possibility Space original conversation logo"/>
     </motion.div>
    </div>
    <div className="hero-bottom"><span>LISTEN WITH CURIOSITY</span><span>THINK BEYOND THE FAMILIAR</span></div>
   </section>

   <section className="manifesto" id="about">
    <div className="manifesto-left"><span className="section-index">01</span><h2>Different people.<br/><em>Different worlds.</em></h2></div>
    <div className="manifesto-right"><p className="manifesto-lead">What happens when we make room for another perspective?</p><p>The Possibility Space brings people together through conversations, shared questions and exploration. We listen to experiences, examine familiar things from new angles and stay open to what might emerge.</p></div>
   </section>

   <section className="conversations" id="conversations">
    <div className="section-heading"><div><span className="section-index">02</span><h2>Inside the<br/><em>conversation.</em></h2></div><p>Every person has a perspective worth hearing.</p></div>
    <div className="story-grid">{stories.map((s,i)=><motion.article className={"story-card "+s.tone} key={s.num} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-50px"}} transition={{duration:.55,delay:i*.1}}><div className="story-card-top"><span>{s.kind}</span><span>{s.num}</span></div><div className="story-art" aria-hidden="true">{i===0?<div className="talk-shape"><span/><span/></div>:i===1?<div className="orbit-art"><i/><i/><i/></div>:<div className="question-art">?</div>}</div><div className="story-card-bottom"><h3>{s.title}</h3><p>{s.sub}</p><span className="story-arrow"><ArrowUpRight size={20}/></span></div></motion.article>)}</div>
    <p className="coming-note">THE FIRST CONVERSATIONS ARE TAKING SHAPE.</p>
   </section>

   <section className="belief" id="explore">
    <div className="belief-image"><img src="/tps-original-logo.webp" alt="The Possibility Space conversation emblem"/></div>
    <div className="belief-copy"><span className="section-index">03</span><h2>Stay curious.<br/>Keep <em>listening.</em></h2><p>Not every question needs an immediate answer. Some need time, people and a willingness to look again.</p></div>
   </section>

   <section className="join" id="join"><span className="section-index">04</span><h2>Bring your<br/><em>point of view.</em></h2><p>There is room for your story, your questions and your perspective.</p><a href="mailto:hello@thepossibilityspace.org">Be part of a conversation <ArrowUpRight size={18}/></a></section>
  </main>
  <footer><a href="#top" className="footer-brand">THE POSSIBILITY SPACE</a><a href="#top" className="footer-up">BACK TO TOP ↑</a></footer>
 </div>
}
export default App;