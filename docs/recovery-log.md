# Recovery log

One entry per run: date, page, what changed, why. Rules: CLAUDE.md "RECOVERY MODE".

- 2026-12-23: Recovery mode started. No page changes. Plan: docs/research/2026-12-23-google-demotion-recovery-plan.md

## 2026-12-23 (night run): plan step 2, core page 1 of 5: /free-mock-interview

- Page: /free-mock-interview (address, title, H1 and FAQ wording kept). Commit 63fc027, Vercel success,
  checked live.
- What changed:
  - Before, the page was only the voice-interview picker (needs sign-in), a three-step strip, a row of links
    and 4 FAQs. A visitor without a microphone or account had nothing to do.
  - Added a warm-up deck that works with no mic and no sign-in: one question from each of the 19 role
    guides (reported questions first, e.g. Meta, Google, Amazon, McKinsey), with "what they listen for" to
    tick off. "Say it out loud" now jumps to the picker on the same page (new `outLoudHref` prop on
    PracticeDeck; other pages unchanged).
  - Added "How to tell if your answer was good": five points that work for any spoken answer.
  - Added a worked example (our own, labelled): one weak and one strong answer to "a time you could not meet
    a deadline", plus the follow-up an interviewer would ask.
  - Added a 30-minute practice plan (read, talk, score, retry).
  - Replaced the link chips with two real questions per role, written into the page HTML, each card linking
    to that role's full list.
  - FAQ: added "which round should I pick if my role isn't listed" and "how many mocks", and made clear the
    warm-up needs no sign-in. Tough Tongue AI is named once in the kicker as "our product".
  - Lesson Cards styling for the header and new sections (no serif kicker).
- Why: the plan says this page must be the best on the web for its job: "start practising on the page,
  questions by role, how scoring works". It now has a working no-sign-in tool, real sourced questions and a
  worked example that a reader can't get from a page that only embeds a widget.
- Not done: no IndexNow kick, no new pages, nothing removed or redirected. I could not open the page in a
  local browser (contentlayer crashes the dev server in the cloud box), so the check was the page's text on
  the live site, not a screenshot.
- Next run: plan step 2, /build-resume + /cv-templates.

### Proposals for Rahul

- None this run.

Summary for Rahul:

1. The free mock interview page now gives people something to do without a mic or a login: practice cards with real questions from all 19 roles.
2. It also explains how to tell a good answer from a weak one, with a before-and-after example, and shows two real questions for each role.
3. Same address and title, nothing deleted, deploy is live. Next up is the resume builder and CV templates pages.
