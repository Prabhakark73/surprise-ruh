# 31 Envelopes: setup (about 30 minutes)

Folders: `site/` is what she opens (deploy this). `admin/admin.html` is your private dashboard (keep on your computer, do NOT deploy). `backend/Code.gs` goes into a Google Sheet. `tools/check.js` validates your edits.

## 1. Personalise (`site/config.js`)
- `her` = her name or pet name. `exam.date` = HER exam date from her admit card (CTET is on 12 AND 13 Dec).
- Fill the 12 empty password answers (days 1, 4, 5, 10, 12-16, 18, 21, 25). Separate accepted spellings with `|`. Empty = she holds a heart for 2 seconds instead.
- Edit the reward texts in `goals`. Only promise what you will really do.
- Change `previewKey`. Optional: put photos in `site/photos/` and list them in `photos`.
- Run `node tools/check.js`.

## 2. Your master access (Google Sheet backend)
1. Create a new Google Sheet. Extensions > Apps Script. Paste `backend/Code.gs`. Set `MASTER_KEY` to a long secret (and `NOTIFY_EMAIL` if you want instant emails).
2. Deploy > New deployment > Web app. Execute as: Me. Access: Anyone. Authorise.
3. Paste the Web app URL into `backendUrl` in `site/config.js`.
4. Open `admin/admin.html` on your computer, enter the URL and your key.

## 3. Publish
Vercel or Netlify (free): deploy the `site/` folder (`npx vercel --prod` inside it, or drag it onto Netlify). Send her the link. Open it on a phone yourself first.

## 4. Test any date (nothing is sent to your sheet)
`YOUR-LINK/?preview=YOUR_PREVIEW_KEY&date=2026-12-11`  (also try 12-12, 12-15, 12-28, 2027-01-01, 2027-01-04)

## Limits
- Locking uses her phone's clock, so she could cheat by changing the date.
- Voice practice works best in Chrome on Android; iPhone falls back to typing. It checks words, not accent or grammar.
- Questions are original, written in the CTET pattern. They are not CBSE past papers.
