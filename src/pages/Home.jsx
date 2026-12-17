// The homepage reuses the same records as the full directories.
import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile, disciplines, groups, experience } from '../content/profile'
import { Action, Label, Photo } from '../components/Layout'
import { ProjectGallery } from './Projects'
import { CertificateGallery } from './Certificates'

// Set the introduction over the supplied city photograph.
function Hero() {
  return (
    <section className="hero">
      <div className="identity">
        <Label>{profile.role}</Label>
        <h1>
          {profile.firstName} <em>{profile.lastName}</em>
        </h1>
      </div>
      {/* Keep a short introduction separate from the featured work link. */}
      <div className="intro">
        <p>{profile.introduction}</p>
        <Link to="/#about">
          <ArrowDown size={17} /> More about me
        </Link>
      </div>
      <aside>
        <small>Portfolio index</small>
        <h3>
          Financial research
          <br /> &amp; data analysis
        </h3>
        <Action to="/projects">View projects</Action>
      </aside>
    </section>
  )
}

// Update the description when a discipline button is selected.
function Disciplines() {
  const [active, setActive] = useState(0)
  if (!disciplines.length) return null

  // The live region announces the selected description to screen readers.
  return (
    <section className="dark">
      <div className="wrap subjects">
        <div>
          <Label>Disciplines</Label>
          <Photo image="port" />
          <p aria-live="polite">{disciplines[active][1]}</p>
        </div>
        <div>
          {/* The selected button stays bright on the dark background. */}
          {disciplines.map(([name], index) => (
            <button
              key={name}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              {name}
              <sup>0{index + 1}</sup>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

// A tile points to the corresponding full record or section.
function Tile({ to, children, variant = '' }) {
  return (
    <Link className={'tile ' + variant} to={to}>
      <ArrowUpRight />
      {children}
    </Link>
  )
}

// Compose the cover, introduction, selected research and professional overview.
export default function Home() {
  return (
    <>
      <Hero />
      {/* Use a large statement and supporting image for the about section. */}
      <section className="wrap section" id="about">
        <div className="split">
          <Label>About me</Label>
          <h2>
            Behind every number is a <em>decision.</em> I’m interested in the
            assumptions that <em>shape it.</em>
          </h2>
        </div>
        <div className="bio">
          <Photo image="reports" />
          <div>
            <p>{profile.about}</p>
            <Action to="/resume">View resume</Action>
          </div>
        </div>
      </section>
      {/* Only entries marked featured appear in these previews. */}
      <section className="wrap section center" id="work">
        <h2>
          Selected <em>projects</em>
        </h2>
        <ProjectGallery featured />
        <Action to="/projects" variant="black">
          All projects
        </Action>
      </section>
      <Disciplines />
      {/* Link to the first available skills and experience records. */}
      <section className="wrap section">
        <h2>
          Professional <em>overview</em>
        </h2>
        <div className="bento">
          <Tile to="/resume" variant="wide">
            Resume <em>{profile.role}</em>
          </Tile>
          <Tile to="/projects" variant="visual">
            <Photo image="towers" />
            Research
          </Tile>
          {experience.length > 0 && (
            <Tile to="/resume#experience">
              Experience<small>{experience[0].title}</small>
            </Tile>
          )}
          {groups['Technical skills']?.length > 0 && (
            <Tile to="/resume#skills">
              Skills<small>{groups['Technical skills'][0]}</small>
            </Tile>
          )}
          <Tile to="/certificates" variant="sage">
            Certificates
          </Tile>
        </div>
      </section>
      <section className="wrap section split">
        <div>
          <h2>
            Selected <em>certificates</em>
          </h2>
          <Action to="/certificates">All certificates</Action>
        </div>
        <CertificateGallery featured />
      </section>
    </>
  )
}
