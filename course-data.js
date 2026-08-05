/* =========================================================================
   FINA 4110 — Lecture 3: Interest Rate Futures (Hull, Chapters 6 & 7)
   TRIAL VERSION — first 5 slides only, for an easier test run.

   Each slide: { id, title, bullets:[...], image:"slide-N.jpg",
                 mc:{q,options,correct} OR openQ:"..." }

   Odd slide numbers → MC quick check. Even slide numbers → open-ended guided check-in.
   No end-of-chapter test or reflection blocks in this trial — each slide's own
   check-in is the only assessment; the walkthrough ends after the last slide.
   Keep "images/" folder in the same directory as index.html when you deploy.
   ========================================================================= */

const SLIDES = [
  { id:1, title:"Lecture 3 — Interest Rate Futures", image:"slide-1.jpg", bullets:[
    "Chapter 6 & 7, Hull: Options, Futures and Other Derivatives (Pearson)."
  ], mc:{ q:"Which chapters of Hull's textbook does this lecture map to?", options:["Chapters 6 & 7","Chapters 1 & 2","Chapters 10 & 11","The whole book"], correct:0 } },

  { id:2, title:"3.1a Duration-based Hedging", image:"slide-2.jpg", bullets:[
    "Consider hedging a position in an interest-rate-dependent asset (e.g. a bond portfolio or money market security) using an interest rate futures contract.",
    "P = forward value of the portfolio being hedged at the maturity of the hedge (in practice, usually assumed equal to today's value); D_P = duration of the portfolio at the maturity of the hedge.",
    "V_F = contract price for one interest rate futures contract; D_F = duration of the asset underlying the futures contract at the maturity of the futures contract."
  ], openQ:"Before seeing the formula, what's your intuition: should a fund manager need MORE or FEWER futures contracts to hedge a portfolio with a LONGER duration (more interest-rate sensitivity)? Why?" },

  { id:3, title:"3.1b Duration-based Hedging", image:"slide-3.jpg", bullets:[
    "The number of contracts required to hedge against an uncertain Δy is N* = (P × D_P) / (V_F × D_F).",
    "This is also called the price sensitivity hedge ratio.",
    "Using it has the effect of making the duration of the entire position zero."
  ], mc:{ q:"What does the duration-based hedge ratio N* = (P·D_P)/(V_F·D_F) aim to achieve?", options:["Maximize the portfolio's duration","Make the duration of the entire (hedged) position zero","Double the portfolio's exposure to interest rates","Eliminate the need for any futures contracts"], correct:1 } },

  { id:4, title:"3.1c Duration-based Hedging", image:"slide-4.jpg", bullets:[
    "Interest rates and futures prices move in opposite directions.",
    "A company in a position to lose money if interest rates DROP should hedge by taking a LONG futures position.",
    "A company in a position to lose money if interest rates RISE should hedge by taking a SHORT futures position.",
    "The hedger tries to choose a futures contract so the duration of the underlying asset is as close as possible to the duration of the asset being hedged."
  ], openQ:"Interest rates and futures prices move in opposite directions. Using that fact, explain in your own words why a company worried about RISING rates should go SHORT futures, not long." },

  { id:5, title:"Q1. Duration-based hedge", image:"slide-5.jpg", bullets:[
    "(Example 6.6) It's August 2; a fund manager with $10 million in government bonds is concerned rates will be highly volatile over the next 3 months.",
    "The fund manager decides to use the December T-bond futures contract to hedge the portfolio.",
    "Current futures price is 93.0625; each contract is for $100,000 face value, so the futures contract price is $93,062.50."
  ], mc:{ q:"Why does the fund manager choose to hedge with T-bond FUTURES rather than doing nothing?", options:["Futures eliminate all possible losses with certainty","Futures let the manager offset the portfolio's interest-rate risk given expected volatility over the next 3 months","Futures always increase portfolio returns","Futures are required by law for bond portfolios"], correct:1 } }
];
