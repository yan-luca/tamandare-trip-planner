const LOCATIONS = {
  tamandare: { name: 'Tamandaré & Carneiros', lat: -8.7597, lon: -35.1047 },
  maragogi: { name: 'Maragogi (AL)', lat: -9.0122, lon: -35.2225 },
  porto: { name: 'Porto de Galinhas', lat: -8.5019, lon: -35.0022 },
  recife: { name: 'Recife (Aeroporto REC)', lat: -8.0476, lon: -34.8770 }
};

function computeSuitabilityScore(day) {
  let score = 95;
  const rainProb = Number(day.rainProb ?? 20);
  const rainMm = Number(day.rainMm ?? 0);
  const wind = Number(day.windMax ?? 15);
  const code = Number(day.weatherCode ?? 1);

  if (rainProb > 70) score -= 42;
  else if (rainProb > 50) score -= 28;
  else if (rainProb > 30) score -= 14;
  else if (rainProb > 15) score -= 5;

  if (rainMm > 15) score -= 25;
  else if (rainMm > 5) score -= 14;
  else if (rainMm > 1) score -= 5;

  if (wind > 28) score -= 18;
  else if (wind > 22) score -= 10;
  else if (wind > 17) score -= 4;

  if (code >= 95) score -= 25;
  else if (code >= 61 && code <= 67) score -= 12;

  return Math.max(15, Math.min(99, Math.round(score)));
}

function weatherLabel(code) {
  if (code === 0) return { label: 'Céu limpo', icon: 'sun' };
  if (code >= 1 && code <= 2) return { label: 'Sol com poucas nuvens', icon: 'partly-sunny' };
  if (code === 3) return { label: 'Parcialmente nublado', icon: 'cloud' };
  if (code >= 45 && code <= 48) return { label: 'Neblina costeira', icon: 'cloud' };
  if (code >= 51 && code <= 57) return { label: 'Garoa passageira', icon: 'drizzle' };
  if (code >= 61 && code <= 67) return { label: 'Chuva', icon: 'rain' };
  if (code >= 80 && code <= 82) return { label: 'Pancadas de chuva', icon: 'rain' };
  if (code >= 95) return { label: 'Tempestade', icon: 'storm' };
  return { label: 'Sol entre nuvens', icon: 'partly-sunny' };
}

function buildSeasonalFallback(startDateStr, numDays) {
  const start = new Date(`${startDateStr}T12:00:00`);
  const days = [];
  for (let i = 0; i < numDays; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const month = d.getMonth() + 1;
    const isDrySeason = month >= 9 || month <= 2;
    const seed = (d.getDate() * 7 + i * 13) % 100;
    const rainProb = isDrySeason ? 10 + (seed % 28) : 35 + (seed % 45);
    const rainMm = rainProb > 45 ? Number(((rainProb - 35) * 0.25).toFixed(1)) : Number((seed % 2).toFixed(1));
    const windMax = 13 + (seed % 11);
    const tempMax = isDrySeason ? 30 + (seed % 2) : 27 + (seed % 3);
    const tempMin = tempMax - 6;
    const weatherCode = rainProb > 55 ? 80 : rainProb > 30 ? 2 : 1;
    const info = weatherLabel(weatherCode);

    const dayObj = {
      date: d.toISOString().slice(0, 10),
      tempMax,
      tempMin,
      rainProb,
      rainMm,
      windMax,
      uvMax: isDrySeason ? 10 : 7,
      weatherCode,
      condition: info.label,
      icon: info.icon
    };
    dayObj.suitability = computeSuitabilityScore(dayObj);
    days.push(dayObj);
  }
  return days;
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  });
}

async function handleWeather(urlObj) {
  const startDate = urlObj.searchParams.get('startDate') || new Date().toISOString().slice(0, 10);
  const days = Math.min(30, Math.max(1, Number(urlObj.searchParams.get('days')) || 6));

  const results = {};
  let liveCount = 0;

  await Promise.all(
    Object.entries(LOCATIONS).map(async ([key, loc]) => {
      try {
        const apiUrl = new URL('https://api.open-meteo.com/v1/forecast');
        apiUrl.searchParams.set('latitude', String(loc.lat));
        apiUrl.searchParams.set('longitude', String(loc.lon));
        apiUrl.searchParams.set(
          'daily',
          'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,uv_index_max'
        );
        apiUrl.searchParams.set('timezone', 'America/Recife');
        apiUrl.searchParams.set('forecast_days', '16');

        const resp = await fetch(apiUrl.toString());
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const json = await resp.json();
        const daily = json.daily;
        if (!daily || !Array.isArray(daily.time)) throw new Error('Invalid Open-Meteo payload');

        const mapByDate = new Map();
        daily.time.forEach((dateStr, idx) => {
          const code = daily.weather_code[idx];
          const info = weatherLabel(code);
          const item = {
            date: dateStr,
            tempMax: Math.round(daily.temperature_2m_max[idx]),
            tempMin: Math.round(daily.temperature_2m_min[idx]),
            rainProb: daily.precipitation_probability_max[idx] ?? 15,
            rainMm: Number((daily.precipitation_sum[idx] ?? 0).toFixed(1)),
            windMax: Math.round(daily.wind_speed_10m_max[idx] ?? 16),
            uvMax: Math.round(daily.uv_index_max[idx] ?? 9),
            weatherCode: code,
            condition: info.label,
            icon: info.icon
          };
          item.suitability = computeSuitabilityScore(item);
          mapByDate.set(dateStr, item);
        });

        const fallbackDays = buildSeasonalFallback(startDate, days);
        let matchedLive = false;
        const merged = fallbackDays.map((fb) => {
          if (mapByDate.has(fb.date)) {
            matchedLive = true;
            return { ...mapByDate.get(fb.date), isLive: true };
          }
          return { ...fb, isLive: false };
        });

        if (matchedLive) liveCount++;
        results[key] = {
          name: loc.name,
          source: matchedLive ? 'open_meteo_live' : 'seasonal_estimate',
          days: merged
        };
      } catch {
        results[key] = {
          name: loc.name,
          source: 'seasonal_estimate',
          days: buildSeasonalFallback(startDate, days).map((d) => ({ ...d, isLive: false }))
        };
      }
    })
  );

  return jsonResponse({
    startDate,
    days,
    source: liveCount > 0 ? 'open_meteo_live' : 'seasonal_estimate',
    locations: results
  });
}

async function handleGeminiAnalyze(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'JSON inválido na requisição.' }, 400);
  }

  const apiKey = env.GEMINI_API_KEY || body.apiKey;
  if (!apiKey) {
    return jsonResponse(
      {
        error:
          'Chave da API do Gemini não configurada. Adicione sua Gemini API Key nas configurações da página ou via variável de ambiente GEMINI_API_KEY no Cloudflare.'
      },
      400
    );
  }

  const { prompt, tripConfig, weatherData, mode = 'custom' } = body;
  if (!prompt && mode === 'custom') {
    return jsonResponse({ error: 'Prompt é obrigatório.' }, 400);
  }

  const systemInstruction = `Você é um concierge especialista em viagens pelo Litoral Sul de Pernambuco e Norte de Alagoas (Costa dos Corais), falando em português brasileiro claro, prático e bem estruturado.

Contexto fixo do viajante:
- Chegada de avião no Aeroporto Internacional do Recife (REC) e retirada de carro alugado.
- Base principal de hospedagem: Tamandaré (PE).
- Trajeto Recife (REC) -> Tamandaré: ~105 km (aprox. 1h50 a 2h15 pela BR-101 / PE-060 / PE-076).
- Destinos próximos de carro a partir de Tamandaré:
  • Praia dos Carneiros (~8 km / 12 min)
  • Reserva Biológica de Saltinho (~12 km / 18 min)
  • Barra de Sirinhaém / Praia de Guadalupe -> Ilha de Santo Aleixo (~28 km / 35 min + lancha)
  • São José da Coroa Grande (~22 km / 30 min)
  • Maragogi - AL / Galés, Taocas, Barra Grande / Caminho de Moisés (~42 km / 50 min)
  • Porto de Galinhas / Muro Alto / Pontal de Maracaípe (~52 km / 1h05)
  • Cabo de Santo Agostinho / Praia de Calhetas (~68 km / 1h15, ótimo na ida ou volta de Recife)

Regras de inteligência para avaliação:
1. Para piscinas naturais (Maragogi, Porto de Galinhas, Carneiros e Barra Grande), SEMPRE considere: menor chuva, menor vento (água mais cristalina) e horário de maré baixa (ideal <= 0.6m). Use a ferramenta de busca quando útil para verificar tábua de marés, horários ou dicas atualizadas.
2. Indique explicitamente qual é o MELHOR DIA para cada passeio crítico com base nos dados climáticos fornecidos.
3. Para dias com maior chance de chuva ou vento forte, sugira alternativas inteligentes (ex.: Reserva de Saltinho, Forte de Santo Inácio de Loyola, gastronomia local, centrinho de Porto de Galinhas ou parada cultural em Recife/Olinda).
4. Dê dicas práticas de quem está de carro alugado (estacionamento, pedágios/rotas, horários para evitar trânsito na PE-060, day-use vs acesso público).
5. Formate com títulos curtos, listas objetivas e recomendações acionáveis.`;

  const contextBlock = `
Configuração da viagem:
${JSON.stringify(tripConfig || {}, null, 2)}

Previsão/condições climáticas por dia:
${JSON.stringify(weatherData || {}, null, 2)}
`;

  const userMessage =
    mode === 'best_day'
      ? `Analise os dados climáticos e a logística da minha viagem de carro saindo de Recife para Tamandaré.
1. Escolha o MELHOR DIA para ir às Piscinas Naturais de Maragogi, o MELHOR DIA para Praia dos Carneiros e o MELHOR DIA para Porto de Galinhas / Ilha de Santo Aleixo.
2. Avalie riscos de chuva/vento em cada dia e sugira um plano B inteligente caso algum dia tenha tempo fechado.
3. Dê dicas de horário de saída de carro, tábua de marés e pontos imperdíveis no caminho.
${contextBlock}`
      : `${prompt}\n\nDados atuais do roteiro e clima:\n${contextBlock}`;

  try {
    const model = 'gemini-3.5-flash-lite';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const payload = {
      system_instruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: 'user', parts: [{ text: userMessage }] }],
      tools: [{ google_search: {} }],
      generationConfig: {
        temperature: 0.6,
        maxOutputTokens: 2048
      }
    };

    let response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    let data = await response.json();
    if (!response.ok && response.status === 400 && JSON.stringify(data).includes('google_search')) {
      delete payload.tools;
      response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      data = await response.json();
    }

    if (!response.ok) {
      const msg = data?.error?.message || `Erro HTTP ${response.status} na API do Gemini.`;
      return jsonResponse({ error: msg }, response.status);
    }

    const candidate = data.candidates?.[0];
    const text =
      candidate?.content?.parts
        ?.map((p) => p.text)
        .filter(Boolean)
        .join('\n') || 'Sem resposta gerada.';
    const groundingChunks = candidate?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .map((c) => c.web)
      .filter((w) => w && w.uri)
      .slice(0, 6);

    return jsonResponse({
      text,
      sources,
      model
    });
  } catch (err) {
    return jsonResponse({ error: `Falha ao conectar na API do Gemini: ${err.message}` }, 500);
  }
}

export default {
  async fetch(request, env) {
    const urlObj = new URL(request.url);

    if (urlObj.pathname === '/api/status' && request.method === 'GET') {
      return jsonResponse({
        geminiConfigured: Boolean(env.GEMINI_API_KEY),
        model: 'gemini-3.5-flash-lite'
      });
    }

    if (urlObj.pathname === '/api/weather' && request.method === 'GET') {
      return handleWeather(urlObj);
    }

    if (urlObj.pathname === '/api/gemini/analyze' && request.method === 'POST') {
      return handleGeminiAnalyze(request, env);
    }

    return env.ASSETS.fetch(request);
  }
};
