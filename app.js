/* ═══════════════════════════════════════════════════════════════
   SysManager · Gartner DA 2026 · BANT Qualification App
   app.js – v1.0 · Abril 2026
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ─── CONFIG ─── */
// Substitua pelo URL do seu Google Apps Script implantado:
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzU33PajPOQapY843WJ6231I0lNlLGdXzcxb8VRK4DVGtwq4X6CNM8ucPjc-VqOBlSAww/exec';

/* ─── PERGUNTAS ─── */
const QUESTIONS = [
  {
    id: 'p1',
    num: 1,
    tag: 'NEED',
    text: 'Qual dessas situações mais se parece com a realidade de dados & IA na sua empresa hoje?',
    multiple: false,
    maxSelect: 1,
    options: [
      'Dados em silos, sem visão integrada — tomamos decisões na intuição',
      'Dados centralizados, mas IA ainda em PoC, sem escalar',
      'Modelos em produção, mas governança e confiabilidade são os gargalos',
      'IA embarcada nos processos — buscamos expansão e maturidade'
    ]
  },
  {
    id: 'p2',
    num: 2,
    tag: 'NEED',
    text: 'Qual é o maior obstáculo que impede sua empresa de escalar IA hoje?',
    multiple: false,
    maxSelect: 1,
    options: [
      'Legado tecnológico sem documentação ou arquitetura integrável',
      'Falta de fundação de dados confiável para treinar e alimentar modelos',
      'Ausência de governança, compliance e explicabilidade dos modelos',
      'Dificuldade de contratar e reter talentos em dados & IA',
      'Não temos uma estratégia clara — sabemos que precisamos, mas não sabemos por onde começar'
    ]
  },
  {
    id: 'p3',
    num: 3,
    tag: 'NEED',
    text: 'O Gartner aponta que 95% das iniciativas de IA não geram retorno mensurável. Como você avalia o ROI das iniciativas de IA na sua empresa?',
    multiple: false,
    maxSelect: 1,
    options: [
      'Não conseguimos medir — não temos KPIs definidos para IA',
      'Temos indicadores, mas os resultados ainda não justificam o investimento',
      'Alguns projetos entregaram valor, mas não é consistente',
      'Mensuramos com clareza e temos casos de sucesso escalando'
    ]
  },
  {
    id: 'p4',
    num: 4,
    tag: 'AUTHORITY',
    text: 'Qual é o seu papel no processo de decisão de iniciativas de dados, IA ou transformação digital?',
    multiple: false,
    maxSelect: 1,
    options: [
      'Sou o decisor principal ou faço parte do comitê executivo',
      'Influencio a decisão e tenho acesso direto a quem aprova',
      'Preparo análises e recomendações para a liderança',
      'Sou usuário ou executor das iniciativas'
    ]
  },
  {
    id: 'p5',
    num: 5,
    tag: 'BUDGET',
    text: 'Como está estruturado o orçamento para iniciativas de dados & IA em 2025/2026 na sua organização?',
    multiple: false,
    maxSelect: 1,
    options: [
      'Orçamento aprovado e disponível para novas iniciativas',
      'Em processo de aprovação — temos proposta em avaliação',
      'Não há orçamento dedicado, depende de aprovação caso a caso',
      'Ainda não mapeamos o investimento necessário'
    ]
  },
  {
    id: 'p6',
    num: 6,
    tag: 'TIMELINE',
    text: 'Existe algum evento de negócio criando urgência para avançar com IA ou dados em 2026?',
    hint: 'Selecione até 2 opções',
    multiple: true,
    maxSelect: 2,
    options: [
      'Deadline regulatório (LGPD, BACEN, ANEEL, ANP)',
      'Lançamento de produto ou nova linha de negócio',
      'Pressão competitiva — concorrentes avançando mais rápido',
      'Auditoria, compliance ou exigência do board',
      'Nenhum evento específico — é uma prioridade estratégica de médio prazo'
    ]
  },
  {
    id: 'p7',
    num: 7,
    tag: 'NEED / FIT',
    text: 'Dentre os temas em destaque no Gartner Data & Analytics 2026, quais são prioridade na sua agenda?',
    hint: 'Selecione até 3 opções',
    multiple: true,
    maxSelect: 3,
    options: [
      'Agentic AI e automação de decisões autônomas',
      'Data Fabric e integração de dados em ambientes híbridos',
      'Governança de IA, confiabilidade e explicabilidade (AI Trust)',
      'Analytics aumentado com GenAI para usuários de negócio',
      'Modernização de legado para habilitar IA',
      'Monetização e criação de valor com dados'
    ]
  },
  {
    id: 'p8',
    num: 8,
    tag: 'TIMELINE',
    text: 'Em quanto tempo sua empresa pretende ter uma iniciativa de IA em produção ou escalar as existentes?',
    multiple: false,
    maxSelect: 1,
    options: [
      'Nos próximos 3 meses',
      'Entre 3 e 6 meses',
      'Entre 6 e 12 meses',
      'Mais de 12 meses / ainda indefinido'
    ]
  },
  {
    id: 'p9',
    num: 9,
    tag: 'ENGAJAMENTO',
    text: 'O que você gostaria de receber como próximo passo da SysManager?',
    multiple: false,
    maxSelect: 1,
    options: [
      'Uma conversa com especialista sobre meu desafio específico',
      'Um assessment rápido de maturidade em IA (3–5 semanas)',
      'Cases e benchmarks do meu setor',
      'Conteúdo técnico: artigos, frameworks e metodologias',
      'Apenas estou explorando o mercado por agora'
    ]
  },
  {
    id: 'p10',
    num: 10,
    tag: 'ENGAJAMENTO',
    text: 'Qual frase melhor descreve como você quer que sua empresa seja reconhecida em IA?',
    multiple: false,
    maxSelect: 1,
    options: [
      '"Somos referência em dados e IA no nosso setor"',
      '"Usamos IA para operar mais rápido que a concorrência"',
      '"Nossa IA é confiável, explicável e bem governada"',
      '"Construímos capacidade interna — não dependemos só de fornecedores"'
    ]
  }
];

/* ─── STATE ─── */
let state = {
  currentScreen: 0,
  currentQuestion: 0,
  identification: {},
  answers: {}, // { p1: 0, p6: [0,2], ... }
  bantScore: 0,
  bantClass: '',
  solucaoRec: '',
  pendingSubmit: null,
  inactivityTimer: null
};

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const INACTIVITY_TIMEOUT = 180000; // 180 seconds

/* ═══ SCREEN TRANSITIONS ═══ */
function goToScreen(n) {
  const prev = document.querySelector('.screen.active');
  const next = document.getElementById('screen-' + n);
  if (!next || prev === next) return;

  if (prev) {
    prev.classList.add('exit-anim');
    setTimeout(() => {
      prev.classList.remove('active', 'exit-anim');
    }, 320);
  }

  // Small delay so exit animation starts first
  setTimeout(() => {
    next.classList.add('active');
    next.scrollTop = 0;
  }, 30);

  state.currentScreen = n;
  resetInactivity();
}

/* ═══ INACTIVITY RESET ═══ */
function resetInactivity() {
  clearTimeout(state.inactivityTimer);
  if (state.currentScreen === 0) return;
  state.inactivityTimer = setTimeout(() => {
    resetApp();
  }, INACTIVITY_TIMEOUT);
}

function bindInactivityEvents() {
  ['touchstart', 'click', 'keydown', 'mousemove'].forEach(ev => {
    document.addEventListener(ev, resetInactivity, { passive: true });
  });
}

/* ═══ TELA 0: START ═══ */
function startApp() {
  goToScreen(1);
}

/* ═══ TELA 1: VALIDATION ═══ */
function validateAndContinue() {
  const fields = [
    { id: 'f-nome',     errId: 'err-nome',     validate: v => v.trim().length >= 2, msg: 'Informe seu nome completo.' },
    { id: 'f-email',    errId: 'err-email',    validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Informe um e-mail válido.' },
    { id: 'f-telefone', errId: 'err-telefone', validate: v => v.replace(/\D/g, '').length >= 10, msg: 'Informe um telefone válido.' },
    { id: 'f-empresa',  errId: 'err-empresa',  validate: v => v.trim().length >= 2, msg: 'Informe o nome da empresa.' },
    { id: 'f-cargo',         errId: 'err-cargo',         validate: v => v !== '', msg: 'Selecione seu cargo.' },
    { id: 'f-setor',         errId: 'err-setor',         validate: v => v !== '', msg: 'Selecione a área de atuação.' },
    { id: 'f-setor-interno', errId: 'err-setor-interno', validate: v => v.trim().length >= 2, msg: 'Informe o setor em que você atua.' }
  ];

  let valid = true;

  fields.forEach(({ id, errId, validate, msg }) => {
    const el = document.getElementById(id);
    const err = document.getElementById(errId);
    const val = el.value;
    if (!validate(val)) {
      el.classList.add('invalid');
      err.textContent = msg;
      valid = false;
    } else {
      el.classList.remove('invalid');
      err.textContent = '';
    }
  });

  if (!valid) return;

  state.identification = {
    nome:          document.getElementById('f-nome').value.trim(),
    email:         document.getElementById('f-email').value.trim(),
    telefone:      document.getElementById('f-telefone').value.trim(),
    empresa:       document.getElementById('f-empresa').value.trim(),
    cargo:         document.getElementById('f-cargo').value,
    setor:         document.getElementById('f-setor').value,
    setor_interno: document.getElementById('f-setor-interno').value.trim()
  };

  state.currentQuestion = 0;
  renderQuestion(0);
  goToScreen(2);
}

/* Phone mask */
function applyPhoneMask(input) {
  let v = input.value.replace(/\D/g, '').slice(0, 11);
  if (v.length <= 10) {
    v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
  } else {
    v = v.replace(/^(\d{2})(\d{5})(\d{0,4})$/, '($1) $2-$3');
  }
  input.value = v;
}

/* ═══ TELA 2: QUIZ ═══ */
function renderQuestion(idx) {
  const q = QUESTIONS[idx];
  const container = document.getElementById('quiz-container');
  const selected = state.answers[q.id] || (q.multiple ? [] : null);

  const letters = q.options.map((opt, i) => {
    const isSelected = q.multiple
      ? (Array.isArray(selected) && selected.includes(i))
      : selected === i;
    return `
      <button
        class="option-btn${isSelected ? ' selected' : ''}"
        id="opt-${idx}-${i}"
        onclick="selectOption(${idx}, ${i})"
        aria-pressed="${isSelected}"
      >
        <span class="option-letter">${LETTERS[i]}</span>
        <span class="option-text">${q.options[i]}</span>
      </button>
    `;
  }).join('');

  container.innerHTML = `
    <div class="question-slide">
      <p class="question-number">
        Pergunta ${q.num} de ${QUESTIONS.length}
        <span class="question-tag">${q.tag}</span>
      </p>
      <h2 class="question-text">${q.text}</h2>
      ${q.hint ? `<p class="question-hint">${q.hint}</p>` : ''}
      <div class="options-grid" role="group" aria-label="Opções da pergunta ${q.num}">
        ${letters}
      </div>
    </div>
  `;

  // Update progress
  const pct = Math.round(((idx + 1) / QUESTIONS.length) * 100);
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('progress-label').textContent = `${idx + 1} / ${QUESTIONS.length}`;

  // Nav buttons
  document.getElementById('btn-prev').style.display = idx === 0 ? 'none' : 'inline-flex';
  updateNextButton(idx);
}

function selectOption(qIdx, optIdx) {
  const q = QUESTIONS[qIdx];
  const key = q.id;

  if (q.multiple) {
    let selected = Array.isArray(state.answers[key]) ? [...state.answers[key]] : [];
    if (selected.includes(optIdx)) {
      selected = selected.filter(i => i !== optIdx);
    } else {
      if (selected.length >= q.maxSelect) selected.shift();
      selected.push(optIdx);
    }
    state.answers[key] = selected;
  } else {
    state.answers[key] = optIdx;
  }

  // Re-render options (partial update)
  q.options.forEach((_, i) => {
    const btn = document.getElementById(`opt-${qIdx}-${i}`);
    if (!btn) return;
    const isSelected = q.multiple
      ? state.answers[key].includes(i)
      : state.answers[key] === i;
    btn.classList.toggle('selected', isSelected);
    btn.setAttribute('aria-pressed', isSelected);
    btn.querySelector('.option-letter').style.background = isSelected ? 'var(--blue)' : '';
    btn.querySelector('.option-letter').style.color = isSelected ? 'var(--white)' : '';
  });

  updateNextButton(qIdx);
  resetInactivity();
}

function updateNextButton(qIdx) {
  const q = QUESTIONS[qIdx];
  const ans = state.answers[q.id];
  let hasAnswer = false;
  if (q.multiple) {
    hasAnswer = Array.isArray(ans) && ans.length > 0;
  } else {
    hasAnswer = ans !== null && ans !== undefined;
  }
  const btn = document.getElementById('btn-next');
  btn.disabled = !hasAnswer;
  btn.textContent = qIdx === QUESTIONS.length - 1 ? 'Finalizar →' : 'Próxima →';
}

function nextQuestion() {
  const idx = state.currentQuestion;
  if (idx < QUESTIONS.length - 1) {
    state.currentQuestion++;
    renderQuestion(state.currentQuestion);
  } else {
    submitQuiz();
  }
}

function prevQuestion() {
  if (state.currentQuestion > 0) {
    state.currentQuestion--;
    renderQuestion(state.currentQuestion);
  }
}

/* ═══ BANT SCORING ═══ */
function getAnswerIdx(qId) {
  return state.answers[qId]; // number or array
}

function calcBANT() {
  let score = 0;

  // Budget: P5 = A(0) ou B(1)
  const p5 = getAnswerIdx('p5');
  if (p5 === 0 || p5 === 1) score++;

  // Authority: P4 = A(0) ou B(1)
  const p4 = getAnswerIdx('p4');
  if (p4 === 0 || p4 === 1) score++;

  // Need: P1 = A(0) ou B(1), OU P3 = A(0) ou B(1)
  const p1 = getAnswerIdx('p1');
  const p3 = getAnswerIdx('p3');
  if (p1 === 0 || p1 === 1 || p3 === 0 || p3 === 1) score++;

  // Timeline: P6 ≠ só E(4), OU P8 = A(0) ou B(1)
  const p6 = getAnswerIdx('p6'); // array
  const p8 = getAnswerIdx('p8');
  const p6OnlyE = Array.isArray(p6) && p6.length === 1 && p6[0] === 4;
  const p6HasUrgency = Array.isArray(p6) && p6.length > 0 && !p6OnlyE;
  const p8Fast = p8 === 0 || p8 === 1;
  if (p6HasUrgency || p8Fast) score++;

  // Classification
  let bantClass = '';
  if (score >= 3) bantClass = 'ALTO';
  else if (score === 2) bantClass = 'MÉDIO';
  else bantClass = 'BAIXO';

  return { bantScore: score, bantClass };
}

/* ─── SOLUTION MAPPING ─── */
function calcSolution() {
  const p2 = getAnswerIdx('p2');
  const p7 = getAnswerIdx('p7') || [];
  const p9 = getAnswerIdx('p9');

  const solutions = new Set();

  // P2=A(0) or P7=E(4)
  if (p2 === 0 || p7.includes(4)) solutions.add('Agentic Legacy Modernization');
  // P2=B(1) or P7=B(1)/F(5)
  if (p2 === 1 || p7.includes(1) || p7.includes(5)) solutions.add('Data & AI Transformation');
  // P2=C(2) or P7=A(0)/C(2)
  if (p2 === 2 || p7.includes(0) || p7.includes(2)) solutions.add('AI Solutions');
  // P2=D(3) or P7=D(3)
  if (p2 === 3 || p7.includes(3)) solutions.add('WorkforceAI');
  // P9=A(0) or P9=B(1)
  if (p9 === 0 || p9 === 1) solutions.add('Digital Products');

  if (solutions.size === 0) solutions.add('Data & AI Transformation');
  return [...solutions].join(' / ');
}

/* ═══ ANSWER LABELS ═══ */
function getLabel(qId) {
  const q = QUESTIONS.find(q => q.id === qId);
  if (!q) return '';
  const ans = state.answers[qId];
  if (q.multiple) {
    if (!Array.isArray(ans) || ans.length === 0) return '';
    return ans.map(i => `${LETTERS[i]}) ${q.options[i]}`).join(' | ');
  }
  if (ans === null || ans === undefined) return '';
  return `${LETTERS[ans]}) ${q.options[ans]}`;
}

/* ═══ SUBMIT ═══ */
function buildPayload() {
  const { bantScore, bantClass } = calcBANT();
  const solucaoRec = calcSolution();
  state.bantScore = bantScore;
  state.bantClass = bantClass;
  state.solucaoRec = solucaoRec;

  return {
    timestamp:     new Date().toISOString(),
    nome:          state.identification.nome,
    email:         state.identification.email,
    telefone:      state.identification.telefone,
    empresa:       state.identification.empresa,
    cargo:         state.identification.cargo,
    setor:         state.identification.setor,
    setor_interno: state.identification.setor_interno,
    p1:  getLabel('p1'),
    p2:  getLabel('p2'),
    p3:  getLabel('p3'),
    p4:  getLabel('p4'),
    p5:  getLabel('p5'),
    p6:  getLabel('p6'),
    p7:  getLabel('p7'),
    p8:  getLabel('p8'),
    p9:  getLabel('p9'),
    p10: getLabel('p10'),
    bant_score: bantScore,
    bant_class: bantClass,
    solucao_rec: solucaoRec
  };
}

function submitQuiz() {
  const payload = buildPayload();
  state.pendingSubmit = payload;

  goToScreen(3);

  // Simulated minimum display time + actual fetch
  const minDisplay = new Promise(r => setTimeout(r, 2500));
  const fetchPromise = sendToSheet(payload);

  Promise.all([minDisplay, fetchPromise])
    .then(([, ok]) => {
      showResult(ok);
    })
    .catch(() => {
      showResult(false);
    });
}

function sendToSheet(payload) {
  // If no script URL configured, resolve gracefully in demo mode
  if (APPS_SCRIPT_URL.includes('SEU_DEPLOYMENT_ID_AQUI')) {
    return Promise.resolve(true);
  }
  return fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
    .then(() => true)
    .catch(() => false);
}

function retrySubmit() {
  if (!state.pendingSubmit) return;
  document.getElementById('retry-error').style.display = 'none';
  sendToSheet(state.pendingSubmit).then(ok => {
    if (!ok) document.getElementById('retry-error').style.display = 'block';
  });
}

/* ═══ TELA 4: RESULT ═══ */
const RESULTS = {
  ALTO: {
    title: 'Você está no grupo dos 5%.',
    message: 'Identificamos que sua empresa tem as condições certas para escalar IA com resultado mensurável. Um especialista SysManager entrará em contato nas próximas 24 horas.',
    badge: 'Lead Qualificado ✓',
    color: 'var(--blue)'
  },
  MÉDIO: {
    title: 'Ótimo momento para conversar.',
    message: 'Identificamos desafios concretos que a SysManager pode ajudar a resolver. Vamos agendar uma conversa estratégica?',
    badge: 'Em Avaliação',
    color: 'var(--pink)'
  },
  BAIXO: {
    title: 'Que bom ter você no Gartner DA 26!',
    message: 'Vamos te enviar conteúdos e cases de sucesso para apoiar sua jornada de transformação com IA.',
    badge: 'Nutrição',
    color: 'var(--violet)'
  }
};

function showResult(saveOk) {
  const res = RESULTS[state.bantClass] || RESULTS['BAIXO'];

  const title = document.getElementById('result-title');
  title.textContent = res.title;
  title.style.color = res.color;

  document.getElementById('result-message').textContent = res.message;

  const retryEl = document.getElementById('retry-error');
  retryEl.style.display = saveOk ? 'none' : 'block';

  goToScreen(4);
}

/* ═══ RESET ═══ */
function resetApp() {
  // Clear state
  state = {
    currentScreen: 0,
    currentQuestion: 0,
    identification: {},
    answers: {},
    bantScore: 0,
    bantClass: '',
    solucaoRec: '',
    pendingSubmit: null,
    inactivityTimer: null
  };

  // Clear form
  document.getElementById('form-identification').reset();
  document.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
  document.querySelectorAll('.field-error').forEach(el => el.textContent = '');

  // Clear quiz
  document.getElementById('quiz-container').innerHTML = '';

  goToScreen(0);
}

/* ═══ INIT ═══ */
document.addEventListener('DOMContentLoaded', () => {

  // ── Modo Totem: ativado via ?totem=1 na URL ──────────────────────
  // Use a URL do totem com ?totem=1 para ativar os estilos de 43".
  // Ex: https://seu-app.netlify.app?totem=1
  // Monitores normais (15", 24", 27") usam a URL sem o parâmetro.
  if (new URLSearchParams(window.location.search).get('totem') === '1') {
    document.body.classList.add('totem-mode');
    // Aplica font-size diretamente no <html> (supera o clamp())
    document.documentElement.style.fontSize = '24px';
  }
  // Phone mask
  const phoneInput = document.getElementById('f-telefone');
  phoneInput.addEventListener('input', () => applyPhoneMask(phoneInput));

  // Clear invalid on focus
  document.querySelectorAll('.form-group input, .form-group select').forEach(el => {
    el.addEventListener('focus', () => {
      el.classList.remove('invalid');
      const errId = 'err-' + el.id.replace('f-', '');
      const err = document.getElementById(errId);
      if (err) err.textContent = '';
    });
  });

  // ── Virtual keyboard detection (totem / mobile) ──────────────────
  // Uses visualViewport API to detect when the on-screen keyboard opens,
  // shrink the screen height to avoid content being hidden, and
  // scroll the focused input into the visible area.
  function handleVirtualKeyboard() {
    const vv = window.visualViewport;
    if (!vv) return;

    // Height difference = keyboard height
    const keyboardHeight = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
    const isOpen = keyboardHeight > 80; // threshold: 80px

    document.documentElement.style.setProperty('--keyboard-height', keyboardHeight + 'px');
    document.body.classList.toggle('keyboard-open', isOpen);

    if (isOpen) {
      // Scroll focused element into the visible viewport center
      const focused = document.activeElement;
      if (focused && focused !== document.body && focused.tagName !== 'BUTTON') {
        setTimeout(() => {
          focused.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      }
    }
  }

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', handleVirtualKeyboard);
    window.visualViewport.addEventListener('scroll', handleVirtualKeyboard);
  }

  bindInactivityEvents();
  goToScreen(0);
});
