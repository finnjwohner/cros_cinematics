/* ------------------------------  IMPORTS  ------------------------------ */
/* -------------------- Library Imports --------------------- */
/* ----------                Lenis                 ---------- */
import Lenis         from "lenis";
/* ----------                GSAP                  ---------- */
import gsap          from "gsap";
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitText     from 'gsap/SplitText';

/* ------------------------------   CONSTS   ----------------------------- */

export const bottomUpAnim : GSAPTweenVars = {
    yPercent: 100,
    duration: 0.4,
    stagger: 0.1,
    ease: 'power2.inOut',
    scrollTrigger: {
        start: 'top 80%',
    }
}

/* ------------------------------ ANIMATIONS ----------------------------- */

/* -------------------- Smooth Scrolling -------------------- */
export function setupLenis() {
    const lenis = new Lenis();

    function raf(time : number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
}

/* --------------------- Hero Parallax ---------------------- */
export function setupHeroParallaxTimeline() {
    const timelineHeroParallax = gsap.timeline({
      scrollTrigger: {
        trigger: 'main',
        start: 'top top',
        endTrigger: '#section-start',
        end: 'top top',
        scrub: 0.75,
      }
    })

    timelineHeroParallax.scrollTrigger!.disable();

    timelineHeroParallax.to('#background-logo', {
      top: '-25rem',
    }, 0)
    .to('hgroup', {
      yPercent: -24,
    }, 0)
    .to('#charlie', {
      yPercent: -20,
    }, 0)
    .to('#jack', {
      yPercent: -18,
    }, 0)
    .to('main header', {
      yPercent: -200,
    }, 0)
    .to('main footer', {
      yPercent: -150,
    }, 0)

    return timelineHeroParallax
}

/* ----------------------- Page Load ------------------------ */
export function setupPageLoadTimeline(timelineHeroParallax : GSAPTimeline) {
    const timelinePageLoad = gsap.timeline({
      onComplete: () => {
        timelineHeroParallax.scrollTrigger?.enable();
        ScrollTrigger.refresh(false);
      }
    });

    // Header Elements
    const navBtns = gsap.utils.toArray<HTMLElement>('main nav a');
    const logoText = SplitText.create('#logo-text', {type: 'chars', mask: 'chars'});

    // Hero Section Elements
    const heroText = SplitText.create('#hero-hgroup p', {type: 'words, lines', });
    const heroIcons = gsap.utils.toArray<HTMLElement>('hgroup img');
    const heroSubText = SplitText.create('main footer p', {type: 'lines', mask: 'lines'});
    
    // Charlie & Jack Pictures
    const headshotFigureImgs = gsap.utils.toArray<HTMLElement>('.headshots figure img');
    const headshotFigureCaptions = gsap.utils.toArray<HTMLElement>('.headshots figure figcaption');
    
    timelinePageLoad.from('#background-logo', {
      opacity: 0,
      duration: 0.6,
    }, 0.3)
    .from(navBtns.reverse(), {
      opacity: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: 'expo.inOut',
    }, '-=0.3')
    .from(logoText.chars, {
      opacity: 0,
      yPercent: 10,
      duration: 0.4,
      ease: 'expo.inOut',
      stagger: 0.01,
    }, '<')
    .from('#geo-clock', {
      opacity: 0,
      yPercent: 10,
      duration: 1,
      ease: 'expo.inOut',
    }, '<')
    .from(heroText.lines, {
      opacity: 0,
      yPercent: 30,
      duration: 0.8,
      stagger: 0.1,
    }, '-=0.5')
    .from(heroIcons, {
      xPercent: (i) => 40 + (i * 15),
      opacity: 0,
      stagger: 0.05,
      duration: 0.6,
    }, '-=0.8')
    .fromTo(headshotFigureImgs, {
      yPercent: (i) => 40 + (i * 20),
      rotationZ: 5,
      opacity: 0,
    }, {
      yPercent: 0,
      rotationZ: 0,
      opacity: 1,
      stagger: 0.05,
      duration: 0.8,
      ease: 'power2.out'
    }, '<')
    .from(headshotFigureCaptions, {
      opacity: 0,
      stagger: 0.1,
      duration: 0.3,
      ease: 'power1.out'
    }, '-=0.5')
    .from(heroSubText.lines, {
      opacity: 0,
      rotationZ: 5,
      yPercent: 100,
      duration: 0.4,
      stagger: 0.05,
    }, '-=0.5')

    return timelinePageLoad;
}

export function setupSection1() {
    // Pull 'EXPERIENCE TAILORED CONTENT' alongside the images on the right.
    ScrollTrigger.create({
      trigger: '#section-start .content-wrapper',
      start: 'top top',
      endTrigger: '#test',
      end: 'top top',
      pin: true,
      scrub: 1,
    })

    // Animate in 'EXPERIENCE TAILORED CONTENT' and accompanying body
    const selS1Heading   = '#section-start h2';
    const selS1BodyPara1 = '#section-start article p:nth-of-type(1)';
    const selS1BodyPara2 = '#section-start article p:nth-of-type(2)';

    const s1Heading      = SplitText.create(selS1Heading  , {type: 'lines', mask: 'lines'});
    const s1BodyPara1    = SplitText.create(selS1BodyPara1, {type: 'lines', mask: 'lines'});
    const s1BodyPara2    = SplitText.create(selS1BodyPara2, {type: 'lines', mask: 'lines'});

    gsap.from(s1Heading.lines  , {...bottomUpAnim, scrollTrigger: {...bottomUpAnim.scrollTrigger as object, trigger: selS1Heading  }});
    gsap.from(s1BodyPara1.lines, {...bottomUpAnim, scrollTrigger: {...bottomUpAnim.scrollTrigger as object, trigger: selS1BodyPara1}});
    gsap.from(s1BodyPara2.lines, {...bottomUpAnim, scrollTrigger: {...bottomUpAnim.scrollTrigger as object, trigger: selS1BodyPara2}});
}