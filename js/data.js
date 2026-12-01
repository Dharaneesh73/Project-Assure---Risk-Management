/* ============================================================
   Content data — grounded in "Risk Management, Made Simple"
   (Project Assure, PMI Standard for Risk Management in
   Portfolios, Programs & Projects). Level 1 authored in full.
   ============================================================ */
window.RM = window.RM || {};
(function (RM) {
  var I = RM.icons;

  RM.data = {
    brand: {
      name: 'Project Assure',
      product: 'Risk Management Academy',
      taglines: ['Name the risk.', 'Price the uncertainty.'],
      promise: 'Identify. Quantify. Decide.',
      motto: "We don't promise certainty. We engineer it.",
      source: 'Project Assure · "Risk Management, Made Simple" (PMI Standard, 2019)'
    },

    // PMI Pulse of the Profession figures cited in the guide
    proof: [
      { v: '73%', label: 'of projects using a formal risk approach meet their objectives' },
      { v: '61%', label: 'finish on schedule' },
      { v: '64%', label: 'stay within budget' }
    ],

    // PA 5x5 assessment scales (match the guide and the PA website)
    likelihoodScale: [
      { n: 1, label: 'Rare', guide: 'Under 10%' },
      { n: 2, label: 'Unlikely', guide: '10% to 30%' },
      { n: 3, label: 'Possible', guide: '30% to 50%' },
      { n: 4, label: 'Likely', guide: '50% to 70%' },
      { n: 5, label: 'Almost certain', guide: 'Over 70%' }
    ],
    impactScale: [
      { n: 1, label: 'Negligible' }, { n: 2, label: 'Minor' }, { n: 3, label: 'Moderate' },
      { n: 4, label: 'Major' }, { n: 5, label: 'Severe' }
    ],
    matrixBands: [
      { name: 'Low', range: '1–4', min: 1, max: 4, color: 'var(--heat-vlow)', action: 'Accept and monitor.' },
      { name: 'Moderate', range: '5–9', min: 5, max: 9, color: 'var(--heat-low)', action: 'Treat within the project team.' },
      { name: 'High', range: '10–16', min: 10, max: 16, color: 'var(--heat-high)', action: 'Active response, reported to the project board.' },
      { name: 'Critical', range: '17–25', min: 17, max: 25, color: 'var(--heat-crit)', action: 'Immediate escalation to the sponsor.' }
    ],

    cast: [
      { name: 'Maya', role: 'Project manager at a growing company — our guide to everyday project decisions.' },
      { name: 'The Lighthouse Bakery', role: 'A small shop opening new branches — the simple, down-to-earth example.' },
      { name: 'MetroLink', role: 'A city rail program laying new track — the big, complex example.' },
      { name: 'Horizon Energy', role: 'A company choosing which projects to fund — the portfolio example.' }
    ],

    // ---------------------------------------------------------
    // LEARNING PATH — four levels
    // ---------------------------------------------------------
    levels: [
      {
        id: 1, name: 'Beginner', tag: 'Foundations',
        blurb: 'What risk really means, why it matters, and the shape of the whole method. Start here.',
        icon: I.shield, prereq: null,
        lessons: [
          /* ---- L1.1 ---- */
          {
            id: 'b1', title: 'Introduction to Risk Management', minutes: 7, icon: I.compass,
            summary: 'Risk management is an ordinary habit, made deliberate and shared.',
            objectives: ['See that you already manage risk every day', 'Define risk management in one plain sentence', 'Recognise it as a shared team method, not paperwork'],
            sections: [
              { kind: 'concept', heading: 'The big idea', body: 'Risk management is simply dealing with <strong>uncertainty that matters</strong> — on purpose, and together as a team. You already do it instinctively. This guide gives that instinct a clear, shared method so a whole organisation can do it the same way.' },
              { kind: 'simple', body: 'You check the weather before packing an umbrella. You buy insurance against a fire that is unlikely but costly. You leave early because traffic might be bad. Each is a small, cheap action taken <em>before</em> something uncertain happens. That is risk management.' },
              { kind: 'everyday', body: 'Leaving home 15 minutes early to protect the one thing you cannot move — your meeting time — is a response to the risk of traffic. Cheap action now, taken before you are late.' },
              { kind: 'business', body: 'The Lighthouse Bakery keeps a spare flour supplier on call. It costs nothing until the day the main supplier fails — and then it saves the week. A deliberate, shared decision, written down so any staff member can act on it.' },
              { kind: 'real', body: 'Before a tower crane rises on a construction site, the team still checks the wind forecast, confirms the steel delivery date and tests the ground. The same ordinary instinct, at a far bigger scale and shared across many people.' },
              { kind: 'callout', body: '<strong>In plain words:</strong> risk management is this ordinary habit, made deliberate and shared across a team.' }
            ],
            check: {
              scenario: 'Maya drives to an important client meeting across town. She knows the route sometimes jams badly near the bridge.',
              prompts: [
                { q: 'Name one everyday "risk management" action Maya could take before she leaves.', model: 'Leave earlier than strictly necessary, check live traffic, or plan an alternate route — a small, cheap action taken before the uncertain event (a jam) happens.' },
                { q: 'In your own words, what does it mean to make a habit "deliberate and shared"?', model: 'To do it on purpose (not by luck) and to agree it with others, so the whole team acts the same way rather than relying on one person’s instinct.' }
              ]
            },
            quiz: [
              { q: 'Which sentence best defines risk management?', options: ['Predicting exactly what will happen next', 'Dealing with uncertainty that matters, on purpose and together', 'Removing all risk from a project', 'Filling in a compliance form once a year'], answer: 1, explain: 'It is the ordinary habit of acting on meaningful uncertainty — made deliberate and shared. It is not prediction, and it never removes all risk.' },
              { q: 'Buying insurance against an unlikely but costly fire is an example of…', options: ['Ignoring risk', 'Managing risk before it happens', 'Reacting after a loss', 'A compliance exercise'], answer: 1, explain: 'You pay a little now to handle a large, uncertain loss before it occurs — classic early, cheap risk management.' }
            ],
            source: 'Guide: "Why Risk Management Matters" (ch. 1)'
          },
          /* ---- L1.2 ---- */
          {
            id: 'b2', title: 'What is Risk?', minutes: 8, icon: I.target,
            summary: 'A risk is an uncertain event that would affect your goals — it has not happened yet.',
            objectives: ['Define risk precisely', 'Separate the cause, the risk and the effect', 'Write a clear one-sentence risk statement'],
            sections: [
              { kind: 'concept', heading: 'Risk is uncertainty that matters', body: 'A <strong>risk</strong> is an uncertain event that, <em>if it happens</em>, would affect your goals. The key word is uncertain: it has not happened yet. A worry that has already come true is no longer a risk — it is an issue.' },
              { kind: 'simple', body: 'Keep three things apart. The <strong>cause</strong> is a fact that is true today. The <strong>risk</strong> is the uncertain event itself. The <strong>effect</strong> is the impact if it happens. Say it as one sentence: <em>"Because of [cause], [risk] may happen, which would lead to [effect]."</em>' },
              { kind: 'everyday', body: 'Because you rely on one overseas supplier for a part (cause), the parts may arrive late (risk), which would push your launch date back (effect). Only the middle part is the risk.' },
              { kind: 'business', body: 'Maya writes: "Because our key component ships from a single overseas vendor (cause), customs may hold it (risk), which would delay the product launch by two weeks (effect)." One clean sentence keeps the team focused on the real uncertainty, not a vague worry.' },
              { kind: 'real', body: 'Because the site sits on a flood plain (cause), heavy monsoon rain may flood the excavation (risk), which would push the foundations back by several weeks (effect).' },
              { kind: 'callout', body: '<strong>Handy formula:</strong> "Because of cause, risk may happen, which would lead to effect." It keeps teams focused on the uncertainty, not the worry.' }
            ],
            check: {
              scenario: 'A construction company is waiting for steel from a supplier. There is a possibility the shipment may arrive late.',
              prompts: [
                { q: 'What is the uncertainty here?', model: 'Whether the steel shipment arrives on time. It has not happened yet — it may or may not be late.' },
                { q: 'What could happen if the shipment is delayed, and how could it affect the project?', model: 'Work that depends on the steel (e.g. the frame) cannot start, which could push back the schedule and, if it is on the critical path, the completion date — possibly adding cost.' },
                { q: 'Should the organisation treat this as a risk? Why?', model: 'Yes. It is an uncertain future event that would affect the project’s schedule and cost goals — that is exactly what a risk is. It should be named, given an owner and assessed.' }
              ]
            },
            quiz: [
              { q: 'A heavy rain that has ALREADY flooded the site is best called…', options: ['A risk', 'An issue', 'A cause', 'An opportunity'], answer: 1, explain: 'Once it has happened it is no longer uncertain. A threat that occurs becomes an issue to resolve.' },
              { q: 'In "our one supplier is overseas, so parts may arrive late, delaying the opening", the RISK is…', options: ['The supplier being overseas', 'Parts may arrive late', 'The opening is delayed', 'There is no risk'], answer: 1, explain: 'The supplier being overseas is the cause (true today); the delayed opening is the effect; the uncertain event — parts may arrive late — is the risk.' },
              { q: 'What single word is essential to the definition of a risk?', options: ['Expensive', 'Uncertain', 'Negative', 'Technical'], answer: 1, explain: 'A risk is an UNCERTAIN event. It need not be expensive, negative, or technical.' }
            ],
            source: 'Guide: "The Language of Risk" (ch. 2)'
          },
          /* ---- L1.3 ---- */
          {
            id: 'b3', title: 'Why Risk Management Matters', minutes: 7, icon: I.trend,
            summary: 'It tilts the odds in your favour: see change coming, decide better, act early and cheaply.',
            objectives: ['Explain the value of a formal risk approach', 'Recall what good risk management gives you', 'Understand "act early, while action is cheap"'],
            sections: [
              { kind: 'concept', heading: 'Managing risk tilts the odds', body: 'PMI research shows organisations that use a formal risk approach succeed far more often: <strong>73%</strong> meet their objectives, <strong>61%</strong> finish on time and <strong>64%</strong> stay on budget. The difference between success and failure often comes down to how seriously risk is managed.' },
              { kind: 'simple', body: 'Good risk management is not about fear. It is about seeing ahead and acting early, while action is still cheap. It lets you see change coming, decide better with facts, act early, catch opportunities, share awareness and stay resilient.' },
              { kind: 'everyday', body: 'Fixing a small roof leak this month is cheap. Ignoring it until the ceiling collapses is not. Acting early, while action is cheap, is the whole game.' },
              { kind: 'business', body: 'A bakery that spots a rival opening nearby (seeing change coming) can act early — refresh its menu, lock in a lease — instead of reacting once sales have already fallen.' },
              { kind: 'real', body: 'On major infrastructure, a formal risk approach is often written into the contract. One missed ground or approval risk can cost months of delay and large sums in claims. Early action is far cheaper than a late fix.' },
              { kind: 'callout', body: '<strong>Why it matters:</strong> prevent problems up front rather than paying to fix them later — and seize good surprises, not just dodge bad ones.' }
            ],
            check: {
              scenario: 'Two teams run similar projects. Team A reviews risks every fortnight and acts early. Team B deals with problems only once they hit.',
              prompts: [
                { q: 'Give two advantages Team A is likely to enjoy.', model: 'They see change coming and act while action is cheap; they make better-informed decisions; they are more likely to hit time and budget; and they can seize opportunities Team B misses.' },
                { q: 'Why is "act early" usually cheaper than "fix later"?', model: 'Early action prevents the problem or shrinks it before it grows. A late fix pays for the damage already done plus the rushed response — almost always more.' }
              ]
            },
            quiz: [
              { q: 'According to the PMI figures in the guide, roughly what share of projects using a formal risk approach meet their objectives?', options: ['About 40%', 'About 73%', 'Exactly 100%', 'About 20%'], answer: 1, explain: '73% meet their goals, 61% finish on time and 64% stay on budget.' },
              { q: 'Good risk management is best described as…', options: ['Managing out of fear', 'Seeing ahead and acting early while action is cheap', 'Predicting the future precisely', 'Avoiding every decision'], answer: 1, explain: 'It is foresight and early, cheap action — not fear or prediction.' }
            ],
            source: 'Guide: "Why Risk Management Matters" (ch. 1)'
          },
          /* ---- L1.4 ---- */
          {
            id: 'b4', title: 'Risk vs Issue vs Uncertainty', minutes: 7, icon: I.alert,
            summary: 'A risk may happen; an issue already has; uncertainty is simply what you do not yet know.',
            objectives: ['Tell a risk from an issue', 'See when a risk "changes its name"', 'Place uncertainty on the "four kinds of what you know" grid'],
            sections: [
              { kind: 'concept', heading: 'When a risk happens, it changes its name', body: 'A <strong>risk</strong> is a maybe — an uncertain future event. The moment it actually occurs it stops being a maybe: a threat that occurs becomes an <strong>issue</strong> (logged and actively resolved); an opportunity that occurs becomes a <strong>benefit</strong> (captured and banked).' },
              { kind: 'simple', body: 'Uncertainty is the wider idea — everything you are not sure about. A risk is the slice of uncertainty that matters to your goals and that you can name. Not all uncertainty is a risk, and not all of it can even be foreseen.' },
              { kind: 'everyday', body: 'A forecast of rain next week is a risk. Rain falling on you right now is an issue — you open the umbrella. The umbrella you packed earlier was your response to the risk.' },
              { kind: 'business', body: 'A forecast steel-price rise is a threat (a risk). The day prices actually jump, it becomes an issue in the log. A supplier’s surprise discount is an opportunity; once taken, it is a banked benefit.' },
              { kind: 'real', body: 'A crane grounded by high winds <em>next week</em> is a risk. A delay that has <em>already</em> hit is an issue. A concrete pour finished ahead of plan is an opportunity realised — a benefit.' },
              { kind: 'callout', body: '<strong>Remember:</strong> the moment a risk occurs it stops being a maybe. Threats then need resolving; benefits need capturing.' }
            ],
            check: {
              scenario: 'On Maya’s project: (a) a key engineer might resign next month; (b) the main server crashed this morning; (c) a supplier has offered an unexpected early-delivery bonus if work speeds up.',
              prompts: [
                { q: 'Label each of (a), (b), (c) as a risk, an issue, or an opportunity.', model: '(a) Risk — uncertain future event. (b) Issue — it has already happened and must be resolved now. (c) Opportunity — a possible good surprise the team could choose to pursue.' },
                { q: 'Why does the label matter for how the team acts?', model: 'A risk is assessed and planned for; an issue is resolved now (or escalated); an opportunity is deliberately pursued to capture the gain. The label tells the team what action is due.' }
              ]
            },
            quiz: [
              { q: 'A threat that has actually happened is called…', options: ['A benefit', 'An issue', 'A cause', 'A threshold'], answer: 1, explain: 'A threat that occurs becomes an issue — no longer uncertain, now logged and resolved.' },
              { q: 'Which statement is TRUE?', options: ['All uncertainty is risk', 'A risk has already happened', 'An opportunity that occurs becomes a benefit', 'An issue is always uncertain'], answer: 2, explain: 'An opportunity that occurs becomes a benefit to capture. Not all uncertainty is a nameable risk, and an issue is certain — it has happened.' }
            ],
            source: 'Guide: "The Language of Risk" (ch. 2)'
          },
          /* ---- L1.5 ---- */
          {
            id: 'b5', title: 'Threats and Opportunities', minutes: 8, icon: I.scale,
            summary: 'A risk is not always bad. Half of good risk management is chasing the good surprises.',
            objectives: ['Define threat and opportunity', 'See that every threat move has an opportunity twin', 'Accept that risk can be positive'],
            sections: [
              { kind: 'concept', heading: 'Two sides of one coin', body: 'A <strong>threat</strong> is a risk with a bad effect — a negative surprise you want to prevent or soften. An <strong>opportunity</strong> is a risk with a good effect — a positive surprise you want to make more likely. Both are risks, because both are uncertain.' },
              { kind: 'simple', body: 'Because they are mirror images, the ways you handle them mirror too. Lowering the chance of a flood (mitigate a threat) is the same move as raising the chance of early site access (enhance an opportunity) — just with the sign flipped.' },
              { kind: 'everyday', body: 'Rain on your trip is a threat (pack an umbrella). An unexpected sunny week is an opportunity (plan the outdoor day you were hoping for). Same uncertain weather, read two ways.' },
              { kind: 'business', body: 'For the bakery, a supplier failing is a threat to soften; the same supplier offering a bulk discount is an opportunity to seize. A good team watches for both, not just the bad.' },
              { kind: 'real', body: 'MetroLink spots a chance to reuse an existing tunnel design and <em>exploits</em> it to save months of work — an opportunity captured. Meanwhile it mitigates the threat of a late signalling supplier. Both are managed together.' },
              { kind: 'callout', body: '<strong>Key idea:</strong> a risk is not always bad. Half of good risk management is deliberately chasing the good surprises.' }
            ],
            check: {
              scenario: 'A mild winter is forecast for a construction project in a cold region.',
              prompts: [
                { q: 'How could a mild winter be an OPPORTUNITY for the project?', model: 'More workable days could let the team pour foundations or work outdoors earlier, pulling the schedule forward or saving cost — a positive surprise worth planning to capture.' },
                { q: 'Name one threat the SAME forecast might also carry.', model: 'A mild winter might bring more rain or unstable ground instead of frost, or reduce demand for a seasonal product — uncertainty can cut both ways.' }
              ]
            },
            quiz: [
              { q: 'An opportunity is best described as…', options: ['A risk with a bad effect', 'A risk with a good effect', 'A problem that has happened', 'A fact that is certain'], answer: 1, explain: 'An opportunity is a positive risk — a good surprise you want to make more likely.' },
              { q: 'Raising the chance of a good outcome is the opportunity twin of which threat response?', options: ['Avoid', 'Mitigate', 'Accept', 'Transfer'], answer: 1, explain: 'Mitigate shrinks a threat; its mirror, enhance, grows an opportunity. Same move, opposite sign.' }
            ],
            source: 'Guide: "The Language of Risk" (ch. 2)'
          },
          /* ---- L1.6 ---- */
          {
            id: 'b6', title: 'Types of Risks', minutes: 8, icon: I.layers,
            summary: 'Sort risks by what you know, and by where they come from, so none hides.',
            objectives: ['Use the "four kinds of what you know" grid', 'Name common risk categories (a Risk Breakdown Structure)', 'See that only "known unknowns" are true managed risks'],
            sections: [
              { kind: 'concept', heading: 'The four kinds of what you know', body: 'A famous grid sorts uncertainty. A <strong>known known</strong> is a fact you can plan for (that is scope, not risk). A <strong>known unknown</strong> is a risk you can name and manage — the classic risk. An <strong>unknown known</strong> is a buried assumption to surface. An <strong>unknown unknown</strong> is a surprise no one could foresee — you answer it with resilience.' },
              { kind: 'simple', body: 'Risks also sort by source. A <strong>Risk Breakdown Structure</strong> groups them into families: Technical, Management, Commercial and External. Running down the list makes sure you cover every angle instead of staring at a blank page.' },
              { kind: 'everyday', body: 'Planning a wedding: the venue cost is a known known (scope). Whether it rains is a known unknown (manage it — book a marquee). A forgotten clash with a holiday is an unknown known. A sudden transport strike is an unknown unknown.' },
              { kind: 'business', body: 'For a product launch: supplier reliability (Commercial), team capacity (Management), the technology working (Technical) and a new regulation (External). Four buckets, so nothing is missed.' },
              { kind: 'real', body: 'On a tunnel: the agreed route is a known known; surveyed groundwater is a known unknown to manage; an old mine shaft on forgotten records is an unknown known; an earthquake no survey could predict is an unknown unknown.' },
              { kind: 'callout', body: '<strong>In plain words:</strong> you cannot plan for every surprise, but you can name the knowable risks — and build a team that bounces back from the rest.' }
            ],
            check: {
              scenario: 'A team lists worries for a new office fit-out: (a) the agreed floor area; (b) whether the lift permit clears in time; (c) a assumption no one wrote down that the landlord pays for wiring; (d) a once-in-50-year flood.',
              prompts: [
                { q: 'Match each to known known / known unknown / unknown known / unknown unknown.', model: '(a) known known — scope. (b) known unknown — a nameable, manageable risk. (c) unknown known — a buried assumption to surface. (d) unknown unknown — essentially unforeseeable; answered with resilience.' },
                { q: 'Which of the four is the "classic risk" you actively manage?', model: 'The known unknown — a risk you can name, assess and respond to.' }
              ]
            },
            quiz: [
              { q: 'Which box on the grid is NOT really a risk but part of scope?', options: ['Known known', 'Known unknown', 'Unknown known', 'Unknown unknown'], answer: 0, explain: 'A known known is a fact you can plan for — scope, not risk.' },
              { q: 'A Risk Breakdown Structure helps you…', options: ['Delete low risks', 'Group risks by source so none is missed', 'Set the budget', 'Replace the risk owner'], answer: 1, explain: 'It organises the hunt into families (Technical, Management, Commercial, External) so you cover every source.' }
            ],
            source: 'Guide: "The Framework" (ch. 3) & Techniques Toolbox'
          },
          /* ---- L1.7 ---- */
          {
            id: 'b7', title: 'The Basic Risk Management Process', minutes: 9, icon: I.repeat,
            summary: 'Seven repeatable steps: plan, find, understand, act and keep watching — in a loop.',
            objectives: ['List the seven life-cycle steps in order', 'Explain why the cycle repeats', 'Summarise the whole method in one sentence'],
            sections: [
              { kind: 'concept', heading: 'Seven steps, repeated through the work', body: 'The heart of the standard is a <strong>seven-step life cycle</strong>: (1) Plan risk management, (2) Identify risks, (3) Analyse qualitatively, (4) Analyse quantitatively, (5) Plan responses, (6) Implement responses, (7) Monitor risks. It is not a one-time checklist — you loop through it again and again as the work changes.' },
              { kind: 'simple', body: 'Group them in three beats: <strong>set up and find</strong> (plan, identify), <strong>understand</strong> (analyse qualitatively, then quantitatively where it is worth it), and <strong>act and watch</strong> (plan responses, implement, monitor). Then repeat.' },
              { kind: 'everyday', body: 'A road trip: decide how you’ll handle snags (plan), list what could go wrong (identify), judge which matter most (analyse), prepare for the big ones (respond), carry snacks and a spare (implement), and keep checking the map and fuel (monitor) — over and over.' },
              { kind: 'business', body: 'Maya runs a short risk workshop each sprint: the team identifies new risks, scores them, agrees responses and reviews last sprint’s. The loop keeps the picture current as the project changes.' },
              { kind: 'real', body: 'On a building project the same loop covers a pothole-sized risk and a billion-rupee funding risk. Only the depth of analysis changes, never the basic steps — right-size the effort to the stakes.' },
              { kind: 'callout', body: '<strong>The life cycle in one sentence:</strong> plan, find, understand, act, and keep watching. Do that in a loop and few surprises stay surprises.' }
            ],
            check: {
              scenario: 'A new team wants to "do risk management" but is not sure where to start or how often to revisit it.',
              prompts: [
                { q: 'What should they do FIRST, before identifying any risks?', model: 'Plan how they will manage risk — agree the approach, the shared words and ratings, how often they review, and how much effort fits the project. That is step 1.' },
                { q: 'Why should the seven steps repeat rather than run once?', model: 'Risk is a moving target: new risks appear, old ones change, and responses need checking. Looping keeps the picture current and the plans alive.' }
              ]
            },
            quiz: [
              { q: 'What is the FIRST step of the risk management life cycle?', options: ['Identify risks', 'Plan risk management', 'Monitor risks', 'Implement responses'], answer: 1, explain: 'First you plan HOW you will manage risk — the approach, shared words and ratings — before finding anything.' },
              { q: 'The life cycle is best described as…', options: ['A one-time checklist', 'A repeating loop', 'A legal form', 'A single meeting'], answer: 1, explain: 'You loop through the seven steps again and again as the work changes.' },
              { q: 'Which three-beat summary matches the cycle?', options: ['Blame, fix, forget', 'Set up & find → understand → act & watch', 'Buy, build, sell', 'Plan once and stop'], answer: 1, explain: 'Plan/identify (set up & find), analyse (understand), respond/implement/monitor (act & watch).' }
            ],
            source: 'Guide: "The Life Cycle" (ch. 4)'
          }
        ]
      },

      // ---- Level 2 (outline; unlocks after L1) ----
      {
        id: 2, name: 'Intermediate', tag: 'Doing the work', icon: I.search, prereq: 1,
        blurb: 'Run the core of the method: identify, assess by likelihood and impact, prioritise, respond, own and monitor.',
        lessons: [
          /* ---- L2.1 ---- */
          {
            id: 'i1', title: 'Risk Identification', minutes: 8, icon: I.search,
            summary: 'Find risks early and often; ask many people; chase the good too.',
            objectives: ['Identify risks early, often and from many viewpoints', 'Use common tools: brainstorming, checklists, interviews, SWOT and prompt lists', 'Write each risk down and give it an owner the moment it is found'],
            sections: [
              { kind: 'concept', heading: 'You cannot manage what you have not named', body: 'Identification is the step where a risk goes from a vague feeling to a named line on a list. The rule is simple: look <strong>early</strong> (risks are cheaper to handle before they grow), look <strong>often</strong> (new risks appear as the work unfolds), and look with <strong>many people</strong> (one person always has blind spots). And hunt opportunities as hard as threats.' },
              { kind: 'simple', body: 'No single tool finds everything, so good teams combine a few. <strong>Brainstorming</strong> opens up fresh ideas; <strong>checklists</strong> and <strong>prompt lists</strong> (PESTLE, TECOP) make sure nothing routine is missed; <strong>interviews</strong> and the <strong>Delphi</strong> method tap experts; <strong>SWOT</strong> turns strengths and weaknesses into risks and opportunities. The moment a risk is named, give it an owner.' },
              { kind: 'everyday', body: 'Before a long road trip you ask a friend who drove the route last month, skim a checklist (tyres, fuel, documents) and think about the season (snow? floods?). Three different lenses catch what one alone would miss.' },
              { kind: 'business', body: 'Maya runs a 30-minute identification workshop at the start of each phase. She mixes open brainstorming with a prompt list so the quiet risks — a supplier’s cash-flow, a looming regulation — surface alongside the obvious ones, and writes a named owner beside each before anyone leaves the room.' },
              { kind: 'real', body: 'On MetroLink, identification pulls the designer, the main contractor and the client together. A PESTLE/TECOP prompt list walks the team through technical, environmental, commercial and political angles so a ground-condition risk and a permit risk both get named early, while action is still cheap.' },
              { kind: 'callout', body: '<strong>In plain words:</strong> name risks early, often and with many voices — threats and opportunities alike — and give every one an owner on the spot.' }
            ],
            check: {
              scenario: 'A team is about to start a new software product. They held one brainstorming session on day one and have not revisited risks since.',
              prompts: [
                { q: 'Name two things wrong with relying on a single day-one brainstorm.', model: 'Risks are looked for only once, not often — new risks that appear as the work unfolds will be missed; and one session with one group misses the viewpoints of people not in the room (support, security, a key supplier). Identification should repeat and draw on many people.' },
                { q: 'Suggest two different tools that would widen the net.', model: 'A prompt list/checklist (PESTLE, TECOP) to cover routine sources, plus interviews or a Delphi round with experts outside the core team; SWOT would also turn strengths and weaknesses into named risks and opportunities.' },
                { q: 'What should happen the moment a new risk is named?', model: 'It is written down and given a single named owner, so someone is responsible for watching it and seeing its response through.' }
              ]
            },
            quiz: [
              { q: 'The three golden rules of identification are to look…', options: ['Once, quickly and alone', 'Early, often and with many people', 'Only when a problem appears', 'Early, cheaply and secretly'], answer: 1, explain: 'Look early (cheaper to handle), often (new risks appear) and with many viewpoints (fewer blind spots).' },
              { q: 'Which tool is a structured prompt list covering political, economic, social, technical, legal and environmental sources?', options: ['SWOT', 'Delphi', 'PESTLE', 'A risk register'], answer: 2, explain: 'PESTLE (and TECOP) are prompt lists that walk a team through routine sources so none is missed.' },
              { q: 'Good identification deliberately looks for…', options: ['Threats only', 'Opportunities only', 'Both threats and opportunities', 'Issues that already happened'], answer: 2, explain: 'Half of good risk management is chasing good surprises, so opportunities are hunted as hard as threats.' }
            ],
            source: 'Guide ch. 4, step 2 & Toolbox'
          },
          /* ---- L2.2 ---- */
          {
            id: 'i2', title: 'Risk Assessment', minutes: 8, icon: I.grid,
            summary: 'Judge each risk by its chance and its impact.',
            objectives: ['Assess a risk by two questions: how likely, and how big', 'Combine likelihood and impact into a single comparable score', 'See why most risks need only a fast qualitative pass'],
            sections: [
              { kind: 'concept', heading: 'Two questions start every assessment', body: 'Once risks are named, assessment asks two plain questions of each one: <strong>how likely is it to happen?</strong> and <strong>how big would the effect be if it did?</strong> Likelihood × impact is the simple engine behind nearly every risk tool. It turns a flat list into a ranked one, so attention goes where it is worth most.' },
              { kind: 'simple', body: 'Assessment comes in two depths. A fast <strong>qualitative</strong> pass rates likelihood and impact on a simple scale (say 1–5 each) — enough to sort the list. A slower <strong>quantitative</strong> pass puts real numbers (days, money) on the few risks big enough to deserve it. Most risks only ever need the fast pass.' },
              { kind: 'everyday', body: 'Deciding what to pack: a downpour is fairly likely and would ruin the day (high × high → pack the coat), while losing your phone charger is possible but minor (low × low → don’t fret). Same two questions, different answers, different effort.' },
              { kind: 'business', body: 'Maya scores each risk in her register 1–5 for likelihood and 1–5 for impact. A supplier delay (4 × 4 = 16) leaps above a minor typo risk (2 × 1 = 2), so the team spends its limited time on the sixteen, not the two.' },
              { kind: 'real', body: 'On a construction programme a ground-water risk might be rated likelihood 3, impact 5 — a score of 15 that lands it in the High band and onto the board’s report, while a cosmetic snag rated 2 × 2 stays with the site team. The numbers are judgement, but they make the judgement visible and comparable.' },
              { kind: 'callout', body: '<strong>Remember:</strong> assessment = likelihood × impact. It does not remove judgement; it makes judgement comparable, so the biggest risks rise to the top.' }
            ],
            check: {
              scenario: 'A project has 40 named risks on its register and a small team. Everyone is arguing about which to tackle first.',
              prompts: [
                { q: 'What two questions should the team ask of each risk to settle the argument?', model: 'How likely is it to happen, and how big would the impact be if it did? Rating both (e.g. 1–5 each) gives every risk a comparable score.' },
                { q: 'Why does scoring help a small team in particular?', model: 'It ranks 40 risks so the limited time goes to the few that score highest, instead of treating every risk as equally urgent or arguing by opinion.' },
                { q: 'When is it worth going beyond a quick score to real numbers?', model: 'Only for the few risks big enough that the cost of being wrong justifies the extra effort — those get a quantitative pass (days, money); the rest need only the fast qualitative score.' }
              ]
            },
            quiz: [
              { q: 'Risk assessment combines which two factors?', options: ['Cost and time', 'Likelihood and impact', 'Owner and deadline', 'Cause and effect'], answer: 1, explain: 'How likely × how big — the simple engine behind nearly every risk tool.' },
              { q: 'A risk scored likelihood 4 and impact 4, next to one scored 2 and 1, should be…', options: ['Treated the same', 'Given lower priority', 'Given higher priority', 'Deleted'], answer: 2, explain: '16 is far above 2, so it rises to the top of the ranked list and gets attention first.' },
              { q: 'Most risks need only…', options: ['A full quantitative analysis', 'A fast qualitative score', 'To be ignored', 'Board approval'], answer: 1, explain: 'The quick likelihood×impact pass sorts the list; only the few biggest risks justify the slower number-crunching.' }
            ],
            source: 'Guide ch. 3 & 4'
          },
          /* ---- L2.3 ---- */
          {
            id: 'i3', title: 'Likelihood and Impact (the 5×5 matrix)', minutes: 9, icon: I.grid,
            summary: 'Place each risk on the 5×5 grid; its colour sets its priority.',
            objectives: ['Score likelihood 1–5 and impact 1–5', 'Read the four priority bands (Low, Moderate, High, Critical)', 'Use the same grid for opportunities as well as threats'],
            sections: [
              { kind: 'concept', heading: 'The grid that sets priority', body: 'The <strong>probability-and-impact matrix</strong> is a 5×5 grid. Score likelihood 1–5 across and impact 1–5 up; the product (1–25) places the risk in a coloured band. PA uses four: <strong>Low 1–4</strong> (accept &amp; monitor), <strong>Moderate 5–9</strong> (treat in the team), <strong>High 10–16</strong> (report to the board) and <strong>Critical 17–25</strong> (escalate to the sponsor).' },
              { kind: 'simple', body: 'The colour is not decoration — it tells you <em>who acts and how hard</em>. A Low risk is logged and watched. A Moderate one is handled inside the team. A High one is reported upward. A Critical one is escalated at once. The band turns a number into an action and an audience.' },
              { kind: 'everyday', body: 'A grid for your week: a likely, painful dentist cancellation (red) gets sorted today; an unlikely, trivial parking clash (green) you just keep an eye on. You already triage this way — the matrix just writes it down.' },
              { kind: 'business', body: 'The Lighthouse Bakery scores "main oven fails" at likelihood 2, impact 5 = 10 → High, so it is reported to the owner and a standby-oven plan is agreed. "Pastries sell out early" scores 3 × 2 = 6 → Moderate, handled by the shift team.' },
              { kind: 'real', body: 'On a rail project a signalling-supplier delay scored 4 × 5 = 20 lands Critical and goes straight to the sponsor with a recovery plan, while a minor landscaping risk at 2 × 2 = 4 stays Low. The <em>same grid</em> also ranks opportunities — an early-access chance in the top corner is exactly where you want to be.' },
              { kind: 'callout', body: '<strong>Key idea:</strong> likelihood × impact → a band → an action and an audience. Low: monitor. Moderate: team. High: board. Critical: sponsor.' }
            ],
            check: {
              scenario: 'One risk is judged likely (4) and its effect would be severe (5). Another is rated 1 for likelihood and 2 for impact.',
              prompts: [
                { q: 'Score each risk and name its band.', model: 'First: 4 × 5 = 20 → Critical (17–25). Second: 1 × 2 = 2 → Low (1–4).' },
                { q: 'What should happen with each, according to the bands?', model: 'The Critical risk is escalated to the sponsor with a response now; the Low risk is simply accepted and monitored.' },
                { q: 'Does the matrix work for opportunities too?', model: 'Yes — the same grid ranks opportunities; the top corner (very likely, very high benefit) is where you most want an opportunity to sit, and it earns the same attention as a top-corner threat.' }
              ]
            },
            quiz: [
              { q: 'On the 5×5 matrix, a risk scored likelihood 5 and impact 4 falls in which band?', options: ['Low', 'Moderate', 'High', 'Critical'], answer: 3, explain: '5 × 4 = 20, which is in the 17–25 Critical band — escalate to the sponsor.' },
              { q: 'A Moderate (5–9) risk should normally be…', options: ['Escalated to the sponsor', 'Reported to the board', 'Treated within the team', 'Deleted from the register'], answer: 2, explain: 'Moderate risks are handled inside the team; High ones go to the board and Critical ones to the sponsor.' },
              { q: 'The 5×5 matrix can be used for…', options: ['Threats only', 'Opportunities only', 'Both threats and opportunities', 'Issues only'], answer: 2, explain: 'The same grid ranks both; for opportunities the top corner is the goal rather than the danger.' }
            ],
            source: 'Guide ch. 4, step 3'
          },
          /* ---- L2.4 ---- */
          {
            id: 'i4', title: 'Risk Prioritisation', minutes: 7, icon: I.trend,
            summary: 'Red corner first — and weigh urgency, proximity and detectability too.',
            objectives: ['Prioritise by band first — the red corner leads', 'Add the human factors: urgency, proximity, detectability and more', 'See why two equal scores can still need very different attention'],
            sections: [
              { kind: 'concept', heading: 'Score first, then judgement', body: 'Prioritisation decides the <strong>order</strong> of attention. The matrix band is the starting point — the red (Critical) corner comes first. But two risks can share a score and still deserve very different attention, so good teams layer extra factors on top.' },
              { kind: 'simple', body: 'Beyond likelihood and impact, weigh <strong>urgency</strong> (how soon must we act?), <strong>proximity</strong> (how soon does it bite?), <strong>detectability</strong> (will we see it coming?), <strong>manageability</strong>, <strong>connectivity</strong> (does it trigger others?) and <strong>strategic impact</strong>. A risk that is hard to detect and strikes next week beats an equal-scored one months away and obvious.' },
              { kind: 'everyday', body: 'Two chores both "important": renew a passport that expires next week (urgent, close) and service the car (important, months away). Equal on a list, but proximity decides what you do today.' },
              { kind: 'business', body: 'Maya has two High risks both scoring 12. One (a visa approval) is due in ten days and hard to detect early; the other (a marketing clash) is three months off and obvious. She puts the visa first — proximity and detectability break the tie.' },
              { kind: 'real', body: 'On a programme, two risks tie at 15. One sits on the critical path and would trigger three others (high connectivity); the other is isolated. The connected one is prioritised, because its knock-on reach makes it far more dangerous than its score alone suggests.' },
              { kind: 'callout', body: '<strong>In plain words:</strong> start with the band, then let urgency, proximity, detectability and connectivity break the ties. The score ranks; judgement sequences.' }
            ],
            check: {
              scenario: 'Two risks both score 12 (High). Risk A would hit next week and is hard to spot in advance. Risk B would hit in six months and is very obvious.',
              prompts: [
                { q: 'Which would you tackle first, and why?', model: 'Risk A — although the scores tie, it is closer (proximity), more urgent and harder to detect, so it needs action now; Risk B is distant and will be easy to see coming.' },
                { q: 'Name two factors beyond likelihood and impact that helped you decide.', model: 'Any two of: urgency, proximity, detectability, manageability, connectivity, strategic impact. Here proximity and detectability were decisive.' }
              ]
            },
            quiz: [
              { q: 'Prioritisation starts from the matrix band, but adds factors such as…', options: ['Colour of the logo', 'Urgency, proximity and detectability', 'The owner’s job title', 'The register’s file name'], answer: 1, explain: 'Urgency, proximity, detectability, manageability, connectivity and strategic impact refine the order beyond the raw score.' },
              { q: 'Two risks share a score of 12. One triggers three other risks; the other is isolated. Which ranks higher?', options: ['The isolated one', 'The one that triggers others', 'They are identical', 'Neither — delete both'], answer: 1, explain: 'High connectivity means its knock-on reach makes it more dangerous than the score alone shows.' }
            ],
            source: 'Guide ch. 4 & Toolbox'
          },
          /* ---- L2.5 ---- */
          {
            id: 'i5', title: 'Risk Response Strategies', minutes: 9, icon: I.shield,
            summary: 'Five ways to handle a threat, five to seize an opportunity.',
            objectives: ['Recall the five threat responses and five opportunity responses', 'Match a response to a risk’s size and band', 'Watch for secondary and residual risk'],
            sections: [
              { kind: 'concept', heading: 'Five moves each way', body: 'Every threat has five possible responses: <strong>Escalate</strong> (hand it to a level that can own it), <strong>Avoid</strong> (remove it by changing the plan), <strong>Transfer</strong> (pay someone else to carry it, e.g. insurance), <strong>Mitigate</strong> (reduce its chance or impact) and <strong>Accept</strong> (live with it, with a reserve). Opportunities mirror them: <strong>Escalate, Exploit, Share, Enhance, Accept</strong>.' },
              { kind: 'simple', body: 'Pick the response to fit the risk. Big, unbearable threats are avoided or transferred; moderate ones are mitigated; small ones are accepted with a reserve. Escalate when the risk is bigger than your authority. The same logic, flipped, chooses between exploiting, sharing or enhancing an opportunity.' },
              { kind: 'everyday', body: 'Rain on a wedding: move it indoors (avoid), hire a marquee company that guarantees cover (transfer), hand out umbrellas (mitigate), or just hope and keep towels handy (accept). Four real choices, not one.' },
              { kind: 'business', body: 'The Lighthouse Bakery <em>transfers</em> the fire risk with insurance, <em>mitigates</em> the single-supplier risk by keeping a standby supplier, and <em>accepts</em> the tiny risk of a one-off late delivery with a small buffer of stock. For a bulk-discount offer it <em>exploits</em> the opportunity by committing early.' },
              { kind: 'real', body: 'MetroLink <em>avoids</em> a hazardous crossing by rerouting, <em>transfers</em> design-defect risk through the contract, and <em>exploits</em> a chance to reuse a proven tunnel design. It also tracks the <strong>secondary risk</strong> the reroute creates (new land access) and the <strong>residual risk</strong> left after insurance.' },
              { kind: 'callout', body: '<strong>Watch the tail:</strong> every response can create a <strong>secondary risk</strong> (a new risk born of your action) and leaves <strong>residual risk</strong> (what remains afterwards). Plan for both.' }
            ],
            check: {
              scenario: 'A project depends on one specialist contractor who might go bust. The impact would be severe.',
              prompts: [
                { q: 'Suggest one Avoid, one Transfer and one Mitigate response.', model: 'Avoid: redesign so the specialist work is no longer needed. Transfer: a contract/bond or insurance that makes another party carry the cost of failure. Mitigate: line up a second qualified contractor and keep them warm to cut the impact of a failure.' },
                { q: 'What secondary risk might your chosen response create?', model: 'E.g. bringing in a second contractor introduces a coordination/quality-consistency risk; a redesign introduces a schedule risk. Any new risk born of the response.' },
                { q: 'What is the residual risk here?', model: 'Whatever threat remains after the response — e.g. even with a backup contractor, some delay while switching over is still possible. It is the leftover risk to accept and monitor.' }
              ]
            },
            quiz: [
              { q: 'Which is NOT one of the five threat responses?', options: ['Avoid', 'Transfer', 'Enhance', 'Accept'], answer: 2, explain: 'Enhance is an OPPORTUNITY response. The five threat responses are Escalate, Avoid, Transfer, Mitigate, Accept.' },
              { q: 'Buying insurance against a risk is an example of…', options: ['Avoiding', 'Transferring', 'Mitigating', 'Accepting'], answer: 1, explain: 'Transfer pays a third party to carry the threat; insurance is the classic example.' },
              { q: 'A new risk created by your response to another risk is called a…', options: ['Residual risk', 'Secondary risk', 'Primary risk', 'Known known'], answer: 1, explain: 'A secondary risk is born of the response; residual risk is what is left over after it.' }
            ],
            source: 'Guide ch. 4, step 5'
          },
          /* ---- L2.6 ---- */
          {
            id: 'i6', title: 'Risk Ownership', minutes: 6, icon: I.users,
            summary: 'Accountability, responsibility and authority — every risk gets a named owner.',
            objectives: ['Separate accountability, responsibility and authority', 'Explain why every risk needs one named owner', 'Spot the danger of an unowned risk'],
            sections: [
              { kind: 'concept', heading: 'One name beside every risk', body: 'A risk with no owner is a risk nobody is really watching. The <strong>risk owner</strong> is the single named person accountable for seeing a risk through — monitoring it, driving its response and reporting on it. One risk, one owner.' },
              { kind: 'simple', body: 'Three words sit behind ownership. <strong>Accountability</strong> is the buck stopping with one named person. <strong>Responsibility</strong> is doing the actual work (which can be delegated). <strong>Authority</strong> is the power to decide and spend within agreed limits. An owner needs enough authority to act, or ownership is a name without teeth.' },
              { kind: 'everyday', body: 'If "someone" should book the venue, no one does. Name a person — "Sam books the venue by Friday" — and it happens. Ownership is just that, applied to risk.' },
              { kind: 'business', body: 'Maya refuses to close an identification workshop until every risk has a named owner with authority to act. The supplier risk is owned by the procurement lead; the tech risk by the engineering lead. Each can decide and spend within a set limit.' },
              { kind: 'real', body: 'On a major project each High and Critical risk names an owner senior enough to act — a package manager or department head — not a junior with no budget. If a risk outgrows an owner’s authority, it is escalated, not left to drift.' },
              { kind: 'callout', body: '<strong>Remember:</strong> accountable (one name) ≠ responsible (does the work) ≠ authority (power to act). Give every risk an owner with all three in proportion to its size.' }
            ],
            check: {
              scenario: 'A register lists 20 risks. Five have no owner; three are "owned" by a junior with no budget or decision power.',
              prompts: [
                { q: 'What is wrong with the five unowned risks?', model: 'No one is accountable for watching them or driving a response, so they will drift until they become issues. Every risk needs one named owner.' },
                { q: 'What is wrong with giving three to a junior with no authority?', model: 'Accountability without authority is a name without teeth — the owner cannot decide or spend to act, so the response stalls. Ownership must carry enough authority, and be escalated if the risk outgrows it.' }
              ]
            },
            quiz: [
              { q: 'The risk owner is best described as…', options: ['Whoever found the risk', 'The single named person accountable for seeing it through', 'A committee', 'The project’s most junior member'], answer: 1, explain: 'One named, accountable person per risk — with enough authority to act.' },
              { q: 'Accountability, responsibility and authority mean, in order…', options: ['Doing the work; the buck stops here; power to decide', 'The buck stops here; doing the work; power to decide', 'Power to decide; the buck stops here; doing the work', 'They all mean the same thing'], answer: 1, explain: 'Accountable = the buck stops with one name; responsible = does the work; authority = power to decide and spend.' }
            ],
            source: 'Guide ch. 3'
          },
          /* ---- L2.7 ---- */
          {
            id: 'i7', title: 'Risk Monitoring', minutes: 7, icon: I.refresh,
            summary: 'Watch, review and repeat as things change.',
            objectives: ['List what monitoring actually watches', 'Explain why monitoring closes the loop', 'Capture lessons learned so the next project starts ahead'],
            sections: [
              { kind: 'concept', heading: 'Keep watching — the loop never really stops', body: 'Monitoring is the step that keeps the whole method alive. It <strong>tracks known risks</strong>, <strong>watches for new ones</strong>, <strong>tests whether responses are working</strong>, <strong>updates records and reserves</strong>, and <strong>reviews the approach</strong> itself. Risk is a moving target; without monitoring the register goes stale within weeks.' },
              { kind: 'simple', body: 'Monitoring answers four questions on a regular beat: are the risks we knew about changing? Are new risks appearing? Are our responses working? Do our reserves still fit? When the answer shifts, the register and the contingency are updated — and the cycle loops back to identification.' },
              { kind: 'everyday', body: 'On a long drive you keep glancing at the fuel gauge, the map and the sky. Nothing may change for an hour — then the fuel drops or clouds gather and you act. Monitoring is that steady glance, not a one-off check at the start.' },
              { kind: 'business', body: 'Maya spends ten minutes at each weekly stand-up reviewing the top risks: what moved, what is new, did last week’s responses work. Twice a quarter she tests whether the contingency reserve still matches the live risk — and trims or tops it up.' },
              { kind: 'real', body: 'On a construction programme, monitoring is a standing agenda item: trigger dates are checked, closed risks archived, emerging ground risks added, and reserves re-forecast. At the end the team runs a <strong>lessons-learned</strong> review so the next project starts with today’s hard-won knowledge.' },
              { kind: 'callout', body: '<strong>Close the loop:</strong> monitoring feeds straight back into identifying and assessing — and lessons learned hand the next project a head start.' }
            ],
            check: {
              scenario: 'A team wrote a strong risk register at kick-off, filed it, and has not opened it in two months. The project has changed a lot since.',
              prompts: [
                { q: 'What is the problem with "write it once and file it"?', model: 'Risk is a moving target — known risks change, new ones appear, responses may be failing and reserves may no longer fit. An unmonitored register goes stale and stops protecting the project.' },
                { q: 'Name three things regular monitoring should actually check.', model: 'Any three of: are known risks changing; are new risks appearing; are responses working; do records and reserves still fit; is the overall approach still right.' },
                { q: 'Why hold a lessons-learned review at the end?', model: 'So the knowledge gained is captured and handed on — the next project starts ahead instead of relearning the same lessons. It closes the loop for the organisation, not just the project.' }
              ]
            },
            quiz: [
              { q: 'Risk monitoring is best described as…', options: ['A one-time check at kick-off', 'A repeating watch that tracks, tests and updates', 'A legal sign-off', 'Deleting old risks'], answer: 1, explain: 'It tracks known risks, finds new ones, tests responses and updates records and reserves — on a regular beat, looping back to identification.' },
              { q: 'Monitoring finds that a response is NOT working. What should happen?', options: ['Ignore it until the end', 'Update the register and choose a new response', 'Close the risk', 'Blame the owner'], answer: 1, explain: 'Monitoring feeds back into the loop — the register is updated and a better response is planned.' },
              { q: 'Capturing lessons learned mainly benefits…', options: ['Only this project', 'The next project and the wider organisation', 'The auditor only', 'No one'], answer: 1, explain: 'Lessons learned hand the next project a head start and build organisational knowledge.' }
            ],
            source: 'Guide ch. 4, step 7'
          }
        ]
      },

      // ---- Level 3 (outline; unlocks after L2) ----
      {
        id: 3, name: 'Advanced', tag: 'Analysis & governance', icon: I.chart, prereq: 2,
        blurb: 'Plan the approach, analyse qualitatively and quantitatively, treat, report, govern and document.',
        lessons: [
          /* ---- L3.1 ---- */
          {
            id: 'a1', title: 'Risk Management Planning', minutes: 8, icon: I.clipboard,
            summary: 'Decide the rules of the game before you start.',
            objectives: ['Set the risk approach before identifying anything', 'Agree shared words, ratings and roles up front', 'Right-size the effort and capture risk appetite'],
            sections: [
              { kind: 'concept', heading: 'Agree the rules before you play', body: 'Planning is step one of the life cycle and the easiest to skip — which is why so many risk efforts drift. Before you name a single risk you decide <strong>how</strong> you will manage risk: how often you review, which tools you use, who does what, and the shared words and ratings everyone will use. A good plan makes every later step faster.' },
              { kind: 'simple', body: 'Four questions settle the plan: <strong>what approach</strong> (review rhythm, tools, techniques), <strong>what shared language</strong> (agreed terms and a common 1–5 scale), <strong>how much effort</strong> (right-sized to the stakes), and <strong>what appetite</strong> (how much risk the organisation will accept). A plan is valid when stakeholders accept it, it is free of bias, and it is worth more than it costs.' },
              { kind: 'everyday', body: 'Before a group trip you agree the ground rules: who books what, how you split costs, how you decide if plans change. Ten minutes up front saves a week of confusion later.' },
              { kind: 'business', body: 'Maya opens a new project by agreeing the plan on one page: fortnightly risk reviews, a shared 5×5 scale, named roles, and the sponsor’s appetite ("we will accept schedule risk but not safety risk"). Everyone now scores and escalates the same way.' },
              { kind: 'real', body: 'On a major scheme the risk management plan is a formal document the client signs off: tools, thresholds, the 5×5 bands, review cadence and reporting lines. It right-sizes effort — a small enabling-works package gets a lighter touch than the main works.' },
              { kind: 'callout', body: '<strong>In plain words:</strong> plan the <em>how</em> first — approach, shared language, effort and appetite — so the whole team manages risk the same way.' }
            ],
            check: {
              scenario: 'A programme director says "just start listing risks, we’ll sort the process out later."',
              prompts: [
                { q: 'Why is starting without a plan risky in itself?', model: 'Without agreed words, ratings, roles and review rhythm, people score and escalate inconsistently, effort is mis-sized, and the register becomes an argument. Planning (step 1) makes every later step faster and comparable.' },
                { q: 'Name two things the plan should fix before identification begins.', model: 'Any two of: the approach/review cadence and tools; a shared language and common 1–5 rating scale; how much effort fits the stakes; the organisation’s risk appetite; and who does what.' },
                { q: 'What makes a risk plan "valid"?', model: 'Stakeholders accept it, it is free of bias, and it is worth more than it costs — the effort is proportionate to the project.' }
              ]
            },
            quiz: [
              { q: 'Risk management planning is which step of the life cycle?', options: ['The last step', 'Step one', 'An optional extra', 'Only for big projects'], answer: 1, explain: 'Planning the HOW comes first — before identifying any risks.' },
              { q: 'A valid risk plan is one that…', options: ['Lists every possible risk', 'Is accepted by stakeholders, unbiased and worth more than it costs', 'Is written by the auditor', 'Never changes'], answer: 1, explain: 'Accepted, unbiased and proportionate — effort right-sized to the stakes.' },
              { q: 'Right-sizing the effort means…', options: ['Treating every project identically', 'Matching the depth of effort to the stakes', 'Always using Monte Carlo', 'Skipping small risks'], answer: 1, explain: 'A small package gets a lighter touch than a major works contract.' }
            ],
            source: 'Guide ch. 4, step 1'
          },
          /* ---- L3.2 ---- */
          {
            id: 'a2', title: 'Qualitative Risk Analysis', minutes: 8, icon: I.grid,
            summary: 'A fast first pass that points your attention.',
            objectives: ['Run a quick likelihood×impact pass to rank risks', 'Use the probability-and-impact matrix and affinity grouping', 'Check data quality before trusting the ranking'],
            sections: [
              { kind: 'concept', heading: 'The fast pass that sorts the list', body: 'Qualitative analysis is the quick, subjective first pass: rate each risk’s likelihood and impact on a simple scale and let the probability-and-impact matrix rank them. It is fast, cheap and good enough for most risks — it points your limited attention at the few that matter before any heavy number-crunching.' },
              { kind: 'simple', body: 'Two tools do most of the work. The <strong>5×5 matrix</strong> turns two judgements into a band. <strong>Affinity diagrams</strong> group similar risks so patterns show (e.g. "most of our High risks are supplier-related"). Before you trust the ranking, run a <strong>data-quality check</strong>: is the information behind each score reliable, or a guess?' },
              { kind: 'everyday', body: 'Triaging a messy inbox: a two-second glance sorts each email into urgent / later / ignore. You are not measuring anything precisely — just ranking fast so you spend time where it counts.' },
              { kind: 'business', body: 'Maya’s team scores 35 risks in an hour. Affinity grouping reveals that six of the top ten are tied to one supplier — a pattern no single risk showed. That insight reshapes the response plan before any numbers are run.' },
              { kind: 'real', body: 'On a project the qualitative pass flags the top dozen risks for deeper study. The team tags each score with a confidence note; the low-confidence scores on big risks are the ones sent for quantitative analysis, not every risk.' },
              { kind: 'callout', body: '<strong>Remember:</strong> qualitative analysis ranks fast and cheap. Check data quality, group for patterns, and only promote the shaky big risks to the slower quantitative pass.' }
            ],
            check: {
              scenario: 'A team scores 40 risks in a morning using the 5×5 matrix. Some scores rest on hard data; others are pure guesses by one person.',
              prompts: [
                { q: 'What is the value of this fast qualitative pass?', model: 'It ranks all 40 cheaply so attention goes to the few highest, and grouping can reveal patterns (e.g. a common source) — without the cost of quantifying everything.' },
                { q: 'Why does the mix of hard data and guesses matter?', model: 'The ranking is only as trustworthy as the data behind it. A data-quality check flags low-confidence scores; big risks with shaky scores are the ones worth a deeper (quantitative) look.' }
              ]
            },
            quiz: [
              { q: 'Qualitative risk analysis is best described as…', options: ['A precise numeric model', 'A fast, subjective first-pass ranking', 'A legal sign-off', 'A monitoring report'], answer: 1, explain: 'It ranks risks quickly by likelihood and impact to focus attention; precision comes later if justified.' },
              { q: 'Before trusting a qualitative ranking you should…', options: ['Run Monte Carlo', 'Check the quality of the data behind the scores', 'Delete the low risks', 'Escalate everything'], answer: 1, explain: 'Scores built on guesses are unreliable; a data-quality check shows which to trust.' },
              { q: 'Affinity grouping helps a team…', options: ['Set the budget', 'Spot patterns across similar risks', 'Pick the owner', 'Write the contract'], answer: 1, explain: 'Clustering similar risks reveals themes (e.g. a shared source) that single risks hide.' }
            ],
            source: 'Guide ch. 4, step 3 & Toolbox'
          },
          /* ---- L3.3 ---- */
          {
            id: 'a3', title: 'Quantitative Risk Analysis', minutes: 10, icon: I.chart,
            summary: 'Put defensible numbers on the big risks.',
            objectives: ['Use expected value, decision trees and Monte Carlo', 'Read P50/P80/P90 and set contingency at a confidence level', 'Know when quantifying is worth the effort'],
            sections: [
              { kind: 'concept', heading: 'Turn gut feel into figures', body: 'Quantitative analysis puts real numbers — days and money — on the few risks big enough to justify it. <strong>Expected value</strong> (chance × impact) gives one comparable figure; <strong>decision trees</strong> compare options with uncertain outcomes; <strong>Monte Carlo</strong> runs thousands of what-if trials to show the full <em>range</em> of outcomes.' },
              { kind: 'simple', body: 'Monte Carlo’s output is a range, read as percentiles. <strong>P50</strong> is the fifty-fifty point; <strong>P80</strong> is the figure you will beat 80% of the time; <strong>P90</strong> is more cautious still. Contingency is then set at a chosen <em>confidence level</em> (e.g. fund to P80), not a flat 10% guess. The Monte Carlo Lab in this app lets you run exactly this.' },
              { kind: 'everyday', body: 'Budgeting a wedding: instead of "about £10k", you realise there is a 50% chance it lands under £10k but an 80% chance it stays under £12k. You set aside to the £12k figure — funding a confidence level, not a hope.' },
              { kind: 'business', body: 'Maya runs the project cost through Monte Carlo: P50 is ₹8.0 crore, P80 is ₹9.1 crore. She recommends funding to P80 and reports the ₹1.1 crore gap as the contingency that buys 80% confidence — a figure the board can defend.' },
              { kind: 'real', body: 'On a schedule, a quantitative schedule risk analysis (QSRA) shows completion is P50 at 20 months but P80 at 24. The programme commits to 24 and holds the four months as a declared, owned reserve — not a flat percentage bolted on at the end.' },
              { kind: 'callout', body: '<strong>Key idea:</strong> quantify only the big risks, read the range as P50/P80/P90, and set contingency at a confidence level you can defend. Try it in the Monte Carlo Lab.' }
            ],
            check: {
              scenario: 'A Monte Carlo run on project cost gives P50 = £5.0m and P80 = £5.8m. The sponsor asks "so what number do we fund?"',
              prompts: [
                { q: 'What does the P80 figure of £5.8m actually mean?', model: 'There is an 80% chance the final cost comes in at or below £5.8m (and a 20% chance it exceeds it). It is the figure you will beat four times in five.' },
                { q: 'How would you set contingency from these numbers?', model: 'Fund to a chosen confidence level: e.g. fund £5.8m (P80) and hold the £0.8m above the P50 base as contingency that buys 80% confidence — not a flat percentage.' },
                { q: 'When is this effort NOT worth it?', model: 'For small or low-impact risks where the cost of modelling outweighs the value; most risks only need the fast qualitative pass. Quantify when the cost of being wrong justifies it.' }
              ]
            },
            quiz: [
              { q: 'A P80 cost of £5.8m means…', options: ['The cost will be exactly £5.8m', 'There is an 80% chance the cost is at or below £5.8m', 'The cost cannot exceed £5.8m', '£5.8m is the cheapest outcome'], answer: 1, explain: 'P80 = you come in at or under it 80% of the time; a 20% chance it is exceeded.' },
              { q: 'Monte Carlo simulation is used to…', options: ['Rank risks by colour', 'Show the full range of outcomes from thousands of trials', 'Assign owners', 'Replace the risk register'], answer: 1, explain: 'It samples uncertainty many times to produce a distribution (P50/P80/P90).' },
              { q: 'Good practice sets contingency…', options: ['At a flat 10%', 'At a chosen confidence level (e.g. P80)', 'At zero', 'At the P50 figure only'], answer: 1, explain: 'Fund to a defensible confidence level rather than a flat guess.' }
            ],
            source: 'Guide ch. 4, step 4 & Toolbox'
          },
          /* ---- L3.4 ---- */
          {
            id: 'a4', title: 'Risk Treatment Planning', minutes: 8, icon: I.shield,
            summary: 'Choose and defend the right response.',
            objectives: ['Move from "a response" to the best, defended response', 'Use contingency, scenario, multi-criteria and force-field analysis', 'Document the reasoning, not just the decision'],
            sections: [
              { kind: 'concept', heading: 'Choosing well when options compete', body: 'Treatment planning is where you turn a list of possible responses into a chosen, defended plan. When several responses compete — avoid vs transfer vs mitigate — you need a way to choose clearly and show your working, so the decision survives scrutiny later.' },
              { kind: 'simple', body: 'Four tools help. <strong>Contingency planning</strong> prepares a fallback ("if X happens, we do Y"). <strong>Scenario analysis</strong> tests responses against several possible futures. <strong>Multi-criteria analysis (MCA)</strong> scores options against weighted criteria (cost, time, risk reduction). <strong>Force-field analysis</strong> weighs the forces for and against a change.' },
              { kind: 'everyday', body: 'Choosing a used car: you don’t just pick a gut favourite — you score each on price, reliability and running cost (a mini MCA) so your choice is defensible when someone asks "why that one?".' },
              { kind: 'business', body: 'Maya has three ways to de-risk a supplier: dual-source, hold buffer stock, or redesign. An MCA scoring cost, lead-time and resilience makes dual-sourcing the clear winner — and the scored table is her answer when finance challenges the spend.' },
              { kind: 'real', body: 'On a major project the team uses scenario analysis to test a flood response against a mild, a median and a severe monsoon. The chosen treatment holds up in all three; the reasoning is recorded so an auditor can see why that option was picked.' },
              { kind: 'callout', body: '<strong>In plain words:</strong> don’t just pick a response — choose it with a method (MCA, scenarios) and record the reasoning, so the decision is defensible.' }
            ],
            check: {
              scenario: 'A manager picks a risk response on gut instinct and cannot explain, when challenged by finance, why it beat the alternatives.',
              prompts: [
                { q: 'What tool would make the choice defensible?', model: 'Multi-criteria analysis (MCA): score each option against weighted criteria (cost, time, risk reduction) so the winner — and the reasoning — is visible and defensible.' },
                { q: 'How would scenario analysis strengthen the plan?', model: 'By testing each response against several plausible futures (mild/median/severe) so the chosen treatment holds up across them, not just the expected case.' }
              ]
            },
            quiz: [
              { q: 'Multi-criteria analysis helps you…', options: ['Avoid making a decision', 'Score competing options against weighted criteria', 'Set the P80', 'Assign the owner'], answer: 1, explain: 'MCA makes the trade-off explicit and the choice defensible.' },
              { q: 'A contingency plan is…', options: ['A prepared fallback: "if X happens, we do Y"', 'A flat budget percentage', 'The risk register', 'A monitoring report'], answer: 0, explain: 'It is the ready response to pull if the risk materialises.' }
            ],
            source: 'Guide Toolbox'
          },
          /* ---- L3.5 ---- */
          {
            id: 'a5', title: 'Risk Reporting', minutes: 7, icon: I.file,
            summary: 'Short, decision-led reports: top risks, trend, response status.',
            objectives: ['Report for decisions, not for show', 'Show trend, not just a status snapshot', 'Tailor the report to its audience'],
            sections: [
              { kind: 'concept', heading: 'Report to drive a decision', body: 'A risk report earns its place only if it helps someone decide or act. The best reports are short and lead with what matters: the top risks, whether they are getting better or worse, and the status of responses. Everything else is appendix.' },
              { kind: 'simple', body: 'The key move is reporting against <strong>trend</strong>, not just status. "Five High risks" tells a board little; "High risks down from eight to five, two new this month" tells them whether the ship is turning. Tailor it: a board wants the top five and the trend; a working team wants the full register.' },
              { kind: 'everyday', body: 'A good weather app doesn’t just say "12°C" — it says "colder than yesterday, rain arriving by six". The change and the forecast are what you act on, not the single number.' },
              { kind: 'business', body: 'Maya’s one-page monthly report shows the top five risks, an arrow for each (↑ ↓ →), response status, and the contingency position. The board reads it in two minutes and knows exactly where to push.' },
              { kind: 'real', body: 'For lenders and a bid committee, the report is written in their language: exposure against the P80, trend since last period, and the few decisions needed now. It is built to be acted on, not filed.' },
              { kind: 'callout', body: '<strong>Remember:</strong> short, decision-led, trend-aware and audience-tailored. If a report drives no decision, it is overhead.' }
            ],
            check: {
              scenario: 'A board complains that the monthly risk report is 20 pages, lists every risk equally, and never shows whether things are improving.',
              prompts: [
                { q: 'Name two concrete fixes.', model: 'Lead with the top five risks (not all), and show trend arrows (improving/worsening) and response status rather than a flat snapshot; push the full list to an appendix.' },
                { q: 'Why does "trend, not just status" matter to a board?', model: 'A snapshot ("five High risks") doesn’t say whether the situation is getting better or worse; trend ("down from eight, two new") tells them if their actions are working and where to push.' }
              ]
            },
            quiz: [
              { q: 'The best risk reports lead with…', options: ['Every risk, equally weighted', 'The top risks, trend and response status', 'The full methodology', 'The meeting minutes'], answer: 1, explain: 'Decision-led: top risks, whether they are improving, and what is being done.' },
              { q: 'Reporting "against trend" means showing…', options: ['Only today’s status', 'Whether risks are getting better or worse over time', 'The budget', 'The owner list'], answer: 1, explain: 'Trend reveals whether the response effort is actually working.' }
            ],
            source: 'Guide ch. 5–7'
          },
          /* ---- L3.6 ---- */
          {
            id: 'a6', title: 'Risk Governance', minutes: 8, icon: I.scale,
            summary: 'Controls that prove the method is really working.',
            objectives: ['Define a control as a simple check', 'Know the portfolio, program and project control levels', 'See how governance keeps each level honest'],
            sections: [
              { kind: 'concept', heading: 'Checks that keep the method honest', body: 'Governance is how an organisation proves its risk method is actually working, not just written down. At its heart are <strong>controls</strong> — simple checks that ask two questions: <em>are we doing what we said we would?</em> and <em>is it adequate?</em>' },
              { kind: 'simple', body: 'Controls sit at three levels. <strong>Project controls</strong> check a single delivery effort. <strong>Program controls</strong> check that related projects add up and the seams are covered. <strong>Portfolio controls</strong> check the whole organisation’s position against its appetite. Each level keeps the one below honest and feeds the one above.' },
              { kind: 'everyday', body: 'A home budget has controls too: a monthly statement check (are we spending as planned?) and a yearly review (is the plan still adequate?). Without them, good intentions quietly drift.' },
              { kind: 'business', body: 'The Lighthouse Bakery’s owner runs a simple monthly control: pull the risk register, confirm every High risk has an active response, and check the reserve still fits. Ten minutes that catches drift before it bites.' },
              { kind: 'real', body: 'On a programme, an independent assurance review (a control) checks that project registers are live, owners are acting and escalation is working. It reports to the portfolio level, which checks the whole exposure against appetite.' },
              { kind: 'callout', body: '<strong>Key idea:</strong> a control is a simple check — "doing what we said?" and "is it adequate?" — run at project, program and portfolio level to keep each honest.' }
            ],
            check: {
              scenario: 'An organisation has a polished risk policy, but no one checks whether teams actually follow it or whether it is working.',
              prompts: [
                { q: 'What is missing, in one word, and what does it do?', model: 'Controls — simple checks that ask whether teams are doing what the method says and whether it is adequate. Without them the policy is just paper.' },
                { q: 'Give an example of a control at project level and at portfolio level.', model: 'Project: check every High risk has an active, owned response. Portfolio: check the organisation’s total exposure against its stated appetite. Each keeps its level honest and feeds the one above.' }
              ]
            },
            quiz: [
              { q: 'A control is best described as…', options: ['A new risk', 'A simple check: are we doing what we said, and is it adequate?', 'A budget line', 'A type of report'], answer: 1, explain: 'Controls verify the method is followed and sufficient.' },
              { q: 'Governance controls operate at which levels?', options: ['Project only', 'Project, program and portfolio', 'Board only', 'None — they are optional'], answer: 1, explain: 'Each level checks the one below and feeds the one above.' }
            ],
            source: 'Guide ch. 5–7, Appendices'
          },
          /* ---- L3.7 ---- */
          {
            id: 'a7', title: 'Risk Documentation', minutes: 7, icon: I.docs,
            summary: 'The records that make risk management repeatable.',
            objectives: ['Name the core risk documents and what each does', 'See documentation as the method’s memory', 'Know where to find the live templates'],
            sections: [
              { kind: 'concept', heading: 'The records that carry the method', body: 'Documentation is what makes risk management repeatable and auditable — the memory of the method. Without it, every project reinvents the wheel and nothing survives a change of staff. The documents are not bureaucracy; they are the method made durable.' },
              { kind: 'simple', body: 'The core set: the <strong>risk register</strong> (the live list of risks, owners, scores, responses, trigger dates), the <strong>Risk Breakdown Structure</strong> (risks grouped by source), the <strong>probability-and-impact matrix</strong> (the scoring grid), <strong>treatment plans</strong> (chosen responses) and <strong>review minutes</strong> (what changed and why). Live examples sit in this app’s Documentation Centre.' },
              { kind: 'everyday', body: 'A recipe box is documentation: it lets anyone recreate the dish, and it captures the tweak that made it better last time. Risk documents do the same for a project.' },
              { kind: 'business', body: 'When Maya hands over, the next manager reads the register, the treatment plans and the last three review minutes — and is up to speed in an hour instead of a fortnight. The documents carried the knowledge.' },
              { kind: 'real', body: 'On a major scheme the register, RBS, matrix and review minutes form an audit trail a lender or auditor can follow end to end — proof the method was applied, not just promised.' },
              { kind: 'callout', body: '<strong>Remember:</strong> the register, RBS, matrix, treatment plans and minutes are the method’s memory — repeatable, handover-proof and auditable. Explore them in the Documentation Centre.' }
            ],
            check: {
              scenario: 'A project manager keeps all risk knowledge in their head. They leave suddenly and the replacement has nothing to work from.',
              prompts: [
                { q: 'What was the real failure here?', model: 'No documentation — the method’s memory lived in one head. A live risk register, treatment plans and review minutes would have carried the knowledge to the successor.' },
                { q: 'Name three core risk documents and what each holds.', model: 'Any three: risk register (risks, owners, scores, responses, triggers); Risk Breakdown Structure (risks grouped by source); probability-and-impact matrix (scoring grid); treatment plans (chosen responses); review minutes (what changed and why).' }
              ]
            },
            quiz: [
              { q: 'The live list of risks with owners, scores, responses and trigger dates is the…', options: ['Risk register', 'Risk Breakdown Structure', 'Matrix', 'Review minutes'], answer: 0, explain: 'The register is the method’s working record.' },
              { q: 'Risk documentation mainly exists to…', options: ['Satisfy bureaucracy', 'Make the method repeatable, handover-proof and auditable', 'Replace the risk owner', 'Set the budget'], answer: 1, explain: 'It is the durable memory of the method.' }
            ],
            source: 'Guide Toolbox & Documentation Centre'
          }
        ]
      },

      // ---- Level 4 (outline; unlocks after L3) ----
      {
        id: 4, name: 'Professional', tag: 'Organisational simulation', icon: I.building, prereq: 3,
        blurb: 'Risk across a whole organisation — departments, roles, workshops, escalation and a full simulation.',
        lessons: [
          /* ---- L4.1 ---- */
          {
            id: 'p1', title: 'Organisational Risk Management', minutes: 9, icon: I.building,
            summary: 'One shared method, tailored at every level.',
            objectives: ['Explain enterprise risk management in one line', 'See how strategy cascades down and risk escalates up', 'Understand staying close to chosen risk appetite'],
            sections: [
              { kind: 'concept', heading: 'The whole company’s risk, added up', body: 'Organisational (enterprise) risk management rolls up every risk so leaders can see the company’s <strong>true position</strong>, not just one project’s. One shared method runs at every level, tailored to fit: strategy cascades <em>down</em>, risks escalate <em>up</em>, and effort scales to the stakes.' },
              { kind: 'simple', body: 'The aim is to keep the organisation <strong>close to the risk it chose to take</strong> — its appetite. Too much exposure and it is gambling; too little and it is leaving value on the table. ERM is the steering that keeps it in the lane it picked.' },
              { kind: 'everyday', body: 'A household "ERM": you don’t just manage one bill — you look at all income, debts and savings together to see whether the family is over- or under-exposed, and adjust.' },
              { kind: 'business', body: 'The Lighthouse Bakery grows into a chain. Head office now rolls up each shop’s risks — supply, staffing, lease — into one view, so a supplier weakness showing across five shops is seen as the enterprise risk it is, not five separate ones.' },
              { kind: 'real', body: 'An infrastructure owner aggregates risk across a portfolio of schemes. A common escalation and scoring method means a ground risk on one project and a funding risk on another can be compared and ranked at board level against the same appetite.' },
              { kind: 'callout', body: '<strong>Key idea:</strong> one shared method, tailored at each level — strategy down, risk up — keeping the organisation close to the risk it chose to take.' }
            ],
            check: {
              scenario: 'Five projects each manage risk well on their own, but the board has no single view of the company’s total exposure.',
              prompts: [
                { q: 'What is the gap, and what fixes it?', model: 'There is no enterprise rollup — risks are managed locally but never aggregated. ERM with a shared scoring/escalation method rolls them into one board-level view of true exposure.' },
                { q: 'Why does "staying close to appetite" matter?', model: 'Too much exposure means the organisation is gambling beyond what it chose to accept; too little means it is forgoing value. ERM steers it toward the risk level it deliberately picked.' }
              ]
            },
            quiz: [
              { q: 'Enterprise risk management mainly gives leaders…', options: ['One project’s risks', 'The whole organisation’s true risk position', 'A single risk owner', 'A budget'], answer: 1, explain: 'It aggregates risk across the organisation into one view.' },
              { q: 'In ERM, strategy cascades ___ and risk escalates ___.', options: ['up; down', 'down; up', 'down; down', 'up; up'], answer: 1, explain: 'Strategy flows down the levels; risks escalate up them.' }
            ],
            source: 'Guide ch. 3 & Appendix X7'
          },
          /* ---- L4.2 ---- */
          {
            id: 'p2', title: 'Departmental Risk Management', minutes: 8, icon: I.users,
            summary: 'Each department contributes its own expertise.',
            objectives: ['See why each department surfaces different risks', 'Handle risk where it fits best', 'Pass risk up when it outgrows a department'],
            sections: [
              { kind: 'concept', heading: 'Different eyes, different risks', body: 'Each department sees risks others miss. <strong>Finance</strong> sees cash-flow and funding; <strong>Procurement</strong> sees supplier and contract risk; <strong>Engineering</strong> and <strong>Construction</strong> see technical and buildability risk; <strong>HSE</strong> sees safety; <strong>Quality</strong> sees defects. Good organisational risk management taps all of them.' },
              { kind: 'simple', body: 'The rule is <strong>handle risk where it fits best</strong>, and pass it up when it grows beyond that department’s reach. A supplier risk starts with Procurement; if it threatens the whole programme’s funding, it escalates to where it can be owned.' },
              { kind: 'everyday', body: 'In a household, whoever has the expertise handles the matter — one person the car, another the finances — but a big decision (moving house) goes to everyone. Risk works the same way.' },
              { kind: 'business', body: 'The bakery chain asks each function — supply, HR, finance, food-safety — to bring its own top risks to the monthly review. The food-safety lead flags a cold-chain risk no one else would have seen.' },
              { kind: 'real', body: 'On a construction programme, HSE owns the working-at-height risk, Procurement owns the steel-supplier risk, and Engineering owns the ground risk — each with the expertise to manage it, escalating only what outgrows them.' },
              { kind: 'callout', body: '<strong>In plain words:</strong> each department sees and handles its own risks; a risk climbs only when it grows beyond that department’s reach.' }
            ],
            check: {
              scenario: 'A company lets only the central PMO identify risks. Front-line departments are never asked.',
              prompts: [
                { q: 'What does this approach miss?', model: 'The specialist risks each department sees — cash-flow (Finance), supplier (Procurement), buildability (Engineering), safety (HSE), defects (Quality). A central team alone has blind spots.' },
                { q: 'When should a departmental risk be passed up?', model: 'When it grows beyond that department’s reach or authority to manage — then it escalates to the level that can own it.' }
              ]
            },
            quiz: [
              { q: 'Departmental risk management works because…', options: ['One team sees everything', 'Each department surfaces risks others would miss', 'Only Finance matters', 'Risks never move'], answer: 1, explain: 'Different functions have different expertise and different blind spots.' },
              { q: 'A departmental risk should be escalated when…', options: ['It is first identified', 'It grows beyond the department’s reach', 'It is low priority', 'Never'], answer: 1, explain: 'Handle it where it fits best; pass it up when it outgrows that level.' }
            ],
            source: 'Guide ch. 3 & 7'
          },
          /* ---- L4.3 ---- */
          {
            id: 'p3', title: 'Risk Workshops', minutes: 8, icon: I.users,
            summary: 'Facilitated sessions that draw out threats and opportunities.',
            objectives: ['Explain what a risk workshop is for', 'Know who should be in the room', 'Run a session against a defined scope and contract'],
            sections: [
              { kind: 'concept', heading: 'Many minds, one room', body: 'A risk workshop is a structured, facilitated session that pulls risks out of the people closest to the work. The premise is simple: the owner, the designer and the contractor together surface what any one of them, alone, would miss.' },
              { kind: 'simple', body: 'A good workshop has three ingredients: the <strong>right people</strong> (those who know the work), a <strong>defined scope</strong> (a specific programme, package or contract to focus on), and a <strong>facilitator</strong> who keeps it structured — prompting for both threats and opportunities, and capturing an owner for each.' },
              { kind: 'everyday', body: 'Planning a big family event, you gather everyone for one session rather than guessing alone — because Aunt Mira remembers the allergy and Cousin Sam knows the venue. Collective memory beats one planner.' },
              { kind: 'business', body: 'Maya runs a 90-minute workshop before a major phase: design lead, build lead, procurement and the client in one room, walking a prompt list against the phase scope. Twenty risks surface in an afternoon, each with an owner.' },
              { kind: 'real', body: 'On a scheme, an early risk workshop with owner, designer and contractor captures risks against the defined scope, programme and contract. The seams between their contracts — where risks hide — get named precisely because all three are present.' },
              { kind: 'callout', body: '<strong>Remember:</strong> the right people + a defined scope + a facilitator = risks that one mind would never surface, each leaving the room with an owner.' }
            ],
            check: {
              scenario: 'A project runs its risk workshop with only the project manager present, reviewing a vague "whole project" scope.',
              prompts: [
                { q: 'Name two weaknesses of this setup.', model: 'Wrong people — one person misses the designer’s and contractor’s views and the seams between them; and an undefined scope makes the session unfocused. Workshops need the right mix of people and a specific scope.' },
                { q: 'Why does having owner, designer and contractor together matter most?', model: 'The biggest risks hide in the handovers between their roles/contracts; only with all three present do those seam risks get surfaced and owned.' }
              ]
            },
            quiz: [
              { q: 'A risk workshop’s main strength is…', options: ['Speed over accuracy', 'Surfacing risks that one person would miss', 'Avoiding documentation', 'Replacing the register'], answer: 1, explain: 'Many informed minds in one room beat a single planner.' },
              { q: 'A good workshop needs the right people, a facilitator and…', options: ['A defined scope to focus on', 'No agenda', 'Only senior managers', 'A finished register'], answer: 0, explain: 'A specific scope/programme/contract keeps the session focused.' }
            ],
            source: 'PA practice & Guide Toolbox'
          },
          /* ---- L4.4 ---- */
          {
            id: 'p4', title: 'Project Risk Management', minutes: 9, icon: I.target,
            summary: 'Protect scope, schedule and cost on the ground.',
            objectives: ['Judge each risk by which of scope, schedule or cost it threatens', 'Handle what you can fund and control', 'Escalate what you cannot — without shame'],
            sections: [
              { kind: 'concept', heading: 'The sharp end: scope, schedule, cost', body: 'At project level every risk is judged by which of the three it threatens: <strong>scope</strong> (what we deliver), <strong>schedule</strong> (when) or <strong>cost</strong> (how much). These are the project’s promises, and risk management on the ground is about protecting them.' },
              { kind: 'simple', body: 'The project team <strong>handles what it can fund and control</strong>, and <strong>escalates what it cannot</strong>. Escalation is not failure — it is sending a risk to the level that actually has the authority or budget to resolve it. The skill is knowing which is which.' },
              { kind: 'everyday', body: 'Managing a home renovation, you fix what is within your budget and skills; a structural problem that needs council approval you escalate to the professionals. Knowing your limits is part of doing it well.' },
              { kind: 'business', body: 'Maya’s project hits a risk that would blow the fixed budget. It is beyond her authority to fund, so she escalates it to the sponsor with options — not as a failure, but as the right call for a risk that outgrew the project.' },
              { kind: 'real', body: 'On site, a weather risk to the schedule is managed by resequencing (within the team’s control); a risk that the whole funding envelope is too tight is escalated to the program, which can move money a single project cannot.' },
              { kind: 'callout', body: '<strong>Key idea:</strong> judge risks by scope/schedule/cost, handle what you can fund and control, and escalate the rest — escalation is a correct move, not a failure.' }
            ],
            check: {
              scenario: 'A site manager faces a risk that would breach the project’s fixed budget. They have no authority to release more funds.',
              prompts: [
                { q: 'What should the manager do, and is it a failure?', model: 'Escalate it to the level that can fund or resolve it (program/sponsor), with options. It is not a failure — it is the correct move for a risk beyond the project’s control or authority.' },
                { q: 'How does judging by scope/schedule/cost help on the ground?', model: 'It makes the threat concrete — you know exactly which promise is at risk and can target the response (resequence for schedule, value-engineer for cost, etc.).' }
              ]
            },
            quiz: [
              { q: 'At project level, risks are judged by which they threaten:', options: ['People, process, profit', 'Scope, schedule, cost', 'Past, present, future', 'Risk, issue, benefit'], answer: 1, explain: 'Scope, schedule and cost are the project’s core promises.' },
              { q: 'Escalating a risk you cannot fund or control is…', options: ['A sign of failure', 'The correct move — sending it to who can resolve it', 'Always avoidable', 'Only for critical risks'], answer: 1, explain: 'Escalation routes a risk to the level with the authority or budget to own it.' }
            ],
            source: 'Guide ch. 7'
          },
          /* ---- L4.5 ---- */
          {
            id: 'p5', title: 'Management Reporting', minutes: 7, icon: I.chart,
            summary: 'Give leaders a clear, shared view of exposure.',
            objectives: ['Tie every High/Critical risk to an owner, response and cost', 'Bind each percentile to an action', 'Report the P50–P80 gap like money'],
            sections: [
              { kind: 'concept', heading: 'Exposure leaders can act on', body: 'Management reporting at the top gives leaders one clear, shared view of exposure — and crucially, a set of decisions. Every <strong>High</strong> and <strong>Critical</strong> risk arrives with an owner, a response and a cost, so the report is a basis for action, not just awareness.' },
              { kind: 'simple', body: 'The discipline is binding numbers to actions. Each <strong>percentile binds to an action</strong>: fund to P80, hold the P50–P80 gap as a declared reserve, and name who releases it and when. The gap between P50 and P80 is treated and reported <em>like money</em> — because it is.' },
              { kind: 'everyday', body: 'A good household update is not "we might need more money" — it is "the likely cost is £3k, but set aside £4k to be safe; I will draw it only if the boiler fails". A number, a reserve and a trigger.' },
              { kind: 'business', body: 'Maya’s board pack lists each Critical risk with owner, response, cost and the contingency it draws on. The P50–P80 gap (₹1.1 crore) is shown as a held reserve with a named release authority — leaders see exactly what is covered.' },
              { kind: 'real', body: 'On a major programme, management reporting presents exposure against the P80, the owned reserve for the P50–P80 gap, and the few decisions due this period. Leaders act on figures tied to actions, not vague warnings.' },
              { kind: 'callout', body: '<strong>Remember:</strong> every High/Critical risk gets an owner, response and cost; each percentile binds to an action; and the P50–P80 gap is held and reported like real money.' }
            ],
            check: {
              scenario: 'A leadership report says "there is significant risk to the budget this year" but gives no owners, costs or reserve position.',
              prompts: [
                { q: 'Why can’t leaders act on this report?', model: 'It states exposure without owners, responses, costs or a reserve tied to actions — there is nothing concrete to decide or release. Good reporting binds each risk to an owner, response and cost.' },
                { q: 'How should the P50–P80 gap be presented?', model: 'As a declared, owned reserve — a specific amount of money (and/or time) held against that confidence gap, with a named person who can release it and a trigger for doing so.' }
              ]
            },
            quiz: [
              { q: 'In top-level management reporting, every High/Critical risk should carry…', options: ['Just a colour', 'An owner, a response and a cost', 'Only a score', 'A paragraph of history'], answer: 1, explain: 'Owner + response + cost makes the report actionable.' },
              { q: 'The P50–P80 gap should be reported…', options: ['As a rough guess', 'Like money — a held, owned reserve with a release trigger', 'Not at all', 'Only to auditors'], answer: 1, explain: 'It is a real reserve bound to an action and an owner.' }
            ],
            source: 'PA practice & Guide ch. 5–7'
          },
          /* ---- L4.6 ---- */
          {
            id: 'p6', title: 'Escalation and Governance', minutes: 7, icon: I.flag,
            summary: 'Send a risk to whoever can actually resolve it.',
            objectives: ['Use thresholds to set clear escalation lines', 'Escalate above the ceiling, every time', 'Track a risk as it climbs the levels'],
            sections: [
              { kind: 'concept', heading: 'Clear lines, no heroics', body: 'Escalation works only when the lines are clear in advance. <strong>Thresholds</strong> set them: a defined ceiling above which a risk <em>must</em> go up a level, no debate. This removes ego and guesswork — the number decides, not who is brave enough to raise the alarm.' },
              { kind: 'simple', body: 'The same risk can climb the levels as its reach grows: <strong>project → program → portfolio → enterprise</strong>. A delay that threatens one project is a project risk; if it threatens several, it is a program risk; if it threatens the company’s strategy, it is an enterprise risk. The risk doesn’t change — its reach does.' },
              { kind: 'everyday', body: 'A fire alarm has a threshold: past a set smoke level it triggers automatically — no one has to decide to be worried. Escalation thresholds work the same way for risk.' },
              { kind: 'business', body: 'The bakery chain sets a rule: any risk that could close a shop for more than a day goes straight to head office. The threshold is clear, so a store manager escalates without hesitation or blame.' },
              { kind: 'real', body: 'On a programme a signalling delay starts as a project risk. As it threatens three stations it becomes a program risk; as it threatens the line’s opening date it rises to portfolio. Governance thresholds trigger each climb automatically.' },
              { kind: 'callout', body: '<strong>Key idea:</strong> thresholds set clear ceilings; above one, a risk must escalate. The same risk climbs project → program → portfolio → enterprise as its reach grows.' }
            ],
            check: {
              scenario: 'Managers avoid escalating risks because it feels like admitting failure, so big risks sit too long at the wrong level.',
              prompts: [
                { q: 'What governance tool removes the hesitation?', model: 'Clear escalation thresholds — a defined ceiling above which a risk must go up, automatically. The number decides, so escalating is a rule, not a personal judgement or an admission of failure.' },
                { q: 'How can "the same risk" be at different levels over time?', model: 'Its reach grows: a delay threatening one project is a project risk; threatening several makes it a program risk; threatening the strategy makes it an enterprise risk. The risk is the same; the level follows its reach.' }
              ]
            },
            quiz: [
              { q: 'An escalation threshold is…', options: ['A type of report', 'A defined ceiling above which a risk must go up a level', 'A risk owner', 'A budget'], answer: 1, explain: 'It sets the clear line that triggers escalation, removing hesitation.' },
              { q: 'As its reach grows, a risk can climb…', options: ['enterprise → project', 'project → program → portfolio → enterprise', 'it never moves', 'owner → auditor'], answer: 1, explain: 'The same risk escalates up the levels as it threatens more.' }
            ],
            source: 'Guide ch. 2 & 3'
          },
          /* ---- L4.7 ---- */
          {
            id: 'p7', title: 'Professional Risk Management Simulation', minutes: 15, icon: I.sim,
            summary: 'Run risk management for a full organisation — the capstone.',
            objectives: ['Bring the whole method together on one organisation', 'Make decisions with consequences across roles', 'Know where to practise now'],
            sections: [
              { kind: 'concept', heading: 'Everything, at once', body: 'The capstone puts the whole method to work across a full organisation. You interact with roles, receive departmental updates, request information and make decisions that carry consequences — identification, assessment, response, ownership, escalation and governance all live at the same time.' },
              { kind: 'simple', body: 'This lesson is the bridge to practice. It ties together everything from Levels 1–4: the language and life cycle (L1), the core process (L2), analysis and governance (L3), and the organisational view (L4). The test is no longer "do you know the steps?" but "can you run them together under pressure?".' },
              { kind: 'everyday', body: 'It is the difference between knowing the rules of driving and actually driving in traffic — every skill applied together, in real time, with consequences.' },
              { kind: 'business', body: 'Running the simulated organisation, you might escalate a supplier risk from Procurement, fund a contingency to P80, and chair a workshop — feeling how the pieces interact, and where a wrong call cascades.' },
              { kind: 'real', body: 'A beginner version of this organisational simulation is available now in the <strong>Simulation Centre</strong>, with ten scenarios to practise the decision flow. The full multi-role organisational simulation is the capstone of this release track.' },
              { kind: 'callout', body: '<strong>Where to practise now:</strong> the Simulation Centre holds interactive scenarios that exercise the full identify → assess → prioritise → own → respond → document flow with honest, decision-based feedback.' }
            ],
            check: {
              scenario: 'A learner has finished Levels 1–4 and asks "how do I know I can actually DO this, not just recite it?"',
              prompts: [
                { q: 'What does the capstone simulation test that lessons cannot?', model: 'Whether you can run the whole method together, in real time, with consequences — identification, assessment, response, ownership, escalation and governance at once — rather than recalling steps one at a time.' },
                { q: 'Where can the learner practise the decision flow right now?', model: 'The Simulation Centre — it has interactive scenarios exercising the full identify → assess → prioritise → own → respond → document flow with honest, decision-based feedback.' }
              ]
            },
            quiz: [
              { q: 'The professional simulation mainly tests your ability to…', options: ['Recite the seven steps', 'Run the whole method together, under pressure, with consequences', 'Write a report', 'Name the glossary'], answer: 1, explain: 'It is applied practice — all the pieces at once, not isolated recall.' },
              { q: 'Where can you practise the full decision flow today?', options: ['Nowhere yet', 'The Simulation Centre', 'The glossary', 'The Monte Carlo Lab only'], answer: 1, explain: 'The Simulation Centre offers interactive scenarios with decision-based feedback.' }
            ],
            source: 'Simulation Centre'
          }
        ]
      }
    ],

    // ---------------------------------------------------------
    // GLOSSARY (plain-English, from the guide)
    // ---------------------------------------------------------
    glossary: [
      { term: 'Risk', def: 'An uncertain event that would affect your goals if it happened. It has not happened yet.', level: 1 },
      { term: 'Threat', def: 'A risk with a bad effect — a negative surprise to prevent or soften.', level: 1 },
      { term: 'Opportunity', def: 'A risk with a good effect — a positive surprise to make more likely.', level: 1 },
      { term: 'Issue', def: 'A threat that has actually happened. No longer uncertain; now logged and resolved.', level: 1 },
      { term: 'Benefit', def: 'An opportunity that has occurred — a good surprise, captured and banked.', level: 1 },
      { term: 'Cause', def: 'A fact that is true today and gives rise to a risk.', level: 1 },
      { term: 'Effect', def: 'The impact on your goals if a risk happens.', level: 1 },
      { term: 'Uncertainty', def: 'Everything you are not sure about. A risk is the slice of uncertainty that matters and can be named.', level: 1 },
      { term: 'Likelihood', def: 'The probability a risk happens at all, from just above zero to just below certain.', level: 2 },
      { term: 'Impact', def: 'How big the effect on time, cost, quality or reputation would be if the risk occurs.', level: 2 },
      { term: 'Risk appetite', def: 'How much risk an organisation is willing to take for a reward. Set at the top.', level: 2 },
      { term: 'Risk threshold', def: 'The measurable limit that says when to act or escalate.', level: 2 },
      { term: 'Risk attitude', def: 'A person’s gut leaning toward risk — from risk averse to risk seeking.', level: 2 },
      { term: 'Risk owner', def: 'The one named person who watches a risk and sees its response through.', level: 2 },
      { term: 'Qualitative analysis', def: 'A fast first pass ranking risks by likelihood and impact.', level: 3 },
      { term: 'Quantitative analysis', def: 'Putting defensible numbers on the big risks (expected value, Monte Carlo).', level: 3 },
      { term: 'Expected value', def: 'Chance × impact, in money or days — a single comparable figure.', level: 3 },
      { term: 'Monte Carlo', def: 'Running thousands of what-if simulations to show the full range of outcomes (e.g. P50/P80/P90).', level: 3 },
      { term: 'Contingency reserve', def: 'Money or time set aside for risks you have planned for.', level: 2 },
      { term: 'Residual risk', def: 'The risk still left after you have responded.', level: 2 },
      { term: 'Secondary risk', def: 'A new risk created by your response to another risk.', level: 2 },
      { term: 'Mitigate', def: 'Reduce a threat’s chance or impact in advance.', level: 2 },
      { term: 'Avoid', def: 'Remove a threat entirely by changing the plan.', level: 2 },
      { term: 'Transfer', def: 'Pay a third party to carry a threat, e.g. insurance.', level: 2 },
      { term: 'Accept', def: 'Live with a risk, setting aside a reserve just in case.', level: 2 },
      { term: 'Escalate', def: 'Hand a risk to the level that can actually own it. Not failure.', level: 2 },
      { term: 'Exploit', def: 'Make an opportunity certain — lock in the gain.', level: 2 },
      { term: 'Enhance', def: 'Raise an opportunity’s chance or payoff on purpose.', level: 2 },
      { term: 'Share', def: 'Team up with someone who can help capture an opportunity.', level: 2 },
      { term: 'Trigger', def: 'An early warning sign that says it is time to act on a risk.', level: 2 },
      { term: 'Risk register', def: 'The live list of risks with causes, owners, scores, responses and trigger dates.', level: 2 },
      { term: 'Risk Breakdown Structure (RBS)', def: 'A family tree that groups risks by source (Technical, Management, Commercial, External).', level: 2 },
      { term: 'Probability & impact matrix', def: 'The 5×5 grid that sorts risks by chance and size to set priority.', level: 2 },
      { term: 'Enterprise / Portfolio / Program / Project', def: 'The four connected levels risk lives at, from the whole company down to a single delivery effort.', level: 1 }
    ],

    // ---------------------------------------------------------
    // PRACTICAL EXERCISES (scenario-based)
    // ---------------------------------------------------------
    exercises: [
      {
        id: 'ex-proc', category: 'Procurement delays', difficulty: 1, icon: I.alert,
        title: 'The single overseas supplier',
        scenario: 'A construction company is waiting for structural steel from a single overseas supplier. There is a real possibility the shipment arrives late.',
        background: 'The steel is needed before the frame can be erected. The frame sits on the project’s critical path. There is no approved alternative supplier yet. The site has 3 weeks of other work it can bring forward.',
        questions: [
          { q: 'Write this as a one-sentence risk (cause → risk → effect).', model: 'Because the steel comes from a single overseas supplier (cause), the shipment may arrive late (risk), which would delay frame erection and push back the completion date (effect).' },
          { q: 'Give a likelihood (1–5) and impact (1–5), with a reason.', model: 'Plausibly Likelihood 3 (Possible) and Impact 4–5 (Major/Severe) because it hits the critical path — a High-to-Critical score demanding active response and probably escalation.' },
          { q: 'Suggest one response for each of: Mitigate, Transfer, and Accept.', model: 'Mitigate: pre-order with a buffer / qualify a second supplier. Transfer: a contract with liquidated damages for late delivery, or expedited-freight insurance. Accept: hold schedule reserve and bring forward the 3 weeks of other work.' }
        ],
        approach: 'Name it cleanly, score it (critical-path impact makes it High/Critical), then combine responses: mitigate by qualifying a second source and bringing forward other work; transfer some exposure via contract terms; accept the residual with a schedule reserve. Assign a named owner (Procurement Manager) and a trigger date.',
        learning: ['Critical-path risks score high on impact', 'Responses can be combined, not either/or', 'Every risk needs an owner and a trigger date']
      },
      {
        id: 'ex-budget', category: 'Budget overruns', difficulty: 2, icon: I.chart,
        title: 'The creeping foundation cost',
        scenario: 'Early groundworks on a site are running over the estimate. The foundation package is trending 12% above budget with 60% of it still to pour.',
        background: 'Ground conditions were surveyed but a soft patch was found. The project holds a contingency reserve set at 8% of the package. The sponsor wants early warning of any reserve drawdown.',
        questions: [
          { q: 'Is the 12% overrun a risk or an issue? Explain.', model: 'The overrun to date is an issue (it has happened). The further overrun on the remaining 40% is a risk — an uncertain future event you can still influence.' },
          { q: 'How would expected value help you size the reserve need?', model: 'Estimate the chance and cost of the soft patch extending (e.g. 40% chance of +₹X). Chance × impact gives an expected cost to compare against the 8% reserve and decide whether to escalate.' },
          { q: 'What should trigger escalation to the sponsor?', model: 'A threshold: e.g. forecast drawdown exceeding the 8% reserve, or total package overrun crossing an agreed rupee/percent line. Above the ceiling, one person cannot carry it alone.' }
        ],
        approach: 'Separate the issue (sunk overrun) from the forward risk. Use expected value to size the remaining exposure, compare against the reserve, and apply the agreed threshold: if forecast drawdown exceeds the reserve, escalate early with a decision-led note (top risk, trend, options).',
        learning: ['Thresholds turn appetite into clear escalation lines', 'Expected value sizes a reserve on facts, not a guess', 'Report trend and forecast, not just today’s number']
      },
      {
        id: 'ex-sched', category: 'Construction schedule delays', difficulty: 2, icon: I.refresh,
        title: 'Monsoon and the excavation',
        scenario: 'A deep excavation beside an occupied building is planned to start just before monsoon season. Heavy rain could flood the excavation.',
        background: 'The excavation is on the critical path. Settlement of the neighbouring building would be severe. The team can reschedule some non-critical work, or invest in dewatering and shoring now.',
        questions: [
          { q: 'Score this risk on the 5×5 matrix and name its band.', model: 'Likely (4–5) and Severe (5) → score ~20–25, a Critical risk. Act now and escalate if needed.' },
          { q: 'Compare an "Avoid" response with a "Mitigate" response.', model: 'Avoid: reschedule the excavation outside monsoon, removing the flood exposure but possibly delaying the programme. Mitigate: proceed with dewatering, shoring and monitoring to cut chance and impact while keeping the date.' },
          { q: 'Name one secondary risk your response might create.', model: 'Rushing the pour to beat the rain could create weaker concrete (secondary risk); heavy dewatering could affect the neighbour’s ground (another secondary risk).' }
        ],
        approach: 'This is Critical — it needs action now and a call to the sponsor. Weigh Avoid (reschedule) against Mitigate (dewater/shore/monitor) on cost, time and the neighbour’s safety. Whichever you pick, name the secondary and residual risks openly so no one is caught out.',
        learning: ['High likelihood × severe impact = Critical, act now', 'Responses create secondary and residual risks', 'Safety-of-others raises impact sharply']
      },
      {
        id: 'ex-hse', category: 'Workplace safety', difficulty: 1, icon: I.shield,
        title: 'Working at height',
        scenario: 'A crew will install cladding at height for several weeks. A fall would be catastrophic, though controls make it unlikely.',
        background: 'The HSE Manager owns safety risk. Harnesses, edge protection and a permit system are available. Near-misses have been reported on a similar site.',
        questions: [
          { q: 'Why can a low-likelihood risk still demand a strong response?', model: 'Because impact is catastrophic (life-safety). A low chance × a severe impact still deserves firm controls — and safety is non-negotiable regardless of expected value.' },
          { q: 'Who should own this risk, and why?', model: 'The HSE Manager — they hold the expertise and accountability. Each department contributes its own expertise; safety sits with HSE.' },
          { q: 'Give one mitigate and one monitor action.', model: 'Mitigate: edge protection + harness + permit-to-work + toolbox talks. Monitor: track near-misses and inspection pass rates as triggers.' }
        ],
        approach: 'Do not let a low likelihood lull you — life-safety impact keeps this high priority. The HSE Manager owns it, applies layered controls (mitigate) and watches near-miss trends (monitor). Escalate any trigger breach immediately.',
        learning: ['Impact can outweigh likelihood for life-safety risks', 'Risks are owned by the department with the expertise', 'Near-misses are monitoring triggers']
      },
      {
        id: 'ex-design', category: 'Engineering design changes', difficulty: 2, icon: I.compass,
        title: 'The ducts-and-beams clash',
        scenario: 'On site, the team spots a clash between the mechanical ducts and the structural beams that the drawings did not catch.',
        background: 'This is a design risk that has partly materialised. A redesign would cost time; a workaround might reduce ceiling height and need client approval.',
        questions: [
          { q: 'Where does this risk come from — inside or outside the project?', model: 'Inside (operational) — it arises from the work itself: the scope, design and interfaces. (A regulation change would be outside/contextual.)' },
          { q: 'Is any part of this an issue now?', model: 'Yes — the clash exists, so it is an issue to resolve. The knock-on (client rejecting the workaround) is still a risk.' },
          { q: 'What response keeps the schedule while managing the client risk?', model: 'Mitigate with a quick coordinated workaround, but surface it to the client early for approval (managing the contextual/stakeholder risk) rather than deciding unilaterally.' }
        ],
        approach: 'Treat the clash as an issue to resolve and the client’s reaction as a live risk. Coordinate a workaround to protect the schedule, but engage the client early for approval. Capture the lesson so design coordination catches the next clash earlier.',
        learning: ['Operational risks arise from the work itself', 'A risk can be part-issue, part-risk', 'Stakeholder approval is itself a risk to manage']
      },
      {
        id: 'ex-supplier', category: 'Supplier failures', difficulty: 2, icon: I.users,
        title: 'The sole signalling vendor',
        scenario: 'On the MetroLink program, a single signalling supplier is late. It could stall three stations and the line opening.',
        background: 'What begins as one project’s risk can ripple upward. The program manager watches the space between projects.',
        questions: [
          { q: 'At which level(s) should this risk be managed as its reach grows?', model: 'As a project risk first; if it stalls three stations it becomes a program risk; if it delays the line opening it rises to portfolio/enterprise. The same risk climbs levels as its reach grows.' },
          { q: 'Why is escalation the right move here, not a failure?', model: 'Escalation sends the risk to whoever can actually resolve it — the program (or portfolio) manager with authority over multiple projects. That is the system working, not a personal failing.' },
          { q: 'Name one response at the program level.', model: 'Rebalance resources, expedite via a parallel supplier, resequence station works, or hold a program-level schedule reserve — moves a single project cannot make alone.' }
        ],
        approach: 'Recognise a project risk with program reach. Escalate to the level that can own it, where responses (resequencing, parallel sourcing, program reserve) are possible. The biggest program risks live in the handovers between contracts — watch the seams.',
        learning: ['One risk can climb enterprise→portfolio→program→project', 'Escalation routes a risk to who can resolve it', 'Program risks hide in the gaps between projects']
      },
      {
        id: 'ex-reg', category: 'Regulatory approvals', difficulty: 3, icon: I.flag,
        title: 'The approval on the critical path',
        scenario: 'An environmental approval is needed before main works start. On past programmes, approvals like this have sat on the critical path and slipped.',
        background: 'PA’s practice is to model approvals as risk drivers, not fixed durations, because that is where most programme slippage starts (as on the World Bank Tawi River programme).',
        questions: [
          { q: 'Why model the approval as a risk driver rather than a fixed date?', model: 'Because its duration is uncertain and often slips; treating it as a fixed date hides the exposure. Modelling it as a driver reveals the realistic range and its effect on completion.' },
          { q: 'Which analysis would quantify its effect on the finish date?', model: 'Quantitative schedule risk analysis (Monte Carlo) run on the logic-linked programme, giving P50/P80/P90 completion dates.' },
          { q: 'What early response reduces this exposure?', model: 'Start enabling works and the approval process early (enhance good access), engage the authority, and hold schedule reserve for the realistic slip.' }
        ],
        approach: 'Do not bury the approval as a fixed duration. Map the dependency, model it as a driver (Monte Carlo) to see its real effect on P50/P80, and act early — submit sooner, engage the regulator, hold reserve. Report the probabilistic position to the funder.',
        learning: ['Approvals often sit on the critical path', 'Model uncertain durations as drivers, not fixed dates', 'Early engagement is the cheapest response']
      },
      {
        id: 'ex-quality', category: 'Quality problems', difficulty: 2, icon: I.check,
        title: 'The rushed concrete pour',
        scenario: 'To beat the monsoon, a team speeds up a concrete pour. Faster curing conditions raise the chance of weaker concrete.',
        background: 'The Quality Manager owns quality risk. Speeding up was itself a response to a schedule/weather risk — now it has created a new one.',
        questions: [
          { q: 'What type of risk is the "weaker concrete" risk?', model: 'A secondary risk — a new risk created by the response (rushing the pour) to the original schedule/weather threat.' },
          { q: 'What would residual risk look like here?', model: 'Any hairline-crack or strength risk that still remains after mitigation (extra testing, curing control) — the bit of risk left over.' },
          { q: 'Give one monitoring action for the Quality Manager.', model: 'Core-sample strength testing and cure monitoring as triggers; reject and remediate if strength falls below spec.' }
        ],
        approach: 'Name the secondary risk openly rather than hiding it inside the schedule win. The Quality Manager mitigates (curing control, testing), accepts a defined residual, and monitors strength results as triggers. Capture the lesson for future weather-driven pours.',
        learning: ['Responses can spawn secondary risks', 'Name residual risk openly', 'Quality risk is owned by Quality, with its own controls']
      }
    ],

    // ---------------------------------------------------------
    // DOCUMENTATION CENTRE
    // ---------------------------------------------------------
    documents: [
      {
        id: 'doc-register', title: 'Risk Register', icon: I.grid, interactive: true,
        purpose: 'The live, central list of all identified risks with their cause, owner, score, response and status. The single source of truth for risk on the project.',
        whenUsed: 'From the moment the first risk is identified, reviewed on a regular (often monthly) cycle until project close.',
        prepared: 'The Risk Manager (or Project Manager on smaller projects) maintains it.',
        provides: 'Everyone — each risk owner supplies the detail for their risks; the team feeds new risks in workshops.',
        reviews: 'The Project Manager and sponsor/board review it; High and Critical risks are reported upward.',
        fields: [
          { key: 'id', label: 'Risk ID', help: 'A short unique code, e.g. R-012.' },
          { key: 'statement', label: 'Risk statement', help: 'One sentence: "Because of [cause], [risk] may happen, leading to [effect]."' },
          { key: 'category', label: 'Category', help: 'From the RBS: Technical, Management, Commercial or External.' },
          { key: 'owner', label: 'Owner', help: 'The one named person accountable for watching and responding.' },
          { key: 'likelihood', label: 'Likelihood (1–5)', help: '1 Rare, 2 Unlikely, 3 Possible, 4 Likely, 5 Almost certain.' },
          { key: 'impact', label: 'Impact (1–5)', help: '1 Negligible … 5 Severe, on time/cost/performance.' },
          { key: 'response', label: 'Response strategy', help: 'Avoid, Transfer, Mitigate, Accept or Escalate (Exploit/Share/Enhance for opportunities).' },
          { key: 'action', label: 'Action & trigger', help: 'What will be done, by when, and the warning sign that says to act.' }
        ],
        example: {
          id: 'R-012', statement: 'Because steel ships from a single overseas supplier, it may arrive late, delaying frame erection and the completion date.',
          category: 'Commercial', owner: 'Procurement Manager', likelihood: '3', impact: '5',
          response: 'Mitigate + Transfer', action: 'Qualify a second supplier by week 6; LD clause in contract. Trigger: no shipping confirmation 4 weeks before need-by date.'
        }
      },
      {
        id: 'doc-id', title: 'Risk Identification Sheet', icon: I.search, interactive: true,
        purpose: 'A simple capture form used in workshops to record a newly spotted risk before it enters the register.',
        whenUsed: 'During identification workshops and whenever anyone spots a new risk.',
        prepared: 'Any team member; facilitated by the Risk Manager.',
        provides: 'The person raising the risk and the wider team.',
        reviews: 'The Risk Manager screens it and adds it to the register.',
        fields: [
          { key: 'raisedby', label: 'Raised by', help: 'Who spotted it.' },
          { key: 'cause', label: 'Cause (true today)', help: 'The fact that gives rise to the risk.' },
          { key: 'event', label: 'Risk event (uncertain)', help: 'The uncertain thing that may happen.' },
          { key: 'effect', label: 'Effect (impact if it happens)', help: 'How it would affect scope, schedule or cost.' },
          { key: 'type', label: 'Threat or opportunity?', help: 'Is the effect bad (threat) or good (opportunity)?' }
        ],
        example: {
          raisedby: 'Site Engineer', cause: 'The site sits on a flood plain', event: 'Heavy monsoon rain may flood the excavation',
          effect: 'Foundations pushed back several weeks', type: 'Threat'
        }
      },
      { id: 'doc-rbs', title: 'Risk Breakdown Structure', icon: I.layers, interactive: false,
        purpose: 'A family tree that groups risks by source so no category is missed.', whenUsed: 'During planning and identification.', prepared: 'Risk Manager.', provides: 'The team.', reviews: 'Project Manager.',
        note: 'Reference structure: All risk → Technical (scope, technology, interfaces) · Management (planning, resourcing, communication) · Commercial (suppliers, contracts, partners) · External (law, weather, market).' },
      { id: 'doc-matrix', title: 'Risk Assessment Matrix', icon: I.grid, interactive: false,
        purpose: 'The 5×5 likelihood × impact grid that sets each risk’s priority band.', whenUsed: 'Qualitative analysis, every review.', prepared: 'Risk Manager with owners.', provides: 'Risk owners.', reviews: 'Project board.',
        note: 'See the live matrix in the Simulation Centre and in Lesson "Likelihood and Impact". Bands: Low 1–4, Moderate 5–9, High 10–16, Critical 17–25.' },
      { id: 'doc-treat', title: 'Risk Treatment Plan', icon: I.shield, interactive: false,
        purpose: 'Sets out the chosen response, actions, owner, cost and timing for each significant risk.', whenUsed: 'After analysis, step 5.', prepared: 'Risk owner with Risk Manager.', provides: 'Risk owners.', reviews: 'Project Manager / sponsor.',
        note: 'Captures secondary and residual risks created by the response.' },
      { id: 'doc-tracker', title: 'Risk Action Tracker', icon: I.check, interactive: false,
        purpose: 'Tracks that agreed response actions are actually carried out, by whom and by when.', whenUsed: 'Implementation, step 6.', prepared: 'Risk Manager.', provides: 'Action owners.', reviews: 'Project Manager.',
        note: 'Turns intent into protection — a response on paper protects nothing.' },
      { id: 'doc-minutes', title: 'Risk Review Meeting Minutes', icon: I.clipboard, interactive: false,
        purpose: 'Records decisions, new risks, status changes and escalations from each review.', whenUsed: 'Every risk review cycle.', prepared: 'Risk Manager.', provides: 'Attendees.', reviews: 'Project Manager.',
        note: 'Close the loop by capturing lessons learned.' },
      { id: 'doc-report', title: 'Risk Report', icon: I.file, interactive: false,
        purpose: 'A short, decision-led summary of top risks, trend and response status for the board.', whenUsed: 'Monthly / at gates.', prepared: 'Risk Manager.', provides: 'Risk owners.', reviews: 'Board / funder.',
        note: 'Report against trend, not just status.' },
      { id: 'doc-dash', title: 'Risk Dashboard', icon: I.chart, interactive: false,
        purpose: 'A one-page visual of the risk picture — counts by band, trend, top risks.', whenUsed: 'Ongoing.', prepared: 'Risk Manager.', provides: 'The register.', reviews: 'Project Manager / board.',
        note: 'See the live Dashboard tab for a working example of this idea.' },
      { id: 'doc-summary', title: 'Management Summary Report', icon: I.award, interactive: false,
        purpose: 'The highest-level rollup: the organisation’s overall risk position for senior management.', whenUsed: 'Periodically / at major decisions.', prepared: 'Risk Manager / PMO.', provides: 'Portfolio & program reports.', reviews: 'Senior management.',
        note: 'Enterprise view: adds up every risk so leaders see the true position.' }
    ],

    // ---------------------------------------------------------
    // SIMULATION (beginner)
    // ---------------------------------------------------------
    simulation: {
      project: 'Meridian Commercial Tower',
      summary: 'A 12-storey commercial building. Fixed budget, fixed opening date, multiple departments. You act as the project’s Risk Coordinator.',
      facts: ['Budget: fixed-price contract', 'Schedule: hard opening date in 14 months', 'Scope: 12 storeys, commercial', 'Departments: Procurement, Engineering, Construction, HSE, Finance'],
      roles: [
        { name: 'Procurement Manager', initial: 'P', update: 'Our structural steel comes from one overseas supplier. I have no confirmed shipping date yet, and the frame can’t start without it.' },
        { name: 'HSE Manager', initial: 'H', update: 'Cladding goes up at height next month. Controls are in place, but a fall would be catastrophic.' },
        { name: 'Engineering Manager', initial: 'E', update: 'We found a clash between the ducts and the beams on site. The drawings missed it — we need a decision.' },
        { name: 'Finance Manager', initial: 'F', update: 'Foundation costs are trending 12% over budget with 40% still to pour. Our reserve is 8%.' }
      ]
    }
  };
})(window.RM);
