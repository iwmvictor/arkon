export const projects = [
  {
    slug: 'ridge',
    name: 'Ridge',
    category: 'Booking platform',
    summary:
      'A way for independent guides to confirm a trip without juggling messages and calendars.',
    service: 'mvp',
    context:
      'A small walking collective offers a handful of guided routes each week. The guide who answers a booking request may be on a trail for most of the day.',
    problem:
      'Two visitors can request the last place while the guide is offline. A cheerful confirmation screen would promise a seat nobody has checked.',
    objective:
      'Let visitors express a preference, see the total cost and understand exactly when a request becomes a reservation.',
    strategy:
      'Start with one route and a single shared departure list. Map each exchange between guide and visitor before adding online payments.',
    design:
      'Each date carries the number of available places. The receipt says “Request received” and gives a reference the visitor can use by phone. A separate confirmation names the guide and meeting point.',
    engineering:
      'Store requests separately from reservations. When the guide accepts a request, check the remaining capacity and record the reservation in the same transaction. Repeated taps return the original result.',
    solution:
      'A visitor picks a departure, enters a group size and sends a request. The guide can confirm it or propose a nearby date without starting the conversation again.',
    outcome:
      'The prototype distinguishes a request from a confirmed seat. A field test would ask visitors to explain their booking status and ask guides to resolve competing requests.',
  },
  {
    slug: 'folio',
    name: 'Folio',
    category: 'SaaS engineering',
    summary:
      'A shared billing workspace for small studios managing several client accounts.',
    service: 'saas',
    context:
      'A design practice works with a rotating group of collaborators. Project leads need a view of outstanding invoices while contractors only need the status of their own work.',
    problem:
      'The existing spreadsheet mixes project updates with private rates. Sharing a filtered view risks exposing another client’s fees.',
    objective:
      'Give each collaborator a useful view of a project while keeping payment details within the finance team.',
    strategy:
      'Draw a permission table for every action before drawing a screen. Trace an invitation, a role change and the end of a contract across the same account.',
    design:
      'The workspace name stays visible above every list. Owners see a balance and invoice history. Contributors see milestone approvals with a direct route to the person responsible.',
    engineering:
      'Check membership against the requested workspace on each read and write. Scope exported reports to that workspace and recheck the role when a download is requested.',
    solution:
      'A role-aware ledger connects an invoice to the work it covers. The activity view records who approved a milestone and when the finance team took over.',
    outcome:
      'The concept separates billing and delivery while keeping a shared project history. The next test would cover revoked invitations, expired memberships and switching between two studios.',
  },
  {
    slug: 'relay',
    name: 'Relay',
    category: 'AI product systems',
    summary:
      'A support inbox that shows the evidence behind a suggested reply.',
    service: 'ai',
    context:
      'A small support team answers product questions across several versions of the same application. The answer often depends on the release a customer has installed.',
    problem:
      'A plausible reply can describe a feature the customer does not have. Agents spend time checking scattered release notes before they can send it.',
    objective:
      'Help an agent check a proposed answer quickly and recognise when a question needs more information.',
    strategy:
      'Collect representative questions and have reviewers identify the source each answer requires. Include ambiguous cases where asking a follow-up is the right response.',
    design:
      'Place the customer’s message, proposed reply and supporting passage side by side. Highlight the product version in both the question and the source.',
    engineering:
      'Filter retrieved documents by release. Return a source reference with each suggestion, keep customer details out of shared indexes and require a human action to send.',
    solution:
      'The review queue groups requests by missing context. When release details conflict, the draft asks for the version instead of giving installation instructions.',
    outcome:
      'The prototype makes disagreement between sources visible. Evaluation would compare review time and incorrect approvals with a manual search across the same questions.',
  },
] as const
export type Project = (typeof projects)[number]
