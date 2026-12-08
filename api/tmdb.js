// Vercel serverless function that proxies TMDB requests so the API key stays server-side.
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

const ALLOWED_PATHS = [
  /^\/genre\/movie\/list$/,
  /^\/discover\/movie$/,
  /^\/movie\/\d+$/,
  /^\/movie\/\d+\/credits$/,
];

const ALLOWED_PARAMS = ["with_genres", "language", "page"];

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "TMDB_API_KEY is not configured" });
  }

  const path = typeof req.query.path === "string" ? req.query.path : "";
  if (!ALLOWED_PATHS.some((pattern) => pattern.test(path))) {
    return res.status(400).json({ error: "Unsupported TMDB path" });
  }

  const params = new URLSearchParams({ api_key: apiKey });
  for (const name of ALLOWED_PARAMS) {
    const value = req.query[name];
    if (typeof value === "string" && value !== "") {
      params.set(name, value);
    }
  }

  try {
    const tmdbResponse = await fetch(`${TMDB_BASE_URL}${path}?${params}`);
    const body = await tmdbResponse.text();
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate");
    return res.status(tmdbResponse.status).send(body);
  } catch (error) {
    return res.status(502).json({ error: "Failed to reach TMDB" });
  }
};
