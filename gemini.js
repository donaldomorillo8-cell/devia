// Proxy serverless para Vercel: la API key vive en el servidor (variable de entorno GEMINI_API_KEY).
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: 'Falta la variable GEMINI_API_KEY en Vercel.' });

  const { model = 'gemini-3-flash-preview', ...body } = req.body || {};
  if (!/^[\w.-]+$/.test(model)) return res.status(400).json({ error: 'Modelo inválido' });

  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify(body)
      }
    );
    const data = await r.json().catch(() => ({ error: 'Respuesta inválida de Gemini' }));
    res.status(r.status).json(data);
  } catch (e) {
    res.status(502).json({ error: 'No se pudo conectar con Gemini: ' + e.message });
  }
};

module.exports.config = { api: { bodyParser: { sizeLimit: '4mb' } } };
