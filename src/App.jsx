import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, AudioLines, Mic2, Headphones, Radio, MoveUpRight, Plus, Menu, X, CircleHelp, NotebookPen, ScanEye, Sparkles, Send, Disc3, Volume2 } from "lucide-react";

const questions = [
  "Why do we accept the way things are?",
  "Who gets left out when a system works?",
  "What can a stranger notice that we cannot?",
  "What would change if we started by listening?",
  "Which small problem is hiding a bigger possibility?"
];
const modes = [
  { n:"01", title:"Conversations", desc:"Unfiltered exchanges with people whose stories, work and ways of seeing the world deserve a microphone.", icon:Mic2, tag:"LISTEN CLOSELY" },
  { n:"02", title:"Exploration sessions", desc:"Small groups gather around a real question. We examine it from different angles before reaching for answers.", icon:CircleHelp, tag:"THINK TOGETHER" },
  { n:"03", title:"Field explorations", desc:"We step into businesses, communities and institutions to understand how things actually happen.", icon:ScanEye, tag:"LOOK AGAIN" },
  { n:"04", title:"Experiments", desc:"Promising thoughts leave the room. We test assumptions, learn from people and see what holds up.", icon:AudioLines, tag:"TRY SOMETHING" }
];
const principles = [
  ["Curiosity before conclusions","A better question can change the direction of an entire conversation."],
  ["Different minds, different realities","The same situation looks different from every place someone stands."],
  ["Observe before assuming","We want to understand what is happening, not invent a problem to solve."],
  ["Experiment over endless discussion","When something feels promising, we take it into the real world."]
];

function FloatingMic(){
 return <motion.div className="mic-orbit" animate={{y:[0,-13,0],rotate:[-5,4,-5]}} transition={{duration:7,repeat:Infinity,ease:"easeInOut"}}>
   <div className="mic-ring ring-one"/><div className="mic-ring ring-two"/>
   <div className="mic-body"><Mic2 size={92} strokeWidth={1.15}/></div>
   <motion.span className="orbit-dot" animate={{rotate:360}} transition={{duration:18,repeat:Infinity,ease:"linear"}}><span/></motion.span>
   <div className="mic-caption">VOICE / 001</div>
 </motion.div>
}
function Waveform(){return <div className="waveform" aria-hidden="true">{Array.from({length:39},(_,i)=><motion.i key={i} animate={{scaleY:[.22,.5+Math.random()*.8,.25]}} transition={{duration:1.1+i%6*.17,repeat:Infinity,repeatType:"mirror",delay:i*.025}}/>)}</div>}
function Header(){
 const [open,setOpen]=useState(false);
 return <header className="site-header">
   <a className="brand" href="#top"><span className="brand-mark">p.</span><span>THE POSSIBILITY<br/>SPACE</span></a>
   <nav className={open?"nav-open":""}><a href="#why" onClick={()=>setOpen(false)}>WHY WE EXIST</a><a href="#explore" onClick={()=>setOpen(false)}>THE PRACTICE</a><a href="#questions" onClick={()=>setOpen(false)}>QUESTIONS</a><a href="#join" onClick={()=>setOpen(false)}>GET INVOLVED <ArrowUpRight size={13}/></a></nav>
   <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
 </header>
}
function App(){
 const [q,setQ]=useState(0);
 const [email,setEmail]=useState("");
 const [sent,setSent]=useState(false);
 const {scrollYProgress}=useScroll();
 const rotate=useTransform(scrollYProgress,[0,1],[0,180]);
 useEffect(()=>{const t=setInterval(()=>setQ(v=>(v+1)%questions.length),4200);return()=>clearInterval(t)},[]);
 return <div id="top">
  <div className="grain"/>
  <Header/>
  <main>
   <section className="hero">
    <div className="hero-kicker"><span className="live-dot"/> AN OPEN SPACE FOR WHAT'S NEXT <span className="kicker-line"/></div>
    <div className="hero-grid">
     <div className="hero-copy">
      <h1>What if<br/>we <em>asked</em><br/>a little <span className="underline-word">more?</span></h1>
      <p className="hero-sub">A space for people, questions, and things that haven't happened yet.</p>
      <div className="hero-actions"><a className="round-link" href="#why">STEP INSIDE <ArrowDown size={16}/></a><span className="tiny-note">INDEPENDENT · YOUTH-LED · OPEN-ENDED</span></div>
     </div>
     <div className="hero-art">
      <div className="art-topline"><span>FIELD RECORDING / 00:01</span><span>FIG. A</span></div>
      <FloatingMic/>
      <div className="headphone-float"><motion.div animate={{rotate:[8,-8,8],y:[0,8,0]}} transition={{duration:6,repeat:Infinity}}><Headphones size={66} strokeWidth={1.2}/></motion.div></div>
      <div className="question-sticker">?</div>
      <div className="art-bottom"><Waveform/><span>LISTEN FOR THE UNEXPECTED</span></div>
     </div>
    </div>
    <div className="hero-bottom"><span>01 — A DIFFERENT WAY OF LOOKING</span><motion.div style={{rotate}} className="asterisk">✳</motion.div><span>SCROLL TO EXPLORE <ArrowDown size={12}/></span></div>
   </section>

   <section className="ticker" aria-label="Our approach"><div className="ticker-track">{Array.from({length:4},(_,i)=><span key={i}>NOTICE <b>✳</b> QUESTION <b>✳</b> GATHER <b>✳</b> EXPLORE <b>✳</b> EXPERIMENT <b>✳</b> REFLECT <b>✳</b></span>)}</div></section>

   <section className="manifesto section-pad" id="why">
    <div className="section-label"><span>01 / THE REASON</span><span>A PAUSE IN THE USUAL</span></div>
    <div className="manifesto-grid">
     <h2>Some things<br/>feel <em>normal</em><br/>only because<br/>we stopped<br/><span className="stroke-text">questioning.</span></h2>
     <div className="manifesto-body"><div className="scribble">✳</div><p className="lead">Every day, people encounter problems they have learned to accept. Businesses run in familiar ways. Communities work around old systems. Individuals follow paths already laid out.</p><p>And somewhere in all that routine, possibilities go unnoticed. The Possibility Space exists to create a pause: a reason to look again, listen differently, and wonder what else could be true.</p><a className="text-link" href="#explore">HOW WE EXPLORE <ArrowUpRight size={15}/></a></div>
    </div>
   </section>

   <section className="question-section" id="questions">
    <div className="question-top"><span>02 / QUESTIONS WE'RE CARRYING</span><span>NO ANSWER REQUIRED</span></div>
    <div className="question-content"><div className="question-mark">“</div><div className="question-display" key={q}><motion.h2 initial={{opacity:0,y:25,rotate:1}} animate={{opacity:1,y:0,rotate:0}} transition={{duration:.65,ease:[.2,.8,.2,1]}}>{questions[q]}</motion.h2></div></div>
    <div className="question-bottom"><div className="question-count">0{q+1} <span>/ 0{questions.length}</span></div><div className="question-controls"><button onClick={()=>setQ(v=>(v+questions.length-1)%questions.length)} aria-label="Previous question">←</button><button onClick={()=>setQ(v=>(v+1)%questions.length)} aria-label="Next question">→</button></div><span className="mono">LET IT SIT WITH YOU.</span></div>
   </section>

   <section className="explore section-pad" id="explore">
    <div className="section-label"><span>03 / INSIDE THE SPACE</span><span>WAYS OF BEING CURIOUS</span></div>
    <div className="explore-heading"><h2>Curiosity has<br/><em>many forms.</em></h2><p>There isn't one format for discovery. We create different ways for people to meet, notice, question and try.</p></div>
    <div className="mode-list">{modes.map((m,i)=>{const Icon=m.icon;return <motion.article className="mode-row" key={m.n} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-70px"}} transition={{duration:.6,delay:i*.08}}><span className="mode-number">{m.n}</span><div className="mode-icon"><Icon size={29} strokeWidth={1.35}/></div><div className="mode-copy"><span>{m.tag}</span><h3>{m.title}</h3><p>{m.desc}</p></div><ArrowUpRight className="mode-arrow"/></motion.article>})}</div>
   </section>

   <section className="method">
    <div className="method-left"><span className="section-label-light">04 / OUR WAY OF WORKING</span><h2>Stay with<br/>the <em>question.</em></h2><p>We don't force every exploration towards a neat ending. We stay curious, stay close to reality, and let the next step emerge from what we learn.</p><div className="notebook"><NotebookPen size={24}/><span>NOTES FROM THE FIELD</span><span className="notebook-lines">///////</span></div></div>
    <div className="method-right">{["Notice","Question","Gather","Explore","Experiment","Reflect"].map((s,i)=><motion.div className="method-step" key={s} initial={{opacity:0,x:35}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.1}}><span>0{i+1}</span><b>{s}</b><Plus size={15}/></motion.div>)}</div>
   </section>

   <section className="principles section-pad">
    <div className="section-label"><span>05 / WHAT WE BELIEVE</span><span>OUR COMPASS, NOT A RULEBOOK</span></div>
    <div className="principles-grid"><h2>Keep the<br/><em>mind open.</em></h2><div className="principle-list">{principles.map((p,i)=><div className="principle" key={p[0]}><span>0{i+1}</span><div><h3>{p[0]}</h3><p>{p[1]}</p></div></div>)}</div></div>
   </section>

   <section className="join" id="join">
    <div className="join-decoration"><motion.div animate={{rotate:360}} transition={{duration:45,repeat:Infinity,ease:"linear"}}><Disc3 size={170} strokeWidth={.7}/></motion.div><div className="join-mic"><Radio size={48} strokeWidth={1}/></div></div>
    <div className="join-content"><span className="section-label-light">06 / THERE'S ROOM FOR YOU</span><h2>Bring a question.<br/><em>Leave with more.</em></h2><p>You don't need expertise, a polished idea, or a plan. Just a willingness to listen, contribute and explore.</p><a href="mailto:hello@thepossibilityspace.org" className="join-button">START A CONVERSATION <ArrowUpRight size={17}/></a></div>
    <div className="join-side-note">MAKE ROOM FOR<br/>WHAT'S POSSIBLE.</div>
   </section>
  </main>
  <footer><a className="brand footer-brand" href="#top"><span className="brand-mark">p.</span><span>THE POSSIBILITY<br/>SPACE</span></a><div className="footer-line">INDEPENDENT THOUGHT. SHARED CURIOSITY.</div><a href="#top" className="back-top">BACK TO TOP ↑</a><div className="copyright">© {new Date().getFullYear()} THE POSSIBILITY SPACE</div></footer>
 </div>
}
export default App;