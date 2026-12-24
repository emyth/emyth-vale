# EMyth Vale style

EMyth's writing rules for [Vale](https://vale.sh), the prose linter: times, dates, punctuation, names, spelling and
words we use. The same rules check our website copy and emails. [RULES.md](RULES.md) lists every rule with examples.

This repo is the only place EMyth's Vale rules are defined. Every EMyth project downloads them from here.
`src/rules.ts` holds each rule with its examples; everything else is generated from it.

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

## Use it in a project

Add the packages to the project's `.vale.ini`, then run `vale sync`:

```ini
StylesPath = .vale/styles
Packages = Google, Microsoft, write-good, proselint, Readability, https://github.com/emyth/emyth-vale/releases/latest/download/EMyth.zip, https://github.com/emyth/emyth-vale/releases/latest/download/EMythSubject.zip

[*]
BasedOnStyles = Vale, EMyth

# Files that hold only email subject lines
[*.subject.md]
BasedOnStyles = Vale, EMyth, EMythSubject
```

Run `vale sync` again to get the newest rules. A project keeps its own word list for people's names (a second
vocabulary, such as `Vocab = EMyth, Team`), never its own rules.

## Change a rule

1. Edit `src/rules.ts`: the rule, its message, at least one bad and one good example, and its source.
2. Run `npm run build`, then `npm run check` (needs Node 26 and Vale). It fails if a generated file is stale or an
   example isn't caught the way it should be.
3. Push to `main` (or open a pull request). The release workflow checks everything again and publishes
   `EMyth.zip` and `EMythSubject.zip` as the newest release.

## What's in this repo

- `src/rules.ts`: every rule, its examples and its source. `src/build.ts` generates the rest; `src/rules.test.ts`
  runs the examples through Vale.
- `EMyth/`: the main package. Its `.vale.ini` turns on the EMyth style and sets the level of each rule we use from
  Vale's own packages. `styles/EMyth/` holds the rules and `styles/config/vocabularies/EMyth/accept.txt` the brand
  words the spellchecker should accept.
- `EMythSubject/`: rules for email subject lines only. The browser profile leaves it out, because a browser
  extension can't tell a subject line from body text.
- `profile/.vale.ini`: the setup for the browser extension and for people's own computers.
- `RULES.md`: every rule, its level and examples.
- `test/`: a sample the release workflow checks before it publishes.
