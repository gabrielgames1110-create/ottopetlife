// Busca as avaliacoes do Google (Places API) e entrega para o site.
// Vercel: coloque GOOGLE_MAPS_API_KEY e GOOGLE_PLACE_ID nas variaveis de ambiente do projeto.
// A API devolve no maximo 5 avaliacoes por lugar e os termos do Google nao permitem guardar o texto delas,
// por isso aqui o cache e curto (6 horas) e fica so na memoria da funcao.
let cache = { quando: 0, dados: null };
const SEIS_HORAS = 6 * 60 * 60 * 1000;

export default async function handler(req, res) {
  const chave = process.env.GOOGLE_MAPS_API_KEY;
  const place = process.env.GOOGLE_PLACE_ID;
  if (!chave || !place) return res.status(200).json({ avaliacoes: [], erro: 'sem chave ou place id' });

  if (cache.dados && Date.now() - cache.quando < SEIS_HORAS) {
    res.setHeader('Cache-Control', 's-maxage=21600, stale-while-revalidate=86400');
    return res.status(200).json(cache.dados);
  }
  try {
    const r = await fetch('https://places.googleapis.com/v1/places/' + encodeURIComponent(place) + '?languageCode=pt-BR', {
      headers: {
        'X-Goog-Api-Key': chave,
        'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews'
      }
    });
    if (!r.ok) throw new Error('places ' + r.status);
    const p = await r.json();
    const dados = {
      placeId: place,
      linkPerfil: p.googleMapsUri || '',
      nota: p.rating ?? null,
      total: p.userRatingCount ?? null,
      avaliacoes: (p.reviews || []).map(a => ({
        autor: a.authorAttribution?.displayName || '',
        nota: a.rating || 5,
        quando: a.relativePublishTimeDescription || '',
        texto: (a.originalText?.text || a.text?.text || '').trim()
      })).filter(a => a.autor && a.texto)
    };
    cache = { quando: Date.now(), dados };
    res.setHeader('Cache-Control', 's-maxage=21600, stale-while-revalidate=86400');
    return res.status(200).json(dados);
  } catch (e) {
    return res.status(200).json({ avaliacoes: [], erro: String(e.message || e) });
  }
}
