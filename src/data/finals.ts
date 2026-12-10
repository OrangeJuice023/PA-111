/**
 * Finals topic index — finals-only compartment.
 *
 * Each topic points at its own canonical finals reviewer section
 * (`src/data/finalsReviewer.ts`, arranged from `PA 111 finals_raw notes.pdf`)
 * and at the essay-bank questions that test it. Nothing here links into the
 * midterms reviewer: the two compartments are fully separate.
 */
export interface FinalsTopic {
  id: string;
  num: number;
  title: string;
  group: string;
  /** Coverage line from the 12-topic finals guidance list. */
  coverage: string;
  sourceFile: string;
  /** Pages in `PA 111 finals_raw notes.pdf`. */
  rawPages: string;
  /** Anchor id of this topic's section on the /finals reviewer page. */
  reviewerId: string;
  /** Essay-bank question ids covering this topic. */
  essayIds: string[];
}

export const finalsGroups = [
  {
    id: 'metaphors-culture',
    title: 'Metaphors & Culture',
    description: 'Organizational metaphors and defining organizational culture.',
  },
  {
    id: 'groups',
    title: 'Groups & Teams',
    description: 'Group theory and the features of a successful group.',
  },
  {
    id: 'planning-decisions',
    title: 'Planning & Decision Making',
    description: 'The nature and purpose of planning, plus decision-making approaches.',
  },
  {
    id: 'implementation',
    title: 'Implementation',
    description: 'Policy, program, and project implementation, including enforcement.',
  },
  {
    id: 'monitoring-evaluation',
    title: 'Monitoring & Evaluation',
    description: 'Tracking progress and assessing outcomes.',
  },
  {
    id: 'change-leadership',
    title: 'Change & Leadership',
    description: 'Organizational change and leadership.',
  },
];

export const finalsTopics: FinalsTopic[] = [
  {
    id: 'f01-metaphors',
    num: 1,
    title: 'Organizational Metaphors',
    group: 'metaphors-culture',
    coverage: 'Finals 1 — Metaphors of organization',
    sourceFile: '[PA 111] 1 Organizational Metaphors.pdf',
    rawPages: 'pp. 1–20',
    reviewerId: 'fr01-metaphors',
    essayIds: ['fq1', 'fq14'],
  },
  {
    id: 'f04-culture',
    num: 4,
    title: 'Defining Organizational Culture',
    group: 'metaphors-culture',
    coverage: 'Finals 4 — Schein: organizational culture',
    sourceFile: '[PA 111] 4 Defining Organizational Culture.pdf',
    rawPages: 'pp. 28–31',
    reviewerId: 'fr04-culture',
    essayIds: ['fq4', 'fq14'],
  },
  {
    id: 'f02-group-theory',
    num: 2,
    title: 'Group Theory',
    group: 'groups',
    coverage: 'Finals 2 — Groups (Cartwright & Zander)',
    sourceFile: '[PA 111] 2 Group Theory.pdf',
    rawPages: 'pp. 21–24',
    reviewerId: 'fr02-group-theory',
    essayIds: ['fq2', 'fq14'],
  },
  {
    id: 'f03-successful-group',
    num: 3,
    title: 'Features Of A Successful Group',
    group: 'groups',
    coverage: 'Finals 3 — Shepherd’s five features',
    sourceFile: '[PA 111] 3 Features Of A Successful Group.pdf',
    rawPages: 'pp. 25–27',
    reviewerId: 'fr03-successful-group',
    essayIds: ['fq3'],
  },
  {
    id: 'f05-planning',
    num: 5,
    title: 'The Nature - Purpose of Planning',
    group: 'planning-decisions',
    coverage: 'Finals 5 — Planning: 8 plan types, control loop, process',
    sourceFile: '[PA 111] 5 The Nature - Purpose of Planning.pdf',
    rawPages: 'pp. 32–35',
    reviewerId: 'fr05-planning',
    essayIds: ['fq5', 'fq13'],
  },
  {
    id: 'f06-decision-making',
    num: 6,
    title: 'Decision Making',
    group: 'planning-decisions',
    coverage: 'Finals 6 — Rational model, bounded rationality, uncertainty',
    sourceFile: '[PA 111] 6 Decision Making.pdf',
    rawPages: 'pp. 36–42',
    reviewerId: 'fr06-decision-making',
    essayIds: ['fq6'],
  },
  {
    id: 'f07-policy-implementation',
    num: 7,
    title: 'Policy, Program, - Project Implementation',
    group: 'implementation',
    coverage: 'Finals 7 — Implementation chain and perspectives',
    sourceFile: '[PA 111] 7 Policy, Program, - Project Implementation.pdf',
    rawPages: 'pp. 43–46',
    reviewerId: 'fr07-implementation',
    essayIds: ['fq7', 'fq13'],
  },
  {
    id: 'f08-enforcement',
    num: 8,
    title: 'Implementation As Enforcement',
    group: 'implementation',
    coverage: 'Finals 8 — Enforcement vs. compliance',
    sourceFile: '[PA 111] 8 Implementation As Enforcement.pdf',
    rawPages: 'pp. 47–48',
    reviewerId: 'fr08-enforcement',
    essayIds: ['fq8'],
  },
  {
    id: 'f09-monitoring',
    num: 9,
    title: 'Monitoring',
    group: 'monitoring-evaluation',
    coverage: 'Finals 9 — Objectives, principles, measures, process',
    sourceFile: '[PA 111] 9 Monitoring.pdf',
    rawPages: 'pp. 49–54',
    reviewerId: 'fr09-monitoring',
    essayIds: ['fq9', 'fq13'],
  },
  {
    id: 'f10-evaluation',
    num: 10,
    title: 'Evaluation',
    group: 'monitoring-evaluation',
    coverage: 'Finals 10 — Purposes, criteria, methods, feedback',
    sourceFile: '[PA 111] 10 Evaluation.pdf',
    rawPages: 'pp. 55–60',
    reviewerId: 'fr10-evaluation',
    essayIds: ['fq10', 'fq13'],
  },
  {
    id: 'f11-change',
    num: 11,
    title: 'Change',
    group: 'change-leadership',
    coverage: 'Finals 11 — Change vs. transition (Bridges)',
    sourceFile: '[PA 111] 11 Change.pdf',
    rawPages: 'pp. 61–63',
    reviewerId: 'fr11-change',
    essayIds: ['fq11', 'fq14'],
  },
  {
    id: 'f12-leadership',
    num: 12,
    title: 'Leadership',
    group: 'change-leadership',
    coverage: 'Finals 12 — Eight leadership approaches',
    sourceFile: '[PA 111] 12 Leadrership.pdf',
    rawPages: 'pp. 64–65',
    reviewerId: 'fr12-leadership',
    essayIds: ['fq12', 'fq14'],
  },
];

export function getFinalsTopicsByGroup(groupId: string) {
  return finalsTopics
    .filter((t) => t.group === groupId)
    .sort((a, b) => a.num - b.num);
}

export function getFinalsTopicByNum(num: number) {
  return finalsTopics.find((t) => t.num === num);
}
