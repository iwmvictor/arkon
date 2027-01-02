import { projects } from './projects'
import { articles } from './articles'
export const services = [
  [
    'mvp',
    'MVP development',
    'MVP development for startups begins with one question. What would a customer do to show they need your product?',
    'Which assumption would change your plans if it proved wrong? We start there. For a booking product, the first test might be whether customers reserve a slot before speaking to someone.',
    'We map the route from choosing a time to receiving confirmation. We build that path first, including what happens when a slot disappears. Reminders and loyalty schemes can wait.',
    'A prioritised scope, clickable prototype, working application and launch checklist.',
    'What should I bring?',
    'A description of your first customer, the problem they face and any evidence you have from interviews or early sales.',
  ],
  [
    'saas',
    'SaaS engineering',
    'Our SaaS development work connects subscription billing, team permissions and the web application your customers use every day.',
    'A subscription connects people, permissions and money. We map who owns the account, who pays and what each member can see before designing the data model.',
    'For a team workspace, we trace an invitation from email to first login. We check expired links, duplicate invites and access after a plan change. These cases shape the API and billing rules.',
    'An architecture map, backend APIs, subscription flows, an admin interface and handover notes.',
    'Can we start with an existing platform?',
    'Yes. Start with the workflow causing the most support requests. Reviewing its code and usage helps us decide what to retain.',
  ],
  [
    'design',
    'Product design',
    'Our UI and UX design services help teams test a prototype, improve onboarding and build a consistent design system.',
    'Where do people hesitate? We compare what customers describe with what the interface asks them to do. A confusing onboarding flow often starts with a question the customer cannot answer yet.',
    'We sketch alternatives, prototype the most promising route and put it in front of users. Then we document the decisions, from the order of fields to error recovery and keyboard behaviour.',
    'User flows, an interactive prototype, responsive layouts and reusable component specifications.',
    'Do I need a finished brief?',
    'A rough sketch or a recording of someone trying the current product is a useful starting point.',
  ],
  [
    'ai',
    'AI product systems',
    'We build AI workflow automation for tasks like support triage, with a review queue for decisions that need human judgment.',
    'Start with a repetitive decision and a set of examples someone has already reviewed. For a support inbox, that could mean sorting messages and suggesting a reply.',
    'We compare suggestions with human decisions, inspect failures and design a review step. Unclear cases stay with a person. We agree what data can leave your system before testing.',
    'A feasibility assessment, evaluation examples, a working integration and a review interface.',
    'How do we decide whether AI helps?',
    'Compare the time spent reviewing suggestions with doing the task manually. Track costly mistakes separately from small edits.',
  ],
] as const
export type Service = (typeof services)[number]
export const pages: Record<string, [string, string]> = {
  ...Object.fromEntries<[string, string]>(
    projects.map((p) => [
      '/work/' + p.slug,
      [p.name + ' \u2014 concept study', p.summary],
    ]),
  ),
  ...Object.fromEntries<[string, string]>(
    articles.map((a) => ['/insights/' + a.slug, [a.title, a.summary]]),
  ),
  '/': [
    'Product Design & Software Development Studio',
    'Arkon is an independent studio in Musanze, Rwanda. We help founders design, build and launch MVPs, SaaS platforms and AI products.',
  ],
  '/work': [
    'Work',
    'Three fictional case studies explore booking, billing and support. They illustrate design and engineering decisions and do not represent client engagements.',
  ],
  '/services': [
    'Services',
    'Explore product strategy, UI and UX design, MVP development, SaaS engineering and AI integration for startup teams.',
  ],
  '/process': [
    'Arkon School',
    'Learn how to shape, design and build a digital product through short readings and hands-on exercises.',
  ],
  '/studio': [
    'Studio',
    'Arkon is an independent product design and software development studio based in Musanze, Rwanda. We work with founders and product teams.',
  ],
  '/insights': [
    'Insights',
    'Choose a web designer in Rwanda, write a clearer brief and plan what to build. Explore MVP scoping, accessible form design, SaaS permissions and human review in AI workflows.',
  ],
  '/contact': [
    'Start a project',
    'Tell us where you’re stuck. We’ll help you frame the next decision, whether you have a first sketch or a product people already use.',
  ],
  ...Object.fromEntries<[string, string]>(
    services.map(([id, name, line]) => ['/services/' + id, [name, line]]),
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

export const serviceLinks = services.map(([id, name]) => [id, name] as const)
