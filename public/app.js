const PLACES_CATALOG = [
  {
    id: 'carneiros',
    name: 'Praia dos Carneiros & Capela de São Benedito',
    region: 'tamandare',
    regionLabel: 'Tamandaré • 8 km (12 min)',
    weatherSensitivity: 'high',
    bestCondition: 'Sol + maré baixa pela manhã',
    duration: 'Dia inteiro',
    rating: 4.9,
    recommendPct: 97,
    reviewsLabel: '4.800+ avaliações',
    travelerConsensus:
      'Viajantes elogiam a água morna, os bancos de areia e o visual da igrejinha. Alertam para chegar antes das 9h para evitar lotação dos ônibus de excursão e conferir o valor de consumação mínima dos day-uses.',
    description:
      'Cartão-postal da região: águas mornas, coqueirais, bancos de areia e a famosa igrejinha à beira-mar. De carro, você pode estacionar em um day-use (como Bora Bora ou Beijupirá) ou acessar pela faixa pública próxima à igreja.',
    carTip: 'Saia antes das 8h30 de Tamandaré para pegar estacionamento fácil e bancos de areia vazios.'
  },
  {
    id: 'maragogi-gales',
    name: 'Galés de Maragogi & Caminho de Moisés',
    region: 'sul',
    regionLabel: 'Maragogi (AL) • 42 km (50 min)',
    weatherSensitivity: 'high',
    bestCondition: 'Exige sol, pouco vento e maré ≤ 0.5m',
    duration: 'Dia inteiro',
    rating: 4.8,
    recommendPct: 94,
    reviewsLabel: '6.200+ avaliações',
    travelerConsensus:
      'Quem foi na maré baixa (≤ 0.5m) e sem vento classifica como inesquecível. Críticas mais comuns são água turva quando venta forte ou quando o mar está cheio.',
    description:
      'As famosas piscinas naturais a 6 km da costa e o banco de areia de Barra Grande (Caminho de Moisés). Reserve o dia com melhor pontuação climática da viagem para este bate-volta.',
    carTip: 'Vá pela PE-060 / AL-101 Norte bem cedo (saída ~7h30) conforme o horário da maré baixa.'
  },
  {
    id: 'antunes-maragogi',
    name: 'Praia de Antunes & Ponta de Mangue',
    region: 'sul',
    regionLabel: 'Maragogi (AL) • 36 km (42 min)',
    weatherSensitivity: 'high',
    bestCondition: 'Sol + maré seca',
    duration: 'Meio período / Dia inteiro',
    rating: 4.9,
    recommendPct: 96,
    reviewsLabel: '3.100+ avaliações',
    travelerConsensus:
      'Muitos viajantes preferem Antunes às Galés por ser acessível direto da areia, com mar azul-claro rasinho e estrutura mais tranquila sem precisar de catamarã.',
    description:
      'Mar azul-caribe bem raso e calmo no norte de Maragogi, antes do centro. Mais sossegada que as Galés e acessível direto de carro sem precisar de catamarã.',
    carTip: 'Combine com um almoço na volta em São José da Coroa Grande.'
  },
  {
    id: 'santo-aleixo',
    name: 'Ilha de Santo Aleixo (via Barra de Sirinhaém)',
    region: 'norte',
    regionLabel: 'Sirinhaém • 28 km (35 min) + lancha',
    weatherSensitivity: 'high',
    bestCondition: 'Sol + vento baixo (travessia de barco)',
    duration: 'Dia inteiro',
    rating: 4.8,
    recommendPct: 95,
    reviewsLabel: '1.900+ avaliações',
    travelerConsensus:
      'Considerada uma joia escondida por quem busca natureza preservada e menos movimento. Recomendam levar sapatilha aquática para a trilha curta e dinheiro/Pix para a travessia de lancha.',
    description:
      'Ilha vulcânica preservada com piscinas naturais esverdeadas e trilha curta até o mirante. Menos lotada que Maragogi e super próxima de Tamandaré.',
    carTip: 'Deixe o carro na Barra de Sirinhaém ou Praia de Guadalupe e pegue a lancha rápida (15 min).'
  },
  {
    id: 'porto-galinhas',
    name: 'Porto de Galinhas (Jangadas & Vila)',
    region: 'norte',
    regionLabel: 'Ipojuca • 52 km (1h05)',
    weatherSensitivity: 'medium',
    bestCondition: 'Sol pela manhã + vila à tarde',
    duration: 'Dia inteiro',
    rating: 4.7,
    recommendPct: 91,
    reviewsLabel: '9.500+ avaliações',
    travelerConsensus:
      'Excelente infraestrutura de restaurantes e lojinhas à tarde. Viajantes comentam que a praia do centro enche bastante; vale ir cedo para as jangadas e combinar com Muro Alto.',
    description:
      'Passeio clássico de jangada até as piscinas naturais em frente à vila, seguido de caminhada pelo calçadão cheio de lojinhas, cafés e restaurantes.',
    carTip: 'Use estacionamentos oficiais próximos à vila e evite horários de pico na saída (17h–18h).'
  },
  {
    id: 'muro-alto-maracaipe',
    name: 'Praia de Muro Alto & Pontal de Maracaípe',
    region: 'norte',
    regionLabel: 'Ipojuca • 56 km (1h10)',
    weatherSensitivity: 'medium',
    bestCondition: 'Qualquer dia sem chuva forte',
    duration: 'Meio período / Pôr do sol',
    rating: 4.8,
    recommendPct: 94,
    reviewsLabel: '4.100+ avaliações',
    travelerConsensus:
      'Altamente recomendada por famílias e casais: Muro Alto não tem ondas (parece uma lagoa) e o Pontal de Maracaípe é unanimidade para assistir ao pôr do sol.',
    description:
      'Muro Alto tem uma piscina natural gigante protegida por arrecifes (ótima para caiaque e stand-up); o Pontal de Maracaípe entrega o melhor pôr do sol e encontro do rio com o mar.',
    carTip: 'Fica colado em Porto de Galinhas: faça Muro Alto de manhã e Pontal no fim da tarde.'
  },
  {
    id: 'piscinas-tamandare',
    name: 'Praia de Tamandaré & Piscinas Naturais',
    region: 'tamandare',
    regionLabel: 'Tamandaré • Base (0–5 min)',
    weatherSensitivity: 'medium',
    bestCondition: 'Maré baixa + vento fraco',
    duration: 'Meio período',
    rating: 4.6,
    recommendPct: 89,
    reviewsLabel: '2.200+ avaliações',
    travelerConsensus:
      'Elogiada pela tranquilidade e clima de cidade pequena longe da agitação de Porto. Ótima para caminhadas na areia e banhos calmos na maré seca.',
    description:
      'Praia urbana tranquila com arrecifes que formam piscinas naturais próximas à areia na maré seca. Excelente para o primeiro mergulho após chegar de viagem ou para uma manhã sem pressa.',
    carTip: 'Ótima para o dia de chegada ou saída, sem precisar rodar na estrada.'
  },
  {
    id: 'sao-jose',
    name: 'São José da Coroa Grande (Piscinas de Gravatá)',
    region: 'sul',
    regionLabel: 'Divisa PE/AL • 22 km (30 min)',
    weatherSensitivity: 'medium',
    bestCondition: 'Sol + maré baixa',
    duration: 'Meio período',
    rating: 4.6,
    recommendPct: 88,
    reviewsLabel: '1.400+ avaliações',
    travelerConsensus:
      'Avaliada como ótimo custo-benefício em comparação a Maragogi, com passeios de catamarã mais baratos e menos fila.',
    description:
      'Alternativa mais rústica e econômica às piscinas de Maragogi, bem no caminho entre Tamandaré e Alagoas. Passeio de lancha ou catamarã sai direto da orla.',
    carTip: 'Fica exatamente no trajeto da PE-060 rumo a Maragogi.'
  },
  {
    id: 'saltinho',
    name: 'Reserva Biológica de Saltinho (Cachoeira & Mata Atlântica)',
    region: 'backup',
    regionLabel: 'Tamandaré • 12 km (18 min)',
    weatherSensitivity: 'low',
    bestCondition: 'Ideal para dia nublado / Plano B',
    duration: '2h a 3h',
    rating: 4.7,
    recommendPct: 90,
    reviewsLabel: '950+ avaliações',
    travelerConsensus:
      'Surpresa positiva para quem fica vários dias na região: trilha sombreada, água doce refrescante e ótimo refúgio quando o mar está agitado ou nublado.',
    description:
      'Refúgio de Mata Atlântica preservada entre Tamandaré e Rio Formoso, com trilhas leves, observação de aves e banho na Cachoeira do Saltinho. Perfeito se o mar estiver agitado.',
    carTip: 'Acesso fácil pela PE-060; leve repelente e tênis confortável.'
  },
  {
    id: 'forte-tamandare',
    name: 'Forte de Santo Inácio de Loyola & Orla',
    region: 'backup',
    regionLabel: 'Tamandaré • 3 km (7 min)',
    weatherSensitivity: 'low',
    bestCondition: 'Funciona bem mesmo nublado',
    duration: '1h30 a 2h',
    rating: 4.5,
    recommendPct: 85,
    reviewsLabel: '1.100+ avaliações',
    travelerConsensus:
      'Passeio rápido e histórico que rende boas fotos do litoral. Viajantes sugerem combinar com um almoço de peixada na orla de Tamandaré.',
    description:
      'Construção histórica do século XVII restaurada de frente para o mar de Tamandaré. Ótima opção cultural para combinar com almoço de frutos do mar na orla em dias de vento ou nuvens.',
    carTip: 'Estacionamento fácil na orla de Tamandaré.'
  },
  {
    id: 'calhetas-cabo',
    name: 'Cabo de Santo Agostinho (Calhetas & Mirante do Paraíso)',
    region: 'backup',
    regionLabel: 'Caminho REC ↔ Tamandaré • 68 km',
    weatherSensitivity: 'low',
    bestCondition: 'Parada perfeita na ida ou volta do aeroporto',
    duration: '2h a 3h',
    rating: 4.7,
    recommendPct: 92,
    reviewsLabel: '3.600+ avaliações',
    travelerConsensus:
      'Muito recomendada como parada estratégica no trajeto do aeroporto. A vista do mirante é destaque, embora a faixa de areia de Calhetas seja pequena.',
    description:
      'Enseada cercada por pedras e coqueiros com mirante panorâmico e tirolesa. Como fica no caminho entre o Aeroporto do Recife e Tamandaré, encaixa perfeitamente no dia de chegada ou retorno.',
    carTip: 'Acesso pela PE-028 saindo da rota principal; almoce com vista antes de seguir para o aeroporto.'
  }
];

const TRIP_STORAGE_KEY = 'costa_corais_trip_v2';

const state = {
  startDate: '',
  days: 17,
  profile: 'equilibrado',
  activeHub: 'tamandare',
  activeFilter: 'all',
  weather: null,
  itinerary: [],
  serverGeminiConfigured: false
};

function getDefaultStartDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

function addDaysISO(startDateStr, offset) {
  const d = new Date(`${startDateStr}T12:00:00`);
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

function formatDateBR(isoDate) {
  if (!isoDate) return '';
  const [, m, d] = isoDate.split('-');
  const date = new Date(`${isoDate}T12:00:00`);
  const weekday = date.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
  return `${weekday}, ${d}/${m}`;
}

function scoreClass(score) {
  if (score >= 78) return 'score-high';
  if (score >= 55) return 'score-med';
  return 'score-low';
}

function scoreDotClass(score) {
  if (score >= 78) return 'high';
  if (score >= 55) return 'med';
  return 'low';
}

function scoreLabel(score) {
  if (score >= 82) return `${score}/100 • Excelente`;
  if (score >= 65) return `${score}/100 • Bom`;
  if (score >= 50) return `${score}/100 • Moderado`;
  return `${score}/100 • Plano B`;
}

function getLocalApiKey() {
  return localStorage.getItem('gemini_api_key') || '';
}

function saveTripState(message = 'Salvo automaticamente') {
  try {
    localStorage.setItem(
      TRIP_STORAGE_KEY,
      JSON.stringify({
        startDate: state.startDate,
        days: state.days,
        profile: state.profile,
        itinerary: state.itinerary
      })
    );
    const pill = document.getElementById('save-status-pill');
    if (pill) {
      pill.textContent = message;
    }
  } catch {
    // ignore storage errors
  }
}

function loadSavedTripState() {
  try {
    const raw = localStorage.getItem(TRIP_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.itinerary)) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

function updateGeminiStatusIndicator() {
  const dot = document.getElementById('gemini-status-dot');
  const statusMsg = document.getElementById('server-key-status-msg');
  const hasLocal = Boolean(getLocalApiKey());
  const ready = state.serverGeminiConfigured || hasLocal;

  dot.classList.toggle('ready', ready);
  if (state.serverGeminiConfigured) {
    statusMsg.textContent = 'Chave GEMINI_API_KEY detectada no servidor. A integração está pronta para uso imediato.';
  } else if (hasLocal) {
    statusMsg.textContent = 'Chave Gemini configurada localmente no seu navegador. Pronta para analisar sua viagem.';
  } else {
    statusMsg.textContent = 'Nenhuma chave configurada no servidor. Cole sua Gemini API Key abaixo para ativar buscas e análises inteligentes com IA.';
  }
}

async function fetchStatus() {
  try {
    const res = await fetch('/api/status');
    const data = await res.json();
    state.serverGeminiConfigured = Boolean(data.geminiConfigured);
  } catch {
    state.serverGeminiConfigured = false;
  }
  updateGeminiStatusIndicator();
}

async function loadWeatherAndBuild(forceReorganize = false) {
  const badge = document.getElementById('weather-source-badge');
  badge.textContent = 'Atualizando clima...';

  try {
    const res = await fetch(`/api/weather?startDate=${encodeURIComponent(state.startDate)}&days=${state.days}`);
    const data = await res.json();
    state.weather = data;
    badge.textContent =
      data.source === 'open_meteo_live'
        ? 'Previsão real Open-Meteo (até 16 dias) + sazonal'
        : 'Estimativa sazonal (datas além de 16 dias)';
  } catch {
    badge.textContent = 'Modo offline (estimativa sazonal)';
  }

  renderBestDayHighlights();
  renderWeatherGrid();

  if (forceReorganize || !state.itinerary.length) {
    buildSmartItinerary();
  } else {
    syncItineraryLengthAndWeather();
  }
  renderItinerary();
}

function getMiddleDayIndices() {
  const indices = [];
  for (let i = 1; i < state.days - 1; i++) {
    indices.push(i);
  }
  return indices;
}

function computeBestDays() {
  if (!state.weather?.locations?.tamandare?.days) return {};
  const tamDays = state.weather.locations.tamandare.days;
  const marDays = state.weather.locations.maragogi?.days || tamDays;
  const porDays = state.weather.locations.porto?.days || tamDays;

  const middle = getMiddleDayIndices();
  const candidates = middle.length > 0 ? middle : [0];

  const sortedForMaragogi = [...candidates].sort((a, b) => marDays[b].suitability - marDays[a].suitability);
  const bestMaragogiIdx = sortedForMaragogi[0];

  const remainingForCarneiros = candidates.filter((i) => i !== bestMaragogiIdx);
  const bestCarneirosIdx =
    remainingForCarneiros.length > 0
      ? [...remainingForCarneiros].sort((a, b) => tamDays[b].suitability - tamDays[a].suitability)[0]
      : bestMaragogiIdx;

  const remainingForPorto = candidates.filter((i) => i !== bestMaragogiIdx && i !== bestCarneirosIdx);
  const bestPortoIdx =
    remainingForPorto.length > 0
      ? [...remainingForPorto].sort((a, b) => porDays[b].suitability - porDays[a].suitability)[0]
      : candidates[candidates.length - 1];

  return {
    maragogiIdx: bestMaragogiIdx,
    carneirosIdx: bestCarneirosIdx,
    portoIdx: bestPortoIdx
  };
}

function renderBestDayHighlights() {
  const container = document.getElementById('best-day-highlights');
  const tamDays = state.weather?.locations?.tamandare?.days || [];
  const marDays = state.weather?.locations?.maragogi?.days || tamDays;
  const porDays = state.weather?.locations?.porto?.days || tamDays;

  if (!tamDays.length) {
    container.innerHTML = '';
    return;
  }

  const { maragogiIdx, carneirosIdx, portoIdx } = computeBestDays();
  const mar = marDays[maragogiIdx];
  const car = tamDays[carneirosIdx];
  const por = porDays[portoIdx];

  container.innerHTML = `
    <article class="highlight-card">
      <span class="highlight-tag">Melhor Dia • Maragogi</span>
      <h3>Dia ${maragogiIdx + 1} (${formatDateBR(mar.date)})</h3>
      <p>Índice <strong>${mar.suitability}/100</strong> em Maragogi: ${mar.condition.toLowerCase()}, vento de ${mar.windMax} km/h e ${mar.rainProb}% chance de chuva. Ideal para as Galés e Caminho de Moisés.</p>
    </article>
    <article class="highlight-card">
      <span class="highlight-tag">Melhor Dia • Carneiros</span>
      <h3>Dia ${carneirosIdx + 1} (${formatDateBR(car.date)})</h3>
      <p>Índice <strong>${car.suitability}/100</strong> em Tamandaré: ${car.tempMax}°C, vento de ${car.windMax} km/h. Perfeito para passar o dia na Praia dos Carneiros e Capela de São Benedito.</p>
    </article>
    <article class="highlight-card">
      <span class="highlight-tag">Melhor Dia • Porto / Santo Aleixo</span>
      <h3>Dia ${portoIdx + 1} (${formatDateBR(por.date)})</h3>
      <p>Índice <strong>${por.suitability}/100</strong>: ${por.condition.toLowerCase()} e ${por.tempMax}°C. Ótimo para jangadas em Porto de Galinhas, Muro Alto ou lancha até a Ilha de Santo Aleixo.</p>
    </article>
  `;
}

function renderWeatherGrid() {
  const grid = document.getElementById('weather-grid');
  const loc = state.weather?.locations?.[state.activeHub];
  if (!loc) {
    grid.innerHTML = '<p>Sem dados climáticos.</p>';
    return;
  }

  grid.innerHTML = loc.days
    .map(
      (d, idx) => `
      <article class="weather-card">
        <div class="weather-card-top">
          <span class="weather-date">Dia ${idx + 1} • ${formatDateBR(d.date)}</span>
          <span class="score-badge ${scoreClass(d.suitability)}">${scoreLabel(d.suitability)}</span>
        </div>
        <div class="weather-temps">${d.tempMax}° <span style="font-size:0.9rem;color:var(--muted);font-weight:400">/ ${d.tempMin}°</span></div>
        <div class="weather-cond">${d.condition}</div>
        <div class="weather-meta">
          <span>Chuva: ${d.rainProb}% (${d.rainMm} mm)</span>
          <span>Vento: ${d.windMax} km/h</span>
          <span>UV máx: ${d.uvMax}</span>
          <span>${d.isLive ? 'Previsão real' : 'Sazonal'}</span>
        </div>
      </article>
    `
    )
    .join('');
}

function getPlaceById(id) {
  return PLACES_CATALOG.find((p) => p.id === id);
}

function createDayTemplate(i, dayWeather, bestDays) {
  const { maragogiIdx, carneirosIdx, portoIdx } = bestDays;
  let title = '';
  let stops = [];

  if (i === 0) {
    title = 'Chegada em Recife (REC), carro alugado e base em Tamandaré';
    stops = [{ id: 'piscinas-tamandare' }, { id: 'forte-tamandare' }];
  } else if (i === state.days - 1) {
    title = 'Último mergulho em Tamandaré & retorno para Recife (REC)';
    stops = [{ id: 'calhetas-cabo' }];
  } else if (i === maragogiIdx) {
    title = 'Bate-volta Maragogi: Galés & Caminho de Moisés';
    stops = [{ id: 'maragogi-gales' }, { id: 'antunes-maragogi' }];
  } else if (i === carneirosIdx) {
    title = 'Dia Clássico em Tamandaré: Praia dos Carneiros';
    stops = [{ id: 'carneiros' }];
  } else if (i === portoIdx) {
    title =
      state.profile === 'aventura'
        ? 'Ilha de Santo Aleixo ou Porto de Galinhas'
        : 'Porto de Galinhas, Muro Alto & Maracaípe';
    stops =
      state.profile === 'aventura'
        ? [{ id: 'santo-aleixo' }]
        : [{ id: 'porto-galinhas' }, { id: 'muro-alto-maracaipe' }];
  } else if (dayWeather.suitability < 60) {
    title = 'Plano B Inteligente: Ecoturismo & Gastronomia Local';
    stops = [{ id: 'saltinho' }, { id: 'forte-tamandare' }];
  } else {
    const rotation = [
      { title: 'Dia livre em Tamandaré ou repeteco em Carneiros', stops: [{ id: 'piscinas-tamandare' }] },
      { title: 'Exploração Sul: São José da Coroa Grande', stops: [{ id: 'sao-jose' }] },
      { title: 'Travessia de Lancha: Ilha de Santo Aleixo', stops: [{ id: 'santo-aleixo' }] },
      { title: 'Praia de Antunes & Ponta de Mangue (Maragogi)', stops: [{ id: 'antunes-maragogi' }] },
      { title: 'Ecoturismo: Reserva de Saltinho & Orla', stops: [{ id: 'saltinho' }] },
      { title: 'Muro Alto & Pôr do Sol no Pontal de Maracaípe', stops: [{ id: 'muro-alto-maracaipe' }] }
    ];
    const pick = rotation[(i - 1) % rotation.length];
    title = pick.title;
    stops = pick.stops;
  }

  return {
    dayNumber: i + 1,
    date: dayWeather.date,
    title,
    note: '',
    weather: dayWeather,
    stops
  };
}

function buildSmartItinerary() {
  const tamDays = state.weather?.locations?.tamandare?.days || [];
  const bestDays = computeBestDays();
  const plan = [];

  for (let i = 0; i < state.days; i++) {
    const dayWeather = tamDays[i] || {
      date: addDaysISO(state.startDate, i),
      suitability: 80,
      condition: 'Sol entre nuvens',
      tempMax: 30,
      rainProb: 15,
      windMax: 15
    };
    plan.push(createDayTemplate(i, dayWeather, bestDays));
  }

  state.itinerary = plan;
  saveTripState('Roteiro organizado e salvo');
}

function syncItineraryLengthAndWeather() {
  const tamDays = state.weather?.locations?.tamandare?.days || [];
  const bestDays = computeBestDays();
  const nextPlan = [];

  for (let i = 0; i < state.days; i++) {
    const dayWeather = tamDays[i] || {
      date: addDaysISO(state.startDate, i),
      suitability: 80,
      condition: 'Sol entre nuvens',
      tempMax: 30,
      rainProb: 15,
      windMax: 15
    };

    const existing = state.itinerary[i];
    if (existing) {
      // Preserve user stops & notes; update date & weather
      const normalizedStops = Array.isArray(existing.stops)
        ? existing.stops
        : Array.isArray(existing.stopIds)
        ? existing.stopIds.map((id) => ({ id }))
        : [];

      nextPlan.push({
        dayNumber: i + 1,
        date: dayWeather.date,
        title: existing.title,
        note: existing.note || '',
        weather: dayWeather,
        stops: normalizedStops
      });
    } else {
      nextPlan.push(createDayTemplate(i, dayWeather, bestDays));
    }
  }

  state.itinerary = nextPlan;
  saveTripState('Alterações salvas automaticamente');
}

function renderDayNavigator() {
  const nav = document.getElementById('day-navigator');
  if (!nav) return;
  nav.innerHTML = state.itinerary
    .map(
      (day) => `
      <a class="day-nav-pill" href="#day-${day.dayNumber}">
        <span class="day-nav-dot ${scoreDotClass(day.weather.suitability)}" aria-hidden="true"></span>
        <span>Dia ${day.dayNumber} (${formatDateBR(day.date).split(', ')[1] || ''})</span>
      </a>
    `
    )
    .join('');
}

function renderItinerary() {
  renderDayNavigator();
  const container = document.getElementById('itinerary-days');

  const catalogOptions = [...PLACES_CATALOG]
    .sort((a, b) => b.rating - a.rating)
    .map((p) => `<option value="${p.id}">★ ${p.rating.toFixed(1)} (${p.recommendPct}% rec.) — ${p.name}</option>`)
    .join('');

  container.innerHTML = state.itinerary
    .map((day, dayIdx) => {
      const stopsHtml = day.stops
        .map((stop, stopIdx) => {
          if (stop.custom) {
            return `
              <div class="stop-row">
                <div class="stop-info">
                  <h4>${stop.name}</h4>
                  <div class="stop-tags">
                    <span class="stop-tag">Adicionado por você</span>
                  </div>
                </div>
                <div class="stop-actions">
                  <button class="btn btn-outline btn-sm remove-stop-btn" data-day="${dayIdx}" data-stop-idx="${stopIdx}" type="button">Remover</button>
                </div>
              </div>
            `;
          }

          const place = getPlaceById(stop.id);
          if (!place) return '';
          return `
            <div class="stop-row">
              <div class="stop-info">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <h4 style="margin:0;">${place.name}</h4>
                  <span class="rating-badge">★ ${place.rating.toFixed(1)} • ${place.recommendPct}% recomendam</span>
                </div>
                <p>${place.description}</p>
                <div class="consensus-box">
                  <strong>Análise de viajantes (${place.reviewsLabel}):</strong> ${place.travelerConsensus}
                </div>
                <div class="stop-tags">
                  <span class="stop-tag">${place.regionLabel}</span>
                  <span class="stop-tag">${place.bestCondition}</span>
                  <span class="stop-tag">Carro: ${place.carTip}</span>
                </div>
              </div>
              <div class="stop-actions">
                <button class="btn btn-outline btn-sm remove-stop-btn" data-day="${dayIdx}" data-stop-idx="${stopIdx}" type="button">Remover</button>
              </div>
            </div>
          `;
        })
        .join('');

      return `
        <article id="day-${day.dayNumber}" class="day-card">
          <div class="day-card-header">
            <div>
              <p class="day-kicker">Dia ${day.dayNumber} • ${formatDateBR(day.date)}</p>
              <h3>${day.title}</h3>
            </div>
            <div class="day-weather-summary">
              <span>${day.weather.condition} • ${day.weather.tempMax}°C • Chuva ${day.weather.rainProb}%</span>
              <span class="score-badge ${scoreClass(day.weather.suitability)}">${scoreLabel(day.weather.suitability)}</span>
            </div>
          </div>

          <div class="day-stops">
            ${stopsHtml || '<p style="color:var(--muted);font-size:0.9rem;">Nenhum passeio neste dia ainda. Adicione um lugar abaixo.</p>'}
          </div>

          <div class="day-add-bar">
            <select class="inline-place-select" data-day="${dayIdx}" aria-label="Escolher lugar recomendado para o Dia ${day.dayNumber}">
              ${catalogOptions}
            </select>
            <button class="btn btn-primary btn-sm inline-add-place-btn" data-day="${dayIdx}" type="button">+ Adicionar ao Dia ${day.dayNumber}</button>
            <input class="inline-custom-input" data-day="${dayIdx}" type="text" placeholder="Ou digite outro lugar/restaurante..." aria-label="Adicionar lugar personalizado no Dia ${day.dayNumber}" />
            <button class="btn btn-outline btn-sm inline-add-custom-btn" data-day="${dayIdx}" type="button">+ Personalizado</button>
          </div>

          <div class="day-note-wrap">
            <input
              class="day-note-input"
              data-day="${dayIdx}"
              type="text"
              value="${(day.note || '').replace(/"/g, '&quot;')}"
              placeholder="Anotação do Dia ${day.dayNumber} (ex: sair às 7h30, reserva no restaurante X, levar snorkel...)"
              aria-label="Anotação do Dia ${day.dayNumber}"
            />
          </div>
        </article>
      `;
    })
    .join('');

  document.querySelectorAll('.remove-stop-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dayIdx = Number(btn.dataset.day);
      const stopIdx = Number(btn.dataset.stopIdx);
      state.itinerary[dayIdx].stops.splice(stopIdx, 1);
      saveTripState('Alteração salva');
      renderItinerary();
    });
  });

  document.querySelectorAll('.inline-add-place-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dayIdx = Number(btn.dataset.day);
      const select = document.querySelector(`.inline-place-select[data-day="${dayIdx}"]`);
      const id = select?.value;
      if (!id) return;
      const already = state.itinerary[dayIdx].stops.some((s) => !s.custom && s.id === id);
      if (!already) {
        state.itinerary[dayIdx].stops.push({ id });
        saveTripState('Passeio adicionado e salvo');
        renderItinerary();
      }
    });
  });

  document.querySelectorAll('.inline-add-custom-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dayIdx = Number(btn.dataset.day);
      const input = document.querySelector(`.inline-custom-input[data-day="${dayIdx}"]`);
      const name = input?.value.trim();
      if (!name) return;
      state.itinerary[dayIdx].stops.push({ custom: true, name });
      saveTripState('Item personalizado salvo');
      renderItinerary();
    });
  });

  document.querySelectorAll('.day-note-input').forEach((input) => {
    input.addEventListener('input', () => {
      const dayIdx = Number(input.dataset.day);
      state.itinerary[dayIdx].note = input.value;
      saveTripState('Anotação salva');
    });
  });
}

function renderPlacesCatalog() {
  const grid = document.getElementById('places-grid');
  const filtered =
    state.activeFilter === 'all'
      ? PLACES_CATALOG
      : PLACES_CATALOG.filter((p) => p.region === state.activeFilter);

  const dayOptions = Array.from({ length: state.days }, (_, i) => `<option value="${i}">Dia ${i + 1}</option>`).join('');

  grid.innerHTML = filtered
    .map(
      (place) => `
      <article class="place-card">
        <div>
          <div class="place-meta">
            <span>${place.regionLabel}</span>
            <span class="rating-badge">★ ${place.rating.toFixed(1)} • ${place.recommendPct}% rec.</span>
          </div>
          <h3>${place.name}</h3>
          <p>${place.description}</p>
          <div class="consensus-box">
            <strong>Opinião dos viajantes (${place.reviewsLabel}):</strong> ${place.travelerConsensus}
          </div>
        </div>
        <div class="place-footer">
          <select class="place-day-select" data-id="${place.id}" aria-label="Escolher dia para ${place.name}">
            ${dayOptions}
          </select>
          <button class="btn btn-outline btn-sm add-place-btn" data-id="${place.id}" type="button">
            + Adicionar ao Dia
          </button>
        </div>
      </article>
    `
    )
    .join('');

  document.querySelectorAll('.add-place-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const select = document.querySelector(`.place-day-select[data-id="${id}"]`);
      const dayIdx = Number(select?.value || 0);
      if (state.itinerary[dayIdx]) {
        const already = state.itinerary[dayIdx].stops.some((s) => !s.custom && s.id === id);
        if (!already) {
          state.itinerary[dayIdx].stops.push({ id });
          saveTripState('Passeio adicionado e salvo');
          renderItinerary();
        }
        document.getElementById(`day-${dayIdx + 1}`)?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function simpleMarkdownToHtml(text) {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const lines = escaped.split('\n');
  let html = '';
  let inList = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('### ')) {
      if (inList) { html += '</ul>'; inList = false; }
      html += `<h4>${trimmed.slice(4)}</h4>`;
    } else if (trimmed.startsWith('## ')) {
      if (inList) { html += '</ul>'; inList = false; }
      html += `<h3>${trimmed.slice(3)}</h3>`;
    } else if (trimmed.startsWith('# ')) {
      if (inList) { html += '</ul>'; inList = false; }
      html += `<h2>${trimmed.slice(2)}</h2>`;
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      if (!inList) { html += '<ul>'; inList = true; }
      html += `<li>${trimmed.slice(2)}</li>`;
    } else if (trimmed === '') {
      if (inList) { html += '</ul>'; inList = false; }
    } else {
      if (inList) { html += '</ul>'; inList = false; }
      html += `<p style="margin-bottom:8px;">${trimmed}</p>`;
    }
  }
  if (inList) html += '</ul>';

  return html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

async function runGeminiAnalysis(mode, customPrompt = '') {
  const output = document.getElementById('gemini-response-area');
  const sendBtn = document.getElementById('gemini-send-btn');
  const bestDayBtn = document.getElementById('ask-gemini-best-day-btn');

  sendBtn.disabled = true;
  bestDayBtn.disabled = true;
  output.innerHTML = `<p style="color:var(--teal);font-weight:600;">Consultando Gemini 3.5 Flash Lite e avaliando previsão, distâncias e condições...</p>`;

  try {
    const res = await fetch('/api/gemini/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        apiKey: getLocalApiKey() || undefined,
        mode,
        prompt: customPrompt,
        tripConfig: {
          startDate: state.startDate,
          days: state.days,
          profile: state.profile,
          arrival: 'Aeroporto do Recife (REC) com carro alugado',
          base: 'Tamandaré (PE)',
          currentItinerary: state.itinerary.map((d) => ({
            day: d.dayNumber,
            date: d.date,
            title: d.title,
            note: d.note || '',
            stops: d.stops.map((s) => (s.custom ? s.name : s.id))
          }))
        },
        weatherData: state.weather
      })
    });

    const data = await res.json();
    if (!res.ok) {
      output.innerHTML = `
        <div style="color:var(--danger);font-weight:600;margin-bottom:8px;">${data.error || 'Erro ao chamar Gemini.'}</div>
        <p style="font-size:0.86rem;color:var(--muted);">Clique em <strong>Configurar Gemini</strong> no topo para inserir sua Gemini API Key, ou utilize a pontuação climática automática na seção acima.</p>
      `;
      return;
    }

    const sourcesHtml =
      data.sources && data.sources.length
        ? `<div class="gemini-sources"><strong>Fontes consultadas:</strong> ${data.sources
            .map((s) => `<a href="${s.uri}" target="_blank" rel="noopener noreferrer">${s.title || s.uri}</a>`)
            .join('')}</div>`
        : '';

    output.innerHTML = `<div class="gemini-markdown">${simpleMarkdownToHtml(data.text)}</div>${sourcesHtml}`;
  } catch (err) {
    output.innerHTML = `<p style="color:var(--danger);">Erro de conexão: ${err.message}</p>`;
  } finally {
    sendBtn.disabled = false;
    bestDayBtn.disabled = false;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const startInput = document.getElementById('start-date');
  const daysInput = document.getElementById('trip-days');
  const profileSelect = document.getElementById('travel-profile');

  const saved = loadSavedTripState();
  if (saved) {
    state.startDate = saved.startDate || getDefaultStartDate();
    state.days = Math.min(30, Math.max(1, Number(saved.days) || 17));
    state.profile = saved.profile || 'equilibrado';
    state.itinerary = saved.itinerary || [];
  } else {
    state.startDate = getDefaultStartDate();
    state.days = 17;
    state.profile = 'equilibrado';
  }

  startInput.value = state.startDate;
  daysInput.value = String(state.days);
  profileSelect.value = state.profile;

  document.getElementById('trip-config-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.startDate = startInput.value || getDefaultStartDate();
    state.days = Math.min(30, Math.max(1, Number(daysInput.value) || 17));
    daysInput.value = String(state.days);
    state.profile = profileSelect.value || 'equilibrado';
    saveTripState('Configuração salva');
    renderPlacesCatalog();
    loadWeatherAndBuild(false);
  });

  document.getElementById('reorganize-weather-btn').addEventListener('click', () => {
    loadWeatherAndBuild(true);
  });

  document.querySelectorAll('.hub-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.hub-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeHub = tab.dataset.hub;
      renderWeatherGrid();
    });
  });

  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      state.activeFilter = pill.dataset.filter;
      renderPlacesCatalog();
    });
  });

  document.getElementById('ask-gemini-best-day-btn').addEventListener('click', () => {
    document.getElementById('gemini-concierge').scrollIntoView({ behavior: 'smooth' });
    runGeminiAnalysis('best_day');
  });

  document.querySelectorAll('.prompt-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const prompt = chip.dataset.prompt;
      document.getElementById('gemini-prompt-input').value = prompt;
      runGeminiAnalysis('custom', prompt);
    });
  });

  document.getElementById('gemini-chat-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('gemini-prompt-input');
    const prompt = input.value.trim();
    if (!prompt) return;
    runGeminiAnalysis('custom', prompt);
  });

  // Modal API Key
  const modal = document.getElementById('api-key-modal');
  const keyInput = document.getElementById('gemini-api-key-input');
  document.getElementById('open-api-modal-btn').addEventListener('click', () => {
    keyInput.value = getLocalApiKey();
    updateGeminiStatusIndicator();
    modal.showModal();
  });
  document.getElementById('close-api-modal-btn').addEventListener('click', () => modal.close());
  document.getElementById('clear-api-key-btn').addEventListener('click', () => {
    localStorage.removeItem('gemini_api_key');
    keyInput.value = '';
    updateGeminiStatusIndicator();
  });
  document.getElementById('api-key-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = keyInput.value.trim();
    if (val) localStorage.setItem('gemini_api_key', val);
    else localStorage.removeItem('gemini_api_key');
    updateGeminiStatusIndicator();
    modal.close();
  });

  fetchStatus();
  renderPlacesCatalog();
  initChecklist();
  loadWeatherAndBuild(false);
});

const CHECKLIST_STORAGE_KEY = 'costa_corais_checklist_v1';

const CHECKLIST_CATEGORIES = {
  docs: 'Documentos & Carro Alugado',
  praia: 'Praia & Piscinas Naturais',
  roupas: 'Roupas & Calçados',
  saude: 'Farmácia & Extras'
};

const DEFAULT_CHECKLIST = [
  { id: 'c1', cat: 'docs', text: 'CNH física ou digital (para retirar o carro em Recife)', checked: false },
  { id: 'c2', cat: 'docs', text: 'Voucher da locadora + cartão de crédito do titular', checked: false },
  { id: 'c3', cat: 'docs', text: 'RG / passagens aéreas + comprovante de hospedagem', checked: false },
  { id: 'c4', cat: 'docs', text: 'Dinheiro trocado e Pix (estacionamentos, jangadas e taxas)', checked: false },
  { id: 'c5', cat: 'praia', text: 'Sapatilha aquática ou papete (essencial nos arrecifes)', checked: false },
  { id: 'c6', cat: 'praia', text: 'Protetor solar (preferencialmente reef-safe para corais)', checked: false },
  { id: 'c7', cat: 'praia', text: 'Máscara e snorkel para Maragogi / Porto / Carneiros', checked: false },
  { id: 'c8', cat: 'praia', text: 'Capa à prova d’água para celular + canga/toalha', checked: false },
  { id: 'c9', cat: 'praia', text: 'Óculos de sol + boné ou chapéu com cordinha', checked: false },
  { id: 'c10', cat: 'roupas', text: '3 a 4 roupas de banho + saída de praia / camiseta UV', checked: false },
  { id: 'c11', cat: 'roupas', text: 'Chinelo + tênis leve (trilha de Saltinho ou Santo Aleixo)', checked: false },
  { id: 'c12', cat: 'roupas', text: 'Roupas leves para jantar na orla e vila de Porto', checked: false },
  { id: 'c13', cat: 'roupas', text: 'Corta-vento leve ou capa de chuva compacta', checked: false },
  { id: 'c14', cat: 'saude', text: 'Repelente (fim de tarde e Reserva de Saltinho)', checked: false },
  { id: 'c15', cat: 'saude', text: 'Pós-sol / hidratante e remédios pessoais (ex: enjoo para lancha)', checked: false },
  { id: 'c16', cat: 'saude', text: 'Power bank + cabo USB veicular + suporte de celular para GPS', checked: false },
  { id: 'c17', cat: 'saude', text: 'Sacola estanque ou mochila pequena para passeios de barco', checked: false }
];

let checklistItems = [];
let activeChecklistFilter = 'all';

function loadChecklist() {
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_CHECKLIST.map((item) => ({ ...item }));
}

function saveChecklist() {
  try {
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checklistItems));
  } catch {
    // ignore
  }
}

function renderChecklist() {
  const grid = document.getElementById('checklist-grid');
  const progressText = document.getElementById('checklist-progress-text');
  const progressPct = document.getElementById('checklist-progress-pct');
  const progressFill = document.getElementById('checklist-progress-fill');

  const total = checklistItems.length;
  const done = checklistItems.filter((i) => i.checked).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  progressText.textContent = `${done} de ${total} itens prontos`;
  progressPct.textContent = `${pct}%`;
  progressPct.className = `score-badge ${pct >= 80 ? 'score-high' : pct >= 40 ? 'score-med' : 'score-low'}`;
  progressFill.style.width = `${pct}%`;

  const catsToRender =
    activeChecklistFilter === 'all' || activeChecklistFilter === 'pending'
      ? Object.keys(CHECKLIST_CATEGORIES)
      : [activeChecklistFilter];

  const cardsHtml = catsToRender
    .map((catKey) => {
      let items = checklistItems.filter((i) => i.cat === catKey);
      if (activeChecklistFilter === 'pending') {
        items = items.filter((i) => !i.checked);
      }
      if (!items.length && activeChecklistFilter === 'pending') return '';

      const doneInCat = checklistItems.filter((i) => i.cat === catKey && i.checked).length;
      const totalInCat = checklistItems.filter((i) => i.cat === catKey).length;

      const listHtml = items
        .map(
          (item) => `
          <li class="checklist-item ${item.checked ? 'checked' : ''}">
            <label class="checklist-label">
              <input type="checkbox" class="checklist-checkbox" data-id="${item.id}" ${item.checked ? 'checked' : ''} />
              <span class="checklist-text">${item.text}</span>
            </label>
            <button class="checklist-remove-btn" data-id="${item.id}" type="button" title="Remover item" aria-label="Remover ${item.text}">✕</button>
          </li>
        `
        )
        .join('');

      return `
        <article class="checklist-group-card">
          <div class="checklist-group-header">
            <h3>${CHECKLIST_CATEGORIES[catKey]}</h3>
            <span class="checklist-group-count">${doneInCat}/${totalInCat}</span>
          </div>
          <ul class="checklist-items">
            ${listHtml || '<li style="color:var(--muted);font-size:0.86rem;">Nenhum item pendente nesta categoria.</li>'}
          </ul>
        </article>
      `;
    })
    .join('');

  grid.innerHTML =
    cardsHtml ||
    '<p style="color:var(--muted);">Todos os itens já foram marcados! Você está pronto para viajar.</p>';

  document.querySelectorAll('.checklist-checkbox').forEach((cb) => {
    cb.addEventListener('change', () => {
      const id = cb.dataset.id;
      const item = checklistItems.find((i) => i.id === id);
      if (item) {
        item.checked = cb.checked;
        saveChecklist();
        renderChecklist();
      }
    });
  });

  document.querySelectorAll('.checklist-remove-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      checklistItems = checklistItems.filter((i) => i.id !== id);
      saveChecklist();
      renderChecklist();
    });
  });
}

function initChecklist() {
  checklistItems = loadChecklist();
  renderChecklist();

  document.querySelectorAll('#checklist-tabs .filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#checklist-tabs .filter-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeChecklistFilter = pill.dataset.cat;
      renderChecklist();
    });
  });

  document.getElementById('checklist-add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('checklist-new-item');
    const catSelect = document.getElementById('checklist-new-cat');
    const text = input.value.trim();
    if (!text) return;

    checklistItems.push({
      id: `custom-${Date.now()}`,
      cat: catSelect.value || 'praia',
      text,
      checked: false
    });
    input.value = '';
    saveChecklist();
    renderChecklist();
  });

  document.getElementById('checklist-reset-btn').addEventListener('click', () => {
    checklistItems = DEFAULT_CHECKLIST.map((item) => ({ ...item }));
    saveChecklist();
    renderChecklist();
  });

  document.getElementById('checklist-gemini-btn').addEventListener('click', () => {
    document.getElementById('gemini-concierge').scrollIntoView({ behavior: 'smooth' });
    const prompt = `Com base na previsão do tempo da minha viagem (${state.days} dias, perfil ${state.profile}), nos passeios do meu roteiro e no fato de ir de avião até Recife + carro alugado até Tamandaré, sugira itens extras importantes que não podem faltar na mala (especialmente se houver previsão de chuva, vento ou sol forte).`;
    runGeminiAnalysis('custom', prompt);
  });
}
