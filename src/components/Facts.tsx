import Counter from './Counter'
import { projects } from '@/content/projects'
import { articles } from '@/content/articles'
import { steps, services } from '@/content/site'
export default function Facts() {
  return (
    <section className="wrap block facts">
      <p>Inside Arkon’s studio</p>
      <div className="quarters">
        {[
          [services.length, 'Capabilities'],
          [projects.length, 'Concept studies'],
          [steps.length, 'Build stages'],
          [articles.length, 'Field notes'],
        ].map(([value, label]) => (
          <div key={label}>
            <Counter value={Number(value)} />
            <small>{label}</small>
          </div>
        ))}
      </div>
    </section>
  )
}
