/* The things she committed to out loud, taken from the twelve lecture recordings.
   Every quote is verbatim from the transcript, with the timestamp it was said at.
   Nothing here is inferred from a slide. If she did not say it, it is not here.

   rank 1  she said the question itself and gave the answer
   rank 2  she said it is going on the exam
   rank 3  she called it one of the most important things in the course

   m is a pattern used to pull the matching questions out of the course data. */
window.PLEDGES = [
  {
    id: "equity_call",
    rank: 1,
    concept: "Equity is a call option, debt is a short put",
    task: "Say which instrument an equity holder's payoff looks like, and which combination a lender's payoff looks like.",
    quotes: [
      { lec: "Lecture 10", ts: "13:05", t: "for the final exam of course the main focus is still sustainable finance but i would give you some questions on the general finance terms because essentially we're a finance course. I would maybe ask you, say, well, what sort of finance instrument do you think the equity looks like? And the final answer definitely would be a call option. And for debt, it would be, well, some combination of, say, debt outstanding and put option or shorting a put option." }
    ],
    her: "A call option. For debt, debt outstanding plus a short put.",
    m: "call option|put option|option view|Merton"
  },
  {
    id: "dm",
    rank: 2,
    concept: "Double materiality",
    task: "Point at both directions. The firm acts on the world, and the world acts back on the firm's cash flows.",
    quotes: [
      { lec: "Lecture 8", ts: "65:16", t: "Double materiality is definitely one of the most important concepts in this course. When we talk about double materiality, well, I'm definitely going to include it in the final exam." },
      { lec: "Lecture 1", ts: "79:42", t: "double materiality this is a very important concept i would like you to take away from this course and this is also a concept that people in the practical industry often use" }
    ],
    her: "",
    m: "double materiality|financial materiality|impact materiality"
  },
  {
    id: "bonds4",
    rank: 2,
    concept: "The four sustainability bond types",
    task: "Separate green, social, sustainability and sustainability linked. Three are about what the money is spent on. One is about whether a target is hit.",
    quotes: [
      { lec: "Lecture 10", ts: "30:54", t: "I would like to spend some time talking about different sustainability-related bonds. So this is definitely going to be covered in the final exam, by the way. There are four different types of bonds that are very popular in the sustainability area." }
    ],
    her: "",
    m: "green bond|social bond|sustainability bond|sustainability[- ]linked|use of proceeds"
  },
  {
    id: "advsel",
    rank: 2,
    concept: "Adverse selection",
    task: "Place it before the contract is signed, and keep it apart from moral hazard, which comes after.",
    quotes: [
      { lec: "Lecture 11", ts: "08:39", t: "Anyone remember what adverse selection is? I'm definitely going to cover that in the exam, so if you don't remember, please, well, I'm going to talk about it again now, but also you can refresh your memory at least before the exam." }
    ],
    her: "",
    m: "adverse selection|lemon"
  },
  {
    id: "equator",
    rank: 2,
    concept: "The Equator Principles",
    task: "Know what kind of deal they cover and how they sit next to the Principles for Responsible Banking.",
    quotes: [
      { lec: "Lecture 11", ts: "44:43", t: "But of course, you should be aware of when we are talking about, say, principles for responsible banking, then there's this Equator principle. That I may ask you." }
    ],
    her: "",
    m: "Equator Principle"
  },
  {
    id: "genfin",
    rank: 2,
    concept: "Plain finance terms, not just sustainable finance",
    task: "Expect some questions that are ordinary finance. Higher return has to come with higher risk, and diversification cuts risk because assets are not perfectly correlated.",
    quotes: [
      { lec: "Lecture 10", ts: "13:05", t: "for the final exam of course the main focus is still sustainable finance but i would give you some questions on the general finance terms because essentially we're a finance course" },
      { lec: "Lecture 8", ts: "10:51", t: "In finance, it's very important to understand that risk and return, they are always together. If you would like to get higher return, unfortunately, you have to take on higher risks. There's no free lunch given this, no arbitrage." },
      { lec: "Lecture 8", ts: "11:54", t: "And finally, diversification. Diversification is probably one of the most important concepts in finance. It helps us to reduce the risk of portfolios, and the reason of that is because of this correlation. Because those different assets, they may have a negative correlation with each other." },
      { lec: "Lecture 1", ts: "47:29", t: "another concept that is very important to remember, which is kind of a very general prior of finance is higher risk would typically be compensated by higher return or vice versa. If you are generating higher return, you kind of would need to expect that you are bearing higher risk." }
    ],
    her: "",
    m: "diversif|\\bCAPM\\b|systematic risk|idiosyncratic|free lunch|no arbitrage|risk and return|correlation"
  },
  {
    id: "scen",
    rank: 3,
    concept: "Scenario analysis",
    task: "Build several internally consistent futures and look at the firm in each. Keep it apart from stress testing, which takes one severe case.",
    quotes: [
      { lec: "Lecture 3", ts: "56:37", t: "So there are two typical approaches that we can adopt. The first one is scenario analysis and the second one is stress testing. I will walk you through the scenario analysis as this is one of the most important things that we cover in this course." }
    ],
    her: "",
    m: "scenario analysis|stress test|backcasting|NGFS|scenario"
  },
  {
    id: "tax",
    rank: 3,
    concept: "The EU taxonomy classifies activities, not companies",
    task: "If asked whether a company is taxonomy aligned, notice that the question is wrong. Activities are aligned, firms are not.",
    quotes: [
      { lec: "Lecture 12", ts: "37:53", t: "And then we have taxonomy. I'll repeat myself again because it's a very important concept. The EU taxonomy means, well, it provides the sort of definition for us to know whether certain economic activities can be considered as sustainable or not. So it's not about whether one entity, one company is sustainable or not. It's the specific economic activity conducted by whichever entity, whether that activity is sustainable or not." }
    ],
    her: "",
    m: "taxonomy|do no significant harm|\\bDNSH\\b|technical screening"
  },
  {
    id: "bankind",
    rank: 3,
    concept: "A bank's material issues are indirect",
    task: "Her one sentence to take home. The bank's own office barely matters. What matters comes through lending and through the investment book.",
    quotes: [
      { lec: "Lecture 11", ts: "28:10", t: "so if there's one sentence that i would like you to take home with would be while the material issues that banks are faced with would be we need to definitely remember the indirect material issues and that would be coming from the bank's business activities through lending activities that something that we call credit and through the investment" }
    ],
    her: "",
    m: "indirect (?:material|impact|emission)|financed emission|scope 3"
  },
  {
    id: "var",
    rank: 3,
    concept: "Value at Risk",
    task: "Of all the catastrophe measures she listed, she called this the most important one. Read it as a loss level at a confidence level.",
    quotes: [
      { lec: "Lecture 12", ts: "17:24", t: "And then we have the value at risk. This is another really common one that's being used by the practitioners. I would say out of all these value at risk is the most important one. This is a distribution of this potential losses that the incident is going to happen." }
    ],
    her: "",
    m: "value at risk|\\bVaR\\b|expected shortfall|probable maximum loss|\\bPML\\b"
  },
  {
    id: "cmd",
    rank: 3,
    concept: "Cognitive moral development",
    task: "Place a person at one of the three levels from how they justify the choice, not from what they chose.",
    quotes: [
      { lec: "Lecture 2", ts: "52:02", t: "So just now we talked very briefly about the cognitive moral development, and this is a very important concept that I would like to show you more into details. There are, in general, three levels of this CMD." }
    ],
    her: "",
    m: "cognitive moral development|\\bCMD\\b|pre[- ]?conventional|post[- ]?conventional|Kohlberg"
  }
];
