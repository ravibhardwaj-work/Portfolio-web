// Resolve local files under the repository path on GitHub Pages.
import { assetUrl } from '../assetUrl'

// Read all resume information from one content file.
import {
  profile,
  experience,
  education,
  groups,
  certificates,
  published,
} from '../content/profile'
import { Contact, Action } from '../components/Layout'

// Reuse the same entry format for education and employment.
function Entry({ item }) {
  return (
    <article>
      <small>{[item.start, item.end].filter(Boolean).join(' – ')}</small>
      <h3>{item.title}</h3>
      <p>{[item.organization, item.location].filter(Boolean).join(' · ')}</p>
      <p>{item.description}</p>
      <ul>
        {item.details?.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
      <small>{item.skills?.join(' · ')}</small>
    </article>
  )
}

// Skip empty timelines without leaving an orphan heading.
function Timeline({ title, items }) {
  if (!items.length) return null
  return (
    <section className="split" id={title.toLowerCase()}>
      <h2>{title}</h2>
      <div className="timeline">
        {items.map((item) => (
          <Entry item={item} key={item.id} />
        ))}
      </div>
    </section>
  )
}

// Use this layout for skills, coursework, languages and other short lists.
function Group({ title, items }) {
  if (!items.length) return null
  return (
    <section className="split">
      <h3>{title}</h3>
      <p>{items.join(' · ')}</p>
    </section>
  )
}

// Only offer a PDF download when the profile supplies a file.
export default function Resume() {
  const credentials = published(certificates)
  return (
    <div className="wrap resume">
      <h1>
        {profile.firstName} <em>{profile.lastName}</em>
      </h1>
      <p>{profile.introduction}</p>
      <Contact />
      {profile.resumePdf && (
        <a className="pill" href={assetUrl(profile.resumePdf)} download>
          Download resume ↓
        </a>
      )}
      <Timeline title="Experience" items={experience} />
      <Timeline title="Education" items={education} />
      <div id="skills">
        {Object.entries(groups).map(([title, items]) => (
          <Group key={title} title={title} items={items} />
        ))}
      </div>
      {credentials.length > 0 && (
        <section className="split">
          <h3>Certifications</h3>
          <div>
            {credentials.map((item) => (
              <p key={item.id}>
                {item.title} · {item.issuer}
              </p>
            ))}
            <Action to="/certificates">View certificates</Action>
          </div>
        </section>
      )}
    </div>
  )
}
