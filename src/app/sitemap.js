const baseUrl = "https://portfolio-three-neon-phdz3voyrj.vercel.app";

export default function sitemap() {
  const routes = [
    "",
    "/about",
    "/skills",
    "/projects",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}