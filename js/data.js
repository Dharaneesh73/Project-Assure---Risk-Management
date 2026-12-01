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
          { id: 'a1', title: 'Risk Management Planning', status: 'outline', minutes: 8, icon: I.clipboard, summary: 'Decide the rules of the game before you start.', preview: 'Set the approach (how often you review, which tools, who does what), agree shared words and ratings, right-size the effort, and capture appetite. A valid plan is accepted by stakeholders, free of bias, and worth more than it costs.', source: 'Guide ch. 4, step 1' },
          { id: 'a2', title: 'Qualitative Risk Analysis', status: 'outline', minutes: 8, icon: I.grid, summary: 'A fast first pass that points your attention.', preview: 'Rank risks quickly by likelihood and impact using the probability-and-impact matrix and affinity diagrams; check data quality before you rely on it.', source: 'Guide ch. 4, step 3 & Toolbox' },
          { id: 'a3', title: 'Quantitative Risk Analysis', status: 'outline', minutes: 10, icon: I.chart, summary: 'Put defensible numbers on the big risks.', preview: 'Expected value (chance × impact), decision trees and Monte Carlo simulation turn gut feel into figures. Monte Carlo shows the range of outcomes (e.g. P50/P80/P90), so contingency is set at a confidence level, not a flat percentage. Use it when the cost of being wrong justifies it.', source: 'Guide ch. 4, step 4 & Toolbox' },
          { id: 'a4', title: 'Risk Treatment Planning', status: 'outline', minutes: 8, icon: I.shield, summary: 'Choose and defend the right response.', preview: 'Contingency planning, scenario analysis, multi-criteria analysis and force-field analysis help you pick clearly when several responses compete.', source: 'Guide Toolbox' },
          { id: 'a5', title: 'Risk Reporting', status: 'outline', minutes: 7, icon: I.file, summary: 'Short, decision-led reports: top risks, trend, response status.', preview: 'Report against trend, not just status — written for boards, lenders and bid committees so they can act.', source: 'Guide ch. 5–7' },
          { id: 'a6', title: 'Risk Governance', status: 'outline', minutes: 8, icon: I.scale, summary: 'Controls that prove the method is really working.', preview: 'Controls are simple checks: are we doing what we said, and is it adequate? Portfolio, program and project controls keep each level on track.', source: 'Guide ch. 5–7, Appendices' },
          { id: 'a7', title: 'Risk Documentation', status: 'outline', minutes: 7, icon: I.docs, summary: 'The records that make risk management repeatable.', preview: 'Risk registers, breakdown structures, assessment matrices, treatment plans and review minutes — the documents that carry the method. Explore them in the Documentation Centre.', source: 'Guide Toolbox & Documentation Centre' }
        ]
      },

      // ---- Level 4 (outline; unlocks after L3) ----
      {
        id: 4, name: 'Professional', tag: 'Organisational simulation', icon: I.building, prereq: 3,
        blurb: 'Risk across a whole organisation — departments, roles, workshops, escalation and a full simulation.',
        lessons: [
          { id: 'p1', title: 'Organisational Risk Management', status: 'outline', minutes: 9, icon: I.building, summary: 'One shared method, tailored at every level.', preview: 'Enterprise risk management adds up every risk so leaders see the company’s true position: strategy cascades down, risks escalate up, effort scales to fit, and the company stays close to the risk it chose to take.', source: 'Guide ch. 3 & Appendix X7' },
          { id: 'p2', title: 'Departmental Risk Management', status: 'outline', minutes: 8, icon: I.users, summary: 'Each department contributes its own expertise.', preview: 'Finance, Procurement, Engineering, Construction, HSE and Quality each see different risks. Risk is handled where it fits best and passed up when it grows beyond that reach.', source: 'Guide ch. 3 & 7' },
          { id: 'p3', title: 'Risk Workshops', status: 'outline', minutes: 8, icon: I.users, summary: 'Facilitated sessions that draw out threats and opportunities.', preview: 'Structured sessions with owner, designer and contractor capture risks against a defined scope, programme and contract — the people closest to the work surface what one mind would miss.', source: 'PA practice & Guide Toolbox' },
          { id: 'p4', title: 'Project Risk Management', status: 'outline', minutes: 9, icon: I.target, summary: 'Protect scope, schedule and cost on the ground.', preview: 'At the sharp end every risk is judged by which of scope, schedule or cost it threatens. Handle what you can fund and control; escalate what you cannot — escalation is not failure.', source: 'Guide ch. 7' },
          { id: 'p5', title: 'Management Reporting', status: 'outline', minutes: 7, icon: I.chart, summary: 'Give leaders a clear, shared view of exposure.', preview: 'Every High and Critical risk has an owner, a response and a cost; each percentile binds to an action. The gap between P50 and P80 is held and reported like money.', source: 'PA practice & Guide ch. 5–7' },
          { id: 'p6', title: 'Escalation and Governance', status: 'outline', minutes: 7, icon: I.flag, summary: 'Send a risk to whoever can actually resolve it.', preview: 'Thresholds set clear lines; above the ceiling a risk must go up a level. The same risk can climb enterprise → portfolio → program → project as its reach grows.', source: 'Guide ch. 2 & 3' },
          { id: 'p7', title: 'Professional Risk Management Simulation', status: 'outline', minutes: 15, icon: I.sim, summary: 'Run risk management for a full organisation — the capstone.', preview: 'Interact with roles, receive departmental updates, request information and make decisions with consequences. A beginner version is available now in the Simulation Centre; the full organisational simulation is the capstone of this release track.', source: 'Simulation Centre' }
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
