# EMyth Vale style

EMyth's writing rules for [Vale](https://vale.sh), the prose linter: times, dates, punctuation, names and the
words we use. The same rules check our website copy and emails. [RULES.md](RULES.md) lists every rule with examples.

The package files here are generated from EMyth's rules file. Don't edit them by hand: a change made here is
overwritten by the next update, and EMyth's checks fail while this repo differs from the rules.

## Use it in your browser

The [Vale browser extension](https://github.com/vale-cli/vale-web) checks text as you type in HubSpot, Google Docs
and other editors.

1. Install the Vale extension from the Chrome Web Store.
2. Open the extension's options. Replace the configuration with the contents of
   [profile/.vale.ini](profile/.vale.ini).
3. Press **Sync**. The extension downloads the EMyth style and the packages it builds on.
4. Turn the extension on for the sites you write in, such as `app.hubspot.com`, and set each site's format to
   **Plain text**. The extension reads the visible text of an editor, so Markdown would misread asterisks, number
   signs and indented lines. Keep Markdown only for GitHub, where you type Markdown.
5. It checks the fields you type in, not a page preview.

When we tell you the rules have changed, open the options and press **Sync** again. The extension doesn't check
for new rules on its own.

## Use it on your computer

1. Install Vale (`brew install vale` on a Mac).
2. Save [profile/.vale.ini](profile/.vale.ini) as `.vale.ini` in your project folder (or your home folder).
3. Run `vale sync` once, and again after the rules change.
4. Check a file with `vale draft.md`.

## How a new version gets here

1. Change a rule in EMyth's rules file and run its checks.
2. Write the package into a checkout of this repo:
   `node design-system/writing/build.ts --package <path to emyth-vale>`.
3. Push to `main`. The release workflow tests the package and publishes `EMyth.zip` as the newest release, which is
   what `profile/.vale.ini` downloads.

## What's in this repo

- `EMyth/`: the package. Its `.vale.ini` turns on the EMyth style and sets the level of each rule we use from
  Vale's own packages. `styles/EMyth/` holds the rules and `styles/config/vocabularies/EMyth/accept.txt` the names
  the spellchecker should accept. Email subject-line rules aren't here: a browser extension can't tell a subject
  line from body text, so EMyth checks them where the field is known.
- `profile/.vale.ini`: the setup people use. It loads Vale's Google, Microsoft, write-good, proselint and
  Readability packages, then the EMyth package from the newest release.
- `RULES.md`: every rule, its level and examples.
- `test/`: a sample the release workflow checks before it publishes.
