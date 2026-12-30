# Step 7: Choose your vertical

**Done when:** `venture/docs/vertical-decision.md` has the body of work in one sentence, the eight tests scored with their evidence, and the beachhead with why I can reach and win it, and the decision is recorded in `venture/docs/decision-log.md`.

## Name the work (my own answers, written before the prompt)

### 1. What can I build with AI that was impossible for me two years ago?

Before AI, companies sold tools, called SaaS, and two years ago all the code had to be written by hand. There were no AI-native startups whose AI does an employee's real work. I will build Ledger Desk. The work it does used to be done by accountants, and with Ledger Desk the AI will work like a real accountant, which was not possible two years ago.

### 2. What work that once needed a large team could one or two people and their AI agents now do, for customers in any country?

Companies used to need employees to do all the work. In an AI-native company, one or two people work with AI agents that do the work, but one person stays accountable. That is the AI-native startup I am building with Ledger Desk.

### 3. Who could my first ten paying customers be, and how would I reach them?

I have no paying customers yet. They could be small shop owners, including grocery shops. I don't know yet how I would reach them.

## What I did

- Named the body of work with my co-founder, one question at a time: the monthly close for independent mini-marts with one to three stores, by the fifth working day (`venture/docs/vertical-decision.md`, section 1). I narrowed it from "small grocery shops" to mini-marts myself.
- Heard Claude's case against the vertical (five reasons, as a sceptical investor) before scoring it.
- Scored the eight tests: 8 of 16. Test 1 passes; tests 2, 3, 4, 6, 7 and 8 score 1 with an open question for a later step; test 5 (reach twenty buyers in a month) scores 0. I lowered test 6 from 2 to 1 after Claude challenged it, and kept test 5 at 0 even after naming channels, because none is tested.
- Chose the beachhead (mini-marts in my own city that run a POS), selling finished work, and native first. Claude argued for dropping the POS condition to make reach easier; I kept it.
- Rewrote the company's instructions in `venture/AGENTS.md` (`venture/CLAUDE.md` imports it) and added six step 7 decisions to `venture/docs/decision-log.md`.

## Gilsdorf grades

Round 1 (Claude's grades, with the work-checker report as evidence):

| Area | Grade | Evidence |
| --- | --- | --- |
| Correctness | 9.0 | Every score has evidence or a named open question (testing target 1); test 8 is scored 1 with the AI-expert route and a named route to a signature (testing target 2). Opinions are labelled as opinions. Fixed: the decision log rows did not name step 7, and one source was not linked |
| Safety, tenant isolation and privacy | 10 | The checker found no key, token, password or connection string, and no real person's email or phone. No names of real people or customers' data. No product code yet, so tenant isolation does not apply |
| Clarity for a reader | 9.0 | Six sections in the README's order, a scoring table and a total. Fixed: added the date and a link to the decision log at the top |

Round 2 (after the fixes): correctness 9.5/10, safety and privacy 10/10, clarity 9.5/10.

Open: syncing my fork with the academy repo.

## What I would do differently

- Read the required reading (Sell the work, not the software, and the three pages after it) in full before starting the step, not during it.
- Read `docs/piggyback-protocol-pivot.md` before choosing the entry route. I missed both PPP practice questions (5 and 6).

## Practice questions

Practice: 9 of 11 (1 D, 2 B C, 3 A, 4 D, 5 A, 6 C, 7 B, 8 A, 9 D, 10 B, 11 B)
Missed: 5 (Domain 3, 3.1, re-read Key concepts), 6 (Domain 3, 3.1, re-read Key concepts)

Answered on my own, one at a time, with the practice-questions skill. On question 7 I briefly typed D, then confirmed my first answer, B. Also re-read for my misses: `docs/piggyback-protocol-pivot.md`, "The three moves", "Two routes" and "Choosing a market for PPP".

## Reflection

- What I learned: how to choose a vertical and narrow it down. For the first time I answered this many business questions, and I learned how I will work from here on. I also learned that we sell finished work, not software.
- What was hard and how I got past it: making the decisions was hard, because so many of the questions were about the business side.
- What I will learn next on my own: the PPP strategy.
