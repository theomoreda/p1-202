/* Ravena Solar — formulário de simulação */
(() => {
  'use strict';

  /* DESTINO DOS PEDIDOS — preencher antes de publicar.
     FORM_ENDPOINT: URL que recebe POST multipart (Formspree, Apps Script da planilha, CRM).
     WHATSAPP_RAVENA: número da Ravena só com dígitos, com 55 e DDD. Usado quando não há
     endpoint: abre o WhatsApp com o pedido escrito (o anexo vai depois, na conversa).
     Com os dois vazios, o formulário NÃO finge sucesso: avisa que não enviou. */
  const FORM_ENDPOINT = '';
  const WHATSAPP_RAVENA = '';
  const LIMITE = 450;

  const morph = (el, mudar) => (window.ravenaMorph ? window.ravenaMorph(el, mudar) : mudar());

  const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  const lerValor = (txt) => {
    const limpo = String(txt).replace(/[^\d,.]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
    const n = parseFloat(limpo);
    return Number.isFinite(n) ? n : NaN;
  };

  const mascaraWhats = (v) => {
    const d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d.length ? `(${d}` : '';
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  };

  const erro = (campo, msg) => {
    const box = campo.closest('.campo');
    const el = box && box.querySelector('.campo__erro');
    campo.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (!el) return;
    if (!el.id) el.id = `e-${Math.random().toString(36).slice(2, 8)}`;
    const desc = (campo.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    if (!desc.includes(el.id)) campo.setAttribute('aria-describedby', [...desc, el.id].join(' '));
    el.textContent = msg || '';
    el.hidden = !msg;
  };

  // Resposta imediata ao valor da conta
  const responder = (form, valor) => {
    const box = form.querySelector('.resposta');
    if (!box) return;
    if (!Number.isFinite(valor) || valor <= 0) {
      if (!box.hidden) morph(form, () => { box.hidden = true; box.dataset.tipo = ''; });
      return;
    }
    const tipo = valor >= LIMITE ? 'sim' : 'nao';
    const mudouTipo = box.hidden || box.dataset.tipo !== tipo;
    const pintar = () => { box.hidden = false; box.dataset.tipo = tipo; preencher(box, valor); };
    if (mudouTipo) morph(form, pintar); else pintar();
  };

  const preencher = (box, valor) => {
    if (valor >= LIMITE) {
      // Faixa da oferta: redução de 75% a 90% (restam de 10% a 25% da conta)
      const min = Math.round(valor * 0.10), max = Math.round(valor * 0.25);
      box.className = 'resposta resposta--sim';
      box.innerHTML = `<strong>Na sua faixa, o sistema compensa.</strong>
        Com redução de 75% a 90%, sua conta pode ficar entre
        <span class="faixa">${brl(min)} e ${brl(max)} por mês</span>
        <small>Estimativa pela faixa geral. O número exato sai da visita técnica ao seu telhado.</small>`;
    } else {
      box.className = 'resposta resposta--nao';
      box.innerHTML = `<strong>Com conta abaixo de R$ 450, a gente desaconselha.</strong>
        O sistema não compensa o investimento nessa faixa, e preferimos dizer isso agora.
        <small>Se sua conta varia muito ao longo do ano, pode pedir a simulação mesmo assim.</small>`;
    }
  };

  const validarDados = (form) => {
    const invalidos = [];
    const nome = form.elements.nome;
    const whats = form.elements.whatsapp;
    const cidade = form.elements.cidade;

    const okNome = nome.value.trim().length >= 2;
    erro(nome, okNome ? '' : 'Escreva seu nome.');
    if (!okNome) invalidos.push(nome);

    const dig = whats.value.replace(/\D/g, '');
    const okWhats = dig.length === 11 && dig[2] === '9';
    erro(whats, okWhats ? '' : 'Confira o número: DDD + 9 dígitos, como (15) 99999-9999.');
    if (!okWhats) invalidos.push(whats);

    const okCidade = !!cidade.value;
    erro(cidade, okCidade ? '' : 'Escolha sua cidade.');
    if (!okCidade) invalidos.push(cidade);

    return invalidos;
  };

  const validarValor = (form) => {
    const campo = form.elements.valor;
    const v = lerValor(campo.value);
    const ok = Number.isFinite(v) && v > 0;
    erro(campo, ok ? '' : 'Digite o valor médio da sua conta, por exemplo 600.');
    return ok ? v : null;
  };

  const mensagemWhats = (dados) => [
    'Olá, quero pedir uma simulação de energia solar.',
    `Nome: ${dados.get('nome')}`,
    `Cidade: ${dados.get('cidade')}`,
    `Conta média: ${brl(Number(dados.get('valor')))} por mês`,
    dados.get('conta') ? 'Vou mandar a foto da conta aqui na conversa.' : '',
  ].filter(Boolean).join('\n');

  const sucesso = (form, nome) => {
    const primeiro = nome.trim().split(/\s+/)[0];
    morph(form, () => { form.innerHTML = `
      <div class="sucesso" tabindex="-1">
        <h3>Recebemos, ${primeiro.replace(/[<>&"]/g, '')}.</h3>
        <ul>
          <li><svg class="ic" aria-hidden="true"><use href="#i-whatsapp"/></svg><span><strong>Você recebe a resposta por WhatsApp no mesmo dia útil.</strong></span></li>
          <li><svg class="ic" aria-hidden="true"><use href="#i-home"/></svg><span>Se fizer sentido para você, marcamos a visita técnica ao telhado, sem custo e sem compromisso.</span></li>
        </ul>
      </div>`; });
    form.querySelector('.sucesso').focus();
  };

  const enviar = async (form) => {
    const btn = form.querySelector('button[type="submit"]');
    const falha = form.querySelector('.campo__erro--envio');
    const dados = new FormData(form);
    const valor = lerValor(dados.get('valor'));
    dados.set('valor', String(valor));
    // Marca a faixa para a equipe priorizar: abaixo de R$ 450 a Ravena desaconselha
    dados.set('faixa', valor >= LIMITE ? 'a partir de 450' : 'abaixo de 450');
    const arquivo = dados.get('conta');
    if (!(arquivo instanceof File) || !arquivo.size) dados.delete('conta');

    btn.disabled = true;
    btn.textContent = 'Enviando…';
    falha.hidden = true;
    try {
      if (FORM_ENDPOINT) {
        const r = await fetch(FORM_ENDPOINT, { method: 'POST', body: dados, headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error(String(r.status));
      } else if (WHATSAPP_RAVENA) {
        window.open(`https://wa.me/${WHATSAPP_RAVENA}?text=${encodeURIComponent(mensagemWhats(dados))}`, '_blank', 'noopener');
      } else {
        console.error('Ravena: FORM_ENDPOINT e WHATSAPP_RAVENA vazios em js/main.js; o pedido não foi enviado.');
        throw new Error('sem destino');
      }
      sucesso(form, String(dados.get('nome')));
    } catch (e) {
      btn.disabled = false;
      btn.textContent = 'Pedir simulação';
      falha.textContent = e.message === 'sem destino'
        ? 'O envio ainda não está disponível. Tente de novo mais tarde.'
        : 'Não conseguimos enviar agora. Confira sua internet e tente de novo.';
      falha.hidden = false;
    }
  };

  const iniciar = (form) => {
    const doisPassos = form.dataset.passos === '2';

    const valor = form.elements.valor;
    const whats = form.elements.whatsapp;
    const arquivo = form.elements.conta;
    const anexoTxt = form.querySelector('[data-anexo-txt]');
    const remover = form.querySelector('[data-acao="remover-anexo"]');

    valor.addEventListener('input', () => {
      valor.value = valor.value.replace(/[^\d.,]/g, '');
      erro(valor, '');
      responder(form, lerValor(valor.value));
    });
    whats.addEventListener('input', () => { whats.value = mascaraWhats(whats.value); });
    // Cidade fora das quatro atendidas: avisa, sem bloquear o envio
    const cidade = form.elements.cidade;
    const avisoCidade = form.querySelector('[data-aviso-cidade]');
    cidade.addEventListener('change', () => { if (avisoCidade) avisoCidade.hidden = cidade.value !== 'Outra'; });
    form.querySelectorAll('input, select').forEach((c) => c.addEventListener('change', () => c.getAttribute('aria-invalid') === 'true' && erro(c, '')));

    arquivo.addEventListener('change', () => {
      const f = arquivo.files[0];
      if (f && f.size > 10 * 1024 * 1024) {
        arquivo.value = '';
        anexoTxt.textContent = 'Arquivo acima de 10 MB. Tente uma foto menor ou envie sem.';
        remover.hidden = true;
        return;
      }
      anexoTxt.textContent = f ? `Anexado: ${f.name}` : 'Anexar foto ou PDF';
      remover.hidden = !f;
    });
    remover.addEventListener('click', () => {
      arquivo.value = '';
      anexoTxt.textContent = 'Anexar foto ou PDF';
      remover.hidden = true;
    });

    if (doisPassos) {
      const p1 = form.querySelector('[data-passo="1"]');
      const p2 = form.querySelector('[data-passo="2"]');
      const eco = form.querySelector('[data-eco-valor]');
      const irPara2 = () => {
        const v = validarValor(form);
        if (v === null) { valor.focus(); return; }
        eco.textContent = brl(v);
        morph(form, () => { p1.hidden = true; p2.hidden = false; });
        form.elements.nome.focus();
      };
      form.querySelector('[data-acao="continuar"]').addEventListener('click', irPara2);
      valor.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); irPara2(); } });
      form.querySelector('[data-acao="voltar"]').addEventListener('click', () => {
        morph(form, () => { p2.hidden = true; p1.hidden = false; });
        valor.focus();
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = validarValor(form);
      const invalidos = validarDados(form);
      if (v === null) invalidos.unshift(valor);
      if (invalidos.length) {
        if (doisPassos && invalidos[0] === valor) form.querySelector('[data-acao="voltar"]').click();
        invalidos[0].focus();
        return;
      }
      enviar(form);
    });
  };

  document.querySelectorAll('form.sim').forEach(iniciar);

  // Links para #simulacao (topo, barra do celular): no mouse, o cursor já vai para o campo
  document.addEventListener('click', (e) => {
    if (!e.target.closest('a[href="#simulacao"]')) return;
    const campo = document.querySelector('#simulacao input[name="valor"]');
    if (campo && matchMedia('(pointer: fine)').matches) setTimeout(() => campo.focus({ preventScroll: true }), 400);
  });

  // Resumo para mandar a quem decide junto
  const resumo = [
    'Ravena Solar · energia solar residencial (Sorocaba, Votorantim, Itu, Salto)',
    '',
    '- Compensa para conta acima de R$ 450/mês',
    '- Redução da conta: 75% a 90% (a conta não zera)',
    '- Investimento: R$ 14 mil a R$ 19 mil · retorno em 3 a 4 anos',
    '- Prazo: 45 a 60 dias até ligar; instalação em 2 dias',
    '- Equipe própria com carteira assinada, sem terceirizar',
    '- Garantia da instalação: 5 anos, incluindo infiltração',
    '- Painel 25 anos de performance · inversor 10 anos',
    '- 412 sistemas instalados · 4,8 no Google (137 avaliações) · 6 anos de empresa',
    '- Financiamento com 2 bancos, entrada zero possível',
    '',
    location.href.split('#')[0],
  ].join('\n');
  document.querySelector('[data-acao="compartilhar"]')?.addEventListener('click', () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(resumo)}`, '_blank', 'noopener');
  });

  // Barra fixa no celular some quando um formulário está na tela
  const barra = document.querySelector('.barra-fixa');
  if (barra && 'IntersectionObserver' in window) {
    const visiveis = new Set();
    const io = new IntersectionObserver((itens) => {
      itens.forEach((i) => (i.isIntersecting ? visiveis.add(i.target) : visiveis.delete(i.target)));
      const oculta = visiveis.size > 0;
      barra.classList.toggle('oculta', oculta);
      barra.setAttribute('aria-hidden', String(oculta));
      barra.querySelector('a').tabIndex = oculta ? -1 : 0;
    });
    document.querySelectorAll('form.sim').forEach((f) => io.observe(f));
  }
})();
