# EMyth writing rules

<!-- Generated from EMyth.com design-system/writing/rules.ts by `npm run writing`. Edit rules.ts, not this file. -->

What each rule in the EMyth Vale style checks, with examples. How to install it is in the [README](README.md).

- **Must fix**: an error. Fix it before the copy goes out.
- **Check**: a warning. A person decides; some are right in context.
- **Suggestion**: worth a look, often fine as it is.
- **Proposed**: not confirmed yet, so it is never an error.

## Times and time zones

### Write a time with a capital AM or PM after a space: 1 PM, 11:30 AM.

Must fix · In the email editor. Vale rule `EMyth.TimeFormat`.

- Do: Starts at 9 AM PT.
- Do: At 11:30 AM PT.
- Don’t: Starts at 9am PT.
- Don’t: From 4 p.m. PT.
- Don’t: At 1PM PT.

### Leave off :00 for a time on the hour: 1 PM, not 1:00 PM.

Must fix · In the email editor. Vale rule `EMyth.TimeOnTheHour`.

- Do: From 10 AM – 11 AM PT.
- Do: From 10:30 AM – 11:30 AM PT.
- Don’t: From 10:00 AM – 11 AM PT.

### Write a time range with AM or PM on both times and a spaced en dash: 1 PM – 2 PM PT.

Must fix · In the email editor. Vale rule `EMyth.TimeRange`.

- Do: From 1 PM – 2 PM PT.
- Do: From 11:30 AM – 12:30 PM PT.
- Don’t: From 1-2 PM PT.
- Don’t: From 1 PM - 2 PM PT.
- Don’t: From 1 PM–2 PM PT.
- Don’t: From 10 AM to 10:30 AM PT.

### Give times in Pacific Time only, written PT after the time. A time filled in for one person in their own zone keeps that zone: 10 AM – 10:30 AM CT.

Must fix · In the email editor. Vale rule `EMyth.TimeZone`.

- Do: At 9 AM PT.
- Do: We work across the Pacific Northwest.
- Don’t: 9 AM PT/12 PM ET
- Don’t: At 4 PM PST.
- Don’t: At 9 AM Pacific Time.

### Every time someone schedules around ends with PT (or their own zone when it’s filled in for them).

Check · In the email editor. Vale rule `EMyth.TimeNeedsZone`.

- Do: Join us at 9 AM PT on Tuesday.
- Do: Every Tuesday, 9 AM – 10 AM PT.
- Do: Your call is at 10 AM – 10:30 AM CT.
- Don’t: Join us at 9 AM on Tuesday.

### Write 12 PM, not noon, in a time.

Must fix · In the email editor. Vale rule `EMyth.TimeNoon`.

- Do: Starts at 12 PM PT.
- Do: Back by noon tomorrow.
- Don’t: Starts at noon PT.
- Don’t: 9 AM PT/NOON ET

## Dates and days

### Spell out days of the week. Where space is short, use three letters with no period: Mon, Tue, Wed, Thu, Fri, Sat, Sun (Mon–Thu).

Check · Proposed · In the email editor. Vale rule `EMyth.DateDayAbbreviation`.

- Do: Workshop, Monday-Thursday
- Do: Workshop (Mon–Thu)
- Do: Social Hour (Fri)
- Do: Sat down with a coach.
- Don’t: Workshop (M-Th)
- Don’t: Tues. at 9 AM PT
- Don’t: Fri. at 9 AM PT

### Spell out months: January 4, not Jan 4.

Must fix · In the email editor. Vale rule `EMyth.DateMonthAbbreviation`.

- Do: Starts January 19.
- Don’t: Starts Jan 19.
- Don’t: By Feb. 2

### No st, nd, rd or th after a date that follows its month: January 4, not January 4th.

Must fix · In the email editor. Vale rule `EMyth.DateOrdinal`.

- Do: Join by January 4.
- Do: Submit by the 25th of each month.
- Don’t: Join by January 4th.

### Write dates in words for readers: Monday, January 4, 2027, not 1/4/27.

Check. Vale rule `EMyth.DateNumeric`.

- Do: The offer ends January 4.
- Don’t: The offer ends 1/4/27.

## Punctuation

### No Oxford comma, ever: sales, marketing and finance. (A warning, because a script can’t always tell a list from two clauses.)

Check. Vale rule `EMyth.PunctOxfordComma`.

- Do: We help with sales, marketing and finance.
- Do: When you run a business, the day runs late, and that’s fine.
- Do: It slides to next week, then next month, and eventually away.
- Do: When someone leaves, the role stays, and the next person learns it.
- Don’t: We help with sales, marketing, and finance.

### Never more than one exclamation point. In an interrobang the question mark comes first: ?!

Must fix · In the email editor. Vale rule `EMyth.PunctExclamation`.

- Do: We did it!
- Do: Really?!
- Don’t: We did it!!
- Don’t: Really!?

### For an aside, use an em dash with no spaces (—), not a spaced hyphen or two hyphens. A spaced en dash (–) is only for time ranges.

Check · In the email editor. Vale rule `EMyth.PunctDash`.

- Do: The core experience—meetings and content—matters.
- Do: From 1 PM – 2 PM PT.
- Don’t: The core experience - meetings and content - matters.
- Don’t: Wait--really?
- Don’t: Our Team – all of us – helps.

### No spaces around an em dash.

Check · In the email editor. Vale rule `EMyth.PunctEmDashSpaces`.

- Do: Our Team—all of us—helps.
- Don’t: Our Team — all of us — helps.

### One space after a period.

Check. Vale rule `EMyth.PunctDoubleSpace`.

- Do: It works. Try it.
- Don’t: It works.  Try it.

### P.S. is capitals with periods.

Check · In the email editor. Vale rule `EMyth.PunctPs`.

- Do: P.S. One more thing.
- Don’t: PS: one more thing.
- Don’t: P.S one more thing.
- Don’t: PS. One more thing.

### Write “and”, not &, unless it is part of a name (P&L, Q&A).

Check. Vale rule `EMyth.PunctAmpersand`.

- Do: Sales and marketing
- Do: Your P&L
- Do: Smith & Sons Plumbing
- Don’t: Sales & marketing

## Numbers and money

### Show cents only when there are some: $50, not $50.00.

Must fix · In the email editor. Vale rule `EMyth.MoneyCents`.

- Do: Just $50 a month.
- Do: It’s $56.25 a month.
- Don’t: Just $50.00 a month.

### Use the % sign after a number: 20%, not 20 percent.

Check. Vale rule `EMyth.NumberPercent`.

- Do: Up 20%.
- Do: The percent in target.
- Don’t: Up 20 percent.

## EMyth names and terms

### Write EMyth with a capital E and M. E-Myth only in E-Myth Worldwide, Inc. and book titles.

Must fix · In the email editor. Vale rule `EMyth.NameEmyth`.

- Do: Join EMyth Connect.
- Do: The E-Myth Revisited
- Don’t: Join Emyth Connect.
- Don’t: The E Myth Approach

### Use E-Myth only for the legal name, book titles and “the E-Myth” itself (the myth the books are named for).

Check · In the email editor. Vale rule `EMyth.NameLegalEMyth`.

- Do: The E-Myth Revisited
- Do: E-Myth Worldwide, Inc.
- Do: The E-Myth is a fatal assumption.
- Don’t: Our E-Myth Coaching
- Don’t: Join the E-Myth Coaching Program.

### Capitalize Free Coaching Session (a lowercase “free” only on purpose, for impact).

Check · In the email editor. Vale rule `EMyth.TermFreeCoachingSession`.

- Do: Try a Free Coaching Session.
- Don’t: Try a free coaching session.

### Say EMyth Perspective for EMyth’s point of view. The EMyth Approach is only the document of that name.

Suggestion · In the email editor. Vale rule `EMyth.TermEmythPerspective`.

- Do: The EMyth Perspective says systems run the business.
- Don’t: The EMyth Approach says systems run the business.

### The workshop is the Work ON It Workshop. Capital ON and IN are for contrasting working on the business with working in it (work ON your business, not IN it); for any other emphasis, use italics.

The check looks only at the workshop’s name. Capitals elsewhere are left to the writer.

Check · Proposed · In the email editor. Vale rule `EMyth.TermWorkOnIt`.

- Do: Join a Work ON It Workshop.
- Do: Work ON your business, not IN it.
- Don’t: Join a Work On It Workshop.
- Don’t: Join a Work on it Workshop.

### Don’t say “fellow members” to the public.

Check · In the email editor. Vale rule `EMyth.TermFellowMembers`.

- Do: Meet other owners in EMyth Connect.
- Don’t: Meet your fellow members.

### Email addresses are lowercase.

Check · In the email editor. Vale rule `EMyth.TermEmailLowercase`.

- Do: Email support@emyth.com.
- Don’t: Email Support@EMyth.com.

## Spelling and words

### US English spelling.

Must fix · In the email editor. Vale rule `EMyth.WordUsSpelling`.

- Do: Pick your favorite color.
- Do: We organize it.
- Don’t: Pick your favourite colour.
- Don’t: We organise it.

### Write regardless, never irregardless.

Must fix · In the email editor. Vale rule `EMyth.WordIrregardless`.

- Do: Regardless of size.
- Don’t: Irregardless of size.

### Not “comprised of”: the Program comprises seven modules, or is made up of them.

Check · In the email editor. Vale rule `EMyth.WordComprisedOf`.

- Do: The Program comprises seven modules.
- Don’t: The Program is comprised of seven modules.

### Don’t say “numbers” in general. Say cash, revenue, profit or metrics.

Suggestion. Vale rule `EMyth.WordNumbers`.

- Do: Know your cash flow.
- Don’t: Know your numbers.

## Bulleted lists

### Use a period on a bullet only if it’s a complete sentence, and keep each list all sentences or all fragments.

A short item that finishes the lead-in takes a period (“Employee benefits include:” then “A 401k.”). Items under a lead-in that is already a full sentence (“You’ll receive the following benefits:” then “401k”) or under a label (“Agenda:”) don’t. The check is a warning: it finds a list that mixes items with and without periods, and you decide which way is right.

Check. Vale rule `EMyth.ListMixedPeriods`.

- Do:

  > Employee benefits include:
  >
  > - A 401k.
  > - Dental care.

- Do:

  > You’ll receive the following benefits:
  >
  > - 401k
  > - Dental care

- Do:

  > Before the call:
  >
  > - Look over your results. They show where you stand.
  > - Bring one question you want answered.

- Don’t:

  > Benefits:
  >
  > - A 401k.
  > - Dental care

- Don’t:

  > Benefits:
  >
  > - A 401k.
  > - Dental (full)

- Don’t:

  > Benefits:
  >
  > - A 401k.
  > - Dental care
  > - Vision.

- Don’t:

  > This week:
  >
  > - Book your call
  > - Bring your numbers. We’ll go through them together.


### Capitalize the first word of each bullet.

Check. Vale rule `EMyth.ListCapitalFirstWord`.

- Do:

  > Agenda:
  >
  > - Welcome
  > - Your results

- Do:

  > Bring:
  >
  > - iPhone or laptop
  > - Your numbers

- Don’t:

  > Agenda:
  >
  > - welcome
  > - Your results


## Email subject lines

### Subject lines are sentence case with no period.

Must fix. Vale rule `EMythSubject.SubjectPeriod`.

- Do: The battle is real
- Do: Still want those 30 minutes?
- Don’t: The battle is real.
- Don’t: The Challenge starts today. The annual offer ends today.

## Rules from Vale packages

Turned on one at a time where they agree with our guides.

- `Vale.Spelling` (Check): Catches typos. Names and EMyth terms are in .vale/styles/config/vocabularies/EMyth/accept.txt.
- `Vale.Repetition` (Must fix): Catches a word typed twice (“the the”).
- `Microsoft.Contractions` (Suggestion): Use contractions: we’ll, don’t, there’s (2026; 2020 p11).
- `write-good.Passive` (Suggestion): Prefer the active voice (2020 p5).
- `Google.LyHyphens` (Check): No hyphen after an -ly adverb: an easily documented system (2020 p17).
- `Microsoft.Wordiness` (Suggestion): Plain English: use, not utilize (design skill).
- `proselint.CorporateSpeak` (Suggestion): No business-speak (design skill).
- `proselint.Cliches` (Suggestion): Say it plainly, in our own words (design skill).
- `Readability.FleschKincaid` (Suggestion): Plain English: flags text above the reading grade the rule sets.
