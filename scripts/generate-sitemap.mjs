import fs from "fs";
import path from "path";

const BASE_URL = "https://www.kalyanramakula.me";

const staticRoutes = [
  "/",
  "/about",
  "/skills",
  "/projects",
  "/experience",
  "/certifications",
  "/blog",
  "/contact",
];

const blogFile = path.resolve("src/data/blog.js");
const blogContent = fs.readFileSync(blogFile, "utf-8");

const blogIds = [...blogContent.matchAll(/\bid:\s*(\d+)/g)].map((match) =>
  Number(match[1]),
);

const blogRoutes = [...new Set(blogIds)]
  .sort((a, b) => a - b)
  .map((id) => `/blog/${id}`);

const routes = [...staticRoutes, ...blogRoutes];

const urls = routes
  .map(
    (route) => `  <url>
    <loc>${BASE_URL}${route}</loc>
  </url>`,
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

${urls}

</urlset>
`;

const outputPath = path.resolve("public/sitemap.xml");

fs.writeFileSync(outputPath, sitemap, "utf-8");

console.log(`Sitemap generated with ${routes.length} URLs.`);
