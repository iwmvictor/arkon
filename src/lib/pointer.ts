import { gsap } from 'gsap'

export function bindPointer(cursor: HTMLElement) {
  const dot = cursor.querySelector('i')!
  const ring = cursor.querySelector('span')!
  const xTo = gsap.quickTo(ring, 'x', { duration: 0.22, ease: 'power3.out' })
  const yTo = gsap.quickTo(ring, 'y', { duration: 0.22, ease: 'power3.out' })
  let active: HTMLElement | null = null
  let glow: HTMLElement | null = null
  let preview: HTMLElement | null = null
  const setPosition = (node: HTMLElement, x: number, y: number) => {
    node.style.setProperty('--px', x + 'px')
    node.style.setProperty('--py', y + 'px')
  }
  function reset() {
    if (active) {
      active.style.removeProperty('--mx')
      active.style.removeProperty('--my')
    }
    glow?.removeAttribute('data-lit')
    preview?.removeAttribute('data-show')
    active = glow = preview = null
  }
  function hide() {
    reset()
    delete cursor.dataset.mode
    document.documentElement.removeAttribute('data-pointer')
  }
  let lastScroll = window.scrollY
  function onScroll() {
    // A pending scroll event can arrive after pointermove at the new location.
    if (window.scrollY !== lastScroll) hide()
  }
  function move(e: PointerEvent) {
    lastScroll = window.scrollY
    const target = e.target
    if (
      e.pointerType !== 'mouse' ||
      !(target instanceof Element) ||
      target.closest(
        'input,textarea,select,label,dialog,[contenteditable],iframe',
      )
    )
      return hide()
    const x = e.clientX,
      y = e.clientY
    const button = target.closest<HTMLElement>(
      '.button:not(.light):not(:disabled)',
    )
    const surface = target.closest<HTMLElement>(
      '.art,.screen,.featured,.studioGrid button,.outcomes .quarters>div',
    )
    const thumbnail =
      (target.closest<HTMLElement>('[data-project]')
        ?.nextElementSibling as HTMLElement | null) ?? null
    if (button !== active || surface !== glow || thumbnail !== preview) reset()
    active = button
    glow = surface
    preview = thumbnail
    if (active) {
      const box = active.getBoundingClientRect()
      const dx = (x - box.left - box.width / 2) / box.width
      const dy = (y - box.top - box.height / 2) / box.height
      const scale = 6 / Math.max(0.6, Math.hypot(dx, dy))
      active.style.setProperty('--mx', dx * scale + 'px')
      active.style.setProperty('--my', dy * scale + 'px')
    }
    if (glow) {
      const box = glow.getBoundingClientRect()
      setPosition(glow, x - box.left, y - box.top)
      glow.dataset.lit = ''
    }
    if (preview) {
      const box = preview.parentElement!.getBoundingClientRect()
      // Keep the thumbnail clear of the description while following the pointer.
      setPosition(
        preview,
        box.width + 10 + (x - box.left) * 0.045,
        y - box.top - 46,
      )
      preview.dataset.show = ''
    }
    const label = target.closest('.enlarge')
      ? 'Zoom'
      : target.closest('.projectCard')
        ? 'View'
        : target.closest('.story')
          ? 'Read'
          : ''
    const mode = label
      ? 'label'
      : target.closest('a,button,summary')
        ? 'link'
        : 'plain'
    if (!cursor.dataset.mode) {
      gsap.set(ring, { x, y })
      document.documentElement.dataset.pointer = ''
    }
    if (cursor.dataset.mode !== mode) cursor.dataset.mode = mode
    if (ring.textContent !== label) ring.textContent = label
    dot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'
    xTo(x)
    yTo(y)
  }
  document.addEventListener('pointermove', move, { passive: true })
  document.addEventListener('pointerleave', hide)
  document.addEventListener('keydown', hide)
  window.addEventListener('blur', hide)
  window.addEventListener('scroll', onScroll, { passive: true })
  return () => {
    hide()
    xTo.tween.kill()
    yTo.tween.kill()
    document.removeEventListener('pointermove', move)
    document.removeEventListener('pointerleave', hide)
    document.removeEventListener('keydown', hide)
    window.removeEventListener('blur', hide)
    window.removeEventListener('scroll', onScroll)
  }
}
