export const articles = [
  {
    slug: 'first-release',
    category: 'Product',
    title: 'How small can an MVP be?',
    summary:
      'A booking request is a useful way to decide which parts of a product to build first.',
    sections: [
      [
        'Choose a real commitment',
        'Imagine a booking service for guides. “Visitors like the idea” is hard to test. “Visitors will request an available date after seeing the price” gives you something to observe. Write down the person, the action and the evidence you need before choosing a stack.',
      ],
      [
        'Keep the full journey',
        'Publish a trip, show the price and dates, collect a request and confirm the booking. A guide can send that confirmation by hand. The visitor still needs to know who will reply, how long to wait and what to do if the date is unavailable.',
      ],
      [
        'Draw the boundary',
        'Put each step on a separate line. Beside it, write the cheapest reliable way to deliver it this week. A shared calendar may be enough until simultaneous requests make double bookings a real risk.',
      ],
      [
        'Read the gaps',
        'Compare how many people view dates, request a booking and receive confirmation. If people stop at the price, talk to them before building a better calendar. A feature earns its place when it helps someone complete the journey.',
      ],
    ],
  },
  {
    slug: 'interrupted-forms',
    category: 'Design',
    title: 'Designing a form that survives an interruption',
    summary:
      'What should someone see when a connection drops halfway through an application?',
    sections: [
      [
        'Start at the moment of return',
        'Picture a founder typing a project brief on a phone. They switch to a message to check a deadline. When they come back, a blank form forces them to reconstruct every decision. Sketch the return screen before polishing the empty one.',
      ],
      [
        'Name the state precisely',
        '“Saved on this device” makes a different promise from “Saved to your account”. Show where the draft lives and when it was last saved. Keep the send button distinct from the save indicator.',
      ],
      [
        'Protect the person using a shared device',
        'A useful draft can become a disclosure on a borrowed phone. Decide which fields are safe to retain, set an expiry and offer a visible way to discard the draft. Avoid retaining sensitive fields by default.',
      ],
      [
        'Test the interruption',
        'Ask someone to complete half the form, disconnect, change one field and reload. Can they tell which version survived? Repeat the exercise with a screen reader and listen for a clear status change without a forced focus jump.',
      ],
    ],
  },
  {
    slug: 'one-invitation',
    category: 'Engineering',
    title: 'What a workspace invitation has to remember',
    summary:
      'A small permission model for the gap between sending an invitation and accepting it.',
    sections: [
      [
        'Two separate decisions',
        'Sending an invitation records an intention. Accepting it grants access. Between those events the sender might leave, a plan might change or the intended recipient might already have joined. Model those actions separately.',
      ],
      [
        'Keep the invitation specific',
        'Record the workspace, intended recipient, proposed role, issuer and expiry. The acceptance screen should name the workspace and role before asking someone to join. If the signed-in account differs, offer a clear account switch.',
      ],
      [
        'Check the present',
        'At acceptance, verify the account and current policy again. Record membership and consume the invitation together. If a second tab submits the same request, show the existing membership and preserve any newer role.',
      ],
      [
        'Rehearse the awkward cases',
        'Write a test for a revoked invitation, a full workspace and an expired link. Give each outcome a useful next step. “Ask the owner for a new invitation” costs someone less time than an unexplained error.',
      ],
    ],
  },
  {
    slug: 'review-queue',
    category: 'AI',
    title: 'When should an AI draft ask for help?',
    summary:
      'Design an evaluation around the questions a support team should leave unanswered.',
    sections: [
      [
        'Build a small review set',
        'Take a common support question and vary one detail at a time. Remove a product version, change a plan or introduce two contradictory instructions. Use fictional examples until you have permission to handle real messages.',
      ],
      [
        'Write the expected action first',
        'For each example, choose between answering, asking for a detail and passing the request to a person. Write down the source that justifies the choice. A reviewer should be able to disagree before seeing any generated text.',
      ],
      [
        'Make uncertainty useful',
        'When a version is missing, show the missing field beside the draft. Offer a concise follow-up question. When two sources disagree, display both dates and let a reviewer decide which applies.',
      ],
      [
        'Measure the expensive mistakes',
        'Separate a needless escalation from a wrong answer that reaches a customer. Track both alongside review time. Revisit the examples whenever the product changes and keep the decision to send with the agent.',
      ],
    ],
  },
] as const
export type Article = (typeof articles)[number]
