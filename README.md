# Twin engagement website

Plain HTML, CSS and JavaScript. No build step. Open `index.html` to preview.

## Change the content
Edit `content/details.js`. Anything containing `[TBD` is highlighted on the page.

Still to fill in: the Bang family's locality, Maps link, RSVP deadline, RSVP endpoint,
hashtag, music title and file.

The two story paragraphs and the announcement line are draft wording. Also check the
footer sign-off. 
The link preview (WhatsApp etc.) reads the `<title>` and `<meta name="description">`
in `index.html`, not `details.js`. Change those there if the date changes.

## Swap photos
Replace these files, keeping the same names (portrait, 4:5, under 300 KB
each). The Ganesh Ji picture is shown whole, never cropped.:

| File | Where |
|---|---|
| `assets/images/ganesh-ji.jpg` | Small arched frame at the top (a plain or light background suits it) |
| `assets/images/couple-1-anukriti-deepak.jpg` | Left story panel |
| `assets/images/couple-2-akruty-amal.jpg` | Right story panel |

If a file is missing, a labelled placeholder box is shown.

## Add music
Save your track as `assets/audio/song.mp3` and set `music.title` in `details.js`.
It plays only after a guest presses the button. Use music you have the right to share.

## RSVP
Set `rsvp.endpoint` in `details.js`. Until then, guests are told their reply was
**not** sent and are shown the phone numbers.

**Formspree:** create a form and paste its `https://formspree.io/f/...` URL. Check
your plan's monthly submission limit against your guest count.

**Google Sheets:** add the headings Date, Type, First name, Last name, Family name,
Members, Attending, Wishes to the first row of a new sheet, then open Extensions → Apps Script and paste:

```js
function doPost(e) {
  const p = e.parameter;
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    .appendRow([new Date(), p.rsvpType, p.firstName, p.lastName,
                p.familyName, p.members, p.attending, p.wishes]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

Deploy → New deployment → Web app, execute as **Me**, access **Anyone**. Paste the
`/exec` URL into `details.js`. Send one test reply and check the sheet.

## Deploy
- **Netlify:** go to app.netlify.com/drop and drag this folder onto the page.
- **Vercel:** run `npx vercel` in this folder (framework: Other, no build command),
  or push it to GitHub and import the repository.

## Privacy
The site shows family names and phone numbers. It asks search engines not to index
it (`noindex`), but anyone with the link can open it.
# twinttales
