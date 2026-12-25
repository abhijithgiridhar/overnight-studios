# Overnight Studios website

Live site: https://abhijithgiridhar.github.io/overnight-studios/

Anyone on the team can suggest a change. Nothing goes live until Abhijith approves it.

## Make a change in your browser

1. Open the file you want to change on GitHub (see the table below).
2. Click the pencil icon and make your edit.
3. Click **Commit changes**, choose **Create a new branch and start a pull request**, then **Propose changes**.
4. Say what you changed and click **Create pull request**. Abhijith is asked to review it.

Once it is approved and merged, the live site usually updates within a few minutes.

To change several files together, make the first edit as above, then switch to your new branch and keep editing there.

## Where things are

| To change | Open |
|---|---|
| Projects: text, facts, photos, captions | `site.js`, the `works` list at the top |
| Exhibitions list | `site.js`, under `// Exhibitions` |
| Logos on the home page | `index.html`, search for "To add a logo" |
| For curators, About and Contact pages | `index.html` |
| Colours, sizes and spacing | `style.css` |
| Photos | the `img` folder |

Search for "To be added" to find details that are still missing. In `site.js`, these are the entries that use `T`.

If you change `site.js` or `style.css`, raise the `?v=` number on **both** links in `index.html`. Otherwise visitors may see an old version for a while.

## Check it before asking for approval

On your branch, click **Code**, then **Download ZIP**. Unzip it and open `index.html` in your browser.

## Photos

- Use `.webp` or `.jpg`, about 1800 pixels on the longest side. A project's main photo also needs a smaller copy, about 1000 pixels, with `-s` at the end of its name (`hope-1.webp` and `hope-1-s.webp`).
- **Everyone recognisable must have agreed to be on the website.** For anyone under 18, a parent or guardian must agree first. If you are not sure, choose a photo without faces.
- This repository is public, and a photo stays in its history even after it is deleted. Check before you upload, not after.
- Never add phone numbers, private email addresses, contracts, budgets or passwords.
