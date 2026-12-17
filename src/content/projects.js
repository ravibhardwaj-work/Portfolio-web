// Each sample has a unique URL slug. Rearrange its sections to change the article.
export const projects = [
  // This model uses invented numbers solely to demonstrate the layout.
  {
    sample: true,
    slug: 'margin-model',
    title: 'The cost of growth',
    category: 'Financial modelling',
    image: 'towers',
    featured: true,
    published: true,
    order: 1,
    summary:
      'What happens to operating profit when costs grow faster than sales?',
    sections: [
      // Each row is a period, followed by its illustrative values.
      {
        type: 'table',
        title: 'Operating model · illustrative units',
        columns: ['Period', 'Sales', 'Costs', 'Profit'],
        rows: [
          ['Year 1', 100, 70, 30],
          ['Year 2', 110, 84, 26],
          ['Year 3', 121, 101, 20],
        ],
      },
      {
        type: 'chart',
        title: 'Operating profit · illustrative units',
        values: [
          ['Year 1', 30],
          ['Year 2', 26],
          ['Year 3', 20],
        ],
      },
      {
        title: 'Interpretation',
        text: 'Sales rise by 21 units over two years. Costs rise by 31, leaving 10 fewer units of operating profit.',
      },
      {
        type: 'note',
        title: 'Assumptions',
        text: 'The model uses rounded sample costs and excludes interest and taxes.',
      },
      { type: 'related', title: 'Related reading', slugs: ['prices'] },
    ],
  },
  // This example starts with an economic question.
  {
    sample: true,
    slug: 'prices',
    title: 'A changing basket',
    category: 'Economics',
    image: 'coins',
    featured: true,
    published: true,
    order: 2,
    summary: 'How does a price index translate into a household budget?',
    sections: [
      // Use plain text for research, methodology or findings.
      {
        title: 'Method',
        text: 'Hold the quantities in a sample basket constant and compare its cost in two periods.',
      },
      {
        type: 'chart',
        title: 'Basket cost · illustrative index',
        values: [
          ['Base', 100],
          ['Current', 108],
        ],
      },
      {
        title: 'Reading the index',
        text: 'The same basket now costs 8% more. A household that changes what it buys may experience a different increase.',
      },
    ],
  },
  // The code section supplies a copyable query.
  {
    sample: true,
    slug: 'trade-flows',
    title: 'Mapping trade flows',
    category: 'SQL & analytics',
    image: 'port',
    featured: true,
    published: true,
    order: 3,
    summary: 'Which ports handle the most inbound cargo by weight?',
    sections: [
      // The table named shipments is hypothetical.
      {
        title: 'Data source',
        text: 'An illustrative shipments table with destination port and weight in tonnes for each inbound shipment.',
      },
      {
        type: 'code',
        title: 'Aggregate by destination',
        language: 'SQL',
        code: '-- Sum inbound weight for each port.\nSELECT port, SUM(tonnes) AS weight\nFROM shipments\nGROUP BY port\nORDER BY weight DESC;',
      },
      {
        title: 'Limitations',
        text: 'Weight measures volume of trade by mass. It gives no information about the value of that cargo.',
      },
    ],
  },
  // A directory-only entry demonstrates the featured switch.
  {
    sample: true,
    slug: 'cash-flow',
    title: 'Following the cash',
    category: 'Financial research',
    image: 'reports',
    featured: false,
    published: true,
    order: 4,
    summary: 'Why can reported profit rise while cash remains flat?',
    sections: [
      // A short article can consist entirely of text.
      {
        title: 'Working capital',
        text: 'Consider a sale on credit. Revenue appears when the sale is recognised, while cash arrives only after the invoice is paid.',
      },
    ],
  },
]
