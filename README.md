# Human Bingo

A mobile-first icebreaker game: meet people, take selfies, fill a 4x4 board.
Built with Next.js (App Router), TypeScript and Tailwind CSS. There is no
backend; photos stay in the player's browser.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in /out
npm run typecheck
```

`npm install` covers every dependency. The runtime ones are `next`, `react`,
`react-dom`, `html-to-image` and `react-confetti`.

## Deploy to Vercel

No `vercel.json`, environment variables or dashboard settings are needed.

**From Git:** push this folder to a repository, including the
`package-lock.json` that `npm install` creates, import it at
<https://vercel.com/new>, and click Deploy.

**From the command line:** run `npx vercel`, then `npx vercel --prod`.

## Structure

```
app/
  layout.tsx            Metadata, viewport, page shell
  page.tsx              Home page
  globals.css           Tailwind layers and button styles
  icon.svg              Favicon
components/
  BingoBoard.tsx        Game state, header, grid, dialogs
  BingoCell.tsx         One square
  BoardPoster.tsx       Downloaded image: title, scene, board
  PartyBackground.tsx   Christmas scene for the page and poster
  ProgressBar.tsx       Completed count and bar
  CompletionModal.tsx   Celebration, confetti, download
  PhotoModal.tsx        View, retake or replace a selfie
  Modal.tsx             Accessible dialog base
  InAppBrowserNotice.tsx  Warning inside Messenger, Facebook, Instagram, Viber
  Icons.tsx             Inline SVG icons
hooks/
  useLocalStorage.ts    Validated, persistent state
lib/
  compressImage.ts      Crop to square and compress
  downloadBoard.ts      Poster to PNG
types/
  bingo.ts              Types, constants, saved-data check
```

## Good to know

- **Camera:** phones open the camera app through a file input, so there is no
  in-page permission prompt. `capture="user"` asks for the front camera, but the
  phone decides. Desktop browsers show a file picker instead.
- **In-app browsers:** links opened inside apps such as Instagram or Facebook
  may block the camera or downloads. The page detects them and asks players
  to open it in Chrome (Android, with a one-tap button) or Safari (iPhone, with
  instructions and a Copy link button). Detection relies on the app's user
  agent, so a new or unusual app may not be recognised.
- **Storage:** a board belongs to one browser on one device. Private tabs and
  clearing site data erase it. A full board takes roughly 1 MB.
- **iPhone downloads:** Safari saves the PNG to the Files app, under Downloads.
