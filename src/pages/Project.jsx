// Resolve local files under the repository path on GitHub Pages.
import { assetUrl } from '../assetUrl'

// Read the URL and match it to a published project.
import { useParams } from 'react-router'
import { projects } from '../content/projects'
import { published } from '../content/profile'
import { Action, Label, Photo } from '../components/Layout'
import { ProjectGallery } from './Projects'
import { Chart, FinancialTable, Code } from '../components/Research'

// Choose an element for each section in the order supplied by the author.
function Block({ block }) {
  // Plain text is the default for overview, methodology and findings.
  switch (block.type) {
    case 'table':
      return <FinancialTable {...block} />
    case 'chart':
      return <Chart {...block} />
    case 'code':
      return <Code {...block} />
    case 'related':
      return <ProjectGallery slugs={block.slugs} />
    case 'images':
      return (
        <div className="pictures">
          {block.images.map((image) => (
            <Photo key={image.src} image={image.src} alt={image.alt} />
          ))}
        </div>
      )
    case 'links':
      return block.links.map((link) => (
        <p key={link.url}>
          <a href={assetUrl(link.url)} download={link.download}>
            {link.name} ↗
          </a>
        </p>
      ))
    default:
      return <p>{block.text}</p>
  }
}

// Notes fold away while all other article sections stay visible.
function ArticleSection({ block }) {
  if (block.type === 'note')
    return (
      <details>
        <summary>{block.title}</summary>
        <p>{block.text}</p>
      </details>
    )
  return (
    <section>
      <h2>{block.title}</h2>
      <Block block={block} />
    </section>
  )
}

// Render the matching article or a safe return link for an unknown slug.
export default function Project() {
  const { slug } = useParams()
  const item = published(projects).find((project) => project.slug === slug)
  if (!item)
    return (
      <div className="wrap">
        <h1>Project unavailable</h1>
        <Action to="/projects">All projects</Action>
      </div>
    )

  // Keep the opening image wide and the reading column narrower.
  return (
    <article className="wrap study">
      <Label>
        {item.category}
        {item.sample && ' · Illustrative example'}
      </Label>
      <h1>{item.title}</h1>
      <p>{item.summary}</p>
      <div className="lead">
        <Photo image={item.image} />
      </div>
      <div className="reading">
        {item.sections.map((block, index) => (
          <ArticleSection key={index} block={block} />
        ))}
        <Action to="/projects">All projects</Action>
      </div>
    </article>
  )
}
