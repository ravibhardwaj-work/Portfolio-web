// Resolve local files under the repository path on GitHub Pages.
import { assetUrl } from '../assetUrl'

// Native dialogs manage keyboard focus and Escape for enlarged documents.
import { useRef } from 'react'
import { X } from 'lucide-react'
import { certificates, published } from '../content/profile'

// Show a clear placeholder until a real document is supplied.
function Document({ item, large }) {
  if (!item.file)
    return (
      <span className="paper">
        <em>Sample</em>Credential preview
      </span>
    )
  if (/\.pdf($|\?)/i.test(item.file)) {
    // Use a noninteractive preview inside the thumbnail button.
    if (!large)
      return item.thumbnail ? (
        <img src={assetUrl(item.thumbnail)} alt="" />
      ) : (
        <span className="paper">Open PDF</span>
      )
    return <iframe title={item.title} src={assetUrl(item.file)} />
  }
  return <img src={assetUrl(item.file)} alt={item.title} />
}

// Hide extended metadata on the homepage while keeping the same preview.
function Certificate({ item, compact }) {
  const dialog = useRef(null)

  // The native dialog stays hidden until showModal is called.
  return (
    <article className="certificate">
      <button
        className="frame"
        aria-label={'Preview ' + item.title}
        onClick={() => dialog.current.showModal()}
      >
        <Document item={item} />
      </button>
      <h3>{item.title}</h3>
      <small>{item.issuer}</small>
      {!compact && (
        <>
          <p>{item.description}</p>
          {item.issued && <p>Issued {item.issued}</p>}
          {item.expires && <p>Expires {item.expires}</p>}
          {item.credential && <p>Credential ID {item.credential}</p>}
          <p>{item.skills?.join(' · ')}</p>
          {item.verify && <a href={item.verify}>Verify credential ↗</a>}
        </>
      )}
      <dialog ref={dialog} aria-label={item.title}>
        <button
          aria-label="Close preview"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        <Document item={item} large />
        {item.file && <a href={assetUrl(item.file)}>Open original ↗</a>}
      </dialog>
    </article>
  )
}

// Select just featured records when requested.
export function CertificateGallery({ featured }) {
  const items = published(certificates).filter(
    (item) => !featured || item.featured,
  )
  if (!items.length) return <p>No credentials available yet.</p>
  return (
    <div className="credentials">
      {items.map((item) => (
        <Certificate key={item.id} item={item} compact={featured} />
      ))}
    </div>
  )
}

// Display every published credential on the dedicated page.
export default function Certificates() {
  return (
    <div className="wrap">
      <h1>
        Certificate <em>archive</em>
      </h1>
      <CertificateGallery />
    </div>
  )
}
