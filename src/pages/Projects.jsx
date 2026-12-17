// Build both galleries from the same published records.
import { Link } from 'react-router'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../content/projects'
import { published } from '../content/profile'
import { Photo, Label } from '../components/Layout'

// A whole thumbnail and caption form one keyboard-accessible link.
function ProjectCard({ item, compact }) {
  return (
    <Link to={'/projects/' + item.slug}>
      <div className="crop">
        <Photo image={item.image} />
      </div>
      <h3>
        {item.title}
        <ArrowUpRight size={19} />
      </h3>
      <small>
        {item.category}
        {item.sample && ' · Illustrative example'}
      </small>
      {!compact && <p>{item.summary}</p>}
    </Link>
  )
}

// Allow a homepage selection, a category or a list of related projects.
export function ProjectGallery({ featured, category, slugs }) {
  const items = published(projects).filter(
    (item) =>
      (!featured || item.featured) &&
      (!category || item.category === category) &&
      (!slugs || slugs.includes(item.slug)),
  )
  if (!items.length) return <p>No projects available.</p>

  // The slug uniquely identifies each entry when the filter changes.
  return (
    <div className="gallery">
      {items.map((item) => (
        <ProjectCard key={item.slug} item={item} compact={featured || slugs} />
      ))}
    </div>
  )
}

// Only show filters when the collection spans several projects and categories.
export default function Projects() {
  const [category, setCategory] = useState('')
  const items = published(projects)
  const options = [...new Set(items.map((item) => item.category))]

  // An empty category includes every published entry.
  return (
    <div className="wrap">
      <Label>Research &amp; analysis</Label>
      <h1>
        Project <em>index</em>
      </h1>
      {items.length >= 4 && options.length > 1 && (
        <div className="filters">
          {['', ...options].map((name) => (
            <button
              className="pill"
              key={name}
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
            >
              {name || 'All'}
            </button>
          ))}
        </div>
      )}
      <ProjectGallery category={category} />
    </div>
  )
}
