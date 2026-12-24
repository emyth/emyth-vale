// EMyth writing rules: the one source for the EMyth Vale style. Edit rules here, nowhere else.
// `npm run build` turns this file into the packages (EMyth/, EMythSubject/), profile/.vale.ini and RULES.md.
// `npm test` runs every example through Vale. Never edit the generated files by hand: `npm run check` fails.
//
// Sources, newest first:
//   EMyth = decisions by EMyth (December 2026) where the guides disagreed or were silent.
//   2026  = "EMyth Writing Publication & Standards 2026".
//   2020  = "EMyth Grammar and Mechanics Style Guide" V1, August 2020 (page numbers below).
//
// status "agreed": the sources agree, or EMyth decided. status "proposed": not confirmed yet.
// A proposed rule is never an error, so it never fails a check.
//
// level "error" must be fixed. "warning" is reported and reviewed. "suggestion" is shown in full reports.
// Patterns are regular expressions for Vale (regexp2: lookarounds work), written so JavaScript reads them the
// same way: flags g and i only, no named groups.

export type Level = 'error' | 'warning' | 'suggestion';

export interface Rule {
  id: string;
  topic: string;
  /** The standard in plain words, as the guide shows it. */
  rule: string;
  /** More detail for the guide, under the rule. */
  note?: string;
  /** What a reader sees on a finding. {match} is the text found, {swap} the replacement from swap. */
  message: string;
  level: Level;
  status: 'agreed' | 'proposed';
  source: string;
  pattern: RegExp;
  /** Lower-case wrong word -> right word, for word lists (a Vale substitution rule). */
  swap?: Record<string, string>;
  /** Where the rule applies. Default: everywhere. "subject" rules go in the EMythSubject style. */
  fields?: ('subject' | 'body')[];
  /** "raw": the pattern sees the whole Markdown text, list markers and line breaks included (Vale's raw scope). */
  scope?: 'raw';
  examples: { bad: string[]; good: string[] };
}

const words = (map: Record<string, string>, flags = 'gi') =>
  new RegExp(`\\b(?:${Object.keys(map).sort((a, b) => b.length - a.length).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+')).join('|')})\\b`, flags);

const US_SPELLING: Record<string, string> = {
  colour: 'color', colours: 'colors', coloured: 'colored', favourite: 'favorite', favourites: 'favorites', favour: 'favor',
  behaviour: 'behavior', behaviours: 'behaviors', honour: 'honor', labour: 'labor', neighbour: 'neighbor',
  organise: 'organize', organised: 'organized', organises: 'organizes', organising: 'organizing', organisation: 'organization',
  organisations: 'organizations', realise: 'realize', realised: 'realized', recognise: 'recognize', recognised: 'recognized',
  prioritise: 'prioritize', prioritised: 'prioritized', systematise: 'systematize', systemise: 'systematize', apologise: 'apologize',
  summarise: 'summarize', optimise: 'optimize', maximise: 'maximize', minimise: 'minimize', emphasise: 'emphasize',
  analyse: 'analyze', analysed: 'analyzed', centre: 'center', centres: 'centers', centred: 'centered', programme: 'program',
  programmes: 'programs', cancelled: 'canceled', cancelling: 'canceling', travelled: 'traveled', travelling: 'traveling',
  modelling: 'modeling', labelled: 'labeled', cheque: 'check', catalogue: 'catalog', licence: 'license', defence: 'defense',
  fulfil: 'fulfill', fulfilment: 'fulfillment', enrolment: 'enrollment', whilst: 'while', amongst: 'among', learnt: 'learned',
  practise: 'practice', judgement: 'judgment', cosy: 'cozy',
};

const TIME = String.raw`\d{1,2}(?::\d{2})?`;
const SP = String.raw`[ \u00a0\u202f]`;
// Words after "E-Myth" in the legal name and the book titles.
const BOOKS = 'Worldwide|Revisited|Mastery|Manager|Enterprise|Contractor|Physician|Attorney|Accountant|Dentist|Vision|Chiropractor|Bookkeeper|Real Estate|Insurance|Nutritionist|Landscape|Architect|Financial|Optometrist|Veterinarian|Nonprofit';
const MONTH = 'January|February|March|April|May|June|July|August|September|October|November|December';

export const RULES: readonly Rule[] = [
  // ---------- Times ----------
  {
    id: 'time.format', topic: 'Times and time zones', level: 'error', status: 'agreed',
    rule: 'Write a time with a capital AM or PM after a space: 1 PM, 11:30 AM.',
    message: 'Write the time as “1 PM” or “11:30 AM”: a space, then capital AM or PM.',
    source: 'EMyth 2026 (replaces 2020 p13 “4pm” and 2026 “9am”)',
    pattern: new RegExp(String.raw`\b${TIME}(?:[ap]m|[ap]\.m\.|[AP]\.M\.|[AP]M)(?![A-Za-z])|\b${TIME}${SP}(?:[ap]m|[ap]\.m\.|[AP]\.M\.)(?![A-Za-z])`, 'g'),
    examples: { bad: ['Starts at 9am PT.', 'From 4 p.m. PT.', 'At 1PM PT.'], good: ['Starts at 9 AM PT.', 'At 11:30 AM PT.'] },
  },
  {
    id: 'time.on-the-hour', topic: 'Times and time zones', level: 'error', status: 'agreed',
    rule: 'Leave off :00 for a time on the hour: 1 PM, not 1:00 PM.',
    message: 'Leave off “:00”: write “{match}” without the zeros.',
    source: 'EMyth 2026; 2020 p13',
    pattern: new RegExp(String.raw`\b\d{1,2}:00(?=${SP}?(?:AM|PM|am|pm|a\.m\.|p\.m\.))`, 'g'),
    examples: { bad: ['From 10:00 AM – 11 AM PT.'], good: ['From 10 AM – 11 AM PT.', 'From 10:30 AM – 11:30 AM PT.'] },
  },
  {
    id: 'time.range', topic: 'Times and time zones', level: 'error', status: 'agreed',
    rule: 'Write a time range with AM or PM on both times and a spaced en dash: 1 PM – 2 PM PT.',
    message: 'Write the range as “1 PM – 2 PM PT”: AM or PM on both times and an en dash (–) with a space each side.',
    source: 'EMyth 2026 (replaces 2020 p13 “10:30am-12pm”)',
    pattern: new RegExp(String.raw`\b(?!${TIME}${SP}(?:AM|PM)${SP}–${SP}${TIME}${SP}(?:AM|PM)\b)${TIME}${SP}?(?:AM|PM|am|pm)?${SP}?(?:-|–|—|to)${SP}?${TIME}${SP}?(?:AM|PM|am|pm)\b`, 'g'),
    examples: { bad: ['From 1-2 PM PT.', 'From 1 PM - 2 PM PT.', 'From 1 PM–2 PM PT.', 'From 10 AM to 10:30 AM PT.'], good: ['From 1 PM – 2 PM PT.', 'From 11:30 AM – 12:30 PM PT.'] },
  },
  {
    id: 'time.zone', topic: 'Times and time zones', level: 'error', status: 'agreed',
    rule: 'Give times in Pacific Time only, written PT after the time. A time filled in for one person in their own zone keeps that zone: 10 AM – 10:30 AM CT.',
    message: 'Use Pacific Time only, written “PT” (not “{match}”) after the time. Only a time filled in for the reader in their own zone uses another zone.',
    source: 'EMyth 2026 (replaces 2020 p13 “PST” and 2026 “10:30am PST/1:30pm EST”)',
    pattern: /\b(?:EST|EDT|ET|CST|CDT|MST|MDT|PST|PDT|UTC|GMT|Eastern Time|Central Time|Mountain Time|Pacific Standard Time|Pacific Daylight Time)\b|(?<=\d (?:AM|PM) )(?:Pacific|Eastern|Central|Mountain)(?: Time)?\b/g,
    examples: { bad: ['9 AM PT/12 PM ET', 'At 4 PM PST.', 'At 9 AM Pacific Time.'], good: ['At 9 AM PT.', 'We work across the Pacific Northwest.'] },
  },
  {
    id: 'time.needs-zone', topic: 'Times and time zones', level: 'warning', status: 'agreed',
    rule: 'Every time someone schedules around ends with PT (or their own zone when it’s filled in for them).',
    message: 'Add “PT” after this time, unless it isn’t something people schedule.',
    source: 'EMyth 2026; 2020 p13',
    pattern: new RegExp(String.raw`\b${TIME}${SP}(?:AM|PM)\b(?!${SP}?[-–]${SP}?\d)(?!${SP}(?:PT|ET|CT|MT|EST|EDT|CST|CDT|MST|MDT|PST|PDT|Pacific|Eastern|Central|Mountain|UTC|GMT)\b)`, 'g'),
    examples: { bad: ['Join us at 9 AM on Tuesday.'], good: ['Join us at 9 AM PT on Tuesday.', 'Every Tuesday, 9 AM – 10 AM PT.', 'Your call is at 10 AM – 10:30 AM CT.'] },
  },
  {
    id: 'time.noon', topic: 'Times and time zones', level: 'error', status: 'agreed',
    rule: 'Write 12 PM, not noon, in a time.',
    message: 'Write “12 PM PT”, not “{match}”.',
    source: 'EMyth 2026, accepting the pick (2026 says “noon”)',
    pattern: /\b(?:12 [Nn]oon|[Nn]oon(?= ?(?:PT|ET|EST|PST)\b)|NOON)\b/g,
    examples: { bad: ['Starts at noon PT.', '9 AM PT/NOON ET'], good: ['Starts at 12 PM PT.', 'Back by noon tomorrow.'] },
  },

  // ---------- Dates and days ----------
  {
    id: 'date.day-abbreviation', topic: 'Dates and days', level: 'warning', status: 'proposed',
    rule: 'Spell out days of the week. Where space is short, use three letters with no period: Mon, Tue, Wed, Thu, Fri, Sat, Sun (Mon–Thu).',
    message: 'Spell out the day, or where space is short use three letters with no period (Mon, Tue, Wed, Thu, Fri): not “{match}”.',
    source: 'EMyth 2026 (short form proposed); 2020 p11; 2026',
    pattern: /\bM-(?:Th|F)\b|\b(?:Tues|Weds|Thur|Thurs)\b\.?|\b(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)\.(?= ?[\w(–-])/g,
    examples: { bad: ['Workshop (M-Th)', 'Tues. at 9 AM PT', 'Fri. at 9 AM PT'], good: ['Workshop, Monday-Thursday', 'Workshop (Mon–Thu)', 'Social Hour (Fri)', 'Sat down with a coach.'] },
  },
  {
    id: 'date.month-abbreviation', topic: 'Dates and days', level: 'error', status: 'agreed',
    rule: 'Spell out months: January 4, not Jan 4.',
    message: 'Spell out the month in “{match}”.',
    source: '2020 p11; 2026',
    pattern: /\b(?:Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept?|Oct|Nov|Dec)\.?(?= \d)/g,
    examples: { bad: ['Starts Jan 19.', 'By Feb. 2'], good: ['Starts January 19.'] },
  },
  {
    id: 'date.ordinal', topic: 'Dates and days', level: 'error', status: 'agreed',
    rule: 'No st, nd, rd or th after a date that follows its month: January 4, not January 4th.',
    message: 'Drop the ending: “{match}” should be the month and number only.',
    source: '2020 p11',
    pattern: new RegExp(String.raw`\b(?:${MONTH}) \d{1,2}(?:st|nd|rd|th)\b`, 'g'),
    examples: { bad: ['Join by January 4th.'], good: ['Join by January 4.', 'Submit by the 25th of each month.'] },
  },
  {
    id: 'date.numeric', topic: 'Dates and days', level: 'warning', status: 'agreed',
    rule: 'Write dates in words for readers: Monday, January 4, 2027, not 1/4/27.',
    message: 'Write the date with the month spelled out, not “{match}”.',
    source: '2020 p11; 2026',
    pattern: /\b\d{1,2}\/\d{1,2}\/(?:\d{4}|\d{2})\b/g,
    examples: { bad: ['The offer ends 1/4/27.'], good: ['The offer ends January 4.'] },
  },

  // ---------- Punctuation ----------
  {
    id: 'punct.oxford-comma', topic: 'Punctuation', level: 'warning', status: 'agreed',
    rule: 'No Oxford comma, ever: sales, marketing and finance. If a list reads wrong without it, reword the sentence. (A warning, because a script can’t always tell a list from two clauses.)',
    message: 'No Oxford comma: drop the comma before “and” or “or” at the end of a list.',
    source: 'EMyth 2026; 2026 (2020 p16 allowed exceptions)',
    // A list item is one to four words; a clause after "and" (", and you…", ", and the next person…") is not a list.
    pattern: /(?<=,(?: [^\s,.;:!?()]+){1,4}),(?= (?:and|or) (?!(?:you|we|I|it|they|he|she|there|this|that|the|a|an|then|so|now|still|eventually|finally|EMyth)\b|(?:that|it|there|you|we|they)[’']))/g,
    examples: { bad: ['We help with sales, marketing, and finance.'], good: ['We help with sales, marketing and finance.', 'When you run a business, the day runs late, and that’s fine.', 'It slides to next week, then next month, and eventually away.', 'When someone leaves, the role stays, and the next person learns it.'] },
  },
  {
    id: 'punct.exclamation', topic: 'Punctuation', level: 'error', status: 'agreed',
    rule: 'Never more than one exclamation point. In an interrobang the question mark comes first: ?!',
    message: 'Use one exclamation point, or “?!”, not “{match}”.',
    source: '2020 p19',
    pattern: /!{2,}|!\?|\?!{2,}/g,
    examples: { bad: ['We did it!!', 'Really!?'], good: ['We did it!', 'Really?!'] },
  },
  {
    id: 'punct.dash', topic: 'Punctuation', level: 'warning', status: 'agreed',
    rule: 'For an aside, use an em dash with no spaces (—), not a spaced hyphen or two hyphens. A spaced en dash (–) is only for time ranges.',
    message: 'Use an em dash with no spaces (—) for an aside, not “{match}”.',
    source: 'EMyth 2026; 2020 p17-18; 2026',
    pattern: /(?<!\b(?:AM|PM)) (?:-|--|–) | (?:-|--|–) (?!\d{1,2}(?::\d{2})? (?:AM|PM)\b)|\w--\w/g,
    examples: { bad: ['The core experience - meetings and content - matters.', 'Wait--really?', 'Our Team – all of us – helps.'], good: ['The core experience—meetings and content—matters.', 'From 1 PM – 2 PM PT.'] },
  },
  {
    id: 'punct.em-dash-spaces', topic: 'Punctuation', level: 'warning', status: 'agreed',
    rule: 'No spaces around an em dash.',
    message: 'Take out the spaces around the em dash.',
    source: '2020 p18',
    pattern: /[ \u00a0]+—|—[ \u00a0]+/g,
    examples: { bad: ['Our Team — all of us — helps.'], good: ['Our Team—all of us—helps.'] },
  },
  {
    id: 'punct.double-space', topic: 'Punctuation', level: 'warning', status: 'agreed',
    rule: 'One space after a period.',
    message: 'Use one space after the period.',
    source: '2020 p20',
    pattern: /(?<=[.!?]) {2,}(?=\S)/g,
    examples: { bad: ['It works.  Try it.'], good: ['It works. Try it.'] },
  },
  {
    id: 'punct.ps', topic: 'Punctuation', level: 'warning', status: 'agreed',
    rule: 'P.S. is capitals with periods.',
    message: 'Write “P.S.”, not “{match}”.',
    source: '2026',
    pattern: /(?<![\w.])(?:PS\.?|P\.S|ps\.?|p\.s\.?|Ps\.?)(?![\w.])/g,
    examples: { bad: ['PS: one more thing.', 'P.S one more thing.', 'PS. One more thing.'], good: ['P.S. One more thing.'] },
  },
  {
    id: 'punct.ampersand', topic: 'Punctuation', level: 'warning', status: 'agreed',
    rule: 'Write “and”, not &, unless it is part of a name (P&L, Q&A).',
    message: 'Write “and” instead of “&”, unless it’s part of a name.',
    source: '2020 p16',
    pattern: /\b(?![A-Z][\w’']* & [A-Z])[\w’']+ & [\w’']+/g,
    examples: { bad: ['Sales & marketing'], good: ['Sales and marketing', 'Your P&L', 'Smith & Sons Plumbing'] },
  },

  // ---------- Numbers and money ----------
  {
    id: 'money.cents', topic: 'Numbers and money', level: 'error', status: 'agreed',
    rule: 'Show cents only when there are some: $50, not $50.00.',
    message: 'Leave off “.00”: write the amount without cents.',
    source: '2020 p12',
    pattern: /\$\d[\d,]*\.00\b/g,
    examples: { bad: ['Just $50.00 a month.'], good: ['Just $50 a month.', 'It’s $56.25 a month.'] },
  },
  {
    id: 'number.percent', topic: 'Numbers and money', level: 'warning', status: 'agreed',
    rule: 'Use the % sign after a number: 20%, not 20 percent.',
    message: 'Use the % sign: “{match}”.',
    source: '2020 p12',
    pattern: /\b\d+(?:\.\d+)? ?percent\b/gi,
    examples: { bad: ['Up 20 percent.'], good: ['Up 20%.', 'The percent in target.'] },
  },

  // ---------- Names and terms ----------
  {
    id: 'name.emyth', topic: 'EMyth names and terms', level: 'error', status: 'agreed',
    rule: 'Write EMyth with a capital E and M. E-Myth only in E-Myth Worldwide, Inc. and book titles.',
    message: 'Write “EMyth”, not “{match}”.',
    source: '2020 p26; 2026',
    pattern: /\b(?:E-?myth|E ?MYTH|Emyth|eMyth|emyth|E Myth)\b(?![\w-]*\.(?:com|png|jpe?g|svg)\b)/g,
    examples: { bad: ['Join Emyth Connect.', 'The E Myth Approach'], good: ['Join EMyth Connect.', 'The E-Myth Revisited'] },
  },
  {
    id: 'name.legal-e-myth', topic: 'EMyth names and terms', level: 'warning', status: 'agreed',
    rule: 'Use E-Myth only for the legal name, book titles and “the E-Myth” itself (the myth the books are named for).',
    message: 'Write “EMyth” here. “E-Myth” is only for E-Myth Worldwide, Inc. and book titles.',
    source: '2020 p26; 2026',
    pattern: new RegExp(String.raw`(?<!\b[Tt]he )\bE-Myth\b(?![ \u00a0](?:${BOOKS}))|\b[Tt]he E-Myth(?= [A-Z])(?! (?:${BOOKS}))`, 'g'),
    examples: { bad: ['Our E-Myth Coaching', 'Join the E-Myth Coaching Program.'], good: ['The E-Myth Revisited', 'E-Myth Worldwide, Inc.', 'The E-Myth is a fatal assumption.'] },
  },
  {
    id: 'term.free-coaching-session', topic: 'EMyth names and terms', level: 'warning', status: 'agreed',
    rule: 'Capitalize Free Coaching Session (a lowercase “free” only on purpose, for impact).',
    message: 'Capitalize it: “Free Coaching Session”.',
    source: 'EMyth 2026; 2026 (2020 p9 had “free coaching session”)',
    pattern: /\b[Ff]ree coaching session\b/g,
    examples: { bad: ['Try a free coaching session.'], good: ['Try a Free Coaching Session.'] },
  },
  {
    id: 'term.emyth-perspective', topic: 'EMyth names and terms', level: 'suggestion', status: 'agreed',
    rule: 'Say EMyth Perspective for EMyth’s point of view. The EMyth Approach is only the document of that name.',
    message: 'For EMyth’s point of view, write “EMyth Perspective”. Keep “EMyth Approach” only for the document.',
    source: 'EMyth 2026, accepting the pick; 2026 (2020 p7 listed The EMyth Approach)',
    pattern: /\bEMyth Approach\b/g,
    examples: { bad: ['The EMyth Approach says systems run the business.'], good: ['The EMyth Perspective says systems run the business.'] },
  },
  {
    id: 'term.work-on-it', topic: 'EMyth names and terms', level: 'warning', status: 'proposed',
    rule: 'The workshop is the Work ON It Workshop. Capital ON and IN are for contrasting working on the business with working in it (work ON your business, not IN it); for any other emphasis, use italics.',
    note: 'The check looks only at the workshop’s name. Capitals elsewhere are left to the writer.',
    message: 'Write “Work ON It Workshop”: capital ON where it contrasts working on the business with working in it.',
    source: 'EMyth 2026 (wording proposed); 2020 p7 has “Work On It, Not Just In It”',
    pattern: /\bWork (?:On|on) [Ii]t Workshops?\b|\bWork ON it Workshops?\b/g,
    examples: { bad: ['Join a Work On It Workshop.', 'Join a Work on it Workshop.'], good: ['Join a Work ON It Workshop.', 'Work ON your business, not IN it.'] },
  },
  {
    id: 'term.fellow-members', topic: 'EMyth names and terms', level: 'warning', status: 'agreed',
    rule: 'Don’t say “fellow members” to the public.',
    message: 'Don’t say “fellow members” to prospects. Say “other owners” or “members”.',
    source: '2026',
    pattern: /\bfellow members?\b/gi,
    examples: { bad: ['Meet your fellow members.'], good: ['Meet other owners in EMyth Connect.'] },
  },
  {
    id: 'term.email-lowercase', topic: 'EMyth names and terms', level: 'warning', status: 'agreed',
    rule: 'Email addresses are lowercase.',
    message: 'Write the email address in lowercase.',
    source: '2020 p7; 2026',
    pattern: /\b[\w.+-]*[A-Z][\w.+-]*@[\w-]+(?:\.[\w-]+)+\b|\b[\w.+-]+@[\w.-]*[A-Z][\w.-]*\b/g,
    examples: { bad: ['Email Support@EMyth.com.'], good: ['Email support@emyth.com.'] },
  },

  // ---------- Words ----------
  {
    id: 'word.us-spelling', topic: 'Spelling and words', level: 'error', status: 'agreed',
    rule: 'US English spelling.',
    message: 'Use US spelling: “{swap}”.',
    source: 'EMyth 2026',
    pattern: words(US_SPELLING),
    swap: US_SPELLING,
    examples: { bad: ['Pick your favourite colour.', 'We organise it.'], good: ['Pick your favorite color.', 'We organize it.'] },
  },
  {
    id: 'word.irregardless', topic: 'Spelling and words', level: 'error', status: 'agreed',
    rule: 'Write regardless, never irregardless.',
    message: 'Write “regardless”.',
    source: '2020 p32',
    pattern: /\birregardless\b/gi,
    examples: { bad: ['Irregardless of size.'], good: ['Regardless of size.'] },
  },
  {
    id: 'word.comprised-of', topic: 'Spelling and words', level: 'warning', status: 'agreed',
    rule: 'Not “comprised of”: the Program comprises seven modules, or is made up of them.',
    message: 'Write “comprises” or “is made up of”, not “comprised of”.',
    source: '2020 p32',
    pattern: /\b(?:is|are|was|were|be) comprised of\b/gi,
    examples: { bad: ['The Program is comprised of seven modules.'], good: ['The Program comprises seven modules.'] },
  },
  {
    id: 'word.numbers', topic: 'Spelling and words', level: 'suggestion', status: 'agreed',
    rule: 'Don’t say “numbers” in general. Say cash, revenue, profit or metrics.',
    message: 'Name what you mean instead of “numbers”: cash, revenue, profit or metrics.',
    source: '2026',
    pattern: /\b(?:your|the|our|my|their) numbers\b/gi,
    examples: { bad: ['Know your numbers.'], good: ['Know your cash flow.'] },
  },

  // ---------- Bulleted lists ----------
  {
    id: 'list.mixed-periods', topic: 'Bulleted lists', level: 'warning', status: 'agreed', scope: 'raw',
    rule: 'Use a period on a bullet only if it’s a complete sentence, and keep each list all sentences or all fragments.',
    note: 'A short item that finishes the lead-in takes a period (“Employee benefits include:” then “A 401k.”). Items under a lead-in that is already a full sentence (“You’ll receive the following benefits:” then “401k”) or under a label don’t. The check is a warning: it finds a list that mixes items with and without periods, and you decide which way is right.',
    message: 'This list mixes items with and without a final period. Use periods only for complete sentences, and make every item in the list the same.',
    source: 'EMyth 2026; 2020 p19-20',
    // An item that wraps onto an indented line (Markdown source) isn't compared: its first line isn't the whole item.
    // \n?(?![\s\S]) is the end of the text: Vale reads $ as the end of any line.
    pattern: /(?<=^|\n)(?:[-*]|\d+\.) [^\n]*[.?!][”"’)]*[ \t]*\n(?:[-*]|\d+\.) [^\n]*[^.?!\s”"’)][”"’)]*[ \t]*(?=\n(?![ \t])|\n?(?![\s\S]))|(?<=^|\n)(?:[-*]|\d+\.) [^\n]*[^.?!\s”"’)][”"’)]*[ \t]*\n(?:[-*]|\d+\.) [^\n]*[.?!][”"’)]*[ \t]*(?=\n(?![ \t])|\n?(?![\s\S]))/g,
    examples: {
      bad: ['Benefits:\n\n- A 401k.\n- Dental care', 'Benefits:\n\n- A 401k.\n- Dental (full)', 'Benefits:\n\n- A 401k.\n- Dental care\n- Vision.', 'This week:\n\n- Book your call\n- Bring your numbers. We’ll go through them together.'],
      good: ['Employee benefits include:\n\n- A 401k.\n- Dental care.', 'You’ll receive the following benefits:\n\n- 401k\n- Dental care', 'Before the call:\n\n- Look over your results. They show where you stand.\n- Bring one question you want answered.'],
    },
  },
  {
    id: 'list.capital-first-word', topic: 'Bulleted lists', level: 'warning', status: 'agreed', scope: 'raw',
    rule: 'Capitalize the first word of each bullet.',
    message: 'Start each bullet with a capital letter.',
    source: 'EMyth 2026; 2020 p6',
    // "iPhone" and other names that start lowercase are fine.
    pattern: /(?<=^|\n)(?:[-*]|\d+\.) (?:\*\*|_)?[a-z](?![A-Z])/g,
    examples: { bad: ['Agenda:\n\n- welcome\n- Your results'], good: ['Agenda:\n\n- Welcome\n- Your results', 'Bring:\n\n- iPhone or laptop\n- Your numbers'] },
  },
  // ---------- Subject lines ----------
  {
    id: 'subject.period', topic: 'Email subject lines', level: 'error', status: 'agreed',
    rule: 'Subject lines are sentence case with no period.',
    message: 'Take the period off the end of the subject line.',
    source: 'EMyth 2026; 2020 p7',
    fields: ['subject'],
    pattern: /\.\s*$/g,
    examples: { bad: ['The battle is real.', 'The Challenge starts today. The annual offer ends today.'], good: ['The battle is real', 'Still want those 30 minutes?'] },
  },
];

// Rules from Vale's own checks and its downloadable packages, turned on one by one where they agree with our guides.
// Packages we don't list stay off: Google and Microsoft both want the Oxford comma and avoid "we", for example.
export interface PackageRule { name: string; level: Level; why: string }

export const PACKAGE_RULES: readonly PackageRule[] = [
  { name: 'Vale.Spelling', level: 'warning', why: 'Catches typos. EMyth terms are in the EMyth word list; each project adds its own names.' },
  { name: 'Vale.Repetition', level: 'error', why: 'Catches a word typed twice.' },
  { name: 'Microsoft.Contractions', level: 'suggestion', why: 'Use contractions: we’ll, don’t, there’s (2026; 2020 p11).' },
  { name: 'write-good.Passive', level: 'suggestion', why: 'Prefer the active voice (2020 p5).' },
  { name: 'Google.LyHyphens', level: 'warning', why: 'No hyphen after an -ly adverb: an easily documented system (2020 p17).' },
  { name: 'Microsoft.Wordiness', level: 'suggestion', why: 'Plain English: use, not utilize (EMyth writing guide).' },
  { name: 'proselint.CorporateSpeak', level: 'suggestion', why: 'No business-speak (EMyth writing guide).' },
  { name: 'proselint.Cliches', level: 'suggestion', why: 'Say it plainly, in our own words (EMyth writing guide).' },
  { name: 'Readability.FleschKincaid', level: 'suggestion', why: 'Plain English: flags text above the reading grade the rule sets.' },
];

/** Vale packages to download with `vale sync`. */
export const PACKAGES = ['Google', 'Microsoft', 'write-good', 'proselint', 'Readability'];
