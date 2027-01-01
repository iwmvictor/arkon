export const services = [
  [
    'mvp',
    'MVP development',
    'Test the smallest useful version of your idea.',
    'Which assumption would change your plans if it proved wrong? We start there. For a booking product, the first test might be whether customers reserve a slot before speaking to someone.',
    'We map the route from choosing a time to receiving confirmation. We build that path first, including what happens when a slot disappears. Reminders and loyalty schemes can wait.',
    'A prioritised scope, clickable prototype, working application and launch checklist.',
    'What should I bring?',
    'A description of your first customer, the problem they face and any evidence you have from interviews or early sales.',
  ],
  [
    'saas',
    'SaaS engineering',
    'Build the systems behind a subscription product.',
    'A subscription connects people, permissions and money. We map who owns the account, who pays and what each member can see before designing the data model.',
    'For a team workspace, we trace an invitation from email to first login. We check expired links, duplicate invites and access after a plan change. These cases shape the API and billing rules.',
    'An architecture map, backend APIs, subscription flows, an admin interface and handover notes.',
    'Can we start with an existing platform?',
    'Yes. Start with the workflow causing the most support requests. Reviewing its code and usage helps us decide what to retain.',
  ],
  [
    'design',
    'Product design',
    'Make complex tasks easier to complete.',
    'Where do people hesitate? We compare what customers describe with what the interface asks them to do. A confusing onboarding flow often starts with a question the customer cannot answer yet.',
    'We sketch alternatives, prototype the most promising route and put it in front of users. Then we document the decisions, from the order of fields to error recovery and keyboard behaviour.',
    'User flows, an interactive prototype, responsive layouts and reusable component specifications.',
    'Do I need a finished brief?',
    'A rough sketch or a recording of someone trying the current product is a useful starting point.',
  ],
  [
    'ai',
    'AI products',
    'Put automation to work on a specific task.',
    'Start with a repetitive decision and a set of examples someone has already reviewed. For a support inbox, that could mean sorting messages and suggesting a reply.',
    'We compare suggestions with human decisions, inspect failures and design a review step. Unclear cases stay with a person. We agree what data can leave your system before testing.',
    'A feasibility assessment, evaluation examples, a working integration and a review interface.',
    'How do we decide whether AI helps?',
    'Compare the time spent reviewing suggestions with doing the task manually. Track costly mistakes separately from small edits.',
  ],
]
export const pages = {
  '/': [
    'Product Design & Software Development Studio',
    'Arkon is an independent studio in Musanze, Rwanda. We help founders design, build and launch MVPs, SaaS platforms and AI products.',
  ],
  '/work': [
    'Work',
    'Explore four interface studies showing how Arkon approaches product decisions across analytics, subscriptions, design and automation.',
  ],
  '/services': [
    'Services',
    'Choose a starting point for your product, from scoping a first release to designing an interface or building a subscription platform.',
  ],
  '/process': [
    'Process',
    'See how we move from a founder’s first question to a tested product, with a decision to make at each step.',
  ],
  '/studio': [
    'Studio',
    'Arkon is an independent product design and software development studio based in Musanze, Rwanda. We work with founders and product teams.',
  ],
  '/insights': [
    'Insights',
    'A field guide for founders deciding what belongs in the first release of a digital product.',
  ],
  '/contact': [
    'Start a project',
    'Tell us who you’re building for, where the product stands and what you need help deciding.',
  ],
  ...Object.fromEntries(
    services.map(([id, name, line, body]) => [
      '/services/' + id,
      [name, line + ' ' + body.split(/[.?] /)[0] + '.'],
    ]),
  ),
}
export const steps = [
  [
    'Discovery',
    'Who has the problem?',
    'Bring interviews, support requests or a rough idea. Together we write down who needs help, what they do today and what would count as a better result.',
  ],
  [
    'Scope',
    'What needs to work first?',
    'We draw the shortest complete journey and separate essential features from ideas that can wait. We agree on scope, cost and timing before building.',
  ],
  [
    'Design',
    'Can people use it?',
    'A clickable prototype lets people try the task. We watch for hesitation, missed steps and unclear language, then revise the flow.',
  ],
  [
    'Engineering',
    'What happens at the edges?',
    'We connect the interface to live data and test slow connections, empty states, permissions and failed requests alongside the main journey.',
  ],
  [
    'Launch',
    'What did we learn?',
    'We check the release together, document how to run it and review early feedback against the question we started with.',
  ],
]
