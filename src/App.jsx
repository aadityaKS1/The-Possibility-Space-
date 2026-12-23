import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

function App(){
 return <div className="site" id="top">
  <header className="header">
   <a className="brand" href="#top" aria-label="The Possibility Space home">
    <img src="/tps-conversation-mark.svg" alt="The Possibility Space logo"/>
   </a>
   <nav aria-label="Main navigation">
    <a href="#about">About</a>
    <a href="#explore">Explore</a>
    <a href="#join" aria-label="Join The Possibility Space"><ArrowUpRight size={19}/></a>
   </nav>
  </header>
  <main>
   <section className="hero">
    <motion.div className="hero-logo" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.65,ease:"easeOut"}}>
     <img src="/tps-conversation-mark.svg" alt="The Possibility Space: two people in conversation"/>
    </motion.div>
    <motion.h1 initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.65,delay:.12}}>A place for<br/><em>possibility.</em></motion.h1>
    <a className="scroll-link" href="#about" aria-label="Scroll to about"><span></span></a>
   </section>
   <section className="about" id="about">
    <h2>Every perspective<br/>opens a <em>new way.</em></h2>
    <p>People. Stories. Conversations. A space to listen, question and explore what could be.</p>
   </section>
   <section className="explore" id="explore">
    <div className="explore-title"><span>What happens here</span><h2>Curiosity<br/><em>in motion.</em></h2></div>
    <div className="explore-links">
     <a href="#join"><span>Conversations</span><ArrowUpRight/></a>
     <a href="#join"><span>Perspectives</span><ArrowUpRight/></a>
     <a href="#join"><span>Experiments</span><ArrowUpRight/></a>
    </div>
   </section>
   <section className="join" id="join">
    <h2>Bring your<br/><em>point of view.</em></h2>
    <a href="mailto:hello@thepossibilityspace.org">Get in touch <ArrowUpRight/></a>
   </section>
  </main>
  <footer><a href="#top">The Possibility Space</a><a href="#top">↑</a></footer>
 </div>
}
export default App;