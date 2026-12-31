# SAMURAI self-assessment

Six questions about one AI session place it on the seven levels of the SAMURAI framework and suggest one step toward the level the framework treats as the goal, Utilization.

This is a self-reflection tool. **It is not an AI detector.** It never reads your conversations or your writing, and it cannot tell whether any text was written by AI.

- Try it on the portfolio: https://erinjcurfman.github.io/#systems
- Framework source: Curfman, E. (2026). Bridging the Performance-Learning Gap: The SAMURAI Framework for Assessing Learner Autonomy in GenAI-Mediated Writing. *2026 Ninth International Women in Data Science Conference at Prince Sultan University (WiDS PSU)*. https://doi.org/10.1109/WiDSPSU69342.2026.00028

## The problem, the people, the mapped solution

**The problem.** AI can produce polished work without the writer doing the thinking, and it is hard to tell from the inside which kind of session you just had.

**The people.** Students, and anyone else who writes with AI and wants to keep learning while they do.

**The mapped solution.** Answer six questions honestly about one session. The tool shows a level, the reasons for it, and one small step you can take next time.

## The levels

| Zone | Level | Name |
|---|---|---|
| Enhancement | 1 | Substitution |
| Enhancement | 2 | Augmentation |
| Transformation | 3 | Modification |
| Transformation | 4 | Utilization (the goal) |
| Transformation | 5 | Redefinition |
| Risk | 6 | Agentic |
| Risk | 7 | Incompetence (unrecognised errors) |

A level describes one way of using the tool on one occasion. It does not describe a person.

## Privacy and honesty

The tool only works if the answers are honest, and honest answers need privacy. So:

- No account, no tracking, no analytics.
- No network requests. The page and the extension load only their own files.
- Nothing is stored. Answers disappear when you close the page or the popup.
- The extension asks for no browser permissions and cannot see any web page.

## What is here

| Path | What it is |
|---|---|
| `index.html`, `samurai.js`, `style.css` | The self-assessment as a single web page. Open `index.html` in any browser. |
| `extension/` | The same self-assessment as a browser extension (toolbar popup). |
| `tests/test.js` | Checks for the scoring rule and the files. Run `node tests/test.js`. |

## Install the extension (Chrome or Edge)

The extension is not in the Chrome Web Store yet. To try it:

1. Download this repository (Code, then Download ZIP) and unzip it.
2. Open `chrome://extensions` (or `edge://extensions`).
3. Turn on **Developer mode**.
4. Choose **Load unpacked** and select the `extension` folder.
5. Click the SAMURAI icon in the toolbar.

## Status and limits

- Version 0.1, a prototype.
- The seven levels and three zones come from the published framework. **The six questions and the scoring rule are a first draft** and are not part of the published paper. The rule is written out in plain words at the top of `score()` in `samurai.js`.
- The levels have not yet been validated in classroom studies.
- Wording is deliberately cautious: a pattern "is associated with" an outcome in the framework. The tool does not measure learning.

## Planned

- An optional private log on the device, so a writer can see their own pattern over time.
- Arabic interface.

## Author

Erin Curfman, Ed.D. · https://erinjcurfman.github.io · ORCID [0009-0009-7759-1754](https://orcid.org/0009-0009-7759-1754)

All rights reserved for now. A licence will be added once chosen.
