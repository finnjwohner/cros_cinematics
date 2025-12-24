/* ------------------------------  IMPORTS  ------------------------------ */
/* -------------------- Images (SVG/WEBP) ------------------- */
/* ----------                 SVGs                 ---------- */
import logo                        from './assets/Logo.svg';
import LogoInverseBlock            from './assets/LogoInverseBlock.svg';
import EqualsIcon                  from './assets/EqualsIcon.svg';
/* ----------                 WEBPs                ---------- */
import Jack                        from './assets/Jack.webp';
import Charlie                     from './assets/Charlie.webp';
import CtaIcon                     from './assets/CtaIcon.svg';
import Gym64                       from './assets/Gym64.webp';
import Pic1                        from './assets/pic1.webp'

/* --------------------    Components    -------------------- */
import GeoClock                    from './components/GeoClock';
import Button                      from './components/Button';
import Accordian                   from './components/Accordian';
import ShowcaseImg                 from './components/ShowcaseImg';

/* -------------------- HomeBrew Imports -------------------- */
import {CONST_OFFERINGS          } from './util/consts';
import {setupLenis,
        setupPageLoadTimeline,
        setupHeroParallaxTimeline,
        setupSection1            } from './util/anim';

/* -------------------- Library Imports --------------------- */
/* ----------                React                 ---------- */
import {useEffect}                 from 'react';
import {useGSAP  }                 from '@gsap/react';
/* ----------                GSAP                  ---------- */
import gsap                        from 'gsap';
import ScrollTrigger               from 'gsap/ScrollTrigger';
import SplitText                   from 'gsap/SplitText';
import TextPlugin                  from 'gsap/TextPlugin';

/* ------------------------------    INIT   ------------------------------ */
gsap.registerPlugin(ScrollTrigger, SplitText, TextPlugin);

/* ------------------------------ COMPONENT ------------------------------ */
function App() {
  useEffect(() => {
    // Setup smooth scrolling (inertia based).
    setupLenis();
  })

  useGSAP(() => {
    setupPageLoadTimeline(setupHeroParallaxTimeline());
    setupSection1();

    // Make the final section part stick to the top as the footer slides in.
    ScrollTrigger.create({
      trigger: '#section-end',
      start: 'bottom bottom',
      pin: true,
      pinSpacing: false,
      pinSpacer: undefined,
    });
  }, [])

  return (
    <>
      <main>
        <img src={logo} id="background-logo"/>
        <header className="flex-hztl">
          <hgroup>
            <h1 className="g-sb" id="logo-text">CROS Cinematics</h1>
            <GeoClock/>
          </hgroup>
          <nav className="flex-hztl">
            <a>OUR STUFF</a>
            <a>WHO WE ARE</a>
            <a>CREATE WITH US<img src={CtaIcon}/></a>
          </nav>
        </header>
        <div className="flex-hztl">
          <hgroup id="hero-hgroup">
            <p>Content<br/>
            <span className="gm-r title">engineers</span><span id="for">for</span><br/>
            <span id="bottom-line">the new future.</span></p>
            <img src={LogoInverseBlock}/>
            <img src={EqualsIcon}/>
          </hgroup>
          <div className="headshots flex-hztl">
            <figure id="charlie">
              <img src={Charlie}/>
              <figcaption className="g-sb">(Charlie)</figcaption>
            </figure>
            <figure id="jack">
              <img src={Jack}/>
              <figcaption className="g-sb">(Jack)</figcaption>
            </figure>
          </div>
        </div>
        <footer className="flex-hztl">
          <div className="flex-hztl">
            <p className="g-r">EDINBURGH BASED<br/><span>CREATING GLOBALLY</span></p>
            <p className="g-r">HUMAN TOUCH<br/><span>CINEMATIC FINISH</span></p>
            <p className="g-r">EST. 2025<br/><span>40M+ REACHED</span></p>
            <div id="grid-art"></div>
          </div>
          <p className="g-r" id="scroll-cta">SCROLL<br/>TO EXPLORE</p>
        </footer>
      </main>
      <section id="section-start" className="flex-hztl">
        <div>
          <div className="content-wrapper">
            <h2 className="g-m" style={{marginBottom: '10rem'}}>EXPERIENCE<br/>TAILORED<br/>CONTENT</h2>
            <div className="flex-vert" style={{alignItems: 'end', width: '75%'}}>
              <div className="flex-hztl" style={{width: 'fit-content'}}>
                <h3>(Our vision)</h3>
                <article>
                  <p>
                    We’re Charlie and Jack. Two creative professionals with a shared vision to make high impact digital 
                    content that feels personal, purposeful, and aligned with what matters to you. With years of hands 
                    on experience, industry certifications, and a deep understanding of how people engage with media, 
                    we build content strategies and visuals that not just work, but work for you.
                  </p>
                  <br/>
                  <p>
                    At CROS Cinematics, we don’t just make content, we craft experiences. Every frame, photo, and story 
                    is designed to connect with your audience and move your goals forward. Whether you’re a brand, 
                    business, or institution, we’ll help you stand out with content that feels uniquely yours.
                  </p>
                </article>
              </div>
              <Button text="LEARN ABOUT OUR WORK" color="#080808" bgColor="#f4f4f4"/>
            </div>
          </div>
        </div>
        <div className="flex-vert">
          <ShowcaseImg i={1} img={Pic1} heading="Spain" year="2025"/>
          <ShowcaseImg i={2} img={Gym64} heading="Gym64" year="2025" id="test"/>
        </div>
      </section>
      <section>
        <header className="flex-hztl" style={{alignItems: 'last baseline', justifyContent: 'space-between'}}>
          <h2 className="g-m">FEATURED<br/><span style={{marginLeft: '20rem'}}>WORKS</span></h2>
          <p style={{fontSize: '3rem'}}>(9)</p>
        </header>
        <div className="carousel">

        </div>
        <Button text="VIEW ALL WORKS" color="#000" bgColor="#fff" style={{float: 'right', marginTop: '50rem'}}/>
      </section>
      <section className="flex-hztl" style={{paddingTop: '20rem'}}>
        <h3>(Our solutions)</h3>
        <article className="flex-hztl" style={{boxSizing: 'border-box', padding: '0 calc(12vw - 7rem)'}}>
          <p style={{marginRight: '2rem'}}>
            We design creative solutions that reflect your goals, audience, and personality. We don’t offer 
            one-size-fits-all services, every project begins with understanding you. The best content isn’t 
            just seen, it’s felt. That’s why every project starts with your story, your goals, and your 
            audience. Because when content is truly personal, it becomes powerful. That’s why we combine 
            strategy with creativity to produce content that doesn’t just look good, but works hard for you.
          </p>
          <p>
            Whether it’s a social media campaign, a brand story, or a full-scale video production, 
            we approach each project with focus and intention, ensuring that every frame serves a purpose. 
            From planning to post-production, we keep collaboration at the core. We listen, we adapt, 
            and we refine until your vision comes to life in a way that feels authentic, distinctive, 
            and entirely yours. Our solutions aren’t about chasing trends, they’re about creating meaningful 
            connections, building trust, and giving your audience a reason to stop scrolling. Because in 
            a world full of content, we make sure yours stands out.
          </p>
        </article>
      </section>
      <section id="section-end" style={{padding: '3rem 0'}}>
        <h2 className="g-m" style={{marginLeft: '3rem', marginBottom: '3rem'}}>WHAT WE OFFER</h2>
        <Accordian items={CONST_OFFERINGS}/>
      </section>
      <footer className="flex-vert" style={{justifyContent: 'space-evenly'}}>
        <header style={{flex: 1}}>
          <h2 className="g-m">LET'S MAKE SOMETHING<span>CREATIVE MEANINGFUL STRATEGIC</span><span>FOCUSED & INTENTFUL</span></h2>
          <Button text="TELL US ABOUT YOUR PROJECT" color="#fff" bgColor="#000"/>
        </header>
        <div className="flex-hztl" style={{flex: 1}}>
          <div style={{borderRight: '2px solid #080808', padding: '3rem 6rem 0 6rem', justifyContent: 'space-between'}} className="flex-vert">
            <div>
              <h3 className="g-sb">Get in Touch</h3>
              <ul>
                <li className="g-m">+44 8173 822914</li>
                <li className="g-m">hello@croscinematics.com</li>
                <li className="g-m">Instagram</li>
                <li className="g-m">LinkedIn</li>
              </ul>
            </div>
            <div className="flex-hztl">
              <h4 className="g-r">Made by Finn</h4>
            </div>
          </div>
          <div style={{flex: 1, padding: '3rem 6rem 0 6rem', justifyContent: 'space-between'}} className="flex-vert">
            <div>
              <h3 className="g-sb">More</h3>
              <ul>
                <li className="g-m">OUR STUFF</li>
                <li className="g-m">CREATE WITH US</li>
                <li className="g-m">WHO WE ARE</li>
                <li className="g-m">CASE STUDIES</li>
                <li className="g-m">THE STUDIO</li>
              </ul>
            </div>
            <div className="flex-hztl" style={{justifyContent: 'space-between'}}>
              <h4 className="g-r">©2026 CROS Cinematics, LLC</h4>
              <h4 className="g-r">Terms of Use</h4>
              <h4 className="g-r">Privacy & Cookies</h4>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
