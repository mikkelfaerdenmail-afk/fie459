/* Rapid A or B discrimination on the classic mix ups. */
window.PAIRS = [
 {
  "a": "Pigouvian tax",
  "b": "Coasean bargaining",
  "s": "A levy set by an authority equal to the marginal external damage",
  "c": 0
 },
 {
  "a": "Pigouvian tax",
  "b": "Coasean bargaining",
  "s": "Private parties reach the efficient outcome once property rights are assigned",
  "c": 1
 },
 {
  "a": "Pigouvian tax",
  "b": "Cap and trade",
  "s": "The authority fixes the quantity and the market discovers the price",
  "c": 1
 },
 {
  "a": "Pigouvian tax",
  "b": "Cap and trade",
  "s": "Requires the regulator to know the damage cost",
  "c": 0
 },
 {
  "a": "Coasean bargaining",
  "b": "Cap and trade",
  "s": "Fails mainly because transaction costs are enormous when there are many parties",
  "c": 0
 },
 {
  "a": "Financial materiality",
  "b": "Impact materiality",
  "s": "The outside world acting on the company",
  "c": 0
 },
 {
  "a": "Financial materiality",
  "b": "Impact materiality",
  "s": "The company acting on the outside world",
  "c": 1
 },
 {
  "a": "Financial materiality",
  "b": "Impact materiality",
  "s": "The SASB and ISSB perspective",
  "c": 0
 },
 {
  "a": "Financial materiality",
  "b": "Impact materiality",
  "s": "The GRI perspective",
  "c": 1
 },
 {
  "a": "Sensitivity analysis",
  "b": "Scenario analysis",
  "s": "One variable moves at a time",
  "c": 0
 },
 {
  "a": "Sensitivity analysis",
  "b": "Scenario analysis",
  "s": "Internally consistent whole world narratives",
  "c": 1
 },
 {
  "a": "Sensitivity analysis",
  "b": "Scenario analysis",
  "s": "Tells you which futures are dangerous",
  "c": 1
 },
 {
  "a": "Scenario analysis",
  "b": "Stress test",
  "s": "One severe but plausible case used for capital and risk management",
  "c": 1
 },
 {
  "a": "Expected return",
  "b": "Realised return",
  "s": "Lower for green assets in equilibrium, because of taste and hedging",
  "c": 0
 },
 {
  "a": "Expected return",
  "b": "Realised return",
  "s": "Can be higher for green assets when climate concern strengthens unexpectedly",
  "c": 1
 },
 {
  "a": "Expected return",
  "b": "Realised return",
  "s": "What a historical green outperformance track record actually measures",
  "c": 1
 },
 {
  "a": "SF 1.0",
  "b": "SF 2.0",
  "s": "Maximise financial value while avoiding obvious harm",
  "c": 0
 },
 {
  "a": "SF 1.0",
  "b": "SF 2.0",
  "s": "Optimise integrated value, F plus S plus E",
  "c": 1
 },
 {
  "a": "SF 2.0",
  "b": "SF 3.0",
  "s": "Optimise social and environmental value with financial value as a constraint",
  "c": 1
 },
 {
  "a": "SF 1.0",
  "b": "SF 3.0",
  "s": "A pension fund that excludes tobacco and coal but otherwise maximises risk adjusted return",
  "c": 0
 },
 {
  "a": "ESG",
  "b": "Impact",
  "s": "Risk management: how the world affects the firm and how the firm manages it",
  "c": 0
 },
 {
  "a": "ESG",
  "b": "Impact",
  "s": "Requires intention and measured real world effect",
  "c": 1
 },
 {
  "a": "Output",
  "b": "Impact",
  "s": "Number of solar lamps distributed",
  "c": 0
 },
 {
  "a": "Output",
  "b": "Impact",
  "s": "Reduced kerosene use and better respiratory health",
  "c": 1
 },
 {
  "a": "Green bond",
  "b": "Sustainability-linked bond",
  "s": "Proceeds earmarked for eligible projects",
  "c": 0
 },
 {
  "a": "Green bond",
  "b": "Sustainability-linked bond",
  "s": "General purpose proceeds with a coupon step up on failure",
  "c": 1
 },
 {
  "a": "Green bond",
  "b": "Sustainability-linked bond",
  "s": "Prices the issuer's whole transition rather than one ring fenced project",
  "c": 1
 },
 {
  "a": "Green loan",
  "b": "Sustainability-linked loan",
  "s": "No requirement on the use of proceeds",
  "c": 1
 },
 {
  "a": "Green loan",
  "b": "Sustainability-linked loan",
  "s": "Margin can move up or down with sustainability performance",
  "c": 1
 },
 {
  "a": "Ethical absolutism",
  "b": "Ethical relativism",
  "s": "Utilitarianism and ethical egoism",
  "c": 0
 },
 {
  "a": "Ethical absolutism",
  "b": "Ethical relativism",
  "s": "Virtue ethics and ethics of care",
  "c": 1
 },
 {
  "a": "Ethical absolutism",
  "b": "Ethical relativism",
  "s": "Discourse ethics and postmodern ethics",
  "c": 1
 },
 {
  "a": "Ethical absolutism",
  "b": "Ethical relativism",
  "s": "Ethics of duty and rights and justice",
  "c": 0
 },
 {
  "a": "Consequentialist",
  "b": "Non consequentialist",
  "s": "Kant's categorical imperative",
  "c": 1
 },
 {
  "a": "Consequentialist",
  "b": "Non consequentialist",
  "s": "Act and rule utilitarianism",
  "c": 0
 },
 {
  "a": "Adverse selection",
  "b": "Moral hazard",
  "s": "Akerlof's lemon problem",
  "c": 0
 },
 {
  "a": "Adverse selection",
  "b": "Moral hazard",
  "s": "Opportunistic behaviour by the borrower once the loan is granted",
  "c": 1
 },
 {
  "a": "Adverse selection",
  "b": "Moral hazard",
  "s": "Screening projects before granting the loan addresses this",
  "c": 0
 },
 {
  "a": "Voice",
  "b": "Exit",
  "s": "Jawboning and voting at the general meeting",
  "c": 0
 },
 {
  "a": "Voice",
  "b": "Exit",
  "s": "Works ex ante through a threat, and harms the manager ex post",
  "c": 1
 },
 {
  "a": "Risk based banking",
  "b": "Value based banking",
  "s": "Sustainability criteria integrated into credit risk management and reflected in the risk premium",
  "c": 0
 },
 {
  "a": "Risk based banking",
  "b": "Value based banking",
  "s": "Represented by the Global Alliance for Banking on Values",
  "c": 1
 },
 {
  "a": "Catastrophe bond",
  "b": "Parametric insurance",
  "s": "The issuer may skip or defer scheduled payments after a catastrophic loss",
  "c": 0
 },
 {
  "a": "Catastrophe bond",
  "b": "Parametric insurance",
  "s": "Payout triggered automatically by a measured parameter",
  "c": 1
 },
 {
  "a": "Scope 1",
  "b": "Scope 3",
  "s": "Combustion of the products a company sells",
  "c": 1
 },
 {
  "a": "Scope 2",
  "b": "Scope 3",
  "s": "Purchased electricity, heat and steam",
  "c": 0
 },
 {
  "a": "Scope 1",
  "b": "Scope 2",
  "s": "A company's own kilns and its own vehicle fleet",
  "c": 0
 }
];
