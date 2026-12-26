import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Sem movimento para quem pede menos: rolagem nativa e conteúdo já visível.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  // Pulo sem rolagem visível, usado pelo voo direto da ilha.
  window.addEventListener('jump', (event) => lenis.scrollTo((event as CustomEvent<number>).detail, { immediate: true, force: true }));
  // Estes links pulam direto para a seção, que surge em vez de rolar até ela.
  document.querySelectorAll<HTMLAnchorElement>('[data-jump]').forEach((link) => link.addEventListener('click', (event) => {
    event.stopPropagation(); // sem o Lenis, o navegador pula sozinho
    gsap.from(link.hash, { opacity: 0, duration: 0.6, clearProps: 'opacity' });
  }));
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
    gsap.from(element, { opacity: 0, y: 32, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 85%', once: true } });
  });
}
