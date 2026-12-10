export interface FinalsTopic {
  id: string;
  num: number;
  title: string;
  group: string;
  syllabusMapping: string;
  sourceFile: string;
  /** Anchor into the canonical reviewer for overlapping coverage, if any. */
  reviewerAnchor?: string;
  reviewerLabel?: string;
  /** True when the topic has no coverage in the current reviewer. */
  slidesOnly?: boolean;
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
    syllabusMapping: 'Division III — Metaphors of Organization',
    sourceFile: '[PA 111] 1 Organizational Metaphors.pdf',
    reviewerAnchor: 'division-iii--metaphors-of-organization',
    reviewerLabel: 'Division III: Metaphors',
  },
  {
    id: 'f04-culture',
    num: 4,
    title: 'Defining Organizational Culture',
    group: 'metaphors-culture',
    syllabusMapping: 'II-C / Schein-adjacent — Organizational culture',
    sourceFile: '[PA 111] 4 Defining Organizational Culture.pdf',
    reviewerAnchor: 'c3-edgar-h-schein-organizational-culture-and-leadership',
    reviewerLabel: 'Schein: Culture and Leadership',
  },
  {
    id: 'f02-group-theory',
    num: 2,
    title: 'Group Theory',
    group: 'groups',
    syllabusMapping: 'Finals-only — Groups',
    sourceFile: '[PA 111] 2 Group Theory.pdf',
    slidesOnly: true,
  },
  {
    id: 'f03-successful-group',
    num: 3,
    title: 'Features Of A Successful Group',
    group: 'groups',
    syllabusMapping: 'Finals-only — Groups',
    sourceFile: '[PA 111] 3 Features Of A Successful Group.pdf',
    slidesOnly: true,
  },
  {
    id: 'f05-planning',
    num: 5,
    title: 'The Nature - Purpose of Planning',
    group: 'planning-decisions',
    syllabusMapping: 'Division IV — Planning (PIME)',
    sourceFile: '[PA 111] 5 The Nature - Purpose of Planning.pdf',
    reviewerAnchor: '42-planning-diagnostic-formulation-and-strategic-intent',
    reviewerLabel: 'Reviewer 4.2: Planning',
  },
  {
    id: 'f06-decision-making',
    num: 6,
    title: 'Decision Making',
    group: 'planning-decisions',
    syllabusMapping: 'Finals-only — Decision making',
    sourceFile: '[PA 111] 6 Decision Making.pdf',
    slidesOnly: true,
  },
  {
    id: 'f07-policy-implementation',
    num: 7,
    title: 'Policy, Program, - Project Implementation',
    group: 'implementation',
    syllabusMapping: 'Division IV — Implementation (PIME)',
    sourceFile: '[PA 111] 7 Policy, Program, - Project Implementation.pdf',
    reviewerAnchor: '43-implementation-operational-mobilization-and-street-level-friction',
    reviewerLabel: 'Reviewer 4.3: Implementation',
  },
  {
    id: 'f08-enforcement',
    num: 8,
    title: 'Implementation As Enforcement',
    group: 'implementation',
    syllabusMapping: 'Division IV — Implementation (PIME)',
    sourceFile: '[PA 111] 8 Implementation As Enforcement.pdf',
    reviewerAnchor: '43-implementation-operational-mobilization-and-street-level-friction',
    reviewerLabel: 'Reviewer 4.3: Implementation',
  },
  {
    id: 'f09-monitoring',
    num: 9,
    title: 'Monitoring',
    group: 'monitoring-evaluation',
    syllabusMapping: 'Division IV — Monitoring (PIME)',
    sourceFile: '[PA 111] 9 Monitoring.pdf',
    reviewerAnchor: '44-monitoring-real-time-verification-and-variance-analysis',
    reviewerLabel: 'Reviewer 4.4: Monitoring',
  },
  {
    id: 'f10-evaluation',
    num: 10,
    title: 'Evaluation',
    group: 'monitoring-evaluation',
    syllabusMapping: 'Division IV — Evaluation (PIME)',
    sourceFile: '[PA 111] 10 Evaluation.pdf',
    reviewerAnchor: '45-evaluation-summative-impact-equity-and-unintended-consequences',
    reviewerLabel: 'Reviewer 4.5: Evaluation',
  },
  {
    id: 'f11-change',
    num: 11,
    title: 'Change',
    group: 'change-leadership',
    syllabusMapping: 'Finals-only — Organizational change',
    sourceFile: '[PA 111] 11 Change.pdf',
    slidesOnly: true,
  },
  {
    id: 'f12-leadership',
    num: 12,
    title: 'Leadership',
    group: 'change-leadership',
    syllabusMapping: 'Finals-only — Leadership',
    sourceFile: '[PA 111] 12 Leadrership.pdf',
    reviewerAnchor: 'c3-edgar-h-schein-organizational-culture-and-leadership',
    reviewerLabel: 'Related: Schein on Leadership',
  },
];

export function getFinalsTopicsByGroup(groupId: string) {
  return finalsTopics
    .filter((t) => t.group === groupId)
    .sort((a, b) => a.num - b.num);
}
