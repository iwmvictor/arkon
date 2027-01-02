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
  {
    slug: 'design-brief',
    category: 'Design',
    title: 'What to ask before a designer starts work',
    summary:
      '“Surprise me” can sound like trust. A better brief gives both of you a way to recognise the right design when you see it.',
    sections: [
      [
        'Two designers, one drink',
        'Imagine two designers quoting the same price for a drinks label. Both hear “I trust you. Surprise me.” One opens a design file. The other asks who buys the drink, what they usually order and what they want to be different the next morning.',
      ],
      [
        'Find the moment that matters',
        'The founder describes someone out with friends who wants to join the round and wake up clear-headed. Suddenly the shelf matters. A pale green can with a leaf might look right in a health shop. Would that buyer feel at home holding it at a crowded bar? The second designer brings back a label that looks like it belongs on the bar menu. The founder can explain why it fits.',
      ],
      [
        'Write a brief you can disagree with',
        'Complete this sentence together. “When ___ happens, our buyer wants ___, but ___ gets in the way.” Now write down the alternative they use today. Ask what the brand should sound like to that person and which impression would make them walk away. Get a real example for every adjective. “Confident” could mean a bold headline or a quiet statement of ingredients.',
      ],
      [
        'Take the same test to a screen',
        'A tour operator asks for a modern website. The useful detail is that guests keep messaging to ask whether a hike is suitable for children. Put the minimum age, distance and difficulty beside the departure time. Ask a parent to choose a trip and explain the choice. You now have a test for a better design before anyone debates the colour of the booking button.',
      ],
    ],
  },
  {
    slug: 'web-designer-rwanda',
    category: 'Design',
    title: 'How to choose a web designer in Rwanda',
    summary:
      'A graphic designer, web designer and web developer solve different problems. Use one customer journey to decide where your budget belongs.',
    sections: [
      [
        'Start with the last enquiry you lost',
        'Suppose you run a tour company in Musanze. A visitor asks for prices on WhatsApp, waits a few hours and books elsewhere. Before you request a new website, open the page on a phone. Can you find the price, check whether the trip fits your group and request a date without leaving the page? Write down the first place you get stuck.',
      ],
      [
        'When a graphic designer can help',
        'If the tour looks different on the flyer, the vehicle and the website, a graphic designer can give people a way to recognise it across all three. Ask for examples at the size your customers actually see. A beautiful poster may be illegible as a small image shared in a message.',
      ],
      [
        'When to hire a web designer or web developer',
        'A web designer can organise the offer, show the price clearly and prototype the enquiry on a small screen. A web developer connects that interface to the tools behind it. If two guides can reserve the same vehicle, ask how the system handles the second booking. A team offering both should be able to show you the journey from the guest’s phone to the guide’s calendar.',
      ],
      [
        'Compare quotes on the same terms',
        'When looking for a web developer in Rwanda, give each candidate the same task. Ask what a guest sees if the connection drops just after submitting. Who gets the enquiry? Who can change a price? What happens when you move hosting? Ask for a breakdown of content, design, development, testing and ongoing costs. That makes a small quote with missing work easier to spot.',
      ],
      [
        'Make the handover part of the decision',
        'Before signing, agree who owns the domain, hosting account, design files and source code. Ask to update one trip with the team watching. If you can publish the change yourself and confirm that a test request arrives, you have evidence the site will work on an ordinary busy morning.',
      ],
    ],
  },
  {
    slug: 'tech-school-rwanda',
    category: 'Learning',
    title: 'Choosing a tech school in Rwanda',
    summary:
      'Before choosing a web development course, try a small project. What you struggle with will tell you which kind of teaching to look for.',
    sections: [
      [
        'Choose a task you can demonstrate',
        'Build a page that lets a guest request a place on a weekend walk. Show the date, price and remaining places. Let the guest choose a group size. Decide what should happen if the group is too large. You can start with pencil and paper.',
      ],
      [
        'Look for feedback on your decisions',
        'Ask a friend to book for three people. Stay quiet and watch what they do. If they stop at the price, check whether the page explains that it is per person. A useful design course should give you opportunities to watch people try your work, revise it and explain why the revision helped.',
      ],
      [
        'Ask how the course teaches failure',
        'If you want to study web development, ask a tutor what happens when two guests request the last place. A good answer will help you distinguish a page that looks complete from an application that handles real bookings. Ask to see a student project and the feedback that improved it.',
      ],
      [
        'Decide what support you need',
        'Compare the weekly schedule, device requirements, cost, language of instruction and time available for individual review. If a credential matters to you, verify exactly who issues it. Arkon School offers self-guided exercises in product design and software development. Use them to try the work before committing to a taught programme.',
      ],
    ],
  },
  {
    slug: 'homepage-copy',
    category: 'Product',
    title: 'What makes a homepage worth reading?',
    summary:
      'Give buyers a reason to stay, then answer the questions that stand between them and a decision.',
    sections: [
      [
        'Write the sentence your customer wants to say',
        'A workshop owner rarely wants “a powerful inventory dashboard”. They want to tell a customer, while the customer is still on the phone, whether the spare part is in stock. Put that moment in the headline. “Check the shelf before you promise a repair” gives the reader a specific reason to continue.',
      ],
      [
        'Let the next question set the length',
        'A buyer might now ask whether the stock count includes parts already promised to another job. Show an example with six parts in the drawer, four reserved and two available. A screen with those three numbers earns its space. A paragraph about innovation does little to help the buyer decide.',
      ],
      [
        'Tell the whole story where the risk is highest',
        'Changing inventory software raises harder questions. Can the owner import old records? Can a mechanic correct an entry without seeing margins? What happens during an outage? Give each concern a heading and a direct answer. Say what remains manual. Someone ready to switch will use these details to decide whether to bring the rest of the team into the conversation.',
      ],
      [
        'Check what the reader remembers',
        'Give a potential buyer the page for a minute, then close it. Ask what would change in their working day, what they would still worry about and what they would do next. Rewrite the first answer they could not give. Keep the examples that helped them explain the product in their own words.',
      ],
    ],
  },
] as const
export type Article = (typeof articles)[number]
