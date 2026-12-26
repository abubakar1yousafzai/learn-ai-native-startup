# Step 00: Readiness Check, Notes

## The four founder checks

### A. Time for real people

- Hours: 6 to 8 hours a day, Monday to Friday, 10 am to 6 pm. That is 30 to 40 hours a week, more than the 20 hours a week pace.
- Hours in my customers' working day: most of them. Small business owners usually work 10 am to 6 pm on weekdays, so interviews and pilot calls can fit inside my working hours (if my customers are in a similar time zone).
- Result: ready.

### B. Accounts and money

- A computer I can install software on: yes.
- A Claude plan with Claude Code (or a ChatGPT plan with Codex): yes.
- A GitHub account: yes.
- Monthly budget for the company: USD 20.
- Note: most services have free tiers while building (docs/costs.md). A paid Cloudflare Workers plan is likely from step 26 or at launch, and the privacy filter container (step 31) needs it, so I will review this budget before step 26. Spending limits are set in steps 2 and 5.
- Result: ready.

### C. Your venture

- My company does bookkeeping and the monthly close with AI Workers: Ledger Desk, the academy's default venture.
- It serves small businesses and retailers.
- Path: build Ledger Desk first through the whole academy, then switch my finished work to my own domain with a Domain Switch Fork.
- Result: ready.

### D. Your partner or committed expert

- My role: builder.
- Domain expert: AI expert for now, still looking for a qualified accountant.
- Working: solo.
- Rules I follow until a human expert joins (docs/one-person-unicorn.md): interview the AI on real-looking cases, verify every key claim against a primary source, record each rule as "AI expert, verified against [source]" with me as the person who checked it, and have a qualified person sign anything high-stakes before a customer relies on it.
- Result: ready.

## The seven toolkit tests

### 1. Direct Claude Code (or Codex) from a spec and failure tests

- Work: `toolkit-test-1/SPEC.md` (10-line spec) and `toolkit-test-1/daysOverdue.test.ts` (12 failing tests, more than the 3 asked for, covering not due, due today, overdue, month, year and leap-day boundaries, and bad input).
- Before the code: all 12 tests failed (no `daysOverdue.ts` yet).
- Claude wrote `toolkit-test-1/daysOverdue.ts`. After: 12 of 12 tests pass (`node --test daysOverdue.test.ts`).
- Tests not edited: the SHA-256 fingerprints of the test file and the spec were the same before and after.
- Explaining the function: I explained the date pattern, milliseconds per day, the `match` check, why `month - 1` is there (JavaScript counts months from 0), the impossible-date check, the conversion to a day number, and `Math.max(0, now - due)` (a bill not yet due gives 0).
- Result: pass (my decision; this is a self-check).

### 2. Read a short TypeScript file

- Work: Claude wrote `toolkit-test-2/bankTotals.ts` (about 40 lines, no explanation). I read it without help.
- What each function takes and returns:
  - `parseCsv`: takes the CSV text; trims it, splits it into lines, skips the header and splits each line on commas; returns a list of bank lines (date, description, amount).
  - `monthOf`: takes a date; returns the year and month (with `slice`).
  - `totalByMonth`: takes the bank lines; returns the total for each month (`?? 0` starts a month's total from 0).
  - `monthlyTotals`: takes the CSV text; returns a plain object of monthly totals, sorted by month.
- Lines that wait (`await`): none. Nothing waits for a file, the network or a database.
- One way the code could go wrong: `row.split(",")` breaks when a description has a comma (for example `2026-01-05,Rent, January,500`). Then `amount` is " January", `Number(" January")` is `NaN`, and the whole January total becomes `NaN`.
- Result: pass (my decision; this is a self-check).

### 3. Branch, commit and push in GitHub Desktop

- My fork is cloned (`origin` is my fork, `upstream` is the academy repo).
- I already use GitHub Desktop for branches, commits, pushes and pulls.
- Claude made no commit, tag or push.
- To finish: I commit this step as `step-00: readiness check`, tag it `step-00-done` and push, all in GitHub Desktop.
- Result: pass (my decision, based on my experience; it shows on my fork once I push the commit and tag).

### 4. Deploy a Worker that reads a Neon table

- Work: `toolkit-test-4/` (a Worker that returns the row count of a one-table Neon database, `bank_lines`, with 3 rows).
- I created the Neon project and table myself, and put the connection string in `.dev.vars` myself (never in the chat).
- Locally (`wrangler dev`) and deployed, the Worker answered `{"table":"bank_lines","rows":3}`.
- I added the connection string as a Worker secret myself, in my own terminal.
- `.dev.vars` is git-ignored, and no connection string is in any file Git would commit (only a fake example in `.dev.vars.example`).
- I deleted the Worker and the Neon project myself. Checked after: the Worker URL returns 404 and the Worker no longer exists on the account; the old connection string no longer connects.
- Deployed to my existing Cloudflare account as a separate Worker, so my other project was not touched.
- Result: pass.

### 5. Explain an agent loop, a tool and an MCP server

My answers, written without help, then checked by Claude against lessons 21.1 and 17.1 (Claude's additions from the lessons are in brackets):

- **Model call:** I send a prompt and get an answer back. [Each call sends the instructions, the whole conversation and the tools; the model remembers nothing between calls.]
- **Token:** the text I send is cut into tokens, and the model's answer comes back in tokens too. [Both are counted and paid for.]
- **Tool:** an action the model can use, such as reading my email. It can only use the tools it is given: with only a read tool, it can read but not send. [The model only asks for a tool; my code, or the AI app, decides whether it runs and runs it.]
- **Agent loop:** give the model a job; it asks for a tool, the result goes back, it asks for another, and so on. It keeps going until the job is done. [It ends when the model stops asking for tools, or when my code's limits stop it.]
- **MCP server:** a program that offers tools to an AI app such as Claude, for example Canva's. I connect it to Claude, and Claude can then work in that service through its tools.
- **AI Worker:** an AI that does a job end to end, like an employee in a company, built from an agent loop, tools and MCP connections.

- Result: pass.

### 6. Write an Agent Skill that Claude picks at the right time

- Work: I wrote `toolkit-test-6/interview-debrief/SKILL.md` myself. Its description says when to use it (rough notes from an interview that already happened) and when not to (planning an interview, writing its questions, explaining interviewing, or summarizing meetings, articles, emails or job interviews). Its instructions give the three parts (what confirmed, what challenged, what surprised), forbid invented details, and leave out identifying details.
- Claude copied it to `.claude/skills/interview-debrief/` so Claude Code finds it.
- I gave three requests, each in a new session: one with made-up interview notes (should use the skill) and two that should not.
- The skill ran once, for the interview notes request. Claude confirmed from the session transcripts that only that session launched it.
- Result: pass.

### 7. Build a golden set and price a model call

- Golden set: I wrote `toolkit-test-7/golden.csv` myself, five bank lines with the right category for each (Fuel, Salary, Rent, Utilities, Bank Fees).
- Run: once, through Workers AI (`@cf/meta/llama-4-scout-17b-16e-instruct`), with a local Worker Claude wrote (`toolkit-test-7/`). Output saved in `toolkit-test-7/run-output.txt`. Two earlier models were tried and dropped (one deprecated, one spent its tokens on hidden reasoning); they are not part of the run.
- Tokens for the run: 336 input, 11 output.
- Published price (Cloudflare's model catalog): USD 0.27 per million input tokens, USD 0.85 per million output tokens.
- My score: 5 of 5 right = 100%.
- My cost: (336 × 0.27 ÷ 1,000,000) + (11 × 0.85 ÷ 1,000,000) = USD 0.00010007, about one hundredth of a cent.
- Claude's check: the score and the cost both match.
- Actual charge: none. The run used under 20 neurons, well inside Workers AI's free daily allowance of 10,000 neurons.
- Result: pass.

## Where I start

- Founder checks: all four ready.
- Toolkit tests: all seven recorded as pass. Tests 4 to 7 passed on Claude's check. Tests 1, 2 and 3 are pass by my own decision (this is a self-check).
- I start at **step 7**. If I find a gap later, steps 1 and 3 teach what tests 1 to 3 cover.

## Reflection

- What I learned: how to read a TypeScript file, and how to use a golden set to test a model's output.
- What was hard and how I got past it: running the golden set test was a little hard, because I needed a model that reports token counts, and the Workbench was not free on my plan. I solved it with Cloudflare Workers AI on my existing Cloudflare account, within its free daily allowance.
- What I will learn next on my own:
