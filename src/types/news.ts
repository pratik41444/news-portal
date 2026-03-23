export type Category =
  | 'world'
  | 'business'
  | 'technology'
  | 'science'
  | 'health'
  | 'culture'
  | 'sports'
  | 'travel'
  | 'opinion'
  | 'all'

export interface Article {
  id: string
  title: string
  summary: string
  content: string
  category: Category
  image: string
  author: string
  source: string
  publishedAt: string
  readTime: string
  tags: string[]
  featured?: boolean
}
