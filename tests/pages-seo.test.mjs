import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../pages-dist/${path}`, import.meta.url), "utf8");

test("static pages are prerendered with bilingual SEO metadata", async () => {
  const english = await read("index.html");
  const french = await read("fr/index.html");
  const team = await read("team-building/index.html");
  const teamFrench = await read("fr/evenements-de-groupe/index.html");
  const menu = await read("menu/index.html");
  const privateEvents = await read("private-events/index.html");
  const faqFrench = await read("fr/faq/index.html");

  assert.match(english, /<html lang="en">/);
  assert.match(english, /rel="canonical" href="https:\/\/inventionsmtl\.com\/"/);
  assert.match(english, /hreflang="fr-CA"/);
  assert.match(english, /application\/ld\+json/);
  assert.match(english, /Read its story/);
  assert.match(english, /href="\/inventions-by-amaze\/favicon\.svg"/);
  assert.match(english, /href="\/inventions-by-amaze\/favicon-32\.png"/);
  assert.match(english, /href="\/inventions-by-amaze\/apple-touch-icon\.png"/);
  assert.match(english, /inventions-primary-wordmark\.webp/);
  assert.match(english, /inventions-primary-wordmark-compact\.webp/);
  assert.match(english, /class="cta-arrow"[^>]*>→<\/span>/);
  assert.doesNotMatch(english, /↗|↘|↖/);
  const source = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(source, /name: "House-Roasted Nuts", price: "\$8"/);
  assert.match(source, /name: "Olives or Pickles", price: "\$6"/);
  assert.match(english, /"priceRange":"\$\$"/);
  assert.match(english, /https:\/\/www\.amazemontreal\.com\/old-port-escape-room-restaurant/);
  assert.doesNotMatch(english, /offthecouch\.io/);

  assert.match(french, /<html lang="fr">/);
  assert.match(french, /hreflang="en-CA"/);
  assert.match(french, /Lire son histoire/);
  assert.match(french, /brand-system-lockup/);
  assert.match(french, /Un laboratoire de cocktails dans le Vieux-Montréal/);
  assert.match(french, /Aucune réservation de jeu d’évasion n’est nécessaire pour visiter le bar/);
  assert.doesNotMatch(french, /↗|↘|↖/);
  const frenchVisible = french.slice(french.indexOf('<div id="root">'));
  assert.doesNotMatch(frenchVisible, /Book an experience|View the menu|The current is on|Read its story|Story open|Opening hours|Gift cards|Part of the family|English version/);
  assert.match(team, /Team Building in Montreal Old Port/);
  assert.match(team, /\$1,000 \+ tax/);
  assert.match(teamFrench, /Team building au Vieux-Port de Montréal/);
  assert.match(teamFrench, /1 000 \$ \+ taxes/);
  assert.match(teamFrench, /brand-system-lockup/);
  const teamFrenchVisible = teamFrench.slice(teamFrench.indexOf('<div id="root">'));
  assert.doesNotMatch(teamFrenchVisible, /Bring the team|Switch on the current|Current packages|Choose your experiment|Back to Inventions/);
  assert.match(menu, /Inventions cocktail menu/);
  assert.match(menu, /<h1 id="menu-title">Cocktail menu<\/h1>/);
  assert.match(menu, /Smoky · bittersweet · citrus · herbal/);
  assert.match(menu, /Read its story/);
  assert.match(menu, /images\/cocktails\/science-experiment-360\.webp/);
  assert.match(privateEvents, /Make the bar yours/);
  assert.match(faqFrench, /Questions fréquentes/);
});

test("robots, sitemap and 404 are search-safe", async () => {
  const robots = await read("robots.txt");
  const sitemap = await read("sitemap.xml");
  const notFound = await read("404.html");
  assert.match(robots, /User-agent: OAI-SearchBot[\s\S]*User-agent: PerplexityBot/);
  assert.match(robots, /Sitemap: https:\/\/inventionsmtl\.com\/sitemap\.xml/);
  assert.equal((sitemap.match(/<url>/g) ?? []).length, 14);
  assert.match(sitemap, /hreflang="fr-CA"/);
  assert.equal((sitemap.match(/<lastmod>2026-09-06<\/lastmod>/g) ?? []).length, 14);
  assert.match(notFound, /name="robots" content="noindex,follow"/);
});
