/* ============================================================
   Simulation Centre — 10 interactive Risk Management scenarios.
   Each scenario is pure data; js/views.js (V.simRun) renders the
   uniform 7-stage flow and the end-of-simulation evaluation.

   Stage flow (depth scales with level):
     1 investigate — ask stakeholders, information is revealed on request
     2 identify    — separate genuine risks from issues / non-risks
     3 assess      — score each key risk on the PA 5x5 matrix
     4 prioritise  — rank the key risks
     5 own         — assign an owner to each key risk
     6 respond     — choose a response strategy + action for the top risk
     7 document    — write the register entry (cause -> event -> effect)
     + evaluation  — honest, decision-based scoring across 7 categories

   Scenario schema:
     { id, num, title, dept, level, icon, blurb, context, facts[],
       stakeholders:[{id,name,initial,role}],
       questions:[{id,toId,q,reveal,key}],          // investigate
       candidates:[{id,text,isRisk,note}],           // identify
       risks:[{ id, statement, L, I, scoreWhy, owner, ownerWhy,
                response, action, actions:[{text,correct}], responseWhy,
                priority }],                          // assess/prioritise/own/respond
       docOptions:[{text,correct}], docWhy,           // document
       professional:[...],                            // expert approach
       recommend:{ lessons:[{id,title}], next, tips:[] } }
   ============================================================ */
window.RM = window.RM || {};
(function (RM) {
  var I = RM.icons;

  RM.data.simulations = [

    /* ====================== 1 · BEGINNER ====================== */
    {
      id: 'sim-supply', num: 1, title: 'Material Supply Delay', dept: 'Procurement', level: 'Beginner',
      icon: I.truck || I.building,
      blurb: 'A single overseas supplier holds up your critical material. Find the risk before it finds you.',
      context: 'You are the Risk Coordinator on a mid-size fit-out project. The structural steel that the frame depends on is sourced from one overseas supplier, and the frame cannot start without it. The team is comfortable — "the supplier has never let us down." Your job is to look past that comfort and coordinate the risk properly.',
      facts: ['Project: commercial fit-out', 'Critical material: structural steel', 'Supplier: single, overseas', 'Frame start: 6 weeks away', 'Schedule reserve: 1 week'],
      stakeholders: [
        { id: 'proc', name: 'Procurement Manager', initial: 'P', role: 'Procurement' },
        { id: 'plan', name: 'Planning Lead', initial: 'S', role: 'Planning' },
        { id: 'site', name: 'Site Manager', initial: 'C', role: 'Construction' }
      ],
      questions: [
        { id: 'q1', toId: 'proc', q: 'Is the steel shipping date confirmed?', reveal: 'No confirmed shipping date yet. The order is placed, but the supplier has not committed to a vessel. Lead time is "normally 8–10 weeks" — which already overruns our 6-week window.', key: true },
        { id: 'q2', toId: 'proc', q: 'Is there an alternative supplier?', reveal: 'One regional fabricator could supply at ~12% higher cost, but they would need 2 weeks to be qualified and quoted. We have never used them.', key: true },
        { id: 'q3', toId: 'plan', q: 'Is the frame really on the critical path?', reveal: 'Yes — frame erection is on the critical path. Every day the steel is late is a day the handover slips, and we hold only one week of float.', key: true },
        { id: 'q4', toId: 'site', q: 'Can any other work start first?', reveal: 'Some groundworks and services can be brought forward to protect the programme, but they do not remove the steel dependency.', key: false }
      ],
      candidates: [
        { id: 'c1', text: 'The single overseas steel supplier may deliver late, delaying frame erection on the critical path.', isRisk: true, note: 'A genuine risk: an uncertain future event (late delivery) with a clear effect on schedule. Single-source + critical path makes it serious.' },
        { id: 'c2', text: 'The regional fabricator would cost about 12% more than the original supplier.', isRisk: false, note: 'Not a risk — it is a known, certain cost of a mitigation option. Costs that are certain are facts to weigh, not risks to manage.' },
        { id: 'c3', text: 'If the steel is late and no fallback exists, the project could miss its handover date.', isRisk: true, note: 'A genuine risk: the knock-on schedule risk from the dependency, worth tracking in its own right.' },
        { id: 'c4', text: 'The team feels confident because the supplier has performed well before.', isRisk: false, note: 'Not a risk — it is an assumption (and a bias). Past performance is not a control. Name it so it does not hide a real risk.' }
      ],
      risks: [
        {
          id: 'r1', statement: 'Because steel comes from a single overseas supplier with no confirmed shipping date, the frame may start late, delaying handover beyond the one-week float.',
          L: 4, I: 5, scoreWhy: 'Likelihood is high (4): no confirmed vessel and lead time already exceeds the window. Impact is severe (5): it hits the critical path with only one week of float, so it threatens the handover date. Score 20 — Critical.',
          owner: 'proc', ownerWhy: 'Procurement owns the supplier relationship and the levers (expedite, second source), so the risk sits with the Procurement Manager — with a trigger date agreed with Planning.',
          response: 'reduce', responseWhy: 'Reduce is right: qualify a second supplier and expedite the first to cut both the chance and the impact. Pure acceptance leaves a critical, critical-path risk exposed; avoidance (redesign out the steel) is not feasible here.',
          actions: [
            { text: 'Qualify the regional fabricator now as a fallback and expedite/confirm the original shipment, with a go/no-go trigger date.', correct: true },
            { text: 'Wait two more weeks for the supplier to confirm, then decide.', correct: false },
            { text: 'Accept the risk and hold the one-week float as the only buffer.', correct: false }
          ],
          priority: 1
        },
        {
          id: 'r2', statement: 'If the steel is late and no fallback is qualified in time, the handover date could be missed, triggering client penalties.',
          L: 3, I: 5, scoreWhy: 'Likelihood moderate (3): this only lands if the first risk occurs AND no fallback is ready. Impact severe (5): a missed handover carries penalty and reputational cost. Score 15 — High.',
          owner: 'plan', ownerWhy: 'This is the schedule/handover consequence, so the Planning Lead owns it — tracking float, the critical path and the recovery plan.',
          response: 'reduce', responseWhy: 'Reduce by protecting the programme: bring forward independent work and keep a recovery plan ready. Transfer (penalty-back-to-supplier clause) can share the cost but does not recover the date.',
          actions: [
            { text: 'Bring forward groundworks/services to protect float and keep a schedule-recovery plan ready.', correct: true },
            { text: 'Do nothing until the steel actually slips.', correct: false },
            { text: 'Escalate the whole project to the sponsor immediately.', correct: false }
          ],
          priority: 2
        }
      ],
      docOptions: [
        { text: 'Single overseas steel supplier (cause) may deliver late with no confirmed shipping date (event), delaying critical-path frame erection and threatening handover (effect). Owner: Procurement. Response: Reduce — qualify a second source + expedite.', correct: true },
        { text: 'Steel might be late. Procurement to sort it out.', correct: false },
        { text: 'The supplier has always delivered on time, so no action is needed.', correct: false }
      ],
      docWhy: 'A good register entry names the cause, the uncertain event and the effect, plus an owner and a response. "Steel might be late" has no cause, no effect, no owner — it cannot be managed or tracked.',
      professional: [
        'Challenge the comfort first: "never let us down" is an assumption, not a control — surface it before it hides the risk.',
        'Investigate the dependency: confirm the shipping date, the true lead time, the float, and whether a second source exists — gather facts before scoring.',
        'Assess on the 5x5 honestly: single-source + critical path + no float = Critical, not "we\'ll be fine".',
        'Act early while it is cheap: qualify a second supplier and expedite the first now, with a trigger date — not after the slip.',
        'Assign a clear owner (Procurement) and document it as a proper register entry so it is tracked, not remembered.'
      ],
      recommend: {
        lessons: [{ id: 'b2', title: 'What is Risk?' }, { id: 'b3', title: 'Why Risk Management Matters' }],
        next: 'sim-budget',
        tips: ['Always ask whether a dependency is single-source and on the critical path — that pair turns a small risk into a Critical one.']
      }
    },

    /* ====================== 2 · BEGINNER ====================== */
    {
      id: 'sim-budget', num: 2, title: 'Budget Overrun', dept: 'Finance', level: 'Beginner',
      icon: I.chart,
      blurb: 'Early costs are trending over a thin reserve. Act while a third of the spend is still uncommitted.',
      context: 'You are the Risk Coordinator on a fixed-budget build. Foundation and early works are trending over budget and the contingency reserve is thin. About a third of the total spend is still uncommitted, so there is room to act — but only if you move now, before the money is locked in.',
      facts: ['Budget: fixed', 'Contingency reserve: 8%', 'Early works: trending 12% over', 'Uncommitted spend: ~30%', 'Stage: 40% still to pour'],
      stakeholders: [
        { id: 'fin', name: 'Finance Manager', initial: 'F', role: 'Finance' },
        { id: 'proc', name: 'Procurement Manager', initial: 'P', role: 'Procurement' },
        { id: 'pm', name: 'Project Manager', initial: 'M', role: 'Project' }
      ],
      questions: [
        { id: 'q1', toId: 'fin', q: 'How far over budget are we trending?', reveal: 'Foundations are 12% over with 40% still to pour. Our contingency reserve is only 8% — if the trend holds, we run out before completion.', key: true },
        { id: 'q2', toId: 'fin', q: 'What is driving the overrun?', reveal: 'Mostly rework from ground conditions worse than the survey assumed, plus a recent steel price rise. The ground rework has already happened.', key: true },
        { id: 'q3', toId: 'proc', q: 'Is any of the spend still uncommitted?', reveal: 'Yes — about 30% is still uncommitted. There is real room to value-engineer or re-scope if we act before placing those orders.', key: true },
        { id: 'q4', toId: 'pm', q: 'Can we change scope to save money?', reveal: 'Some finishes could be value-engineered, but the client signed off the spec, so any change needs their approval first.', key: false }
      ],
      candidates: [
        { id: 'c1', text: 'The cost trend (12% over, 8% reserve) could exhaust the contingency before completion.', isRisk: true, note: 'A genuine risk: an uncertain future event (reserve exhausted) with a clear cost effect. The trend is the early warning.' },
        { id: 'c2', text: 'Ground conditions turned out worse than the survey assumed, causing rework already done.', isRisk: false, note: 'Not a risk — it has already happened, so it is an issue to manage and pay for, not an uncertain future event.' },
        { id: 'c3', text: 'A further steel price rise could push committed costs even higher.', isRisk: true, note: 'A genuine risk: a future, uncertain market movement with a direct cost impact that can still be controlled by committing early.' },
        { id: 'c4', text: 'The client has signed off the current specification.', isRisk: false, note: 'Not a risk — it is a fact and a constraint. It shapes your options (changes need approval) but carries no uncertainty of its own.' }
      ],
      risks: [
        {
          id: 'r1', statement: 'Because early costs trend 12% over with only an 8% reserve, the project may exhaust its contingency and overrun the fixed budget.',
          L: 4, I: 4, scoreWhy: 'Likelihood high (4): the trend is established with 40% still to pour. Impact major (4): it threatens the fixed budget but is not life-or-project-ending on its own. Score 16 — High.',
          owner: 'fin', ownerWhy: 'Finance owns the forecast, the reserve and the escalation thresholds, so the Finance Manager carries this risk with a clear trigger point.',
          response: 'reduce', responseWhy: 'Reduce is right: re-forecast to completion and value-engineer the uncommitted scope (with client approval) to pull the trend back inside the reserve. Cutting the reserve to balance the books only hides the risk.',
          actions: [
            { text: 'Re-forecast to completion, value-engineer uncommitted scope with client approval, and set a cost threshold that triggers escalation.', correct: true },
            { text: 'Wait until the reserve is gone, then ask the sponsor for more budget.', correct: false },
            { text: 'Cut the contingency reserve so the numbers balance on paper.', correct: false }
          ],
          priority: 1
        },
        {
          id: 'r2', statement: 'If steel prices rise again before the order is committed, the remaining spend could exceed the re-forecast.',
          L: 3, I: 3, scoreWhy: 'Likelihood moderate (3): prices are volatile but a further rise is not certain. Impact moderate (3): steel is a meaningful but not dominant share of remaining cost. Score 9 — Moderate.',
          owner: 'proc', ownerWhy: 'Procurement controls when and how the order is placed, so the Procurement Manager owns the price exposure.',
          response: 'transfer', responseWhy: 'Transfer fits: lock the price with a fixed-price purchase order (or a hedge) so the market movement sits with the supplier, not the project. Delaying the order to bet on a price fall adds risk.',
          actions: [
            { text: 'Lock the steel price now with a fixed-price purchase order so the exposure transfers to the supplier.', correct: true },
            { text: 'Assume prices will fall and delay the order.', correct: false },
            { text: 'Ignore it — steel is only part of the spend.', correct: false }
          ],
          priority: 2
        }
      ],
      docOptions: [
        { text: 'Rising early-works costs over a thin 8% reserve (cause) may exhaust the contingency before completion (event), overrunning the fixed budget (effect). Owner: Finance. Response: Reduce — re-forecast + value-engineer uncommitted scope.', correct: true },
        { text: 'We might go over budget. Keep an eye on it.', correct: false },
        { text: 'Costs are a bit high but the reserve will probably cover it.', correct: false }
      ],
      docWhy: 'A usable entry names the cause, the uncertain event, the effect, an owner and a response. "Keep an eye on it" sets no owner, no trigger and no action, so nothing actually happens.',
      professional: [
        'Separate the issue from the risk: the ground-condition rework has already happened (an issue to fund); the uncertain future is whether the trend exhausts the reserve.',
        'Re-forecast to completion on facts, not hope — a cost trend is a forecast tool, not just today’s number.',
        'Act while spend is uncommitted: ~30% is still open, so value-engineering now is far cheaper than finding money later.',
        'Set an escalation threshold: agree the point at which the sponsor must be told, before you reach it.',
        'Transfer what the market controls: fix the steel price so a price rise is the supplier’s problem, not yours.'
      ],
      recommend: {
        lessons: [{ id: 'b4', title: 'Risk vs Issue vs Uncertainty' }, { id: 'b3', title: 'Why Risk Management Matters' }],
        next: 'sim-schedule',
        tips: ['Distinguish issues (already happened) from risks (uncertain future) — you fund issues and manage risks, and confusing them wastes both.']
      }
    },

    /* ====================== 3 · BEGINNER ====================== */
    {
      id: 'sim-schedule', num: 3, title: 'Schedule Delay', dept: 'Planning', level: 'Beginner',
      icon: I.clipboard,
      blurb: 'A zero-float approval gate is slipping. Protect the critical path before the slip becomes a miss.',
      context: 'You coordinate risk on a build with a hard opening date. A design-approval gate sits on the critical path with no float, and it is already trending late. The team assumes it will "catch up". Your job is to protect the programme before the slip reaches the handover date.',
      facts: ['Hard opening date', 'Total float: 2 weeks (after the frame)', 'Approval gate float: zero', 'Approval: trending 7 weeks vs 4 planned', 'Critical path: through the gate'],
      stakeholders: [
        { id: 'plan', name: 'Planning Lead', initial: 'S', role: 'Planning' },
        { id: 'des', name: 'Design Lead', initial: 'D', role: 'Design' },
        { id: 'site', name: 'Site Manager', initial: 'C', role: 'Construction' }
      ],
      questions: [
        { id: 'q1', toId: 'plan', q: 'Where is the float in the programme?', reveal: 'We hold about 2 weeks of total float, mostly after the frame. The design-approval gate itself has zero float — any slip there moves the end date one-for-one.', key: true },
        { id: 'q2', toId: 'des', q: 'Is the design approval on track?', reveal: 'No. We assumed the authority would take 4 weeks; it is trending to 7. That is 3 weeks on a gate with no float.', key: true },
        { id: 'q3', toId: 'site', q: 'Can we re-sequence to absorb delay?', reveal: 'Some fit-out can run in parallel once the frame is up, which protects a little time — but nothing removes the approval dependency itself.', key: true },
        { id: 'q4', toId: 'plan', q: 'Is weather a factor this season?', reveal: 'Only minor — the season is mild. Weather is not a real driver on this programme.', key: false }
      ],
      candidates: [
        { id: 'c1', text: 'The design-approval gate (trending 7 weeks vs 4) sits on the critical path with zero float.', isRisk: true, note: 'A genuine risk: an uncertain duration on a zero-float gate that maps straight onto the end date.' },
        { id: 'c2', text: 'The programme holds about 2 weeks of total float after the frame.', isRisk: false, note: 'Not a risk — float is a buffer (a fact about the plan). It helps you absorb risk; it is not itself an uncertain event.' },
        { id: 'c3', text: 'If approval slips further, downstream trades could stack up and inflate cost.', isRisk: true, note: 'A genuine risk: the uncertain knock-on of the delay onto resources and cost, worth tracking in its own right.' },
        { id: 'c4', text: 'Some fit-out can run in parallel with the frame.', isRisk: false, note: 'Not a risk — it is a mitigation option / opportunity, not an uncertain event that threatens the project.' }
      ],
      risks: [
        {
          id: 'r1', statement: 'Because the design-approval gate is trending 3 weeks late with zero float, the critical path may slip and push out the handover date.',
          L: 4, I: 5, scoreWhy: 'Likelihood high (4): already trending late with the cause outside your direct control. Impact severe (5): zero float means the slip moves the hard opening date one-for-one. Score 20 — Critical.',
          owner: 'plan', ownerWhy: 'The Planning Lead owns the critical path, the float and the recovery plan, so the schedule risk sits with them.',
          response: 'reduce', responseWhy: 'Reduce by acting on the cause and the effect: submit a complete pack, escalate to speed the authority, and build a re-sequencing recovery plan. Starting construction without approval (a false "avoid") trades a schedule risk for a compliance one.',
          actions: [
            { text: 'Submit a complete approval pack, escalate via the sponsor to speed the authority, and prepare a re-sequencing recovery plan.', correct: true },
            { text: 'Wait for the authority and trust the programme to catch up.', correct: false },
            { text: 'Start construction without the approval to save time.', correct: false }
          ],
          priority: 1
        },
        {
          id: 'r2', statement: 'If approval slips and trades stack up, labour and preliminary costs could rise as the programme compresses.',
          L: 3, I: 3, scoreWhy: 'Likelihood moderate (3): depends on how far the gate slips. Impact moderate (3): a cost pressure, not a project-stopper. Score 9 — Moderate.',
          owner: 'site', ownerWhy: 'The Site Manager controls resourcing and sequencing on the ground, so the stacking-trades cost risk is theirs.',
          response: 'reduce', responseWhy: 'Reduce by levelling resources and pre-booking trades against the recovery schedule, so compression does not force expensive last-minute overtime.',
          actions: [
            { text: 'Level the resource plan and pre-book trades against the recovery schedule.', correct: true },
            { text: 'Add overtime blindly once the delay bites.', correct: false },
            { text: 'Do nothing until trades actually clash on site.', correct: false }
          ],
          priority: 2
        }
      ],
      docOptions: [
        { text: 'A zero-float design-approval gate (cause) is trending 3 weeks late (event), slipping the critical path and the handover date (effect). Owner: Planning. Response: Reduce — complete submission + escalate + recovery plan.', correct: true },
        { text: 'Approval is slow. Hopefully it speeds up.', correct: false },
        { text: 'There is some float, so we should be fine.', correct: false }
      ],
      docWhy: 'The entry must tie the cause (a zero-float gate) to the effect (the end date) with an owner and a response. "Hopefully it speeds up" is a wish, not a managed risk.',
      professional: [
        'Find the zero-float path first: a risk on a gate with no float moves the end date one-for-one, so it dominates everything else.',
        'Attack cause and effect together: speed the authority (cause) and build a recovery sequence (effect) rather than choosing one.',
        'Never trade a schedule risk for a compliance risk — building ahead of approval can cost far more than the delay.',
        'Escalate early with a decision, not a complaint: tell the sponsor what you need and by when.',
        'Protect the buffer deliberately: use the 2 weeks of float as a managed reserve, not an accident.'
      ],
      recommend: {
        lessons: [{ id: 'b7', title: 'The Basic Risk Management Process' }, { id: 'b4', title: 'Risk vs Issue vs Uncertainty' }],
        next: 'sim-safety',
        tips: ['A risk on a zero-float activity is almost always your top priority — float is what turns a threat into something you can absorb.']
      }
    },

    /* ====================== 4 · BEGINNER ====================== */
    {
      id: 'sim-safety', num: 4, title: 'Workplace Safety', dept: 'HSE', level: 'Beginner',
      icon: I.shield,
      blurb: 'Work at height starts next month. Here, impact dominates — and a safer method is on the table.',
      context: 'You coordinate risk on an active site. Cladding goes up at height next month — the highest-consequence activity in the whole programme. Controls are speced but not fully signed off, and a safer access method exists at extra cost. Your job is to manage a risk where the impact, not the likelihood, is what matters most.',
      facts: ['Activity: cladding at height', 'Timing: next month', 'Consequence of a fall: potentially fatal', 'Controls: speced, not yet signed off', 'Option: mast-climber (extra cost, 1-week lead)'],
      stakeholders: [
        { id: 'hse', name: 'HSE Manager', initial: 'H', role: 'Health & Safety' },
        { id: 'site', name: 'Site Manager', initial: 'C', role: 'Construction' },
        { id: 'proc', name: 'Procurement Manager', initial: 'P', role: 'Procurement' }
      ],
      questions: [
        { id: 'q1', toId: 'hse', q: 'What is the main safety exposure next month?', reveal: 'Cladding at height. Controls exist, but a fall is potentially fatal — it is the highest-consequence hazard on the site, even if the chance is low.', key: true },
        { id: 'q2', toId: 'hse', q: 'Are the controls in place and checked?', reveal: 'Edge protection and harness points are speced, but the inspection regime and the training sign-off are not yet confirmed. Until they are, the "controls" exist only on paper.', key: true },
        { id: 'q3', toId: 'site', q: 'Could a different method reduce the risk at source?', reveal: 'A mast-climbing platform would cut the working-at-height exposure substantially — at extra cost and about a week’s lead time.', key: true },
        { id: 'q4', toId: 'proc', q: 'Is the PPE in stock?', reveal: 'PPE is in stock and is not the constraint here.', key: false }
      ],
      candidates: [
        { id: 'c1', text: 'A worker could fall from height during cladding, risking fatal injury.', isRisk: true, note: 'A genuine risk: an uncertain future event whose impact is catastrophic. In safety, a low chance never cancels a severe impact.' },
        { id: 'c2', text: 'The inspection regime and training sign-off are not yet confirmed.', isRisk: true, note: 'A genuine risk: it is uncertain whether the controls will actually be in place before work starts — a control gap is a real risk.' },
        { id: 'c3', text: 'PPE is currently in stock.', isRisk: false, note: 'Not a risk — it is a fact and, if anything, a control in place. No uncertainty, no threat.' },
        { id: 'c4', text: 'A mast-climbing platform could cut working-at-height exposure.', isRisk: false, note: 'Not a risk — it is a mitigation option (a way to reduce a risk), not a threat in itself.' }
      ],
      risks: [
        {
          id: 'r1', statement: 'Because cladding is installed at height next month, a worker could fall, causing fatal injury and a project stoppage.',
          L: 3, I: 5, scoreWhy: 'Likelihood moderate (3): credible even with controls. Impact severe (5): a fall from height can be fatal. In safety the severe impact sets the band — Score 15, High, and treated as a top priority regardless.',
          owner: 'hse', ownerWhy: 'The HSE Manager owns the safe system of work, the controls and the inspection regime, so the fall risk is theirs.',
          response: 'reduce', responseWhy: 'Reduce at source: confirm edge protection, enforce inspection/training sign-off, and evaluate the mast-climber to remove exposure. "Falls are rare" (accept) is never an acceptable response to a fatal-consequence hazard.',
          actions: [
            { text: 'Confirm edge protection, enforce the inspection and training sign-off, and evaluate the mast-climber to cut exposure at source.', correct: true },
            { text: 'Rely on harnesses alone and proceed on schedule.', correct: false },
            { text: 'Accept the risk because falls are statistically rare.', correct: false }
          ],
          priority: 1
        },
        {
          id: 'r2', statement: 'If the inspection regime and training are not signed off before work starts, the planned protections may not actually be in place when needed.',
          L: 3, I: 5, scoreWhy: 'Likelihood moderate (3): sign-off is unconfirmed and time is short. Impact severe (5): without real controls the fall risk is uncontrolled. Score 15 — High.',
          owner: 'site', ownerWhy: 'The Site Manager controls who starts work and when, so enforcing the hold-point sits with them, supported by HSE.',
          response: 'reduce', responseWhy: 'Reduce by making a signed-off checklist a hard hold-point: no work at height until controls and training are verified. Starting work "and finishing sign-off later" defeats the control.',
          actions: [
            { text: 'Make a signed-off inspection and training checklist a hold-point before any work at height begins.', correct: true },
            { text: 'Start work and complete the sign-off during the first week.', correct: false },
            { text: 'Delegate sign-off informally and trust it is handled.', correct: false }
          ],
          priority: 2
        }
      ],
      docOptions: [
        { text: 'Cladding at height (cause) creates a fall hazard that could be fatal (event), causing injury and a project stop (effect). Owner: HSE. Response: Reduce — confirm controls + enforce training sign-off + assess mast-climber.', correct: true },
        { text: 'Working at height is dangerous. Be careful.', correct: false },
        { text: 'We have harnesses, so safety is covered.', correct: false }
      ],
      docWhy: 'A safety entry still needs cause, event, effect, owner and response — and a verifiable control. "Be careful" cannot be inspected, assigned or tracked.',
      professional: [
        'Let impact lead on safety: a low-probability, fatal-consequence hazard is a top priority, full stop — never averaged away.',
        'Treat a control gap as a risk: controls that exist only on paper are not controls until they are signed off.',
        'Prefer elimination at source: a mast-climber that removes working-at-height beats adding more PPE on top.',
        'Use hold-points: make verified controls a precondition to starting, not a task to finish afterwards.',
        'Never "accept" a fatal hazard: acceptance is for small risks with a held reserve, not for life safety.'
      ],
      recommend: {
        lessons: [{ id: 'b5', title: 'Threats and Opportunities' }, { id: 'b6', title: 'Types of Risks' }],
        next: 'sim-engchange',
        tips: ['Score safety risks by consequence first — a rare event with a fatal impact still demands the strongest response.']
      }
    },

    /* ====================== 5 · INTERMEDIATE ====================== */
    {
      id: 'sim-engchange', num: 5, title: 'Engineering Change', dept: 'Engineering', level: 'Intermediate',
      icon: I.grid,
      blurb: 'A design clash forces a change that touches the fire strategy. Manage the ripple, not just the clash.',
      context: 'A clash between HVAC ducts and structural beams has been found on site on two floors — the drawings missed it. Rerouting the ducts needs a redesign that touches the fire strategy, so the authority may have to re-review. You must manage the ripple of the change across design, programme and cost, not just the clash itself.',
      facts: ['Clash: ducts vs beams, 2 floors', 'Fix: reroute ducts (redesign)', 'Touches: fire strategy → re-approval', 'Redesign estimate: ~2 weeks', 'Cost exposure: ~3% of budget'],
      stakeholders: [
        { id: 'eng', name: 'Engineering Manager', initial: 'E', role: 'Engineering' },
        { id: 'des', name: 'Design Lead', initial: 'D', role: 'Design' },
        { id: 'fin', name: 'Finance Manager', initial: 'F', role: 'Finance' },
        { id: 'site', name: 'Site Manager', initial: 'C', role: 'Construction' }
      ],
      questions: [
        { id: 'q1', toId: 'eng', q: 'What exactly is the clash and the fix?', reveal: 'HVAC ducts clash with structural beams on two floors. We cannot notch the beams, so the ducts must be rerouted — and that reroute is a redesign, not a site tweak.', key: true },
        { id: 'q2', toId: 'des', q: 'How long to redesign and re-approve?', reveal: 'The reroute design is about 2 weeks. But it touches the fire strategy, so the authority may need to re-review — that adds uncertain time on top.', key: true },
        { id: 'q3', toId: 'fin', q: 'What is the cost exposure of the change?', reveal: 'Rework plus redesign is roughly 3% of budget. If it delays the clash floors, idle labour and prelims add more on top.', key: true },
        { id: 'q4', toId: 'site', q: 'Can work continue elsewhere meanwhile?', reveal: 'Yes — other floors can progress. Only the two clash floors have to pause.', key: false },
        { id: 'q5', toId: 'eng', q: 'Whose error was the clash?', reveal: 'A design-coordination gap — shared responsibility. A claim is possible but slow, and it will not recover the time.', key: false }
      ],
      candidates: [
        { id: 'c1', text: 'Rerouting the ducts may need re-approval that touches the fire strategy, risking a programme delay.', isRisk: true, note: 'A genuine risk: the re-approval duration is uncertain and sits between you and the clash floors restarting.' },
        { id: 'c2', text: 'The duct–beam clash exists on the drawings and was found on site.', isRisk: false, note: 'Not a risk — it has already happened. It is an issue to resolve; the uncertainty is in the consequences, not the clash itself.' },
        { id: 'c3', text: 'The redesign could exceed its 2-week estimate if the authority demands a fire-strategy review.', isRisk: true, note: 'A genuine risk: an uncertain overrun of the redesign that compounds the delay.' },
        { id: 'c4', text: 'Rework and redesign are estimated at about 3% of budget.', isRisk: false, note: 'Not a risk — a known estimate. The uncertain part (further cost from delay) is captured as its own risk.' },
        { id: 'c5', text: 'Pausing the two clash floors could idle labour and inflate preliminary costs.', isRisk: true, note: 'A genuine risk: an uncertain cost impact from the pause, worth tracking and mitigating by re-sequencing.' }
      ],
      risks: [
        {
          id: 'r1', statement: 'Because the duct reroute touches the fire strategy, re-approval may take longer than planned, delaying the clash floors on the critical path.',
          L: 4, I: 4, scoreWhy: 'Likelihood high (4): fire-strategy changes routinely trigger re-review. Impact major (4): it holds two floors on the critical path. Score 16 — High.',
          owner: 'eng', ownerWhy: 'Engineering owns the change and the interface with the authority, so the Engineering Manager carries the re-approval risk.',
          response: 'reduce', responseWhy: 'Reduce by fast-tracking a complete submission, pre-engaging the authority on the fire-strategy impact, and re-planning the clash floors. Notching the beams to dodge redesign is an unsafe false "avoid".',
          actions: [
            { text: 'Fast-track a complete redesign submission, pre-engage the authority on the fire-strategy impact, and re-plan the clash floors.', correct: true },
            { text: 'Notch the beams to avoid the redesign and keep moving.', correct: false },
            { text: 'Wait for the authority with no re-plan in place.', correct: false }
          ],
          priority: 1
        },
        {
          id: 'r2', statement: 'The redesign could exceed its 2-week estimate, compounding the delay to the clash floors.',
          L: 3, I: 4, scoreWhy: 'Likelihood moderate (3): estimates for coordination-driven redesigns often slip. Impact major (4): it stacks onto the approval delay on the critical path. Score 12 — High.',
          owner: 'des', ownerWhy: 'The Design Lead owns the redesign effort and timeline, so this risk is theirs to manage.',
          response: 'reduce', responseWhy: 'Reduce by setting a firm design deadline with daily check-ins and a fallback option ready, so a slip is caught early rather than discovered at the gate.',
          actions: [
            { text: 'Set a design deadline with daily check-ins and a fallback option ready.', correct: true },
            { text: 'Give the designer open-ended time to get it right.', correct: false },
            { text: 'Approve an unreviewed quick fix to save time.', correct: false }
          ],
          priority: 2
        },
        {
          id: 'r3', statement: 'If the clash floors pause, idle labour and preliminaries could raise cost beyond the change estimate.',
          L: 3, I: 3, scoreWhy: 'Likelihood moderate (3): some idle time is likely but can be managed. Impact moderate (3): a cost pressure, not a project-stopper. Score 9 — Moderate.',
          owner: 'fin', ownerWhy: 'Finance owns the cost forecast and the change budget, so the prelim-cost risk sits with the Finance Manager.',
          response: 'reduce', responseWhy: 'Reduce by re-sequencing crews to the other floors and sizing a cost allowance for the pause, so idle time is minimised and funded.',
          actions: [
            { text: 'Re-sequence crews to other floors and size a cost allowance for the pause.', correct: true },
            { text: 'Keep the crews idle on standby until the clash floors restart.', correct: false },
            { text: 'Ignore prelim creep and absorb it later.', correct: false }
          ],
          priority: 3
        }
      ],
      docOptions: [
        { text: 'A duct–beam redesign touching the fire strategy (cause) may trigger a longer re-approval (event), delaying the clash floors on the critical path (effect). Owner: Engineering. Response: Reduce — complete submission + pre-engage authority + re-plan.', correct: true },
        { text: 'There is a design clash. Engineering will fix it.', correct: false },
        { text: 'A clash happened but other floors can carry on, so it is fine.', correct: false }
      ],
      docWhy: 'The entry must capture the uncertain consequence (re-approval delay), not just the clash. "Engineering will fix it" names no event, no effect and no response.',
      professional: [
        'Manage the change, not just the clash: the clash is an issue; the risk is the re-approval and redesign ripple.',
        'Pre-engage the regulator on fire-strategy impacts — surprises at the gate cost the most time.',
        'Run a change-control mindset: assess programme and cost impact before committing to the fix.',
        'Keep crews productive: re-sequence to unaffected floors so a design pause does not become a site pause.',
        'Protect safety over speed: never "notch the beams" to avoid redesign — a schedule saving that creates a structural risk is no saving.'
      ],
      recommend: {
        lessons: [{ id: 'b4', title: 'Risk vs Issue vs Uncertainty' }, { id: 'b7', title: 'The Basic Risk Management Process' }],
        next: 'sim-contractor',
        tips: ['When a change touches a regulated system (fire, structure, accessibility), assume re-approval and plan its time in — do not hope it is waved through.']
      }
    },

    /* ====================== 6 · INTERMEDIATE ====================== */
    {
      id: 'sim-contractor', num: 6, title: 'Contractor Failure', dept: 'Contracts', level: 'Intermediate',
      icon: I.docs,
      blurb: 'A key subcontractor is showing distress signals. Prepare for default before it happens.',
      context: 'A key subcontractor on a critical trade is showing signs of financial distress. Nothing has failed yet, but the warning signs are stacking up. You hold contractual protections, but enforcing them takes time. Your job is to get ahead of a possible default rather than react to it.',
      facts: ['Trade: critical path package', 'Signals: late supplier payments, slipping progress, early-payment request', 'Protections: performance bond + step-in rights', 'Alternative sub: ~3 weeks to mobilise, price premium', 'Payment position: roughly in line'],
      stakeholders: [
        { id: 'com', name: 'Commercial Manager', initial: 'K', role: 'Contracts' },
        { id: 'proc', name: 'Procurement Manager', initial: 'P', role: 'Procurement' },
        { id: 'site', name: 'Site Manager', initial: 'C', role: 'Construction' },
        { id: 'fin', name: 'Finance Manager', initial: 'F', role: 'Finance' }
      ],
      questions: [
        { id: 'q1', toId: 'com', q: 'What are the warning signs with the subcontractor?', reveal: 'Late payments to their own suppliers, slipping progress on site, and a request for early payment — classic financial-distress signals, though none is proof of default.', key: true },
        { id: 'q2', toId: 'proc', q: 'Is there a replacement available?', reveal: 'One alternative sub could step in with about 3 weeks of mobilisation and a price premium. Switching mid-package is disruptive, so it is a fallback, not a first choice.', key: true },
        { id: 'q3', toId: 'com', q: 'What does the contract allow us to do?', reveal: 'We hold a performance bond and step-in rights, but enforcing them requires formal notice and takes time — they are not instant levers.', key: true },
        { id: 'q4', toId: 'fin', q: 'Are we over-paid against work done?', reveal: 'Roughly in line, with a slight over-measure of about 5%. Worth tightening certifications so we are never paying ahead of value.', key: false },
        { id: 'q5', toId: 'site', q: 'Is their work quality acceptable so far?', reveal: 'Acceptable but slipping, and their supervision is thinning out on site.', key: false }
      ],
      candidates: [
        { id: 'c1', text: 'The subcontractor’s financial distress could cause them to default mid-package, stalling a critical trade.', isRisk: true, note: 'A genuine risk: an uncertain future event (default) with a severe effect on a critical-path trade.' },
        { id: 'c2', text: 'The subcontractor has requested early payment.', isRisk: false, note: 'Not a risk — it has already happened. It is a warning signal / indicator to act on, not itself the uncertain future event.' },
        { id: 'c3', text: 'If the sub defaults, switching to the alternative would add ~3 weeks and a price premium.', isRisk: true, note: 'A genuine risk: the uncertain schedule and cost impact of replacement, worth sizing and pre-empting.' },
        { id: 'c4', text: 'We hold a performance bond and step-in rights.', isRisk: false, note: 'Not a risk — these are controls / contractual protections already in place. They reduce impact; they are not a threat.' },
        { id: 'c5', text: 'Thinning site supervision could let quality slip before any default.', isRisk: true, note: 'A genuine risk: an uncertain quality deterioration that can occur even if the sub never formally defaults.' }
      ],
      risks: [
        {
          id: 'r1', statement: 'Because the subcontractor shows distress signals, they may default mid-package, stalling a critical trade and the programme.',
          L: 4, I: 5, scoreWhy: 'Likelihood high (4): multiple converging distress signals. Impact severe (5): a mid-package default on a critical trade hits schedule and cost hard. Score 20 — Critical.',
          owner: 'com', ownerWhy: 'The Commercial Manager owns the contract, the bond and step-in rights, so managing the default risk sits with them.',
          response: 'reduce', responseWhy: 'Reduce readiness and exposure: verify the bond and step-in notice, qualify the alternative sub, and tighten payment to work actually done. Paying early to prop them up increases your exposure; "wait and see" wastes the warning.',
          actions: [
            { text: 'Verify the bond and step-in notice, qualify the alternative sub, and tighten payment to work done.', correct: true },
            { text: 'Pay them early to keep them afloat.', correct: false },
            { text: 'Wait and see whether they recover on their own.', correct: false }
          ],
          priority: 1
        },
        {
          id: 'r2', statement: 'If the sub defaults and a replacement is needed, about 3 weeks of mobilisation and a price premium would hit schedule and cost.',
          L: 3, I: 4, scoreWhy: 'Likelihood moderate (3): only if the default actually occurs. Impact major (4): a 3-week gap on a critical trade plus a premium is significant. Score 12 — High.',
          owner: 'proc', ownerWhy: 'Procurement sources and pre-qualifies the replacement, so the mobilisation risk is theirs.',
          response: 'reduce', responseWhy: 'Reduce by pre-qualifying and holding the alternative sub on standby with agreed rates, so a default means a fast switch rather than a cold start.',
          actions: [
            { text: 'Pre-qualify and hold the alternative sub on standby with agreed rates.', correct: true },
            { text: 'Assume no replacement will be needed.', correct: false },
            { text: 'Start a fresh tender only after a default happens.', correct: false }
          ],
          priority: 2
        },
        {
          id: 'r3', statement: 'Thinning site supervision could let quality defects accumulate before any default occurs.',
          L: 3, I: 3, scoreWhy: 'Likelihood moderate (3): supervision is already thinning. Impact moderate (3): defects are costly but usually recoverable if caught early. Score 9 — Moderate.',
          owner: 'site', ownerWhy: 'The Site Manager controls inspections and acceptance on the ground, so the quality-drift risk is theirs.',
          response: 'reduce', responseWhy: 'Reduce by increasing hold-point inspections and recording non-conformances now, so quality does not quietly degrade while attention is on the commercial risk.',
          actions: [
            { text: 'Increase hold-point inspections and record non-conformances now.', correct: true },
            { text: 'Trust the sub’s self-certification for now.', correct: false },
            { text: 'Defer inspections to save time during the squeeze.', correct: false }
          ],
          priority: 3
        }
      ],
      docOptions: [
        { text: 'Subcontractor financial distress (cause) may cause a mid-package default (event), stalling a critical trade and adding replacement cost/time (effect). Owner: Commercial. Response: Reduce — verify bond/step-in + qualify alternative + tighten payment.', correct: true },
        { text: 'The sub might go under. Keep watching them.', correct: false },
        { text: 'We have a bond, so there is nothing to worry about.', correct: false }
      ],
      docWhy: 'A good entry turns warning signals into a managed risk with an owner and pre-emptive actions. "We have a bond" names a control but no plan to use it in time.',
      professional: [
        'Read the signals as data, not proof: distress indicators justify preparation, not panic — or denial.',
        'Prepare the exits before you need them: verify the bond, ready the step-in notice, and hold a qualified replacement.',
        'Never pay ahead of value: tighten certification so you are not exposed if they fail tomorrow.',
        'Protect quality in parallel: a distressed sub often lets quality slip before it fails — inspect more, not less.',
        'Keep the response proportionate: a Critical risk earns readiness, but propping up a failing firm with early cash just enlarges your loss.'
      ],
      recommend: {
        lessons: [{ id: 'b6', title: 'Types of Risks' }, { id: 'b5', title: 'Threats and Opportunities' }],
        next: 'sim-approval',
        tips: ['Distinguish a warning signal (already happened) from the risk it points to (the uncertain future default) — you act on the signal to manage the risk.']
      }
    },

    /* ====================== 7 · INTERMEDIATE ====================== */
    {
      id: 'sim-approval', num: 7, title: 'Approval Delay', dept: 'Compliance', level: 'Intermediate',
      icon: I.clipboard,
      blurb: 'An occupancy permit is blocked by a live non-compliance, with only three weeks of float.',
      context: 'Commissioning is three weeks away, and the occupancy permit needs fire and accessibility sign-off. One accessibility item is currently non-compliant. The permit normally takes four weeks once submitted — already longer than your float. You must clear the compliance path before it blocks handover.',
      facts: ['Milestone: commissioning in 3 weeks', 'Permit needs: fire + accessibility sign-off', 'Live issue: ramp gradient exceeds code', 'Permit norm: ~4 weeks once submitted', 'Float: 3 weeks'],
      stakeholders: [
        { id: 'reg', name: 'Compliance Lead', initial: 'R', role: 'Compliance' },
        { id: 'des', name: 'Design Lead', initial: 'D', role: 'Design' },
        { id: 'plan', name: 'Planning Lead', initial: 'S', role: 'Planning' },
        { id: 'site', name: 'Site Manager', initial: 'C', role: 'Construction' }
      ],
      questions: [
        { id: 'q1', toId: 'reg', q: 'Which approval is on the critical path?', reveal: 'The occupancy/commissioning permit. It needs fire and accessibility sign-off, and one accessibility item is currently non-compliant — so the permit cannot pass as things stand.', key: true },
        { id: 'q2', toId: 'reg', q: 'What exactly is the non-compliance?', reveal: 'A ramp gradient exceeds code on one entrance. It is fixable, but it needs a design change and a re-inspection before the permit can be granted.', key: true },
        { id: 'q3', toId: 'plan', q: 'How much float is there before the milestone?', reveal: 'Three weeks to commissioning. The permit normally takes four weeks once submitted — so even a clean submission is already tight.', key: true },
        { id: 'q4', toId: 'des', q: 'How fast can the ramp be fixed?', reveal: 'Redesign and rebuild is about a week if we prioritise it.', key: false },
        { id: 'q5', toId: 'site', q: 'Any other open items?', reveal: 'Minor snagging only — nothing else is permit-critical.', key: false }
      ],
      candidates: [
        { id: 'c1', text: 'The accessibility non-compliance could block the occupancy permit and the commissioning milestone.', isRisk: true, note: 'A genuine risk: it is uncertain whether the permit clears in time, and the effect is a blocked milestone.' },
        { id: 'c2', text: 'The ramp gradient currently exceeds code.', isRisk: false, note: 'Not a risk — it is already true, so it is an issue to fix. The risk is what it does to the permit timeline.' },
        { id: 'c3', text: 'The permit could take longer than the 3-week float even after submission.', isRisk: true, note: 'A genuine risk: the approval duration is uncertain and already trends beyond the available float.' },
        { id: 'c4', text: 'Redesigning the ramp takes about a week if prioritised.', isRisk: false, note: 'Not a risk — a known estimate for the fix, not an uncertain threat.' },
        { id: 'c5', text: 'If the permit slips, commissioning and handover slip with it, risking client penalties.', isRisk: true, note: 'A genuine risk: the uncertain downstream effect on handover and penalties, worth tracking separately.' }
      ],
      risks: [
        {
          id: 'r1', statement: 'Because an accessibility item is non-compliant, the occupancy permit may be refused or delayed, blocking commissioning.',
          L: 4, I: 5, scoreWhy: 'Likelihood high (4): a live non-compliance will stop the permit unless fixed first. Impact severe (5): no permit means no commissioning and no handover. Score 20 — Critical.',
          owner: 'reg', ownerWhy: 'The Compliance Lead owns the permit and the relationship with the authority, so clearing the blocker is theirs.',
          response: 'reduce', responseWhy: 'Reduce by fixing the ramp now, submitting a complete permit pack early, and pre-engaging the inspector on timing. Submitting as-is to "argue it later" guarantees a refusal and a bigger delay.',
          actions: [
            { text: 'Fix the ramp now, submit a complete permit pack early, and pre-engage the inspector on timing.', correct: true },
            { text: 'Submit the permit as-is and argue the non-compliance afterwards.', correct: false },
            { text: 'Delay submission until every snag is closed.', correct: false }
          ],
          priority: 1
        },
        {
          id: 'r2', statement: 'If the permit exceeds the 3-week float even once submitted, commissioning and handover will slip.',
          L: 4, I: 4, scoreWhy: 'Likelihood high (4): the 4-week norm already exceeds the 3-week float. Impact major (4): a handover slip but not a safety or legal breach in itself. Score 16 — High.',
          owner: 'plan', ownerWhy: 'The Planning Lead owns the milestone and the recovery options, so the schedule risk is theirs.',
          response: 'reduce', responseWhy: 'Reduce by submitting early with a recovery plan and exploring a conditional or partial-approval route, so the four-week norm does not automatically become a miss.',
          actions: [
            { text: 'Submit early with a recovery plan and seek a conditional or partial-approval route.', correct: true },
            { text: 'Wait and rely on the four-week norm holding.', correct: false },
            { text: 'Commission the building without the permit.', correct: false }
          ],
          priority: 2
        },
        {
          id: 'r3', statement: 'A missed handover could trigger client penalties and reputational damage.',
          L: 3, I: 5, scoreWhy: 'Likelihood moderate (3): only if the permit slips past the milestone. Impact severe (5): penalties plus reputational harm are serious. Score 15 — High.',
          owner: 'plan', ownerWhy: 'The Planning Lead manages the client-facing milestone and any extension-of-time case, so this consequence risk sits with them.',
          response: 'transfer', responseWhy: 'Transfer/share by notifying the client early, documenting the cause, and checking for relief or extension-of-time entitlement, so the penalty exposure is reduced or shared. Hiding the slip forfeits any entitlement.',
          actions: [
            { text: 'Notify the client early, document the cause, and check for relief / extension-of-time entitlement.', correct: true },
            { text: 'Hide the slip until the deadline and hope to recover.', correct: false },
            { text: 'Accept the penalty without checking any entitlement.', correct: false }
          ],
          priority: 3
        }
      ],
      docOptions: [
        { text: 'A live accessibility non-compliance (cause) may block the occupancy permit (event), delaying commissioning and handover and risking penalties (effect). Owner: Compliance. Response: Reduce — fix now + submit complete pack early + pre-engage inspector.', correct: true },
        { text: 'The permit is a bit behind. It should come through.', correct: false },
        { text: 'There is a ramp issue but it is minor, so no action needed.', correct: false }
      ],
      docWhy: 'The entry must link the live non-compliance to the permit and the milestone, with an owner and a dated plan. Calling it "minor" ignores that it blocks the whole handover.',
      professional: [
        'Clear the blocker first: a live non-compliance will stop the permit, so fixing it is the precondition to everything else.',
        'Submit complete and early: a partial pack restarts the clock; a complete one protects your scarce float.',
        'Pre-engage the regulator: understanding their sequence and timing turns an unknown into a plan.',
        'Protect your entitlement: notify the client early and document cause, so any extension-of-time is preserved, not forfeited.',
        'Never commission without the permit: bypassing approval converts a delay risk into a legal and safety risk.'
      ],
      recommend: {
        lessons: [{ id: 'b3', title: 'Why Risk Management Matters' }, { id: 'b7', title: 'The Basic Risk Management Process' }],
        next: 'sim-quality',
        tips: ['When float is already shorter than the normal approval time, early and complete submission is the mitigation — the normal path is itself the risk.']
      }
    },

    /* ====================== 8 · INTERMEDIATE ====================== */
    {
      id: 'sim-quality', num: 8, title: 'Quality Failure', dept: 'Quality', level: 'Intermediate',
      icon: I.search,
      blurb: 'Concrete tests came back below strength. Confirm before you commit — and stop loading the suspect area.',
      context: 'Two concrete cube tests from last week’s pour came back below strength. It could be a sampling error or a genuine batch problem — you do not yet know. The pour supports two floors. You must manage the uncertainty responsibly: confirm the facts without either ignoring the signal or over-reacting before you have them.',
      facts: ['Signal: 2 cube tests below strength', 'Affected: a pour supporting 2 floors', 'Cause: sampling error vs weak batch (unknown)', 'Confirmation: core testing ~5 days', 'Spread: no further pours from that batch'],
      stakeholders: [
        { id: 'qa', name: 'Quality Manager', initial: 'Q', role: 'Quality' },
        { id: 'eng', name: 'Engineering Manager', initial: 'E', role: 'Engineering' },
        { id: 'site', name: 'Site Manager', initial: 'C', role: 'Construction' },
        { id: 'fin', name: 'Finance Manager', initial: 'F', role: 'Finance' }
      ],
      questions: [
        { id: 'q1', toId: 'qa', q: 'What did the quality test find?', reveal: 'Two concrete cube tests from last week’s pour came back below the specified strength. It could be a sampling or curing error, or a genuinely weak batch — we cannot tell yet.', key: true },
        { id: 'q2', toId: 'eng', q: 'What is affected if the concrete is genuinely weak?', reveal: 'That pour supports two floors. If it is weak, it may need investigation, strengthening or removal — potentially major rework with a real safety dimension.', key: true },
        { id: 'q3', toId: 'qa', q: 'Can we confirm quickly?', reveal: 'Core sampling and lab testing takes about 5 days. We can isolate the suspect area and stop loading it in the meantime.', key: true },
        { id: 'q4', toId: 'fin', q: 'What is the rework cost if confirmed?', reveal: 'Strengthening is roughly 2% of budget; removal and recast would be far more, plus delay.', key: false },
        { id: 'q5', toId: 'site', q: 'Is more of that batch already poured?', reveal: 'No — no further pours came from that batch; it was limited to that day.', key: false }
      ],
      candidates: [
        { id: 'c1', text: 'The below-strength results could indicate structurally weak concrete needing rework on two floors.', isRisk: true, note: 'A genuine risk: it is uncertain whether the concrete is weak, and the effect (rework, safety) is severe.' },
        { id: 'c2', text: 'Two cube tests from last week came back below strength.', isRisk: false, note: 'Not a risk by itself — it is evidence that has already occurred. The risk is what it implies about the structure.' },
        { id: 'c3', text: 'If the concrete is confirmed weak, strengthening or removal would add cost and delay.', isRisk: true, note: 'A genuine risk: the uncertain cost and schedule impact that follows a confirmation.' },
        { id: 'c4', text: 'Core testing takes about five days.', isRisk: false, note: 'Not a risk — a known duration for the confirmation step, not an uncertain threat.' },
        { id: 'c5', text: 'Continuing to load the suspect floors before confirmation could worsen any defect.', isRisk: true, note: 'A genuine risk: loading an unconfirmed-weak element could turn a possible defect into a failure.' }
      ],
      risks: [
        {
          id: 'r1', statement: 'Because cube tests are below strength, the pour may be structurally inadequate, requiring major rework on two floors.',
          L: 3, I: 5, scoreWhy: 'Likelihood moderate (3): cube failures are often sampling-related but cannot be dismissed. Impact severe (5): structural inadequacy affects safety and two floors. Score 15 — High.',
          owner: 'qa', ownerWhy: 'The Quality Manager owns the test regime and the non-conformance process, so confirming and controlling this sits with them.',
          response: 'reduce', responseWhy: 'Reduce by isolating and stopping load on the suspect area, core-testing to confirm, and planning remediation options in parallel. Assuming a sampling error (accept) risks a structural failure; removing the pour before testing (over-react) wastes money if it is sound.',
          actions: [
            { text: 'Isolate and stop loading the suspect area, core-test to confirm, and plan remediation options in parallel.', correct: true },
            { text: 'Assume it is a sampling error and carry on loading.', correct: false },
            { text: 'Remove and recast the pour immediately, before any testing.', correct: false }
          ],
          priority: 1
        },
        {
          id: 'r2', statement: 'If weak concrete is confirmed, remediation could add significant cost and delay the programme.',
          L: 3, I: 4, scoreWhy: 'Likelihood moderate (3): conditional on the test result. Impact major (4): strengthening or recast plus delay is costly. Score 12 — High.',
          owner: 'fin', ownerWhy: 'Finance owns the contingency and the forecast, so sizing and funding the remediation risk is theirs.',
          response: 'reduce', responseWhy: 'Reduce by preparing a remediation budget and schedule contingency now, pending results, so a confirmation triggers a ready plan rather than a scramble.',
          actions: [
            { text: 'Prepare a remediation budget and schedule contingency now, pending the results.', correct: true },
            { text: 'Wait for the results with no plan or budget.', correct: false },
            { text: 'Cut other scope to pay for it before you even know the result.', correct: false }
          ],
          priority: 2
        },
        {
          id: 'r3', statement: 'Loading the suspect floors before confirmation could turn a possible defect into an actual failure.',
          L: 2, I: 5, scoreWhy: 'Likelihood low–moderate (2): only if loading continues on a genuinely weak element. Impact severe (5): a structural failure is catastrophic. Score 10 — High, because the impact is so severe.',
          owner: 'site', ownerWhy: 'The Site Manager controls what gets loaded and when, so halting load on the suspect area is theirs to enforce.',
          response: 'avoid', responseWhy: 'Avoid by removing the cause entirely: halt loading on the suspect floors until cores confirm strength. Here, stopping the activity is cheaper than any failure it could cause.',
          actions: [
            { text: 'Halt loading on the suspect floors until cores confirm the strength.', correct: true },
            { text: 'Continue loading at a reduced rate.', correct: false },
            { text: 'Proceed and watch for visible cracks.', correct: false }
          ],
          priority: 3
        }
      ],
      docOptions: [
        { text: 'Below-strength cube results (cause) may mean structurally weak concrete (event), risking major rework and a safety issue on two floors (effect). Owner: Quality. Response: Reduce — isolate + core-test + plan remediation; Avoid — halt loading meanwhile.', correct: true },
        { text: 'Some tests failed. Probably just the samples.', correct: false },
        { text: 'The concrete looks fine, so we will keep going.', correct: false }
      ],
      docWhy: 'The entry must record the uncertainty and the protective action (stop loading) while you confirm. "Probably just the samples" pre-judges a safety-critical result without evidence.',
      professional: [
        'Treat a safety signal seriously without over-reacting: confirm with cores before you either dismiss it or demolish anything.',
        'Protect against the worst case while uncertain: stop loading the suspect area — that is cheap insurance against a failure.',
        'Run remediation planning in parallel with testing, so a bad result meets a ready plan, not a scramble.',
        'Hold the money decision until you know: do not cut scope to fund a repair you may not need.',
        'Record the non-conformance properly: evidence, isolation, confirmation and decision — the register is your audit trail.'
      ],
      recommend: {
        lessons: [{ id: 'b6', title: 'Types of Risks' }, { id: 'b7', title: 'The Basic Risk Management Process' }],
        next: 'sim-water',
        tips: ['When impact is severe but likelihood is uncertain, buy information (test) and take cheap protective action (stop loading) at the same time — do not wait for certainty to act safely.']
      }
    },

    /* ====================== 9 · ADVANCED ====================== */
    {
      id: 'sim-water', num: 9, title: 'Water Shortage', dept: 'Environment', level: 'Advanced',
      icon: I.target,
      blurb: 'A remote, water-stressed site. The schedule-only fix fails the regulator, the community and the budget.',
      context: 'You coordinate risk on a remote project in a water-stressed region. Construction needs large volumes of water for concrete and dust control, and the big pours fall in the dry season. An abstraction licence caps your daily take, and the same source feeds local farms. This is an advanced scenario: the obvious schedule fix can create regulatory, community and cost risks, so you must balance several objectives at once.',
      facts: ['Location: water-stressed region', 'Demand: concrete + dust control', 'Peak pours: months 4–6 (dry season)', 'Abstraction licence: daily cap', 'Shared source: local farms depend on it'],
      stakeholders: [
        { id: 'env', name: 'Environment Lead', initial: 'N', role: 'Environment' },
        { id: 'site', name: 'Construction Manager', initial: 'C', role: 'Construction' },
        { id: 'proc', name: 'Procurement Manager', initial: 'P', role: 'Procurement' },
        { id: 'comm', name: 'Community Liaison', initial: 'L', role: 'Stakeholder' }
      ],
      questions: [
        { id: 'q1', toId: 'env', q: 'Why is water a risk on this project?', reveal: 'The site is in a water-stressed region. The local source is rationed in dry months, yet we need large volumes for concrete and dust control — a direct clash with supply.', key: true },
        { id: 'q2', toId: 'env', q: 'Are there permits or limits on how much water we can take?', reveal: 'Yes — an abstraction licence caps our daily take. Exceeding it risks fines and even a regulatory shutdown, so the cap is a hard limit, not a guideline.', key: true },
        { id: 'q3', toId: 'proc', q: 'Can we truck in or recycle water?', reveal: 'Tankering is possible but costly and carbon-heavy. On-site recycling could cut demand by about 30% with some upfront kit — a better long-term lever.', key: true },
        { id: 'q4', toId: 'comm', q: 'How does the community see our water use?', reveal: 'Sensitive. Farmers depend on the same source, so perceived over-use could trigger protests or political pressure that delays us.', key: true },
        { id: 'q5', toId: 'site', q: 'When is our peak water demand?', reveal: 'The big pours in months 4–6 coincide with the dry season — the worst-case overlap of high demand and low supply.', key: false },
        { id: 'q6', toId: 'proc', q: 'Is bottled water for crews a concern?', reveal: 'No — that is a trivial volume and not a project risk.', key: false }
      ],
      candidates: [
        { id: 'c1', text: 'A dry-season shortage could leave too little water for the month 4–6 pours, stalling the critical path.', isRisk: true, note: 'A genuine risk: an uncertain supply shortfall at peak demand, with a direct schedule effect.' },
        { id: 'c2', text: 'Exceeding the abstraction licence could trigger fines or a regulatory shutdown.', isRisk: true, note: 'A genuine risk: a compliance risk with severe effect, separate from the supply risk itself.' },
        { id: 'c3', text: 'Perceived over-use of a shared source could provoke community opposition and delay.', isRisk: true, note: 'A genuine risk: a stakeholder/social risk that can delay the project even when supply and permits are fine.' },
        { id: 'c4', text: 'The site is in a water-stressed region.', isRisk: false, note: 'Not a risk — it is the context / condition. It makes risks more likely, but it is a fact, not an uncertain event.' },
        { id: 'c5', text: 'On-site recycling could cut water demand by about 30%.', isRisk: false, note: 'Not a risk — it is a mitigation opportunity, the tool you use to reduce several of these risks.' },
        { id: 'c6', text: 'Tankering water is costly and carbon-heavy.', isRisk: false, note: 'Not a risk — a known trade-off of one option, not an uncertain future event.' }
      ],
      risks: [
        {
          id: 'r1', statement: 'Because peak pours fall in the dry season in a water-stressed region, a water shortage could stall concrete works on the critical path.',
          L: 4, I: 5, scoreWhy: 'Likelihood high (4): peak demand and low supply overlap by design. Impact severe (5): no water means no pours on the critical path. Score 20 — Critical.',
          owner: 'site', ownerWhy: 'The Construction Manager owns the pour programme and water demand, so securing supply for the works is theirs.',
          response: 'reduce', responseWhy: 'Reduce by cutting demand and securing supply: install recycling, pre-store water before the dry season, and reschedule non-critical pours out of peak scarcity. "Truck unlimited water" fixes the schedule but breaches the licence, inflames the community and blows the budget.',
          actions: [
            { text: 'Install water recycling, pre-store water before the dry season, and reschedule non-critical pours out of peak scarcity.', correct: true },
            { text: 'Assume the rains will come and plan normally.', correct: false },
            { text: 'Truck in unlimited water regardless of cost, carbon and the licence.', correct: false }
          ],
          priority: 1
        },
        {
          id: 'r2', statement: 'Exceeding the abstraction licence could trigger fines or a regulatory shutdown of the works.',
          L: 3, I: 5, scoreWhy: 'Likelihood moderate (3): a real temptation at peak demand. Impact severe (5): a shutdown halts everything and damages standing. Score 15 — High.',
          owner: 'env', ownerWhy: 'The Environment Lead owns the licence and the regulator relationship, so compliance with the cap is theirs.',
          response: 'avoid', responseWhy: 'Avoid by designing the breach out: meter usage against the licence with hard limits and cut demand via recycling so the cap is never approached. Over-abstracting quietly trades a shutdown risk for a near-certainty of one.',
          actions: [
            { text: 'Meter usage against the licence with hard limits, and cut demand via recycling so the cap is never breached.', correct: true },
            { text: 'Over-abstract quietly at peak and pay fines if caught.', correct: false },
            { text: 'Treat the licence cap as a soft target.', correct: false }
          ],
          priority: 2
        },
        {
          id: 'r3', statement: 'Perceived over-use of a shared water source could provoke community opposition and political delay.',
          L: 3, I: 4, scoreWhy: 'Likelihood moderate (3): tension is real and watching. Impact major (4): protests and political pressure can delay or halt work. Score 12 — High.',
          owner: 'comm', ownerWhy: 'The Community Liaison owns stakeholder relationships, so managing perception and engagement is theirs.',
          response: 'reduce', responseWhy: 'Reduce by engaging the community early, publishing water-use commitments, and showing the recycling plan, so goodwill is built before tension forms. Silence lets rumour set the narrative.',
          actions: [
            { text: 'Engage the community early, publish water-use commitments, and show the recycling plan.', correct: true },
            { text: 'Say nothing and hope the usage is not noticed.', correct: false },
            { text: 'Dismiss community concerns as unfounded.', correct: false }
          ],
          priority: 3
        },
        {
          id: 'r4', statement: 'Relying on costly tankering as the fallback could blow the budget and the project’s carbon targets.',
          L: 3, I: 3, scoreWhy: 'Likelihood moderate (3): likely if demand is not reduced. Impact moderate (3): a cost and ESG pressure, not a project-stopper. Score 9 — Moderate.',
          owner: 'proc', ownerWhy: 'Procurement controls the tankering contracts and costs, so this exposure is theirs.',
          response: 'reduce', responseWhy: 'Reduce by sizing recycling and storage so tankering is a genuine last resort, and budgeting a capped contingency for it rather than letting it become the default.',
          actions: [
            { text: 'Size recycling and storage so tankering is a last resort, and budget a capped contingency for it.', correct: true },
            { text: 'Make tankering the primary water plan.', correct: false },
            { text: 'Leave no fallback at all and rely on the licence.', correct: false }
          ],
          priority: 4
        }
      ],
      docOptions: [
        { text: 'Dry-season demand in a water-stressed, licence-capped region (cause) may cause a supply shortage at peak pours (event), stalling the critical path while risking licence breach and community opposition (effect). Owner: Construction (with Environment & Community). Response: Reduce/Avoid — recycle + pre-store + meter to the cap + engage early.', correct: true },
        { text: 'Water might be short. We can truck some in if needed.', correct: false },
        { text: 'It is a dry area, but it usually works out.', correct: false }
      ],
      docWhy: 'An advanced entry must hold several interacting effects (schedule, regulatory, community, cost) under one risk, with owners across departments. The "truck some in" entry ignores the licence and the community entirely.',
      professional: [
        'See all the objectives at once: the right answer protects schedule, compliance, community and budget — not just the programme.',
        'Reject the single-axis fix: unlimited tankering saves the schedule but breaches the licence, angers the community and blows the budget.',
        'Reduce demand at source: recycling and pre-storage shrink every downstream risk at the same time.',
        'Design compliance in: meter against the licence with hard limits so a breach is impossible, not merely discouraged.',
        'Engage stakeholders before tension forms: early transparency on a shared resource is cheaper than managing a protest.'
      ],
      recommend: {
        lessons: [{ id: 'b5', title: 'Threats and Opportunities' }, { id: 'b6', title: 'Types of Risks' }],
        next: 'sim-multi',
        tips: ['Beware the fix that solves one objective by breaking others — on complex risks, test every response against schedule, cost, compliance and stakeholders together.']
      }
    },

    /* ====================== 10 · ADVANCED ====================== */
    {
      id: 'sim-multi', num: 10, title: 'Multiple Project Risks', dept: 'All departments', level: 'Advanced',
      icon: I.sim,
      blurb: 'Four live risks across four departments — and they interact. Prioritise the portfolio, protect the reserve.',
      context: 'This is the capstone. Four risks are live across the project at once: a late long-lead switchgear order, a budget trending over a thin reserve, a working-at-height campaign starting, and a pending approval. They interact — and your reserve cannot cover all of them. Your job is to prioritise across the whole portfolio and avoid fixing one risk in a way that worsens another.',
      facts: ['Switchgear: 12-week lead, ordered late, on critical path', 'Budget: ~6% over, 7% reserve', 'Safety: working-at-height campaign starting', 'Approval: a late milestone pending', 'Risks interact and compound'],
      stakeholders: [
        { id: 'pm', name: 'Project Manager', initial: 'M', role: 'Project' },
        { id: 'proc', name: 'Procurement Manager', initial: 'P', role: 'Procurement' },
        { id: 'hse', name: 'HSE Manager', initial: 'H', role: 'Health & Safety' },
        { id: 'fin', name: 'Finance Manager', initial: 'F', role: 'Finance' },
        { id: 'plan', name: 'Planning Lead', initial: 'S', role: 'Planning' }
      ],
      questions: [
        { id: 'q1', toId: 'pm', q: 'What are the top concerns across the project right now?', reveal: 'Four at once: a late long-lead switchgear order, a budget trending over, a working-at-height campaign starting, and a key approval pending. They interact, so they cannot be managed in isolation.', key: true },
        { id: 'q2', toId: 'proc', q: 'What is the status of the switchgear?', reveal: 'Twelve-week lead and it was ordered late. It is needed for final energisation near the end — squarely on the critical path.', key: true },
        { id: 'q3', toId: 'fin', q: 'What is the budget position?', reveal: 'Trending about 6% over with a 7% reserve. There is almost no room left if another risk lands.', key: true },
        { id: 'q4', toId: 'hse', q: 'What is the safety exposure right now?', reveal: 'A façade-access campaign at height starts next week — the highest-consequence activity on site, and it cannot be traded against cost or time.', key: true },
        { id: 'q5', toId: 'plan', q: 'How do these risks interact?', reveal: 'If switchgear slips AND the approval slips, they compound on the end date; and any budget shock removes our ability to buy our way out of either.', key: false },
        { id: 'q6', toId: 'pm', q: 'Is team morale or resourcing a factor?', reveal: 'Stretched but functioning — not the main driver here.', key: false }
      ],
      candidates: [
        { id: 'c1', text: 'Late switchgear (12-week lead) could delay final energisation on the critical path.', isRisk: true, note: 'A genuine risk: an uncertain late delivery on a critical-path item near completion.' },
        { id: 'c2', text: 'The budget trend (6% over vs 7% reserve) could exhaust the reserve if another risk lands.', isRisk: true, note: 'A genuine risk: a cost risk that also removes your capacity to absorb the others — an interaction risk.' },
        { id: 'c3', text: 'The working-at-height campaign could result in a serious fall.', isRisk: true, note: 'A genuine risk: a low-likelihood, fatal-consequence safety risk that must be treated as a top priority.' },
        { id: 'c4', text: 'A pending approval could block a late milestone.', isRisk: true, note: 'A genuine risk: an uncertain approval that compounds with the switchgear delay on the end date.' },
        { id: 'c5', text: 'The project has five departments contributing updates.', isRisk: false, note: 'Not a risk — a fact about the project structure, not an uncertain event.' },
        { id: 'c6', text: 'The team is stretched but still functioning.', isRisk: false, note: 'Not a risk as stated — a current status with no defined event or effect. It could become one if it worsened, but on its own it is not a managed risk here.' }
      ],
      risks: [
        {
          id: 'r1', statement: 'Because switchgear has a 12-week lead and was ordered late, final energisation may slip, delaying handover on the critical path.',
          L: 4, I: 5, scoreWhy: 'Likelihood high (4): the late order already eats the lead time. Impact severe (5): no energisation means no handover. Score 20 — Critical.',
          owner: 'proc', ownerWhy: 'Procurement owns the order and the supplier, so expediting and finding a fallback supply is theirs.',
          response: 'reduce', responseWhy: 'Reduce by expediting the order, confirming the delivery date, and identifying a temporary-supply fallback for commissioning, so energisation is protected. Re-planning the whole project around the delay without expediting accepts a slip you could still prevent.',
          actions: [
            { text: 'Expedite the order, confirm the delivery date, and identify a temporary-supply fallback for commissioning.', correct: true },
            { text: 'Wait for the standard lead time to run.', correct: false },
            { text: 'Re-plan the whole project around the delay without trying to expedite.', correct: false }
          ],
          priority: 1
        },
        {
          id: 'r2', statement: 'A fall during the working-at-height campaign could cause fatal injury and stop the project.',
          L: 3, I: 5, scoreWhy: 'Likelihood moderate (3): credible with any lapse in controls. Impact severe (5): a fatal fall. The severe impact fixes this as a top priority. Score 15 — High.',
          owner: 'hse', ownerWhy: 'The HSE Manager owns the safe system of work for the campaign, so this risk is theirs and is never traded against cost or time.',
          response: 'reduce', responseWhy: 'Reduce by confirming access controls, inspections and training sign-off before the campaign starts. Safety is managed in parallel with the commercial risks, never after them.',
          actions: [
            { text: 'Confirm access controls, inspections and training sign-off before the campaign begins.', correct: true },
            { text: 'Proceed with standard PPE only and start on time.', correct: false },
            { text: 'Accept it as routine site risk given everything else going on.', correct: false }
          ],
          priority: 2
        },
        {
          id: 'r3', statement: 'The budget trend could exhaust the 7% reserve if any other risk materialises, leaving no capacity to respond.',
          L: 4, I: 4, scoreWhy: 'Likelihood high (4): already 6% over against 7%. Impact major (4): losing the reserve removes your ability to absorb the other live risks — an interaction effect. Score 16 — High.',
          owner: 'fin', ownerWhy: 'Finance owns the reserve and the forecast, so protecting the reserve for the live criticals is theirs.',
          response: 'reduce', responseWhy: 'Reduce by re-forecasting, protecting the reserve for the live critical risks, and setting escalation thresholds, so the reserve is not quietly spent on minor items before the big risks land.',
          actions: [
            { text: 'Re-forecast, ring-fence the reserve for the live critical risks, and set escalation thresholds.', correct: true },
            { text: 'Spend the reserve now on minor outstanding items.', correct: false },
            { text: 'Assume nothing else will go wrong and leave the forecast alone.', correct: false }
          ],
          priority: 3
        },
        {
          id: 'r4', statement: 'A pending approval could block a late milestone, compounding the switchgear delay on the end date.',
          L: 3, I: 4, scoreWhy: 'Likelihood moderate (3): approvals of this kind often run late. Impact major (4): it stacks onto the switchgear risk on the critical path. Score 12 — High.',
          owner: 'plan', ownerWhy: 'The Planning Lead owns the milestone and the critical-path interactions, so this risk sits with them.',
          response: 'reduce', responseWhy: 'Reduce by submitting early, tracking the approval weekly, and aligning it with the energisation plan, so it does not compound silently with the switchgear delay.',
          actions: [
            { text: 'Submit early, track the approval weekly, and align it with the energisation plan.', correct: true },
            { text: 'Treat the approval in isolation from the switchgear risk.', correct: false },
            { text: 'Wait until the milestone is due to chase it.', correct: false }
          ],
          priority: 4
        }
      ],
      docOptions: [
        { text: 'Late critical-path switchgear (cause) may slip final energisation (event), delaying handover — compounded by a pending approval and a near-exhausted reserve (effect). Owner: Procurement, with Planning, Finance and HSE on the interacting risks. Response: Reduce — expedite + fallback supply + ring-fence reserve + manage approval and safety in parallel.', correct: true },
        { text: 'Lots could go wrong. The team will deal with it.', correct: false },
        { text: 'Switchgear is late but there is still a reserve, so we are covered.', correct: false }
      ],
      docWhy: 'At portfolio level the entry must show the interactions — how a budget shock removes your ability to fix the switchgear or approval — and spread ownership across departments. "The team will deal with it" names no risk, owner or response.',
      professional: [
        'Prioritise across the whole portfolio: rank the four risks together by score and critical-path urgency, not department by department.',
        'Protect safety unconditionally: the working-at-height risk is managed in full regardless of the commercial pressure around it.',
        'Guard the reserve for the live criticals: a thin reserve spent on minor items leaves you defenceless when a big risk lands.',
        'Watch the interactions: switchgear and approval compound on the end date, and a budget shock removes your options on both — manage them as a set.',
        'Expedite what you can still influence, and build fallbacks for what you cannot — do not simply re-plan around a slip you could prevent.'
      ],
      recommend: {
        lessons: [{ id: 'b6', title: 'Types of Risks' }, { id: 'b7', title: 'The Basic Risk Management Process' }],
        next: '',
        tips: ['On a portfolio of risks, two mistakes dominate: ignoring how risks interact, and spending your reserve before the biggest risks arrive. Guard against both.']
      }
    }

  ];
})(window.RM);
