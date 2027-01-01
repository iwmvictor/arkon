import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function startMotion(main: HTMLElement, sections: HTMLElement[]) {
  const lenis = new Lenis({
    autoRaf: false,
    lerp: 0.14,
    syncTouch: false,
    prevent: (node) => node.matches('textarea,select,[data-lenis-prevent]'),
  })
  const tick = (seconds: number) => lenis.raf(seconds * 1000)
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)
  const context = gsap.context(() => {
    for (const element of sections) {
      if (element.getBoundingClientRect().top < innerHeight * 0.8) continue
      gsap.from(element, {
        y: 20,
        opacity: 0.35,
        duration: 0.62,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: element, start: 'top 80%', once: true },
      })
    }
    const backdrop = main.querySelector('.show .scene')
    if (backdrop) {
      gsap.fromTo(
        backdrop,
        { clipPath: 'inset(10% 16% round 36px)' },
        {
          clipPath: 'inset(0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: backdrop.parentElement,
            start: 'top 95%',
            end: 'top 48%',
            scrub: true,
          },
        },
      )
    }
    const cards = main.querySelectorAll('.stack .projectCard')
    cards.forEach((card, i) => {
      const next = cards[i + 1]
      if (!next || !matchMedia('(min-height: 700px)').matches) return
      gsap.to(card, {
        scale: 0.95,
        '--shade': 0.14,
        ease: 'none',
        scrollTrigger: {
          trigger: next,
          start: 'top 75%',
          end: 'top 12%',
          scrub: true,
        },
      })
    })
    const scene = main.querySelector('.scene')
    if (scene)
      gsap.fromTo(
        scene,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: scene.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
  }, main)
  return () => {
    context.revert()
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}
