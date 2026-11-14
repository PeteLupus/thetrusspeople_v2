# Field notes

Unticked items are unprocessed — voiced/typed from the phone via Jarvis. CC surfaces these on session start.

- [x] Add tradesorted feedback for Jess from last call: dismissive, didn't hang up, misheard Coolaroo. Note agent's good background noise.  _(field 2026-09-21 14:10)_
  > Misrouted: this is TradeSorted. Actioned 22 Sep in `products/tradesorted/voice/tradesorted/test-log.md` and its WORKLOG; the router now knows the tradesorted slug.
  > raw: Jess didn’t hang up the phone at the end of the call and she was way to dismissive, just wanted to end the call. I like the background noise that the agent has makes it sound more real. And she didn’t catch the coolaroo suburb properly. 

Note this in tradesorted as a feedback from the last call for jess

- [ ] Next TTP job: add a little pull that keeps every website quote request somewhere permanent, because Resend keeps sent emails only 30 days. Not built yet; this note is the reminder.  _(desk 2026-11-14 23:20, order D-1114-7)_
  > raw: "shit mark that resend thing somewhere, when we execute the next thing for ttp in the future please mark to create a little pull to keep hte quotes somewhere where we can keep all of them."
  > The 30 days: Resend's pricing page, read 14 Nov 2026, recorded in `~/.claude/missions/customer-zero-ttp/quote-request-count.md`. It holds unless the account is on Enterprise, and the account's plan was not read. On 14 Nov Resend still held 10 form emails, the earliest from 19 Oct.
  > Open point, read 14 Nov: the Content Desk lead ledger (table `leads` in our Supabase project ttp-content-engine) already holds 28 enquiries from 11 Sep, matches Resend week for week where both reach, and nothing in its code or migrations deletes or expires a row. It is not airtight: the site's post to it gives up after three seconds and is not retried (`lib/leadLedger.ts`). Detail under "The lead ledger, read 14 or 15 Nov" in the same report.
