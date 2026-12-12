/* Ravena Solar — movimento

   Regra: pouco movimento, e cada um com uma função que nenhum outro cumpre.
   O resto da página fica parado, para que o pouco que se move chame atenção
   e não canse quem está lendo com calma para comparar orçamentos.

   Três momentos, cada um de um tipo diferente. O hero não anima: aparece pronto,
   sem esperar o JavaScript. A rolagem é a nativa do navegador (sem biblioteca).
   2. Caso real: a conta cai de R$ 780 para R$ 118 (o argumento principal).
   3. Como funciona: uma etapa em foco por vez, conforme a rolagem; o painel de fases acompanha.
   4. Formulário: muda de altura de forma contínua entre os passos (transformação).

   Títulos, listas, tabelas, imagens e números de prova não animam.
   Tudo desligado com prefers-reduced-motion; sem JS, nada fica escondido. */
(() => {
  'use strict';
  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const EASE = 'power3.out';
  const MORPH = 'power2.inOut';

  // Usado por main.js. Sem movimento, só troca o conteúdo.
  window.ravenaMorph = (el, mudar) => mudar();

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {

    /* A altura da página muda depois da carga (formulário do hero abre e troca de passo,
       resposta da simulação, FAQ). Sem recalcular, as etapas
       disparam no lugar antigo e a seção "pula". Recalcula quando a altura assenta. */
    let altura = document.body.offsetHeight, espera;
    const ro = new ResizeObserver(() => {
      const h = document.body.offsetHeight;
      if (Math.abs(h - altura) < 2) return;
      altura = h;
      clearTimeout(espera);
      espera = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(document.body);

    /* 2. Caso real: a conta cai. Toca uma vez e sempre termina em R$ 118,
          para nunca mostrar um valor intermediário que pareça resultado. */
    const depois = document.querySelector('.conta--depois');
    if (depois) {
      const valor = depois.querySelector('.conta__valor');
      const texto = valor.firstChild; // nó "R$ 118"
      valor.setAttribute('aria-label', 'R$ 118 por mês');
      const n = { v: 780 };
      // O número só aparece quando a contagem começa: sem isso a tela mostra R$ 118,
      // pula para R$ 780 ao chegar no gatilho e desce de novo.
      gsap.timeline({ scrollTrigger: { trigger: '.caso__contas', start: 'top 70%', once: true } })
        .from(valor, { autoAlpha: 0, duration: 0.3, ease: 'none', onStart: () => { texto.nodeValue = 'R$ 780'; } }, 0)
        .fromTo('.caso__seta path', { strokeDasharray: 70, strokeDashoffset: 70 }, { strokeDashoffset: 0, duration: 0.5, ease: MORPH })
        .to(n, { v: 118, duration: 1.4, ease: 'expo.out', onUpdate: () => { texto.nodeValue = `R$ ${Math.round(n.v)}`; } }, 0.2)
        .from(depois, { '--barra': 0, duration: 0.8, ease: MORPH }, 0.6);
    }

    /* 3. Como funciona: uma etapa em foco por vez.
          A etapa que passa pelo meio da tela fica em destaque; as já lidas ficam marcadas
          e a linha entre elas se preenche; as próximas ficam em tom mais suave (ainda legíveis).
          No desktop, o painel ao lado mostra em que fase a pessoa está. */
    const como = document.querySelector('.como');
    if (como) {
      como.classList.add('como--vivo');
      como.dataset.faseAtual = '1';
      como.querySelectorAll('.etapa').forEach((li) => {
        const fase = li.closest('.fase').dataset.fase;
        ScrollTrigger.create({
          trigger: li, start: 'top 55%', end: 'bottom 55%',
          onToggle: (st) => {
            li.classList.toggle('ativa', st.isActive);
            if (st.isActive) como.dataset.faseAtual = fase;
          },
          onEnter: () => li.classList.add('feita'),
          onLeaveBack: () => li.classList.remove('feita'),
        });
      });
    }

    /* 4. Formulário: altura contínua entre os passos; conteúdo novo só por opacidade. */
    window.ravenaMorph = (el, mudar) => {
      const h0 = el.offsetHeight;
      mudar();
      const h1 = el.offsetHeight;
      gsap.fromTo(el, { height: h0, overflow: 'hidden' }, { height: h1, duration: 0.4, ease: MORPH, clearProps: 'height,overflow' });
      gsap.from(el.querySelectorAll('.sim__passo:not([hidden]), .resposta:not([hidden]), .sucesso'), { autoAlpha: 0, duration: 0.35, delay: 0.1 });
    };

    return () => {
      ro.disconnect();
      clearTimeout(espera);
      window.ravenaMorph = (el, mudar) => mudar();
      const c = document.querySelector('.como');
      if (c) { c.classList.remove('como--vivo'); delete c.dataset.faseAtual; c.querySelectorAll('.etapa').forEach((li) => li.classList.remove('ativa', 'feita')); }
    };
  });

})();
