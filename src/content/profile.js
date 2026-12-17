// Add real contact details when ready. Empty links stay hidden.
export const profile = {
  firstName: 'Ravinder',
  lastName: 'Sharma',
  role: 'Finance & Analytics',
  introduction:
    'I explore how financial models, economic data and SQL can explain the decisions behind the numbers.',
  about:
    'My focus is on the relationship between company accounts, market conditions and everyday choices. I use this space to explore those connections through models and data.',
  email: 'ravibhardwajworks@gmail.com',
  resumePdf: '',
  links: [],
}

// Each pair connects a subject to the explanation shown when it is selected.
export const disciplines = [
  [
    'Financial research',
    'Read company reports alongside industry data to understand what drives revenue and risk.',
  ],
  [
    'Financial modelling',
    'Change assumptions about growth and costs to see how much cash a business could generate.',
  ],
  [
    'SQL & analytics',
    'Group individual transactions into patterns that reveal how customers behave over time.',
  ],
  [
    'Economics',
    'Compare prices, wages and trade flows to understand changes in purchasing power.',
  ],
]

// Copy an entry to add another role or qualification. Leave a list empty to hide it.
export const experience = [
  // Replace this example with your first role.
  {
    id: 'role',
    title: 'Position placeholder',
    organization: 'Organisation pending',
    location: '',
    start: '',
    end: '',
    description: 'Addd a role and its responsibilities here.',
    details: [],
    skills: [],
  },
]

// Education uses the same timeline fields as experience.
export const education = [
  // Add the qualification and institution together.
  {
    id: 'study',
    title: 'Qualification placeholder',
    organization: 'Institution pending',
    details: [],
    skills: [],
  },
]

// Each nonempty group becomes a separate resume section.
export const groups = {
  'Technical skills': [
    'SQL (placeholder)',
    'Financial modelling (placeholder)',
  ],
  'Professional skills': [],
  'Relevant coursework': [],
  Achievements: [],
  Languages: [],
}

// Use a local image or PDF path for file, and a public verification URL for verify.
export const certificates = [
  // This printable sample has no real issuer or credential.
  {
    id: 'sample',
    title: 'Certificate placeholder',
    issuer: 'Issuer pending',
    featured: true,
    published: true,
    order: 1,
    file: '',
    verify: '',
    issued: '',
    expires: '',
    credential: '',
    skills: [],
    description: 'A sample layout for a future credential.',
  },
]

// Filter before sorting so unpublished items stay out of every public list.
export function published(items) {
  return items
    .filter((item) => item.published)
    .sort((a, b) => a.order - b.order)
}
