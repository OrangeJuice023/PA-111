/**
 * Finals-only source refs. The essay bank is grounded exclusively in the
 * finals compartment: the raw-notes transcription (`FIN`) and the 12 finals
 * slide decks (`DECK`). Midterms keys (RS1/CONS/NOTES/REV) were removed so
 * the two compartments cannot be mixed again.
 */
export interface FinalsSourceRef {
  key: 'FIN' | 'DECK';
  page?: string;
}

/** Readable names for the source keys, shown on the finals essay page. */
export const FINALS_SOURCE_LABELS: Record<FinalsSourceRef['key'], string> = {
  FIN: 'Finals Raw Notes',
  DECK: 'Finals Slide Deck',
};

export interface FinalsEssayQuestion {
  id: string;
  title: string;
  divisionId: string;
  divisionLabel: string;
  difficulty: 'Foundational' | 'Intermediate' | 'Integrative';
  question: string;
  theories: string[];
  answer: string;
  sources: FinalsSourceRef[];
}

export const finalsEssayQuestions: FinalsEssayQuestion[] = [
  {
    id: 'fq1',
    title: 'The Machine That Could Not Learn',
    divisionId: 'F01',
    divisionLabel: 'Finals 1: Organizational Metaphors',
    difficulty: 'Intermediate',
    question: 'A regional government agency runs like clockwork on paper: rigid standard operating procedures, neatly partitioned roles, and staff treated as interchangeable parts. Yet every new crisis — a pandemic-era service shift, a digitalization mandate — paralyzes it for months. Using Gareth Morgan\'s metaphors of organization, diagnose why the agency fails at adaptation and prescribe a way forward.',
    theories: ["Morgan's Organizational Metaphors", 'Machine vs. Organism vs. Brain', "Mintzberg's Configurations"],
    answer: `This agency is trapped in the *machine metaphor*: it views organization as a series of connected parts arranged in a logical order to produce repeatable output, where leaders think and workers do, and underperformers are swapped out like defective cogs. The slides are explicit about when this works — straightforward tasks, stable environments, repeatable outcomes, precision — and when it fails: when the environment changes and employees crave purpose and agency. A pandemic shift and a digitalization mandate are exactly the turbulence the machine cannot process, because the metaphor assumes change is a matter of shutting down, replacing a cog, and resuming production.

The *organism metaphor* reframes the problem. Organizations are living, open systems that must adapt to their environment to survive; if they do not adapt, they weaken and may die. The slides connect this to the Hawthorne findings on social needs, Maslow's hierarchy mapped onto worker needs (safe conditions and salary, tenure, colleague interaction, recognition, societal contribution), and Mintzberg's five configurations as a "variety of species": machine bureaucracy and divisionalized forms suit simple, stable conditions, while professional bureaucracy, simple structure, and adhocracy fit autonomy needs and unstable environments. Our agency is a machine bureaucracy confronting adhocracy conditions.

The *brain metaphor* adds the learning dimension: the agency should function as a collective intelligence that processes information, with double-loop learning that questions not only effectiveness but how effectiveness itself is defined. Its limit is worth stating — when change is so unprecedented that past knowledge no longer predicts the future, even learning systems struggle.

The prescription is threefold. First, differentiate structure by task: keep machine discipline for routine transactions, but create adhocratic project teams for novel mandates. Second, install genuine feedback loops — after-action reviews where frontline staff can challenge the SOP itself, not just their compliance with it. Third, attend to the organism's needs: tenure security during transitions, recognition for adaptation, and involvement that converts passive cogs into sensors. The limitation is that metaphors illuminate by obscuring: the organism lens can blind leaders to power struggles better seen through the political-systems metaphor, so a multi-lens check should follow.`,
    sources: [
      { key: 'FIN', page: 'Metaphors notes: machine, organism, brain (pp. 1–11)' },
      { key: 'DECK', page: '[PA 111] 1 Organizational Metaphors.pdf — political systems, psychic prisons, domination, flux (raw notes pp. 12–20)' },
    ]
  },
  {
    id: 'fq2',
    title: 'A Task Force Stuck in Storming',
    divisionId: 'F02',
    divisionLabel: 'Finals 2: Group Theory',
    difficulty: 'Intermediate',
    question: 'An inter-agency task force on flood control, assembled in a hurry after a disaster, has split into factions: the engineering staff eat together and back each other in meetings, while the social welfare staff feel ignored and have stopped contributing. Deadlines slip and decisions made in meetings unravel within days. Using group theory, diagnose the task force and recommend how its chair can get it performing.',
    theories: ['Formal vs. Informal Groups', 'Stages of Group Development', 'Norms, Cohesion, and Groupthink'],
    answer: `The task force displays a classic collision between its *formal group* — created by management to accomplish the flood-control mission — and its *informal groups*: the engineering lunch circle and the alienated welfare contingent, formed through friendship, shared interest, and now mutual grievance. Group theory predicts exactly this: informal norms and loyalties govern behavior as powerfully as the formal mandate, and when the two conflict, the informal group usually wins inside the meeting room.

Developmentally, the group is stuck in *storming*. The slides' five stages — forming, storming, norming, performing, adjourning — explain that groups must work through conflict over roles and influence before they can perform. A hastily assembled, multi-agency body skipped the norming work: no agreed roles (who coordinates? who troubleshoots?), no shared expectations about dissent, and no cohesion built on trust, communication, and shared goals. Decisions unravel because commitment was never secured, only announced.

Two further dynamics threaten it. First, *groupthink*: the dominant engineering bloc may be converging prematurely on technical fixes while suppressing welfare concerns — the slides flag groupthink and the leadership role in guiding decision-making as central to group decision theory. Second, *social identity* processes: in-group favoritism toward fellow engineers and out-group dismissal of welfare staff will harden the longer the chair lets factions caucus separately.

The chair should act on four fronts. First, force explicit norming: a facilitated session producing written working agreements on roles, speaking rights, and how decisions get revisited. Second, restructure interaction through mixed-ability subgroups on specific deliverables, so collaboration cuts across agency lines and builds cohesion through joint wins. Third, institutionalize dissent — assign a rotating devil's advocate and require that welfare impacts be stated before any technical decision closes, directly countering groupthink. Fourth, manage the conflict's real sources (competing agency interests and professional identities) openly rather than wishing them away; managed conflict over opinions improves decisions, while suppressed conflict over status destroys them. The limitation is time: cohesion cannot be microwaved, so the chair must sequence early, achievable milestones that let trust accumulate.`,
    sources: [
      { key: 'FIN', page: 'Group Theory slides: Cartwright & Zander, 12 elements (pp. 21–24)' },
    ]
  },
  {
    id: 'fq3',
    title: 'Diagnosing a Failing Committee with Shepherd',
    divisionId: 'F03',
    divisionLabel: 'Finals 3: Features of a Successful Group',
    difficulty: 'Foundational',
    question: 'A university procurement committee keeps missing its targets: members disagree about what the committee is even for, two senior members dominate every discussion, junior members withhold crucial price information until decisions are already made, and half the members were appointed last month. Apply Clovis Shepherd\'s features of a successful group to diagnose each failure and state what a successful group would look like instead.',
    theories: ["Shepherd's Five Group Features", 'Cohesion, Productivity, and Autonomy'],
    answer: `Shepherd's framework defines a *successful group* as one with high cohesion and high productivity, in which objectives, role differentiation, values and norms, and membership criteria are clear and agreed upon, and communication is open and full. The committee fails on nearly every feature, which makes the diagnosis straightforward.

First, *objectives*: the group's purpose, reason for existence, and ends are vague and contested. A successful group has clear objectives, and members hold personal objectives identical or compatible with the group's. Remedy: the chair must restate the committee's mandate in writing and secure explicit agreement before any further business.

Second, *role differentiation*: roles are neither clear nor shared — two seniors dominate while juniors stay silent. Shepherd requires that each member's role be known to self and others, that official and unofficial leaders be recognized, and that leaders function to facilitate communication so no member hesitates to share ideas. Remedy: assign rotating roles (presenter, challenger, recorder) so influence is shared by design rather than seized by seniority.

Third, *values and norms*: the operative norm rewards deference and punishes candor. Values (what is wanted) and norms (what one ought or must do) shade into each other, so the committee must deliberately build a norm that withholding relevant information — the slides' vivid image of members "dropping bombs" after the group has gone down a divergent path — is unacceptable, while early disclosure is praised.

Fourth, *membership*: half the members are new, so discontinuity is high. Successful groups are heterogeneous in skills and interests, which encourages risk-taking, and can absorb the loss or addition of a member or two — but only when the other features are clear enough to socialize newcomers into. Remedy: a short onboarding on mandate, roles, and norms for every new appointee.

Fifth, *communication*: information is withheld out of fear and anxiety, the exact pathology the slides describe. Open, full, timely communication is both a feature and the medium through which all other features are maintained.

Finally, the chair should check *autonomy*: a group heavily controlled from outside struggles to cohere. High autonomy from external interference favors success. If university politics is dictating outcomes, the committee will perform compliance rather than deliberation, and no internal fix will hold.`,
    sources: [
      { key: 'FIN', page: 'Shepherd slides: 5 features, autonomy, cohesion-productivity (pp. 25–27)' },
    ]
  },
  {
    id: 'fq4',
    title: 'The New Director and the Old Culture',
    divisionId: 'F04',
    divisionLabel: 'Finals 4: Defining Organizational Culture',
    difficulty: 'Intermediate',
    question: 'A newly appointed agency director, recruited from the private sector, launches a reform program with new performance targets and weekly reporting. Six months later nothing has changed: reports are filed but ignored, veterans quietly route decisions through the old informal channels, and staff describe the reforms as "for compliance only." Using Edgar Schein\'s concept of culture, explain why the reforms bounced off and what the director should do differently.',
    theories: ["Schein's Organizational Culture", 'Shared Basic Assumptions', 'Cultural Analysis'],
    answer: `The director treated culture as a poster on the wall; Schein defines it as far deeper: *a pattern of shared basic assumptions, learned by a group as it solved its problems of external adaptation and internal integration, that worked well enough to be considered valid and is therefore taught to newcomers as the correct way to perceive, think, and feel*. Weekly reports and targets touch artifacts and espoused values; they leave untouched the learned assumption — apparently, "real decisions flow through the old channels, and compliance paperwork is theater." Culture is the *glue* holding the agency together and the *compass* giving direction, and both currently point away from the reform.

The slides frame three diagnostic problems. First, *socialization*: newcomers learn the real culture from veterans, not from memos, so every cohort absorbs the workaround ethic. Second, *behavior*: what looks "bureaucratic, political, or just plain irrational" to the director is, to insiders, the sensible way things get done here — the same puzzle the slides note when identical teaching produces completely different classes. Third, *one culture*: a large agency likely holds subcultures, and the reform may have threatened the occupational identity of the veteran core without offering a replacement.

The cautionary tales on *cultural analysis* sharpen the lesson. McNamara set Vietnam policy for a "terra incognita" he had never visited — ethnocentrism and mirror-imaging with catastrophic results — while McFate had perfect tactical awareness but the wrong enemy for lack of cultural awareness. Misreading culture at the strategic level produces policies that backfire; at the operational level, negative opinion; at the tactical level, endangered missions. Our director committed the organizational equivalent: importing private-sector instruments without mapping the assumptions they would collide with.

The remedy is to work with the culture's own logic. First, diagnose before prescribing: observe behavioral regularities, group norms, espoused values, rules of the game, and shared meanings to find which assumptions the reform violates. Second, recruit the veteran carriers of the culture as co-designers, converting the informal channel from a bypass into a transmission belt. Third, create shared learning experiences — pilot units where the new way visibly solves a problem the veterans themselves feel — because assumptions change only when a new response works well enough to be considered valid. Targets imposed from above teach compliance; targets co-owned through experience can teach culture.`,
    sources: [
      { key: 'FIN', page: 'Schein (1993) notes: definition, glue/compass, cultural analysis (pp. 28–31)' },
      { key: 'DECK', page: '[PA 111] 4 Defining Organizational Culture.pdf' },
    ]
  },
  {
    id: 'fq5',
    title: 'Eight Plans, One Confused Agency',
    divisionId: 'F05',
    divisionLabel: 'Finals 5: Nature and Purpose of Planning',
    difficulty: 'Foundational',
    question: 'Staff in a provincial government constantly talk past each other: the governor\'s "vision statement" is treated as optional poetry, department heads call every memo a "policy," and field workers cannot tell which instructions allow discretion and which do not. Using the eight types of plans, sort out the confusion with concrete examples for each type, and explain why planning and control must be treated as inseparable.',
    theories: ['Eight Types of Plans', 'Planning-Control Link', 'Rational Planning Process'],
    answer: `The slides warn that failure to recognize the different types of plans is itself a cause of ineffective planning — exactly this agency's disease. Planning's function is to let people know what they are expected to accomplish, why, and by what approaches; that requires each plan type to be used for its proper job.

The eight types, from broadest to most specific, are: (1) *purposes or missions* — the basic function of the enterprise, such as "a province where every barangay has clean water"; the slides stress that even public agencies need a "surplus" of mission accomplishment to survive. (2) *Objectives or goals* — the ends toward which activity is aimed, and the endpoint not only of planning but of organizing, staffing, leading, and controlling: "reduce waterborne illness 30% in three years." (3) *Strategies* — broad programs of action and resource deployment for comprehensive, long-term objectives: "partner with water districts while building provincial engineering capacity." (4) *Policies* — general statements guiding thinking in decision-making, which settle recurring issues before they become problems: "all procurement above threshold X goes to competitive bidding." (5) *Procedures* — chronological sequences of required actions guiding action rather than thinking: the eleven steps of processing a water-connection application. (6) *Rules* — specific required actions or non-actions allowing no discretion, the simplest plan type: "no field disbursement without a countersigned voucher." (7) *Programs* — complexes of goals, policies, procedures, rules, assignments, and resources for a course of action, ordinarily supported by budgets: the three-year Water for All program with its supporting barangay sub-programs. (8) *Budgets* — expected results in numerical terms, the "numbered program": the program's annual peso allocation by component.

The field workers' confusion dissolves once policies (guide thinking, allow judgment) are distinguished from procedures (exact manner) and rules (no discretion). And the vision statement stops being poetry when it is translated down the hierarchy into objectives, programs, and budgets.

Planning and control are inseparable because control is comparison of actuals against plans: the slides' flowchart runs Planning → Implementation of Plans → Controlling, with "no undesirable deviation" continuing the cycle and "undesirable deviation" triggering corrective action that feeds back into planning. Without plans there is nothing to control against; without control, plans are wishes. The rational planning process the slides outline — awareness of opportunity, objectives, premises, alternatives, evaluation, choice, supporting plans, budgets — is the discipline that keeps the two halves joined.`,
    sources: [
      { key: 'FIN', page: 'Planning slides: 8 plan types, planning-control loop, process (pp. 32–35)' },
    ]
  },
  {
    id: 'fq6',
    title: 'Satisficing Under Pressure',
    divisionId: 'F06',
    divisionLabel: 'Finals 6: Decision Making',
    difficulty: 'Intermediate',
    question: 'A city procurement officer must choose a contractor for emergency flood repairs within 72 hours. She picks the first bidder that meets the minimum specs, citing "no time for analysis." Critics call the decision irrational; she calls it responsible. Using the theory of rational decision making and its limits, adjudicate the dispute and state what a sound 72-hour decision process would include.',
    theories: ['Bounded Rationality and Satisficing', 'Programmed vs. Nonprogrammed Decisions', 'Approaches to Selecting Alternatives'],
    answer: `Both sides are half right, and the theory explains why. Complete rationality demands four conditions the slides list: a goal attainable only through action, clear understanding of the alternative courses available under existing limitations, the information and ability to analyze alternatives against the goal, and the desire to select the genuinely best alternative. A 72-hour emergency satisfies almost none of them: the future is uncertain, alternatives cannot all be known, and full analysis is impractical. The critics demand a standard the situation cannot meet.

The officer's defense rests on *bounded rationality*: managers must settle for limited rationality because information, time, and certainty are constrained, and they often *satisfice* — pick a course of action good enough under the circumstances — rather than maximize. Satisficing under a deadline is not irrationality; it is rationality adapted to constraints. The danger the slides flag is different: that satisficing becomes an excuse for "playing safe" or for letting the desire to "make things turn out right" substitute for judgment.

A sound emergency process would still be disciplined. First, classify the decision: emergency contractor selection is largely *nonprogrammed* — novel, unstructured, nonrecurring, requiring subjective judgment — so no routine reorder rule applies, though pre-qualified bidder lists (a programmed element) should have existed. Second, apply the *limiting-factor principle*: find and overcome the factors standing critically in the way of the goal — here, contractor availability, equipment on hand, and flood-window timing — and select the alternative that best clears those bottlenecks.

Third, choose the selection approach deliberately. *Experience* ("we used them before") is fast but dangerous: people misdiagnose their own past failures, and old lessons may not fit novel problems; experience belongs to the past while the decision will be judged by future events. *Experimentation* — try an alternative and see — is the most expensive technique and fits science better than emergencies. *Research and analysis*, the pencil-and-paper approach of modeling the variables (operations research at its most complete), must be compressed into a short decision memo: goal, limiting factors, 2–3 alternatives scored against them. For the uncertainty that remains, the modern approaches apply in miniature: rough *risk analysis* on the critical variables, a simple *decision tree* of chance events after award, and awareness of *preference theory* — risk attitudes vary, and the officer should check whether she is deciding for the city or for her own fear of audit. Finally, the slides' closing factors: personal values and organizational culture, group input even if only a 30-minute huddle, and creativity under constraint. Bounded rationality justifies speed; it never justifies skipping the memo.`,
    sources: [
      { key: 'FIN', page: 'Decision slides: rationality, bounded rationality, approaches, uncertainty (pp. 36–42)' },
    ]
  },
  {
    id: 'fq7',
    title: 'The Implementation Deficit',
    divisionId: 'F07',
    divisionLabel: 'Finals 7: Policy, Program, and Project Implementation',
    difficulty: 'Integrative',
    question: 'A national housing program looks impeccable on paper — clear statute, generous budget, detailed guidelines — yet three years later, accomplishment reports show near-zero occupancy in half the pilot cities. Local officials blame "unrealistic central targets"; central officials blame "LGU non-cooperation." Using implementation theory, explain the breakdown and redesign the implementation strategy.',
    theories: ['Top-Down vs. Bottom-Up Implementation', 'Implementation Deficit', 'Street-Level Discretion'],
    answer: `The mutual blame is itself the diagnosis: the center designed *top-down* while the localities implemented *bottom-up*, and nobody managed the gap. Implementation is the carrying out of a basic decision — plan, law, regulation, standard, contract, or guideline — through activities that include creating or tasking organizations, translating legislative intent into operating rules, and coordinating resources and personnel. The statute-to-occupancy chain the slides diagram (Figure 5-1) runs through policy clarity, resources, interorganizational communication and enforcement, agency characteristics, economic-social-political conditions, and the disposition of implementors. A break at any link stalls performance; here several links broke at once.

The *top-down* perspective treats implementation as a phase to be perfected by minimizing the "implementation deficit" (Pressman and Wildavsky): where many agencies form a long implementation chain, small deficits at each link accumulate into a large shortfall unless cooperation stays near one hundred percent. Near-zero occupancy across half the pilot cities is a textbook accumulated deficit — central targets assumed frictionless transmission through LGUs with different capacities, land markets, and political incentives. Direct implementation by the mandated agency might have worked for standardized components, but housing is inherently local.

The *bottom-up* perspective explains the LGU side: implementers down the line — street-level bureaucrats — hold autonomous power, implementation is multi-actor and highly political, and plans undergo interpretation, modification, even subversion by those carrying them out. Local officials did not simply "fail to cooperate"; they exercised *discretion*: the extent of freedom to choose among courses of action or inaction within a public official's effective limits, including freedom over sanctions and rewards (Hill & Hupe; Tummers). Discretion is neither good nor bad — it may be professional adaptation to local realities or an opportunity to abuse power — and this program apparently got more of the second because it designed for none of the first.

The redesign must be explicit about discretion. First, rewrite the policy to define where local adaptation is legitimate (beneficiary selection within criteria, phasing, site choice) and where it is not (structural standards, fund use). Second, pair that freedom with risk-management controls: milestone-based fund releases, occupancy audits, and public reporting that make subversion visible early. Third, shorten the chain: delegate implementation to capable LGUs with clear responsibility-and-accountability measures while the center directly implements only what it must. Fourth, invest in the implementers' disposition — training, realistic targets negotiated rather than imposed, and incentives tied to occupancy rather than report submission. Top-down perfection is impossible; governed discretion is achievable.`,
    sources: [
      { key: 'FIN', page: 'Implementation slides: Figure 5-1, top-down/bottom-up, discretion (pp. 43–46)' },
    ]
  },
  {
    id: 'fq8',
    title: 'Enforce or Assist?',
    divisionId: 'F08',
    divisionLabel: 'Finals 8: Implementation as Enforcement',
    difficulty: 'Intermediate',
    question: 'A city ordinance requires all food stalls to secure sanitary permits, yet 60% operate without one. The mayor wants saturation inspections with heavy fines; the health officer argues most vendors simply do not know the requirements or cannot afford the process, and wants an assistance-first campaign. Using the enforcement and compliance perspectives, resolve the dispute with a concrete, sequenced strategy.',
    theories: ['Enforcement and Deterrence Theory', 'Compliance Perspective', 'Compliance Pyramid'],
    answer: `Both officials grasp half the theory, and the slides show why each half alone fails. *Implementation as enforcement* treats regulatees as rational actors calculating the costs and benefits of compliance: non-compliance stems from the judgment that evasion's benefits exceed detection's costs. It descends from deterrence theory — potential offenders respond to both the probability of detection and the severity of punishment — and effective enforcement requires three factors always visibly present: tools ensuring violations will likely be detected, systems ensuring prosecution follows detection, and sanctions effectively carried out after prosecution. With 60% non-compliance, the mayor's saturation drive would need surveillance, inspection staffing, continuous training, intelligence systems, and courts that actually convict — an expensive apparatus for food stalls, and one that punishes the ignorant alongside the defiant.

The *compliance* perspective starts from the opposite premise: compliance is the normal reflex of the administrative system, and most people willingly submit to guidance. Non-compliance more often comes from misinterpreted norms, insufficient resources, inadvertence, lack of knowledge, uncertainty about instruments — or negligence, carelessness, inability to comply, and only finally deliberate intent to evade. If the health officer is right that ignorance and cost dominate, fines will merely criminalize poverty while permits stay unsigned.

The *compliance pyramid* resolves the dispute by differentiating the response. At the base, the willing majority get assistance to comply and processes made easy: barangay-level one-stop permit caravans, fee installment options, requirements translated into plain language and demonstrated on-site. In the middle, those trying to game the system face deterrence by detection: visible, random inspections with published results. At the peak, the decided non-compliers — repeat, knowing violators — meet the full force of the law: closure and prosecution. The model combines specific, focused measures with general education for all, escalating only as targets reveal themselves.

Sequencing matters. Lead with a 90-day assisted-compliance window — information, caravans, simplified requirements — and measure who remains non-compliant afterward; that residue, not the original 60%, is the enforcement target. Then concentrate the three enforcement factors (detection, prosecution, sanctions) on it, publicly enough that the pyramid's peak disciplines the middle. The limitation is capacity honesty: a pyramid with no peak (unenforced sanctions) teaches contempt, while enforcement without a base (no assistance) teaches resentment. Either failure returns the city to 60%.`,
    sources: [
      { key: 'FIN', page: 'Enforcement/compliance slides: deterrence, 3 factors, pyramid (pp. 47–48)' },
    ]
  },
  {
    id: 'fq9',
    title: 'Building a Monitoring System from Zero',
    divisionId: 'F09',
    divisionLabel: 'Finals 9: Monitoring',
    difficulty: 'Intermediate',
    question: 'A three-year river rehabilitation project is midway through its first year and nobody can answer basic questions: Are dredging activities on schedule? Is spending on track? Which contractor deliverables slipped, and why? Design a complete monitoring system for the project, distinguishing monitoring from evaluation and showing how each element would have caught the current confusion early.',
    theories: ['Objectives and Principles of Monitoring', 'Measures of Progress', 'Monitoring Process and Tools'],
    answer: `The project's confusion is a monitoring vacuum: without continuous, systematic recording of information, nobody can take corrective action or timely decisions — the exact functions that distinguish *monitoring* (continuous, routine, implementer-led, activity-and-output focused) from *evaluation* (periodic, often summative and external, outcome-focused). The design must therefore be built for rhythm, not for ceremony.

Start from the *basis of monitoring*: the plan. Performance measurements derive from the project plan, which must also reflect any changes the authorizers approved since implementation began. Every indicator below traces to a plan element; anything unmeasurable in the plan must be rewritten until it is.

The system's *objectives* answer the five questions the slides set: track progress (are activities carried out as planned?), identify problems early (delays, issues), measure performance (goals and targets met?), ensure accountability (responsibilities fulfilled?), and improve decision-making (corrective actions). Its *principles* govern how: regularity and continuity; objectivity grounded in verifiable evidence; transparency of tools to stakeholders; participation of responsible stakeholders; accuracy, timeliness, flexibility as conditions change, and usefulness — results must feed decisions, not files.

*Measures* make it concrete across four tracks: milestone achievement against the baseline schedule with variance impact ratings; effort spent versus work-breakdown estimates; budget and cost performance by period against planned spending; and requirements change — added, deleted, changed, and carried-over requirements plus change-request counts — so scope creep's time and cost impact stays visible. A Gantt chart organizes all of this on one timeline of activities, durations, dependencies, and assignments; building it requires the task list, start/finish dates, milestones, dependencies, and graphing.

The *process* runs seven steps in a loop: plan the monitoring activities (objectives, outputs, targets, schedule, responsibilities); establish indicators and standards; collect data through observation, interviews, surveys, reports, and records; analyze for progress, gaps, and problems; report findings to decision-makers; take corrective actions and adjustments; and follow up continuously to check whether corrections worked. Applied here, milestone tracking would have flagged the dredging slippage in month two, budget tracking would have shown burn-rate variance, and the reporting step would have forced the "why" conversation with contractors before slippage became failure. The limitation is gaming: indicators invite metric-chasing, so the system needs spot verification and qualitative field checks alongside the numbers.`,
    sources: [
      { key: 'FIN', page: 'Monitoring slides: objectives, principles, measures, process, Gantt (pp. 49–54)' },
    ]
  },
  {
    id: 'fq10',
    title: 'Worth Continuing?',
    divisionId: 'F10',
    divisionLabel: 'Finals 10: Evaluation',
    difficulty: 'Integrative',
    question: 'A city scholarship program has run for three years. Enrollment is up, but nobody knows whether graduates get jobs, whether the subsidy reaches the poorest students, or whether the same money would work better as school feeding. The council must decide: continue, modify, expand, or terminate. Design the evaluation that would let them decide well, covering purposes, criteria, and how findings feed back into management.',
    theories: ['Purposes of Evaluation', 'Evaluation Criteria (REEIS)', 'Evaluation Feedback and Accountability'],
    answer: `The council's dilemma is precisely what evaluation exists to resolve: a management function for judging effectiveness and improving efficiency at every stage of the policy-program-project cycle — before, during, and after. Monitoring can report enrollment figures; only evaluation can answer whether the program works, for whom, and at what cost.

First, frame the *purposes* across time. An *ongoing assessment* asks what corrective measures would improve performance and whether the program should be terminated or continued — the council's immediate question. A *post-evaluation* lens asks whether it merits expansion or replication elsewhere and what modifications travel with it. And the discipline of *ex-ante* thinking should be applied retrospectively: had the design been tested against "is this worth implementing, and what must change for success," the missing jobs-tracking and targeting data would have been built in from day one. This is project-level evaluation — examining this project in its entirety, distinct from routine monitoring, ideally with external perspective.

Second, structure the inquiry around the slides' *research problems*: Is the program likely succeeding or failing, and what factors drive performance? How is it actually being implemented? What is its impact on beneficiaries — jobs, incomes, intergenerational mobility? What caused success or failure? Has it accomplished what its documents promised? These questions force the jobs-tracking study, the beneficiary targeting audit, and the feeding-program comparison the council needs.

Third, judge by the five *criteria*: *relevance* (right place, right beneficiaries, right needs — is a college scholarship what the poorest need?), *effectiveness* (objectives achieved?), *efficiency* (at what cost per outcome?), *impact* (long-term effects on quality of life, the heart of impact evaluation), and *sustainability* (do effects persist after support ends?). The *method* follows the slides' two steps: gauging and encoding — gather complete data against the project's indicators and verify the figures — then value judgments assessing the project's contribution to organizational goals.

Finally, close the feedback loop the slides emphasize. Findings must feed *operations and management* (fix targeting, add placement tracking, or terminate), *learning efficacy* (build staff and organizational capability from lessons learned, usable in future policy formulation), and *accountability* (show funders and beneficiaries how money was used and why — including honest explanation if parts failed). An evaluation that answers the council's four options with evidence on each criterion is worth more than three more years of enrollment counts. Its limitation is timing and independence: rushed or self-assessed evaluation reproduces the program's blind spots, so the council should commission it early enough to matter and separately enough to trust.`,
    sources: [
      { key: 'FIN', page: 'Evaluation slides: purposes, REEIS criteria, methods, feedback (pp. 55–60)' },
    ]
  },
  {
    id: 'fq11',
    title: 'Managing the Transition, Not Just the Change',
    divisionId: 'F11',
    divisionLabel: 'Finals 11: Change',
    difficulty: 'Intermediate',
    question: 'A government hospital is merging two departments, and the director announced the new structure, reporting lines, and effectivity date in a single memo. Staff reaction has been fierce: "This is a waste of time," "Why change what was working?", "They never tell us what is going on." Using change and transition theory, explain what the director got wrong and lay out a plan for leading the merger.',
    theories: ["Bridges' Transition Model", 'Sources of Resistance', 'Change vs. Transition'],
    answer: `The director managed the *change* and ignored the *transition* — and the slides insist the distinction is everything. Change is situational: the new structure, lines, and date, which can be announced in a memo and happen fast. Transition is psychological: the three-phase process by which people gradually accept the new situation, and it is unavoidably slow. The staff's reactions are textbook: resistance is the natural reaction to change, and awareness of the need to change is the critical ingredient that must come first. The memo delivered neither awareness nor time.

The resistance has identifiable *sources* the plan must address: threat to established power relationships (who loses supervisory turf?), group inertia (ward teams that functioned as units), threat to established resource allocations (beds, budgets, shifts), structural inertia (rosters, protocols, union rules built around the old departments), and limited focus of change (a memo that moves boxes but not the workflows inside them). The traditional view — external influences converted into internal directives — is exactly what the director did; the behavioral view the slides contrast it with tracks how information, directives, and individual attitudes interact to produce (or block) internal change.

*Bridges' model* gives the merger its real schedule. Phase one, *Ending, Losing, Letting Go*: staff must grieve the old departments before they can staff the new one — denial, shock, anger, and frustration on the descending curve are normal, not insubordination. Phase two, the *Neutral Zone*: the unstable in-between of skepticism and confusion, but also the seedbed of exploration and creativity if managed. Phase three, the *New Beginning*: acceptance, integration, energy — reachable only by passing through the first two, because, as the slide warns, the direct path is not an option.

The plan, then: first, build awareness before structure — town halls explaining why the merger is necessary, with honest answers to "how will this impact me?" and "what is in it for me?" Second, mark the ending explicitly: acknowledge what each department achieved and what will be lost, rather than pretending only gains exist. Third, manage the neutral zone deliberately — temporary dual-reporting clarity, rapid responses to confusion, visible quick wins — while managing fear and inviting exploration of new possibilities. Fourth, expect productivity to dip and say so in advance, so the dip reads as transition rather than failure. The limitation is that no model removes genuine losses: some staff will lose status or preferred shifts, and leadership must distinguish grief to be guided from interests to be negotiated.`,
    sources: [
      { key: 'FIN', page: 'Change slides: resistance, Bridges model, neutral zone (pp. 61–63)' },
    ]
  },
  {
    id: 'fq12',
    title: 'Eight Styles, One Crisis',
    divisionId: 'F12',
    divisionLabel: 'Finals 12: Leadership',
    difficulty: 'Intermediate',
    question: 'A newly elected mayor inherits three simultaneous situations: (a) a flooding emergency requiring immediate evacuation decisions tonight; (b) a demoralized but highly skilled planning unit that has survived three administrations; and (c) a controversial reform agenda that needs coalition-building across a divided council. Leadership is the quality that enables a person to influence others to accept directions willingly. Match leadership approaches to each situation and justify the matches.',
    theories: ['Leadership Approaches', 'Situational Matching', 'Influence and Willing Acceptance'],
    answer: `The premise of the question is the slides' definition: leadership is influence willingly accepted, not merely obedience extracted. Each situation demands a different route to that willing acceptance, which is why the slides present eight approaches rather than one best way.

Situation (a), tonight's evacuation, calls for *autocratic leadership*: the leader decides without seeking input, holds full control, and expects instructions to be followed without questioning. In a life-safety window measured in hours, participation kills; willing acceptance comes afterward, from the visible competence of decisive action and from the prior trust the mayor must then build. The same style applied to (b) or (c) would be tyranny — its justification here is strictly the decision's time-criticality and irreversibility.

Situation (b), the skilled, demoralized planners, calls for restraint: *laissez-faire leadership*, the hands-off approach that works when the team is highly skilled and motivated, possibly blended with *coach-style leadership* — developing abilities through guidance, feedback, and support. These planners do not need direction; they need the removal of demoralizers and investment in their growth. A mayor who micromanages survivors of three administrations will be survived as the fourth. Willing acceptance here means trusting them publicly, shielding them politically, and coaching rather than commanding.

Situation (c), the divided council and reform agenda, requires the inspirational and relational styles. *Transformational leadership* — a shared vision and common goals that encourage creativity, with the leader modeling the change — gives reformers and skeptics a future worth voting for. *Charismatic leadership* can attract followers through personal appeal, but charisma without structure fades; it should open doors that *democratic (participative) leadership* then walks through, involving council members in shaping the reform so the final vote reflects their input. Underpinning all of it, *servant leadership* — prioritizing others' well-being and development — builds the cross-party trust that survives any single vote, while *adaptive leadership* names the meta-skill: flexing between these styles as each negotiation shifts.

The justification principle is fit, not preference: match directiveness to urgency and reversibility, match participation to the need for lasting commitment, and match supportiveness to team capability and morale. The limitation is self-knowledge — leaders overuse their comfort style — so the mayor should explicitly diary which style each week required and whether willing acceptance actually followed.`,
    sources: [
      { key: 'FIN', page: 'Leadership slides: definition, 8 approaches (pp. 64–65)' },
    ]
  },
  {
    id: 'fq13',
    title: 'The Full PIME Lifecycle',
    divisionId: 'FINT',
    divisionLabel: 'Finals Integrative: PIME Lifecycle',
    difficulty: 'Integrative',
    question: 'A province is launching a three-year school-based feeding program funded by a national grant. Walk the program through the complete administrative lifecycle — Planning, Implementation, Monitoring, and Evaluation — naming the specific instruments from each phase that the provincial team must put in place before launch, during execution, and after completion.',
    theories: ['PIME Administrative Lifecycle', 'Plan Types and Implementation Design', 'Monitoring and Evaluation Systems'],
    answer: `The feeding program is a full PIME lifecycle in miniature, and each phase hands instruments to the next. Skipping any phase's instruments is how grants become headlines.

*Planning* comes first because it tells everyone what to accomplish, why, and how. Before launch the team must cascade the eight plan types: the *mission* (nourished schoolchildren learning better), *objectives* (reduce wasting prevalence among enrolled pupils by a target percentage), *strategy* (central kitchens versus school-based preparation), *policies* (eligibility and procurement rules that settle recurring issues in advance), *procedures* (the daily preparation-to-serving sequence), *rules* (no-discretion food-safety absolutes), the *program* itself with supporting sub-programs (logistics, nutrition education), and *budgets* as the numbered program. Decisions along the way should follow the rational planning process — opportunity awareness, objectives, premises, alternatives, evaluation, choice, supporting plans, budgets — with the slides' warning that the hard part is sharpening objectives and communicating them, not the choosing. Planning and control are inseparable: every objective must be monitorable, or it is poetry.

*Implementation* translates the decision into action. The Figure 5-1 chain applies directly: clear standards and objectives, resources and incentives actually released, interorganizational communication between province, schools, and suppliers, capable implementing units, attention to local economic and political conditions, and the disposition of the implementers — cooks, teachers, and nurses whose acceptance determines success. The team should decide deliberately between *direct* implementation (a provincial program office running kitchens) and *delegated* implementation (schools implement within defined accountability measures), design for *street-level discretion* (menu flexibility within nutrition standards, with risk controls against fund diversion), and keep the chain short enough that Pressman and Wildavsky's accumulated deficit stays small.

*Monitoring* runs continuously from day one: objectives, outputs, and targets from the plan; indicators (meals served, attendance, stock levels, spending burn rate); data collection through delivery reports and spot checks; analysis, reporting, corrective action, and follow-up — with Gantt timelines keeping the term's rhythm visible.

*Evaluation* closes and reopens the loop: ex-ante review of the design before peso one is spent, ongoing assessment asking whether to continue, modify, or terminate, and post-evaluation judging expansion — all against relevance, effectiveness, efficiency, impact, and sustainability, with findings feeding operations, organizational learning, and accountability to the funder. The limitation of the lifecycle view is its neatness: real programs iterate, and monitoring will reveal planning errors that must be corrected mid-course rather than filed for the post-mortem.`,
    sources: [
      { key: 'FIN', page: 'Planning (pp. 32–35); Implementation (pp. 43–46); Monitoring (pp. 49–54); Evaluation (pp. 55–60)' },
    ]
  },
  {
    id: 'fq14',
    title: 'Why the Reform Failed: A Grand Synthesis',
    divisionId: 'FINT',
    divisionLabel: 'Finals Integrative: Grand Synthesis',
    difficulty: 'Integrative',
    question: 'A much-publicized agency modernization — new structure, new systems, new leadership program — has collapsed two years in: the structure was captured by old factions, the system is bypassed daily, and the leadership program graduated enthusiasts who changed nothing. Synthesize metaphors, culture, groups, change, and leadership to explain the collapse and state the single most important lesson for the next attempt.',
    theories: ["Morgan's Metaphors", "Schein's Culture", "Bridges' Transition", 'Leadership as Willing Influence'],
    answer: `No single lens explains this collapse; that is the point. The reformers saw their agency through one metaphor while it lived in several others.

Through *Morgan's metaphors*, the failure reads three ways at once. The reformers acted as *machine* thinkers: swap the structure, install the system, and production resumes. But the agency behaved as a *political system* — factions capturing the new structure to accrue power, exactly the game of gaining and coordinating influence the slides describe. It behaved as a *psychic prison*: myths and stories restricting thought, with past successes deluding the organization into complacency and conformist ideals resisting change. And where leaders overrode subordinates' will, it behaved as an *instrument of domination*, which fails the moment personal wants displace institutional purpose. A *flux* lens would have warned them: in continuous complex change, small safe-to-fail experiments beat grand planned leaps.

*Schein's culture* explains why the system is bypassed: the shared basic assumptions — the real rules about how work gets done and who decides — were never touched. New artifacts (software, org charts) layered over old assumptions produce exactly what we see: compliance theater atop unchanged practice. The reformers committed McNamara's error, designing for a culture they never mapped.

*Group theory* explains the factions: informal groups with strong norms and cohesion captured the formal redesign, because the reform never did the norming work — no renegotiated roles, no shared objectives, no dissent channels. Shepherd's test fails on every feature: vague objectives, seized roles, closed communication.

*Bridges* explains the timeline: two years of imposed change with zero managed transition. Staff never got an ending to grieve or a neutral zone to explore; they got a memo and a training. Resistance was therefore not pathology but the natural reaction, unmet by the critical ingredient of awareness.

And *leadership* explains the program's sterility: the graduates learned styles but the agency rewarded none of them. Leadership is influence willingly accepted — yet nothing in the reform made the new behaviors safe, recognized, or visibly effective, so enthusiasm evaporated on contact with the old reward system.

The single most important lesson: *sequence the invisible before the visible* — map culture, negotiate group norms, and lead the transition first, because structure and systems only work inside assumptions, relationships, and psychological readiness that can carry them. The limitation of even this synthesis is humility: it diagnoses brilliantly in hindsight, and the next reformers must apply it prospectively, while the metaphors are still arguing with each other.`,
    sources: [
      { key: 'FIN', page: 'Metaphors (pp. 1–20); Groups (pp. 21–27); Culture (pp. 28–31); Change (pp. 61–63); Leadership (pp. 64–65)' },
    ]
  }
];

export function getAllFinalsQuestions(): FinalsEssayQuestion[] {
  return finalsEssayQuestions;
}

export function getFinalsQuestionById(id: string): FinalsEssayQuestion | undefined {
  return finalsEssayQuestions.find((q) => q.id === id);
}
