/* The lecturer's own sample questions, shown in the lecture of 27 October 2026
   and transcribed from a classmate's notes. Wording and marking are hers.
   This is the only ground truth that exists for how she asks and how she marks. */
window.SAMPLES = [
  {
    k: "tf",
    q: "Is utilitarianism classified as a non-consequentialist ethical theory?",
    a: false,
    why: "Utilitarianism judges an act by its outcomes, so it is consequentialist. In her table the consequentialist pair is ethical egoism and utilitarianism. The non-consequentialist pair is ethics of duty and rights and justice, where the act is judged by the motive or the principle.",
    trap: "All four of those theories sit under ethical absolutism, so it is easy to assume they share a branch. The split that matters here is outcomes against motives.",
    src: "Her sample questions, 27 October. Topic L2."
  },
  {
    k: "tf",
    q: "Does backcasting start from a desired future end-state and work backwards to define the pathway?",
    a: true,
    why: "That is the whole idea. You fix the target first, then work out what has to happen to reach it. Forecasting does the opposite and projects today forward.",
    src: "Her sample questions, 27 October. Topic L13."
  },
  {
    k: "tf",
    q: "Can the adaptive markets hypothesis help explain why carbon risk may not yet be fully priced?",
    a: true,
    why: "Lo's adaptive markets view says the degree of efficiency depends on how many and what kind of participants are in the market. A new risk with few groups watching it is priced less efficiently. That is the course's answer to why the market could have missed something, and it is stronger than saying the market is irrational.",
    src: "Her sample questions, 27 October. Topic L5 and L9."
  },
  {
    k: "mc",
    q: "In the principal-agent problem within a corporation, the manager acts as the:",
    o: ["Principal", "Agent", "Beneficiary", "Regulator"],
    a: 1,
    why: "Shareholders are the principals and managers are the agents who act on their behalf. A student pointed out that a manager is also a principal towards employees. Her reply was that this does not change the manager's role as agent inside the framework, and that exam questions should be read in the context of the theory taught in the lectures.",
    trap: "Principal is tempting if you think about the manager's authority over staff. The question is about the shareholder and manager relationship only.",
    src: "Her sample questions, 27 October. Topic L5."
  },
  {
    k: "mc",
    q: "According to Milton Friedman (1970), the social responsibility of business is to:",
    o: ["Fund social programmes chosen by managers", "Maximize stakeholder welfare", "Eliminate all externalities", "Increase its profits"],
    a: 3,
    why: "Friedman's title says it directly. His argument is that managers are agents of the owners and have no mandate to spend other people's money on social goals, as long as they stay within the rules of the game.",
    trap: "Maximize stakeholder welfare is the Freeman position, which is the thing Friedman is arguing against.",
    src: "Her sample questions, 27 October. Topic L4."
  },
  {
    k: "mc",
    q: "Stress-testing differs from scenario analysis in that stress-testing asks:",
    o: ["What the average outcome will be", "How a firm would be like in each scenario", "How the firm would be like if everything goes wrong in a drastic scenario", "How competitors will react in a drastic scenario"],
    a: 2,
    why: "A stress test takes one severe but plausible case and asks how the firm holds up. Scenario analysis builds several internally consistent futures and looks at each. Sensitivity analysis moves one variable at a time.",
    trap: "The second option describes scenario analysis, which is the thing stress-testing is being contrasted with.",
    src: "Her sample questions, 27 October. Topic L3."
  },
  {
    k: "mc",
    q: "Full ESG integration means:",
    o: ["Adding an ESG logo to fund marketing", "Building ESG issues into the fundamental analysis and valuation itself", "Voting at shareholder meetings", "Excluding all controversial sectors"],
    a: 1,
    why: "Integration means the ESG issue changes a number in your analysis, a cash flow forecast or a cost of capital estimate. If nothing in the valuation moves, it is not integration.",
    trap: "Voting is stewardship and excluding sectors is negative screening. Both are real strategies from Lecture 8, just not this one.",
    src: "Her sample questions, 27 October. Topic L8."
  },
  {
    k: "mc",
    q: "ESG issues can affect firm value through which channel:",
    o: ["Tax channel", "Cash flow channel", "Cost of capital channel", "Dividend channel"],
    a: 1,
    why: "She marked only the cash flow channel. Read this one carefully, because Lecture 9 slide 3 draws both the cash flow channel and the cost of capital channel, and slide 12 gives four studies where better CSR performance lowers the cost of capital. A student has challenged the marking on the forum and she has not answered. Learn both channels, and if a question like this appears, answer from the framing used in the lecture, which is the rule she stated herself.",
    trap: "Cost of capital channel is defensible from her own slides and was still not marked correct. That is the single most useful thing these samples tell you about how she marks.",
    src: "Her sample questions, 27 October. Topic L9."
  }
];
