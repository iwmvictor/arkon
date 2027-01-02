'use client'
import { useState } from 'react'
import Link from 'next/link'
import { articles } from '@/content/articles'
export default function ArticleList() {
  const [filter, set] = useState('All')
  return (
    <div className="wrap block">
      <div role="group" aria-label="Filter by topic" className="filters">
        {['All', ...new Set(articles.map((a) => a.category))].map((c) => (
          <button key={c} aria-pressed={filter === c} onClick={() => set(c)}>
            {c}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {[...articles.slice(4), ...articles.slice(0, 4)]
          .filter((a) => filter === 'All' || a.category === filter)
          .map((a, i) => (
            <Link
              className={
                'row story ' + (!i && filter === 'All' ? 'featured' : '')
              }
              key={a.slug}
              href={'/insights/' + a.slug + '/'}
            >
              <small>
                {!i && filter === 'All' ? 'Featured · ' : ''}
                {a.category}
              </small>
              <div>
                <h2>{a.title} ↗</h2>
                <p>{a.summary}</p>
              </div>
            </Link>
          ))}
      </div>
    </div>
  )
}
