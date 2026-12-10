/**
 * Canonical FINALS reviewer — arranged, topic by topic, from the owner's own
 * finals raw notes (`source-materials/finals/PA 111 finals_raw notes.pdf`,
 * 65 pages) following the 12-topic finals coverage list
 * (`AI_read this_list of topics for Guidance.txt`).
 *
 * This file is deliberately finals-only: it does not import, quote, or link
 * the midterms consolidated reviewer. Midterms coverage lives in
 * `src/data/content.ts` + the midterms `PA111_CONSOLIDATED_REVIEWER.md`.
 */

export interface FinalsReviewerSection {
  heading: string;
  bullets: string[];
}

export interface FinalsReviewerTopic {
  id: string;
  num: number;
  title: string;
  /** Slide-deck filename in source-materials/finals/ (local-only, image PDFs). */
  sourceFile: string;
  /** Pages in `PA 111 finals_raw notes.pdf` this topic is arranged from. */
  rawPages: string;
  overview: string;
  sections: FinalsReviewerSection[];
  /** Essay bank entries that test this topic. */
  essayIds: string[];
}

export interface FinalsEssayLink {
  id: string;
  title: string;
}

export const finalsEssayLinks: FinalsEssayLink[] = [
  { id: 'fq1', title: 'The Machine That Could Not Learn' },
  { id: 'fq2', title: 'A Task Force Stuck in Storming' },
  { id: 'fq3', title: 'Diagnosing a Failing Committee with Shepherd' },
  { id: 'fq4', title: 'The New Director and the Old Culture' },
  { id: 'fq5', title: 'Eight Plans, One Confused Agency' },
  { id: 'fq6', title: 'Satisficing Under Pressure' },
  { id: 'fq7', title: 'The Implementation Deficit' },
  { id: 'fq8', title: 'Enforce or Assist?' },
  { id: 'fq9', title: 'Building a Monitoring System from Zero' },
  { id: 'fq10', title: 'Worth Continuing?' },
  { id: 'fq11', title: 'Managing the Transition, Not Just the Change' },
  { id: 'fq12', title: 'Eight Styles, One Crisis' },
  { id: 'fq13', title: 'The Full PIME Lifecycle' },
  { id: 'fq14', title: 'Why the Reform Failed: A Grand Synthesis' },
];

export function getFinalsEssayTitle(id: string): string {
  return finalsEssayLinks.find((e) => e.id === id)?.title ?? id;
}

export const finalsReviewerTopics: FinalsReviewerTopic[] = [
  {
    id: 'fr01-metaphors',
    num: 1,
    title: 'Organizational Metaphors',
    sourceFile: '[PA 111] 1 Organizational Metaphors.pdf',
    rawPages: 'pp. 1–20',
    overview:
      'Organizations can be read through competing metaphors. Each metaphor reveals something about organizational life — and hides something else — so diagnosis means choosing the right lens for the problem at hand.',
    essayIds: ['fq1', 'fq14'],
    sections: [
      {
        heading: 'What a metaphor is',
        bullets: [
          'A figure of speech comparing two non-similar things; it asserts the two are identical in comparison, not merely similar.',
          'A word or phrase denoting one kind of object or idea is used in place of another to suggest a likeness or analogy.',
          'It provides — or obscures — clarity, and identifies hidden similarities between two different ideas; useful for stating abstract truths through specific images.',
        ],
      },
      {
        heading: 'Organizations as machines',
        bullets: [
          'Views the organization as a series of connected parts arranged in a logical order to produce a repeatable output.',
          'Machine thinkers want order and control: neatly partitioned roles, interchangeable people, and reason always ruling.',
          'Scientific Management (Taylorism): improving efficiency, reducing variation, increasing output.',
          'Strength: works where machines work — straightforward task, stable environment, repeatable outcome, focus on precision.',
          'Limit: fails when the environment changes and employees crave purpose and human agency.',
          'Meaning for leadership: leaders think and workers do; the leader lays out exact requirements for every role and swaps people out on underperformance.',
          'Implication for change: change looks like shutting down, replacing a cog, and resuming production — overlooking how people actually think and feel about change.',
        ],
      },
      {
        heading: 'Organizations as organisms',
        bullets: [
          'Organizations are living systems depending on their wider environment to meet their needs — a move from a mechanistic to a biological view.',
          'Just as the body needs its organs, the organization needs its workers (organisms) functioning in a cohesive manner.',
          'Hawthorne studies (Western Electric, Chicago, 1920s–30s): investigated conditions of work vs. fatigue and boredom; researchers came to understand workers’ social needs and motivation.',
          'The organization can grow, change, and survive like an organism under internal and external forces.',
          'Maslow mapped onto worker needs: physiological → safe working environment and salary; security → job tenure; social → interaction with colleagues; ego → recognition for good performance; self-actualizing → contribution to society.',
          'Organizations are open systems: they must adapt to grow and survive; if they do not adapt they weaken and may die.',
          'Emphasis on completing tasks in groups rather than alone, and on the organization’s environment; organizations are interrelated subsystems like organisms are interrelated parts and organs.',
          'Mintzberg’s five configurations (“variety of species”): (i) Machine Bureaucracy and (ii) Divisionalized Form — effective only when tasks and environment are simple and stable; (iii) Professional Bureaucracy — effective when autonomy is allowed; (iv) Simple Structure — effective in unstable environments with an entrepreneur/operators doing the basic work; (v) Adhocracy — effective in unstable conditions (complex, risky, ambiguous, fast-changing, temporary, organic, flexible — e.g. research project, network, programming).',
          'Strengths: emphasis on the environment relationship; survival improved through employees’ needs; a range of options via the “variety of species”; innovation with internal balance and balance toward the exterior.',
          'Weaknesses: most organizations are not as functionally organized as organisms; can lead us to see other relevant views as wrong; danger of the metaphor becoming ideology, as with machine theory (only the fittest survive).',
        ],
      },
      {
        heading: 'Organizations as brains',
        bullets: [
          'The organization is a set of functions designed to process information; concerned with collective intelligence and organized wisdom.',
          'Employees are sensors and management layers are sense-making functions in pursuit of a learning organization.',
          'Works when the environment is rife with unknowns but relatively stable, so learnings stay relevant (e.g. medical researchers curing an infectious disease).',
          'Limit: fails when change is so unprecedented that past knowledge no longer helps predict or respond to the future.',
          'Meaning for leadership: install double-loop learning — feedback loops that gauge effectiveness plus loops that question how effectiveness itself is defined.',
          'Implication for change: assumes past knowledge always predicts future behavior, so changes can be rationalized and planned with enough hindsight and pattern recognition.',
        ],
      },
      {
        heading: 'Organizations as political systems',
        bullets: [
          'Chiefly concerned with building and wielding power and influence; employees are followers to accrue, fellow leaders allies or foes, superiors people to influence and control.',
          'The organization is a game of gaining, influencing, and coordinating power.',
          'Limit: when a competitor or change emerges so threatening that only the collective cooperation of the whole organization can face it.',
          'Meaning for leadership: leaders vie for attention, influence, and dominance — a single-minded obsession with how they are perceived (e.g. in meetings) even over long-term performance.',
          'Implication for change: assumes the leader who emerges victorious from the political system can also foresee and marshal change.',
        ],
      },
      {
        heading: 'Organizations as psychic prisons',
        bullets: [
          'The organization is a collection of myths and stories that restricts people’s thoughts, ideas, and actions.',
          'Prison thinkers want to broaden their ability to perceive, question, and change the organization; they fear it is trapped in static thinking, conformist ideals, and resistance to change.',
          'Works when past successes, societal norms, and unconscious biases delude the organization into complacency and/or persistent discrimination.',
          'Limit: when the need to embrace new ways of thinking overrides the commercial realities of the organization.',
          'Meaning for leadership: leaders must question their own self-awareness, prejudices, and biases to create a more inclusive and equitable environment.',
          'Implication for change: encourages progressing ahead of governmental and societal changes — difficult when the organization is large and diverse enough to hold many views.',
        ],
      },
      {
        heading: 'Organizations as instruments of domination',
        bullets: [
          'The organization is a means to impose one’s will on others and exploit resources for personal gain; employees are to be subjugated and natural resources exploited.',
          'Fails when adopted by societies pursuing a masculine and myopic view of effort concentrated to a capitalist end.',
          'Meaning for leadership: leaders are expected to override the will and self-determination of subordinates.',
          'Implication for change: fails to respond to meaningful internal change because it prioritizes the leader’s personal wants and needs.',
        ],
      },
      {
        heading: 'Organizations as flux and transformation',
        bullets: [
          'The organization is an ever-changing system, indivisible from its environment — an extension of the organism rather than the machine.',
          'Embraces complexity, chaos, and change over the illusion of order and predictability; a complex adaptive system, an emergent property of interaction with its environment.',
          'Environment and organization influence one another and both must respond to change; unlike the organism view, changes inside the organization also change the environment.',
          'Works when there is continuous and complex change — when cause and effect no longer make neat sense.',
          'Limit: when the organization need only work as simply as a machine, or when external chaos makes leaders surrender and abdicate responsibility for change.',
          'Meaning for leadership: experiment with small, safe-to-fail changes; experience change by slowing down failures.',
          'Implication for change: a test-and-learn mentality — even over rushing a series of planned changes informed by pattern recognition.',
        ],
      },
    ],
  },
  {
    id: 'fr02-group-theory',
    num: 2,
    title: 'Group Theory',
    sourceFile: '[PA 111] 2 Group Theory.pdf',
    rawPages: 'pp. 21–24',
    overview:
      'Group theory (Cartwright and Zander) studies how individuals behave in groups — roles, norms, and interactions. It matters because most organizational tasks are accomplished through teamwork.',
    essayIds: ['fq2', 'fq14'],
    sections: [
      {
        heading: 'Types of groups',
        bullets: [
          'Formal groups: created by management to accomplish specific tasks (e.g. a marketing team assigned to promote a new product).',
          'Informal groups: formed naturally through friendships, shared interests, or social relationships (e.g. employees who regularly eat lunch together and support one another).',
        ],
      },
      {
        heading: 'The 12 elements of group theory',
        bullets: [
          '1. Group formation: how and why groups form — formal (project teams, departments) or informal (social groups, cliques); managers should leverage the reasons behind formation.',
          '2. Group development: stages of forming, storming, norming, performing, and adjourning explain how groups evolve and adapt over time.',
          '3. Group roles: members assume roles such as leaders, followers, coordinators, or troubleshooters, affecting dynamics and productivity.',
          '4. Group norms: shared expectations of appropriate behavior; how norms are established and enforced, and how they shape behavior and decision-making.',
          '5. Group cohesion: factors such as trust, communication, and shared goals; how cohesion influences teamwork and commitment to objectives.',
          '6. Group decision-making: consensus, majority vote, or other methods; the impact of groupthink and the role of leadership in guiding decisions.',
          '7. Group conflict: sources of conflict and how it is managed — differences in opinions, interests, and personalities.',
          '8. Social identity theory: people categorize themselves and others into social groups, producing in-group favoritism and out-group discrimination — with implications for diverse settings.',
          '9. Power and influence: how power is distributed within groups, how it affects decisions and behavior, and the leader’s role in managing dynamics.',
          '10. Teamwork and collaboration: factors and strategies for effective teamwork — communication, trust, sharing knowledge and resources.',
          '11. Group productivity: how group behavior helps or hurts productivity — motivation, feedback, and task structure/interdependence.',
          '12. Diversity and inclusion: diverse groups can be more creative and effective but may face bias and stereotyping.',
        ],
      },
      {
        heading: 'Importance of group theory in management',
        bullets: [
          'Improves teamwork: cooperation toward shared goals.',
          'Enhances communication: effective exchange of ideas and information.',
          'Supports decision-making: discussing problems and developing solutions.',
          'Develops leadership: understanding how to guide and motivate members.',
          'Reduces conflict: identifying and resolving disagreements.',
          'Increases productivity: commitment and efficient use of skills.',
        ],
      },
      {
        heading: 'Bottom line',
        bullets: [
          'Incorporating group theory into management and leadership helps leaders understand, anticipate, and address team-dynamics issues.',
          'Payoff: more effective teamwork, better decision-making, and improved organizational performance.',
        ],
      },
    ],
  },
  {
    id: 'fr03-successful-group',
    num: 3,
    title: 'Features Of A Successful Group',
    sourceFile: '[PA 111] 3 Features Of A Successful Group.pdf',
    rawPages: 'pp. 25–27',
    overview:
      'Clovis R. Shepherd’s framework: a successful group has high cohesion and high productivity, with clear and agreed objectives, role differentiation, values and norms, and membership criteria — plus open, full communication.',
    essayIds: ['fq3'],
    sections: [
      {
        heading: 'The 5 group features',
        bullets: [
          'Objectives; Role Differentiation; Values and Norms; Membership; Communication.',
          'Companion diagram links four poles: Objectives, Productivity, Autonomy, Cohesion.',
        ],
      },
      {
        heading: '1. Objectives',
        bullets: [
          'Goals of the group — its purpose, reason for existence, the ends it seeks.',
          'A successful group has clear, not vague, objectives; members’ personal objectives are identical to or compatible with the group’s.',
        ],
      },
      {
        heading: '2. Role differentiation',
        bullets: [
          'Clarity of the roles played by and expected of members, including whether leadership roles exist.',
          'In a successful group each member’s role is clear and known to self and others; official and unofficial leaders are known.',
          'Leaders function to facilitate communication so no member hesitates to share ideas and feelings, and some degree of shared influence is present.',
        ],
      },
      {
        heading: '3. Values and norms',
        bullets: [
          'Values: desired or wanted — beliefs about what is/was or what is/will be preferred.',
          'Norms: established or enforced — signified by ought, should, must, had better.',
          'Values and norms shade into each other: when people justify a norm, the justification often turns out to be that the norm fits or serves a shared value.',
        ],
      },
      {
        heading: '4. Membership',
        bullets: [
          'Clear-cut; members are heterogeneous — diverse skills, experience, and interests encourage risk-taking and flexibility.',
          'A successful group absorbs discontinuity: it can endure losing a member or two and adding a new member or two.',
        ],
      },
      {
        heading: '5. Communication',
        bullets: [
          'No one withholds relevant information — ideas or feelings — and each member provides it when appropriate.',
          'Nobody withholds out of fright, anxiety, disgust, or curiosity to “drop bombs” later, or quietly supplies crucial information only after the group has gone down a divergent path.',
        ],
      },
      {
        heading: 'Autonomy',
        bullets: [
          'Autonomy is the degree of freedom from control or influence by other groups or persons.',
          'HIGH autonomy: apt to be a successful group — few, if any, external forces maintaining it.',
          'LOW autonomy: confronted with an organization whose objectives, roles, values, norms, and communication styles are already established.',
        ],
      },
      {
        heading: 'Successful group — definition and advocacy note',
        bullets: [
          'A group with high cohesion and high productivity, in which objectives, role differentiation, values and norms, and membership criteria are clear and agreed upon, and communication is open and full.',
          'Advocacy requires building relationships and partnerships; stakeholder mapping and gap analysis identify individuals, organizations, and groups who share the vision and goals.',
          'That sharing helps meet objectives and strengthen advocacy; every intervention, large or small, can influence change.',
        ],
      },
    ],
  },
  {
    id: 'fr04-culture',
    num: 4,
    title: 'Defining Organizational Culture',
    sourceFile: '[PA 111] 4 Defining Organizational Culture.pdf',
    rawPages: 'pp. 28–31',
    overview:
      'Edgar H. Schein (1993): culture is a pattern of shared basic assumptions learned as a group solved its problems — the “glue” holding the organization together and the “compass” giving direction.',
    essayIds: ['fq4', 'fq14'],
    sections: [
      {
        heading: 'Culture: glue, compass, and three uses',
        bullets: [
          'For some, culture is the “glue” holding an organization together; for others, the “compass” providing direction.',
          'Culture has meant: sophistication (lay person); the customs and rituals societies develop (anthropologists); the climate and practices around handling people (organizational researchers and managers).',
        ],
      },
      {
        heading: 'Schein’s formal definition',
        bullets: [
          'The culture of a group: a pattern of shared basic assumptions learned by a group as it solved its problems of external adaptation and internal integration — which worked well enough to be considered valid and is therefore taught to new members as the correct way to perceive, think, and feel about those problems.',
          'The definition introduces three further problems: the problem of socialization; the problem of behavior; and whether a large organization can have one culture.',
          'Summary: the culture concept explains some incomprehensible aspects of social units; the elements people call “culture” were reviewed, leading to a definition centered on shared learning experiences.',
        ],
      },
      {
        heading: 'Why culture puzzles us',
        bullets: [
          'Culture is an abstraction, yet the forces it creates in social and organizational situations are powerful and operate outside our awareness; understanding them explains frustrating, puzzling experiences — and ourselves.',
          'People in groups and organizations find much of organizational life amazingly difficult to understand or justify: too much seems “bureaucratic,” “political,” or just plain “irrational.”',
          'People recognize cultural differences at ethnic or national level but find them puzzling at occupational level.',
          'Example: different classes behave completely differently under the same material and teaching style; a job-seeker finds companies in the same industry and locale differ greatly in approach.',
        ],
      },
      {
        heading: 'Cultural analysis',
        bullets: [
          'Cultural analysis: the cognitive, motivational, and behavioral capacities to understand and respond effectively to beliefs, values, attitudes, and behaviors of individuals and groups, within or across cultures, enhancing cross-cultural and ethical behavior in complex, changing environments.',
          'Cultural knowledge and warfare are bound together: cultural intelligence is central to success; violent non-state actors use information operations, social media, economics, culture, history, and religion.',
          'McNamara: “I had never visited Indochina, nor did I understand or appreciate its history, language, culture, or values… we found ourselves setting policy for a region that was terra incognita” — ethnocentrism, biased assumptions, and mirror-imaging with negative outcomes.',
          'McFate: “I had perfect situational awareness. What I lacked was cultural awareness… Great tactical intelligence. Wrong enemy.”',
          'Misunderstanding culture strategically produces policies that exacerbate insurgency; lacking it operationally produces negative public opinion; ignorance tactically endangers civilians and troops.',
          'The changing nature of business and warfare demands deeper understanding of adversary culture — the more unconventional the adversary and the further from Western norms, the more the society’s underlying cultural dynamics must be understood.',
        ],
      },
      {
        heading: 'Elements people call “culture”',
        bullets: [
          'Observed behavioral regularities when people interact; group norms; espoused values; formal philosophy; rules of the game; climate; embedded skills; habits of thinking, mental models, and/or linguistic paradigms; shared meanings; “root metaphors” or integrating symbols.',
        ],
      },
    ],
  },
  {
    id: 'fr05-planning',
    num: 5,
    title: 'The Nature - Purpose of Planning',
    sourceFile: '[PA 111] 5 The Nature - Purpose of Planning.pdf',
    rawPages: 'pp. 32–35',
    overview:
      'Planning is the most basic managerial function: it tells people what to accomplish, why, and by what approaches. Failure to distinguish the eight types of plans is itself a cause of ineffective planning.',
    essayIds: ['fq5', 'fq13'],
    sections: [
      {
        heading: 'Nature and purpose',
        bullets: [
          'The function of planning: let people know what they are expected to accomplish, understand the purpose and objectives, and be aware of the approaches for attaining them.',
          'The most basic of all managerial functions; it requires decision-making and implies managerial innovation.',
        ],
      },
      {
        heading: 'Planning and control are inseparable',
        bullets: [
          'Flow: PLANNING → IMPLEMENTATION OF PLANS → CONTROLLING (comparing actual with plans).',
          'No undesirable deviation → continue; undesirable deviation → CORRECTIVE ACTION → back to PLANNING.',
        ],
      },
      {
        heading: 'Types of plans (1–3)',
        bullets: [
          'A plan can encompass any course of future action; the eight types: (1) purposes or missions, (2) objectives, (3) strategies, (4) policies, (5) procedures, (6) rules, (7) programs, (8) budgets.',
          '1. PURPOSE OR MISSION: the basic function or task of an enterprise, agency, or any of its parts.',
          'The mission is not profit as such: every enterprise must have a “surplus” — in business a profit goal — to survive and do the task society entrusted to it, by going in clearly defined directions, achieving goals, and accomplishing a mission.',
          '2. OBJECTIVES OR GOALS: the ends toward which activity is aimed — the end point not only of planning but of organizing, staffing, leading, and controlling.',
          '3. STRATEGIES: “strategy” has a competitive implication but managers use it for broad areas of operation. Three definitions: (1) general programs of action and deployment of resources to attain comprehensive objectives; (2) the program objectives of an organization and their changes, plus resources used; (3) determining the basic long-term objectives of an enterprise and adopting courses of action and allocating resources to achieve them.',
        ],
      },
      {
        heading: 'Types of plans (4–8)',
        bullets: [
          '4. POLICIES: general statements or understandings guiding/channeling thinking in decision-making; they settle issues before they become problems so the same situation need not be re-analyzed; they exist on all levels.',
          '5. PROCEDURES: plans establishing the required method of handling activities — guides to action (not thinking) detailing the exact manner; chronological sequences of required actions.',
          '6. RULES: specific required actions or non-actions allowing no discretion; the simplest type of plan.',
          '7. PROGRAMS: complexes of goals, policies, procedures, rules, task assignments, steps, resources, and other elements to carry out a course of action — ordinarily supported by budgets; a primary program may call for many supporting programs.',
          '8. BUDGETS: statements of expected results in numerical terms — cash flow, expenses, revenues, labor; a “numbered” program (the financial operating budget is often called the “profit plan”).',
          'Budgets implement programs and can themselves be programs; they vary in accuracy, detail, and purpose; organizations use variable or flexible budgets by output level.',
          'Government agencies develop program budgets: identify goals, develop detailed programs to meet them, estimate costs; in budgeting, goals plus the programs to achieve them are treated as a “work package.”',
        ],
      },
      {
        heading: 'The rational planning process',
        bullets: [
          'Steps: BEING AWARE OF OPPORTUNITY (the market, competition, what customers want, our strengths, our weaknesses) → SETTING OBJECTIVES OR GOALS → CONSIDERING PLANNING PREMISES → IDENTIFYING ALTERNATIVES → COMPARING ALTERNATIVES IN LIGHT OF GOALS SOUGHT → CHOOSING AN ALTERNATIVE → DEVELOPING SUPPORTING PLANS → NUMBERIZING PLANS BY MAKING BUDGETS.',
          'Decision-making — choosing after evaluation — may be the easiest part; the real difficulties are sharpening objectives and critical premises, seeing the nature and relationships of alternatives’ strengths and weaknesses, and communicating goals and premises throughout the enterprise.',
        ],
      },
      {
        heading: 'Summary',
        bullets: [
          'Planning involves selecting missions, objectives, and actions to achieve them; it requires decision-making among alternative courses of action.',
          'Planning is related to controlling; there are 8 types of plans: purposes, objectives, strategies, policies, procedures, rules, programs, budgets.',
        ],
      },
    ],
  },
  {
    id: 'fr06-decision-making',
    num: 6,
    title: 'Decision Making',
    sourceFile: '[PA 111] 6 Decision Making.pdf',
    rawPages: 'pp. 36–42',
    overview:
      'Decision-making runs from premising to choice — but complete rationality is rarely achievable. Managers work with bounded rationality, limiting factors, programmed vs. nonprogrammed decisions, and explicit approaches for selecting alternatives under uncertainty.',
    essayIds: ['fq6'],
    sections: [
      {
        heading: 'The decision process',
        bullets: [
          '(1) Premising; (2) identifying alternatives; (3) evaluating alternatives in terms of the goal sought; (4) choosing an alternative — making the decision.',
        ],
      },
      {
        heading: 'Rationality in decision-making',
        bullets: [
          'Rational actors attempt to reach some goal that cannot be attained without action.',
          'They must clearly understand the alternative courses for reaching the goal under existing circumstances and limitations.',
          'They must have the information and ability to analyze and evaluate alternatives in light of the goal.',
          'They must desire the best solution — selecting the alternative that most effectively satisfies goal achievement.',
        ],
      },
      {
        heading: 'Why complete rationality is rare',
        bullets: [
          'Decisions operate for the future, and the future almost invariably involves uncertainties (no decision affects the past).',
          'It is difficult to recognize all alternatives — most can never be made known.',
          'In practice it is not always possible to analyze everything.',
        ],
      },
      {
        heading: 'Bounded rationality and satisficing',
        bullets: [
          'A manager must settle for limited or “bounded” rationality: information, time, and certainty limit rationality even when the manager tries earnestly to be fully rational.',
          'Since managers cannot be completely rational, they sometimes let the desire to play safe — or to “make things turn out right” — influence decisions.',
          'Satisficing: picking a course of action that is satisfactory or good enough under the circumstances.',
        ],
      },
      {
        heading: 'The principle of the limiting factor',
        bullets: [
          'Find and overcome the factors standing in the way of the desired objective.',
          'By recognizing and overcoming the factors standing critically in the way of a goal, the best alternative course of action can be selected.',
        ],
      },
      {
        heading: 'Selecting an alternative: three approaches',
        bullets: [
          'EXPERIENCE; EXPERIMENTATION; RESEARCH AND ANALYSIS.',
          'EXPERIENCE: reliance on past experience plays a larger part than it should (“the more experience, the higher risen, the better the decisions”; “experience is the best teacher”).',
          'But it can be completely in error: (1) many people do not recognize the underlying reasons for their own mistakes or failures; (2) past experience may be inapplicable to — and block the resolution of — new, novel problems.',
          'Good decisions must be evaluated against future events, while experience belongs to the past.',
          'EXPERIMENTATION: try an alternative and see what happens; often used in scientific inquiry; the most expensive technique.',
          'RESEARCH AND ANALYSIS: one of the most effective techniques — the pencil-and-paper approach; the key skill is developing a model representing the variables in the problem; operations research is among the most comprehensive forms.',
        ],
      },
      {
        heading: 'Programmed vs. nonprogrammed decisions',
        bullets: [
          'A PROGRAMMED DECISION applies to structured or routine problems (e.g. reordering standard inventory items).',
          'A NONPROGRAMMED DECISION is for novel, unstructured, ill-defined, nonrecurring situations; strategic decisions are examples since they require subjective judgments.',
        ],
      },
      {
        heading: 'Modern approaches under uncertainty',
        bullets: [
          'RISK ANALYSIS; DECISION TREES; PREFERENCE THEORY.',
          'RISK ANALYSIS: a more precise view of risk — not only estimates but a variety of important variables, many with an element of probability.',
          'DECISION TREES: depict decision points, chance events, and other data in tree form, making alternatives, risks, and subsequent decisions visible (Figure 6-2: expected value, alternatives such as Expand / Subcontract / Do Nothing, probabilities, outcomes).',
          'PREFERENCE (UTILITY) THEORY: based on the notion that individuals’ attitudes toward risk vary.',
          'Higher-level managers are accustomed to taking larger risks than lower-level managers.',
        ],
      },
      {
        heading: 'Economy and care in deciding',
        bullets: [
          'Managers must make the right decision — as needed and as economically as possible; lesser decisions do not require thorough analysis.',
          'Importance depends on the extent of responsibility; inflexible courses of action need more careful evaluation than easily changed ones.',
          'Fairly certain goals and premises → simpler decisions needing less judgment; highly uncertain ones → harder decisions.',
          'Where impact on people is great, importance is high and thorough analysis is necessary; no one deciding for others can overlook the needs of those who must accept the decision.',
        ],
      },
      {
        heading: 'Other factors in decision-making',
        bullets: [
          'Personal values and organization culture; group decision-making; creativity and innovation.',
        ],
      },
    ],
  },
  {
    id: 'fr07-implementation',
    num: 7,
    title: 'Policy, Program, - Project Implementation',
    sourceFile: '[PA 111] 7 Policy, Program, - Project Implementation.pdf',
    rawPages: 'pp. 43–46',
    overview:
      'Implementation is carrying out a basic decision — plan, law, regulation, standard, contract, or guideline — through organizations, operating rules, and coordinated resources and personnel.',
    essayIds: ['fq7', 'fq13'],
    sections: [
      {
        heading: 'What implementation is',
        bullets: [
          'The carrying out of a basic decision, usually expressed as a plan, law, regulation, standard, contract, or guideline — also executive orders or court decisions.',
          'The policy/program/project identifies the problem(s), stipulates objectives, and gives ideas or guidelines on implementation.',
          'Involves all activities to carry out projects/programs/policies: creating new organizations, departments, agencies, bureaus — or assigning new responsibilities to existing ones.',
          'Concretely: establish and staff a new agency (or authorize an existing one and its personnel); translate legislative intent into operating rules and guidelines; coordinate resources and personnel to achieve the goals.',
        ],
      },
      {
        heading: 'Figure 5-1: the implementation chain',
        bullets: [
          'Statutes and Objectives → Policy → Resources → Interorganizational Communication and Enforcement Activities → Characteristics of the Implementing Agencies → Economic, Social and Political Conditions → The Disposition of Implementors → Performance.',
          'Implementation is shaped by: policy/program/project design; organizational arrangements; the environment; the motivation of implementers.',
        ],
      },
      {
        heading: 'The six implementation-process factors',
        bullets: [
          '1. Standards and objectives clarifying the goals of the decision — concrete, specific standards for assessing performance.',
          '2. Resources and incentives made available.',
          '3. Quality of interorganizational relationships (central–local relations, agency–agency interaction, central office–teams).',
          '4. Characteristics of implementation agencies, including organizational control and formal/informal linkages.',
          '5. Socio-economic and political environment.',
          '6. Disposition or response of implementers: how they understand the policy/program/project; how they respond (acceptance, neutrality, rejection); the degree/intensity of response.',
        ],
      },
      {
        heading: 'Approaches: direct vs. delegated',
        bullets: [
          'Direct implementation by the government agency with the mandate or responsibility.',
          'Delegated or decentralized implementation: government defines the measures of responsibility and accountability of the provider and sees to it they are complied with.',
        ],
      },
      {
        heading: 'Perspectives and the top-down view',
        bullets: [
          'Three perspectives: top-down; bottom-up (street-level); enforcement or compliance.',
          'TOP-DOWN: implementation as a phase in the policy/program/project process; the goal is to bring implementation as close as possible to perfection.',
          'Focus: minimize the “implementation deficit” (Pressman and Wildavsky, 1984).',
          'Where many links among multiple agencies form a chain, prevent small deficits from occurring and accumulating into a large shortfall.',
          'Ensure cooperation between agencies and implementers stays close to one hundred percent.',
        ],
      },
      {
        heading: 'The bottom-up view',
        bullets: [
          'Implementers down the line (e.g. “street-level bureaucrats”) have autonomous power to influence implementation.',
          'Implementation is multi-actor and inter-organizational; the process is highly political.',
          'Plans undergo interpretation and modification — even subversion — by the actors tasked with carrying them out.',
          'Street-level bureaucracy: decisions and choices are made by field implementers and may not match the design.',
          'Discretion: used to adjust how the policy/project is implemented and improved.',
        ],
      },
      {
        heading: 'Discretion as an implementation variable',
        bullets: [
          'The extent of freedom a decision-maker can exercise in a specific context.',
          'The ability to choose among possible courses of action or inaction within the effective limits of a public official’s power.',
          'Perceived freedom in determining the sort, quantity, and quality of sanctions and rewards during implementation (Hill & Hupe, 2003; Tummers, 2012).',
          'Implications for plan/program/policy development: design policy to allow effective street-level discretion; value risk-management strategies that allow discretion while controlling its risks.',
          'Discretion is neither “good” nor “bad”: it may be an important professional attribute — or an opportunity to abuse power.',
        ],
      },
    ],
  },
  {
    id: 'fr08-enforcement',
    num: 8,
    title: 'Implementation As Enforcement',
    sourceFile: '[PA 111] 8 Implementation As Enforcement.pdf',
    rawPages: 'pp. 47–48',
    overview:
      'Two lenses on getting policies followed: enforcement, which compels compliance through detection and sanctions — and compliance, which starts from the premise that most people willingly follow guidance.',
    essayIds: ['fq8'],
    sections: [
      {
        heading: 'Implementation as enforcement',
        bullets: [
          'Emphasis on the will of the decision-maker or implementing agency; highlights the ability of the state (or agency) to enforce compliance.',
          'Non-compliance stems from the thinking that the benefit of evasion exceeds the costs of detection; enforcement rests on active surveillance and detection.',
          'Individuals, groups, organizations, and firms are rational actors calculating the costs and benefits of complying — or the level of compliance; implementation becomes a question of enforcement effectiveness.',
          'Non-compliance is addressed by increasing the likelihood and costs of detection via surveillance, monitoring, and threats of sanctions; evasion rises where detection likelihood is low.',
          'Central elements: effective monitoring (identify/expose those who intend or decided not to comply) and sanctions (raise the cost of non-compliance).',
          'Takes off from deterrence theory in criminal law: potential offenders respond to both the probability of detection and the severity of punishment if detected and convicted.',
        ],
      },
      {
        heading: 'The three factors of effective enforcement',
        bullets: [
          'Tools and approaches ensuring violations will likely be detected.',
          'Systems and procedures ensuring prosecution effectively follows detection.',
          'Sanctions and penalties effectively carried out after successful prosecution.',
          'Plus: those targeted must constantly feel these factors are always present.',
          'Administrative implications: structures for surveillance, scoping, inspection, and assessment of violation; organizational staffing; capacity development and continuous training; an effective intelligence system.',
        ],
      },
      {
        heading: 'Policy implementation as compliance',
        bullets: [
          'Compliance is the normal behavioral reflex of the administrative system, as efficiency dictates considerable policy conformity; more often, people are willing to comply and submit to guidance.',
          'Non-compliance often results from misinterpretation of norms or insufficient resources to implement them.',
          'Non-compliance can occur even with capacity and resources — from inadvertence, lack of knowledge or information, and uncertainty about the instruments (programs, projects, activities) for meeting policy goals.',
          'Further reasons: negligence, carelessness, or recklessness; ignorance of requirements or how to comply; not being in a position to comply; deliberate intent to not comply or to avoid compliance as long as possible.',
        ],
      },
      {
        heading: 'The compliance pyramid',
        bullets: [
          'Top: have decided not to comply → use the full force of the law.',
          'Middle: do not want to comply / try to fool us → deter by detection.',
          'Base: willing to do the right thing → assist to comply / make it easy.',
          'What the model suggests: combine approaches (specific and focused with general ones); information and general education for all; heightened attention where needed; differentiate the response based on the classification of targets.',
        ],
      },
    ],
  },
  {
    id: 'fr09-monitoring',
    num: 9,
    title: 'Monitoring',
    sourceFile: '[PA 111] 9 Monitoring.pdf',
    rawPages: 'pp. 49–54',
    overview:
      'Monitoring is the continuous, systematic recording of information that lets managers take corrective action and timely decisions — routine and implementer-led, distinct from periodic evaluation.',
    essayIds: ['fq9', 'fq13'],
    sections: [
      {
        heading: 'Objectives of monitoring',
        bullets: [
          'Track progress — determine whether activities are being carried out as planned.',
          'Identify problems — detect issues, delays, or challenges early.',
          'Measure performance — check whether goals and targets are being achieved.',
          'Ensure accountability — make sure people fulfill their responsibilities.',
          'Improve decision-making — help decision-makers take corrective actions and better choices.',
        ],
      },
      {
        heading: 'Principles of monitoring',
        bullets: [
          'Regularity — conducted regularly and continuously.',
          'Objectivity — based on accurate facts, evidence, and verifiable information.',
          'Transparency — tools and processes clear and accessible to stakeholders.',
          'Participation — relevant stakeholders involved in the process and responsible for assigned tasks and performance.',
          'Accuracy — information correct, complete, and reliable.',
          'Timeliness — gathered and reported at the right time.',
          'Flexibility — approaches adapted when situations or circumstances change.',
          'Usefulness — results support decision-making and improvement.',
        ],
      },
      {
        heading: 'Basis of monitoring',
        bullets: [
          'Monitoring and controlling are based on the plan; performance measurements are often derived from the plan.',
          'But the plan must also reflect the intentions of those who authorized it, including changes since implementation began.',
        ],
      },
      {
        heading: 'Monitoring vs. evaluation',
        bullets: [
          'Monitoring enables continuous, systematic recording of information; evaluation is conducted periodically.',
          'Monitoring enables corrective actions; evaluation is often summative in nature.',
          'Monitoring lets project managers/implementers make timely decisions; evaluation often involves an external evaluator.',
          'Monitoring routinely tracks activities and outputs; evaluation is an in-depth assessment of outcomes.',
        ],
      },
      {
        heading: 'Measures of progress',
        bullets: [
          'Milestone achievement — compare milestones against the initial plan/baseline; report variances (actual or estimated) and their impact (major, minor, uncertain) on the project and its success.',
          'Effort spent — track initial effort estimates per work-breakdown element against actual effort spent, with variances and impact.',
          'Budget/cost performance — track the rate of spending per period (week or month) against planned spending.',
          'Requirements change — track per period: total requirements; added, deleted, and changed; carried to the next period; plus change requests made — to understand time and cost impact.',
        ],
      },
      {
        heading: 'Process of monitoring',
        bullets: [
          '1. Planning the monitoring activities — objectives, outputs, targets, schedule, responsibilities.',
          '2. Establishing indicators — measurable indicators or standards of progress.',
          '3. Collecting data and information — observations, interviews, surveys, reports, records, and other methods.',
          '4. Analyzing the data — progress, gaps, problems.',
          '5. Reporting the results — findings to stakeholders and decision-makers.',
          '6. Taking corrective actions — address problems, adjust, improve.',
          '7. Follow-up and continuous monitoring — check whether corrections worked and whether further action is needed.',
        ],
      },
      {
        heading: 'Monitoring tool: the Gantt chart',
        bullets: [
          'A Gantt chart organizes project work activities on a timeline showing duration and dependencies, letting managers assign work to team members — an important planning and scheduling tool.',
          'Steps: (1) make a task list; (2) set task start and finish dates; (3) add milestones; (4) identify task dependencies; (5) start graphing.',
        ],
      },
    ],
  },
  {
    id: 'fr10-evaluation',
    num: 10,
    title: 'Evaluation',
    sourceFile: '[PA 111] 10 Evaluation.pdf',
    rawPages: 'pp. 55–60',
    overview:
      'Evaluation is the management function for judging effectiveness and improving efficiency at every stage of the policy-program-project cycle — before, during, and after.',
    essayIds: ['fq10', 'fq13'],
    sections: [
      {
        heading: 'What evaluation is',
        bullets: [
          'A management function used for judging effectiveness and providing the means to improve efficiency of activities at different stages of the policy, program, project cycle — before, during (continued), and ex-post.',
          'Provides steps and strategies for the objective assessment of programs and projects affecting selected sectors of the population.',
        ],
      },
      {
        heading: 'Objectives of evaluation',
        bullets: [
          'Improve effectiveness and efficiency by feeding evaluation findings into management decisions.',
          'Enlist wider public support and understanding — convince people to sustain or expand projects.',
          'Feedback for operation and management: identify problems affecting operations, decide steps, improve plans, determine continuation or termination of projects.',
          'Enhance learning efficacy of personnel and organization: promote self-reliance among decision-makers and implementers; use results to identify project effects and improve service delivery; apply lessons to policy formulation and planning, building personnel and organizational capability.',
          'Secure accountability through information: inform funders how funds were utilized; explain to intended beneficiaries why a project was not implemented; support adequate information disclosure alongside operations.',
        ],
      },
      {
        heading: 'Levels: impact and project-level evaluation',
        bullets: [
          'IMPACT EVALUATION: examines the effects of the project long after completion — the project in its entirety, especially consequences for the quality of life of target beneficiaries/communities.',
          'PROJECT-LEVEL EVALUATION covers a specific project (or similar-objective programs/projects in a particular place); it may be conducted at any phase and examines the project in its entirety for planning and improvement.',
          'Project-level evaluation is distinct from monitoring, planning, and execution — and from evaluation conducted by a team external to the project; it is classified into four types.',
          'OPERATIONS RESEARCH: aims at improving work operations, reducing schedules, identifying manpower and other resources beyond the plan.',
          'PERFORMANCE EVALUATION: assesses immediate outputs or results, usually financial and physical achievements.',
        ],
      },
      {
        heading: 'Purposes of evaluation',
        bullets: [
          'EX-ANTE: ascertain whether the proposed project is worth implementing; determine what aspects can be modified to ensure successful implementation.',
          'ONGOING ASSESSMENT: determine corrective measures to improve performance/implementation; determine whether the program/project should be terminated or continued.',
          'POST-EVALUATION: determine whether the program/project merits expansion or replication elsewhere; determine what aspects to modify for better implementation in other areas.',
        ],
      },
      {
        heading: 'Research problems evaluation answers',
        bullets: [
          'Is the policy/program/project likely to succeed or fail, and what factors may affect potential performance?',
          'How is it performing, and what factors influence how it is being implemented?',
          'What is its impact on target beneficiaries, and what factors led to success or failure?',
          'Has it realized what it was documented to accomplish?',
        ],
      },
      {
        heading: 'Evaluation methods and criteria',
        bullets: [
          '1. GAUGING AND ENCODING: gather the needed data based on the project’s indicators and verify the figures collected — ensuring complete data collection.',
          '2. VALUE JUDGMENTS ABOUT THE PROJECT: analyze the data and assess the project’s contribution to organizational goals against five criteria: Relevance, Effectiveness, Efficiency, Impact, Sustainability.',
          'RELEVANCE: significance and appropriateness — is the project in the right place? Does it address the needs of the target beneficiaries? Is it relevant to their needs?',
          'SUSTAINABILITY: whether the effects produced have been sustained and are likely to be sustained even after project completion.',
        ],
      },
    ],
  },
  {
    id: 'fr11-change',
    num: 11,
    title: 'Change',
    sourceFile: '[PA 111] 11 Change.pdf',
    rawPages: 'pp. 61–63',
    overview:
      'Change is situational and fast; transition is psychological and slow. Resistance is the natural reaction — so awareness of the need to change must come first (William Bridges’ Managing Transitions).',
    essayIds: ['fq11', 'fq14'],
    sections: [
      {
        heading: 'Voices of resistance',
        bullets: [
          '“This is a waste of time.” / “Why change it if it was working just fine before?” / “If it ain’t broke, don’t fix it.”',
          '“They never tell us what’s going on.” / “How soon will this happen?” / “How will this impact me?”',
          '“Will I receive new training?” / “What’s in it for me?” / “I doubt they are really serious about this.”',
          'Natural reaction to change: resist. Awareness of the need to change is the critical ingredient and must come first.',
        ],
      },
      {
        heading: 'Two views of organizational change',
        bullets: [
          'TRADITIONAL VIEW: external influences converted into internal directives (outside-in arrows into the organization).',
          'BEHAVIORAL VIEW: tracks the interaction of external environment, information and suggestions, information and directives to individuals, attitude change, and internal changes.',
        ],
      },
      {
        heading: 'Sources of organizational resistance',
        bullets: [
          'Threat to established power relationships; group inertia; threat to established resource allocations; structural inertia; limited focus of change.',
        ],
      },
      {
        heading: 'Change vs. transition',
        bullets: [
          'Change is situational and happens without people transitioning.',
          'Transition is psychological: a 3-phase process in which people gradually accept the new situation and its changes.',
          'CHANGE IS FAST: denial, shock, anger, frustration, depression — then the Neutral Zone.',
          'TRANSITION IS SLOW: exploration, hope, acceptance, integration.',
        ],
      },
      {
        heading: 'Bridges’ three stages of transition',
        bullets: [
          '1. Ending, Losing, and Letting Go — starting over, not yet stable; descending curve: denial, anxiety, shock, fear, anger, frustration, confusion, stress.',
          'Transition is the psychological reorientation people go through to come to terms with the new situation.',
          '2. The Neutral Zone — the in-between: frustration and skepticism giving way to exploration.',
          '3. The New Beginning — ascending curve: acceptance, integration, creativity, energy, enthusiasm.',
          'The direct path is NOT an option: there is no shortcut from ending to beginning.',
          'Manage fear — begin to explore — try out future possibilities; expect productivity to be impacted.',
        ],
      },
    ],
  },
  {
    id: 'fr12-leadership',
    num: 12,
    title: 'Leadership',
    sourceFile: '[PA 111] 12 Leadrership.pdf',
    rawPages: 'pp. 64–65',
    overview:
      'Leadership is the quality that enables a person to influence others to accept directions willingly. The notes present eight approaches — matched to the situation, not used as one best way.',
    essayIds: ['fq12', 'fq14'],
    sections: [
      {
        heading: '1. Autocratic leadership',
        bullets: [
          'The leader makes decisions without seeking input from others.',
          'The leader has full control over the team and expects subordinates to follow instructions without questioning.',
        ],
      },
      {
        heading: '2. Democratic (participative) leadership',
        bullets: [
          'Involves team members in the decision-making process.',
          'The leader encourages open communication and values input from team members.',
        ],
      },
      {
        heading: '3. Laissez-faire leadership',
        bullets: [
          'A hands-off approach: the leader lets the team make decisions without much interference.',
          'Works well when the team is highly skilled and motivated.',
        ],
      },
      {
        heading: '4. Transformational leadership',
        bullets: [
          'Inspire and motivate through a shared vision and common goals.',
          'Encourage creativity and innovation; often lead by example.',
        ],
      },
      {
        heading: '5. Servant leadership',
        bullets: [
          'Prioritize the well-being and development of team members.',
          'Focus on serving others; empower and support the team.',
        ],
      },
      {
        heading: '6. Charismatic leadership',
        bullets: [
          'Inspire and influence through personal charisma and charm.',
          'Often carry a compelling vision that attracts followers.',
        ],
      },
      {
        heading: '7. Coach-style leadership',
        bullets: [
          'Focus on developing the skills and abilities of team members.',
          'Provide guidance, feedback, and support to help individuals grow and improve.',
        ],
      },
      {
        heading: '8. Adaptive leadership',
        bullets: [
          'Flexible: adjust leadership style to the needs of the situation or team.',
          'Responsive to change; able to navigate through challenges.',
        ],
      },
    ],
  },
];

export function getFinalsReviewerTopic(id: string): FinalsReviewerTopic | undefined {
  return finalsReviewerTopics.find((t) => t.id === id);
}

export function getFinalsReviewerTopicByNum(num: number): FinalsReviewerTopic | undefined {
  return finalsReviewerTopics.find((t) => t.num === num);
}
