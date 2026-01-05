const ENV = import.meta.env.VITE_ENV;

export async function fetchNews(category = "general") {
  if (ENV === "dev") {
    // 👉 fetch from local JSON Server
    const res = await fetch("http://localhost:3000/articles"); //http://localhost:4000/articles
    return await res.json();
  } else {
    // 👉 real API (production mode)
    const apiKey = import.meta.env.VITE_API_KEY;

    const res = await fetch(
      `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`
    );

    const data = await res.json();
    return data.articles;
  }
}
