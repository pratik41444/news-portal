import type { Article, Category } from '../types/news'

const API_BASE = '/api/news.php'

const mockArticles: Article[] = [
  {
    id: '1',
    title: 'AI Governance at a Crossroads as Regulators Tighten the Net',
    summary:
      'Global regulators are racing to set standards for responsible AI as enterprises scale generative models from labs into production.',
    content:
      'Governments across Europe, North America, and Asia are converging on transparency, provenance, and safety testing as baseline requirements. Enterprises are responding with internal governance councils, robust red-teaming, and end-to-end observability for large language models.',
    category: 'technology',
    image:
      'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1600&q=80',
    author: 'Elena Brooks',
    source: 'Global Tech Review',
    publishedAt: '2026-03-18T09:00:00Z',
    readTime: '6 min read',
    tags: ['AI', 'Regulation', 'Enterprise'],
    featured: true,
  },
  {
    id: '2',
    title: 'Markets Rebound as Central Banks Signal Patience',
    summary:
      'Equities rallied for a third straight week while bond yields eased, after central banks hinted at a slower tightening path.',
    content:
      'Investors welcomed dovish tones that balanced inflation vigilance with growth concerns. Analysts expect volatility to persist as earnings season unfolds.',
    category: 'business',
    image:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80',
    author: 'Chase Lin',
    source: 'Market Desk',
    publishedAt: '2026-03-21T12:30:00Z',
    readTime: '4 min read',
    tags: ['Markets', 'Economy'],
  },
  {
    id: '3',
    title: 'Next-Gen Vaccines Target Rapid Pathogen Shifts',
    summary:
      'Biotech firms unveil mRNA platforms that adapt to emerging strains within days, promising faster outbreak containment.',
    content:
      'Clinical trials show encouraging immune responses with manufacturing ramps already in motion. Regulators are streamlining review cycles for pandemic-readiness candidates.',
    category: 'health',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80',
    author: 'Priya Raman',
    source: 'Healthline Weekly',
    publishedAt: '2026-03-20T08:10:00Z',
    readTime: '5 min read',
    tags: ['Health', 'Biotech'],
  },
  {
    id: '4',
    title: 'Low-Earth Orbit Becomes Crowded as Launch Costs Plummet',
    summary:
      'Satellite constellations expand at record pace, intensifying calls for traffic management and orbital debris mitigation.',
    content:
      'Space agencies are collaborating on shared standards for maneuver coordination while startups propose autonomous collision-avoidance protocols.',
    category: 'science',
    image:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=80',
    author: 'Marcus Lee',
    source: 'Orbital Journal',
    publishedAt: '2026-03-19T14:40:00Z',
    readTime: '7 min read',
    tags: ['Space', 'Science'],
    featured: true,
  },
  {
    id: '5',
    title: 'Culinary Tourism Surges as Travelers Chase Authenticity',
    summary:
      'From night markets to micro-regional cuisine, travelers are prioritizing flavor-first itineraries with local hosts.',
    content:
      'Boutique operators report waitlists for immersive culinary residencies. Cities respond with grants to preserve heritage cooking and sustainable sourcing.',
    category: 'travel',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80',
    author: 'Sara Campos',
    source: 'Voyager',
    publishedAt: '2026-03-16T07:20:00Z',
    readTime: '5 min read',
    tags: ['Travel', 'Food'],
  },
  {
    id: '6',
    title: 'Championship Weekend Delivers Instant Classics',
    summary:
      'Overtime thrillers and breakout performances define a weekend that will be replayed for years.',
    content:
      'Coaches praised depth and conditioning as deciding factors, while analysts highlighted data-driven play-calling in pivotal moments.',
    category: 'sports',
    image:
      'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1600&q=80',
    author: 'Daniel Hart',
    source: 'Arena Report',
    publishedAt: '2026-03-17T19:00:00Z',
    readTime: '3 min read',
    tags: ['Sports'],
  },
  {
    id: '7',
    title: 'Global Museums Reimagine Galleries with Immersive Media',
    summary:
      'Institutions layer projection, soundscapes, and interactive artifacts to draw younger audiences.',
    content:
      'Curators emphasize narrative cohesion and accessibility, blending analog craftsmanship with responsive digital layers.',
    category: 'culture',
    image:
      'https://images.unsplash.com/photo-1529429617124-aee1f1650a5e?auto=format&fit=crop&w=1600&q=80',
    author: 'Lena Ortiz',
    source: 'Culture Desk',
    publishedAt: '2026-03-15T10:10:00Z',
    readTime: '4 min read',
    tags: ['Culture', 'Design'],
  },
  {
    id: '8',
    title: 'Cities Bet on Green Corridors to Cool Urban Cores',
    summary:
      'Urban planners stitch together shaded pedestrian arteries to cut emissions and boost well-being.',
    content:
      'Pilot programs show reduced surface temps and improved air quality. Funding focuses on native plants and equitable access.',
    category: 'world',
    image:
      'https://images.unsplash.com/photo-1529429617124-aee1f1650a5e?auto=format&fit=crop&w=1600&q=80',
    author: 'Noah Kim',
    source: 'World Desk',
    publishedAt: '2026-03-22T05:50:00Z',
    readTime: '5 min read',
    tags: ['Climate', 'Cities'],
    featured: true,
  },
  {
    id: '9',
    title: 'Analysis: The Next Wave of Edge Computing',
    summary:
      'Edge infrastructure moves beyond latency to resilience, privacy, and energy-aware workloads.',
    content:
      'Vendors introduce modular edge stacks with observability built-in. Analysts expect consolidation as standards mature.',
    category: 'technology',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80',
    author: 'Nora Patel',
    source: 'Tech Signal',
    publishedAt: '2026-03-14T16:00:00Z',
    readTime: '6 min read',
    tags: ['Edge', 'Cloud'],
  },
  {
    id: '10',
    title: 'Opinion: The Case for Quiet Design',
    summary:
      'Minimal interfaces that celebrate whitespace are becoming a competitive advantage in premium products.',
    content:
      'Brands embracing intentional restraint find higher engagement and loyalty, as users savor calm, legible experiences.',
    category: 'opinion',
    image:
      'https://images.unsplash.com/photo-1529429617124-aee1f1650a5e?auto=format&fit=crop&w=1600&q=80',
    author: 'Editorial Board',
    source: 'Perspective',
    publishedAt: '2026-03-13T09:45:00Z',
    readTime: '3 min read',
    tags: ['Opinion', 'Design'],
  },
]

const delay = (ms = 380) => new Promise((resolve) => setTimeout(resolve, ms))

async function fetchRemote<T>(params: Record<string, string>): Promise<T | null> {
  try {
    const url = new URL(API_BASE, window.location.origin)
    Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value))
    const response = await fetch(url.toString())
    if (!response.ok) throw new Error(`API responded ${response.status}`)
    const data = await response.json()
    return (data?.articles ?? data) as T
  } catch (error) {
    console.warn('Remote API unavailable, using mock data', error)
    return null
  }
}

export const newsService = {
  async fetchTopHeadlines() {
    const remote = await fetchRemote<Article[]>({ mode: 'top' })
    if (remote) return remote

    await delay()
    return mockArticles
      .filter((article) => article.featured)
      .sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
      )
  },
  async fetchTrending() {
    const remote = await fetchRemote<Article[]>({ mode: 'trending' })
    if (remote) return remote

    await delay()
    return mockArticles.slice(0, 6)
  },
  async fetchByCategory(category: Category) {
    const remote = await fetchRemote<Article[]>({ mode: 'category', category })
    if (remote) return remote

    await delay()
    if (category === 'all') return mockArticles
    return mockArticles.filter((article) => article.category === category)
  },
  async fetchById(id: string) {
    const remote = await fetchRemote<Article>({ mode: 'detail', id })
    if (remote) return remote

    await delay()
    return mockArticles.find((article) => article.id === id) || null
  },
  async search(query: string) {
    const remote = await fetchRemote<Article[]>({ mode: 'search', q: query })
    if (remote) return remote

    await delay()
    if (!query) return []
    const lower = query.toLowerCase()
    return mockArticles.filter(
      (article) =>
        article.title.toLowerCase().includes(lower) ||
        article.summary.toLowerCase().includes(lower) ||
        article.tags.some((tag) => tag.toLowerCase().includes(lower)),
    )
  },
}

export type NewsService = typeof newsService
