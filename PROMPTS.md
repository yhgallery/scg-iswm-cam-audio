# Prompt History — Singapore City Gallery Audio Guide

This file collates all prompts used to build and refine the Singapore City Gallery Audio Guide prototype in chronological order.

---

## Prompt 1 — Initial Prototype Specification

> Role & Goal: Build a working, mobile-first web application prototype for the Singapore City Gallery Audio Guide (Urban Redevelopment Authority) using Next.js (App Router) + React + Tailwind CSS (or Vite + React), structured for immediate deployment to Vercel via GitHub.
>
> Audio Architecture (Vercel Blob Ready):
>
> Create a centralized `src/config/audioConfig.ts` file that maps each exhibit ID and sub-stop ID to an audio URL.
> Use a base URL from an environment variable: `process.env.NEXT_PUBLIC_BLOB_BASE_URL` (e.g., `https://<your-store>.public.blob.vercel-storage.com/audio`).
> Example structure:
> ```ts
> const BLOB_BASE = process.env.NEXT_PUBLIC_BLOB_BASE_URL || '';
> export const AUDIO_TRACKS = {
>   welcome: { title: "Welcome & Singapore's Urban Transformation", floor: "L1", duration: 240, src: BLOB_BASE ? `${BLOB_BASE}/welcome.mp3` : "" },
>   longTermPlanning: { title: "Long-Term Planning", floor: "L1", duration: 210, src: BLOB_BASE ? `${BLOB_BASE}/long-term-planning.mp3` : "" },
>   islandwide: { title: "Islandwide Model", floor: "L1", duration: 270, src: BLOB_BASE ? `${BLOB_BASE}/islandwide.mp3` : "" },
>   gsw: { title: "Greater Southern Waterfront", floor: "L1", duration: 135, src: BLOB_BASE ? `${BLOB_BASE}/greater-southern-waterfront.mp3` : "" },
>   longIsland: { title: "'Long Island' Protection", floor: "L1", duration: 105, src: BLOB_BASE ? `${BLOB_BASE}/long-island.mp3` : "" },
>   payaLebar: { title: "Paya Lebar Air Base Hub", floor: "L1", duration: 150, src: BLOB_BASE ? `${BLOB_BASE}/paya-lebar.mp3` : "" },
>   centralArea: { title: "Central Area Model", floor: "L2", duration: 225, src: BLOB_BASE ? `${BLOB_BASE}/central-area.mp3` : "" },
>   dreamLab: { title: "Dream Lab", floor: "L1", duration: 180, src: BLOB_BASE ? `${BLOB_BASE}/dream-lab.mp3` : "" },
>   conclusion: { title: "Conclusion", floor: "L2", duration: 195, src: BLOB_BASE ? `${BLOB_BASE}/conclusion.mp3` : "" },
> };
> ```
> Graceful Fallback: In the audio player hook/context, use a real HTML5 `<audio>` element when `src` is present. If `src` is empty or fails to load (before Vercel Blob files are uploaded), automatically fall back to a timer-based simulated playback mode so the prototype remains 100% testable.
> Include a `.env.example` file with `NEXT_PUBLIC_BLOB_BASE_URL=` documented.
>
> Design System ("Civic Gallery"):
>
> Colors: Surface `#f8f9ff`, Cards `#ffffff` with `#e2e8f0` border, Primary Navy `#1e3a5f`, Accent Green `#059669` / `#10b981`, Active Transcript Highlight `#d1fae5`.
> Font: Plus Jakarta Sans via `next/font/google` or Google Fonts.
> Layout: Mobile-first (`max-w-md mx-auto`), rounded cards (`rounded-xl`), tactile button states.
>
> 3 Core Views & Features:
>
> 1. Home / Exhibits (`/`):
> - Header: Singapore City Gallery logo on the left; "Journey Summary" pill button with a flag icon on the right.
> - Pinned "Now Playing" Player: Sticky at the top when scrolling. Dark navy (`#1e3a5f`) card with Play/Pause (green circle), "NOW PLAYING" label, current exhibit title (no stop numbers), "Transcript →" link, Next Track & Close buttons, and an interactive time scrubber.
> - 6 Exhibit Cards: Each has a 16:9 image container, floor badge (L1 or L2), exhibit title, Bookmark toggle button on the right, and a full-width Listen button.
> - Islandwide Model includes a "FUTURE VISIONS" sub-section with 3 tappable sub-stop bars (Greater Southern Waterfront, 'Long Island' Protection, Paya Lebar Air Base Hub), each with play icon, title, duration, and bookmark toggle.
> - State Sync: Clicking Listen updates the button to Listening (active color) and automatically marks it Completed when the audio finishes. Persist bookmarks and completed stops in localStorage.
> - Footer: Centered "Back to Top" pill button.
>
> 2. Transcript View (`/transcript/[id]`):
> - Top App Bar: Back arrow + "Transcript".
> - Header: Dark navy floor badge (L1/L2) + Exhibit Title.
> - Audio Player: Dark navy card with Play/Pause, `currentTime / duration`, `1.0x / 1.25x / 1.5x` speed toggle, and interactive scrubber.
> - Transcript Body: "OFFICIAL URA NARRATION • SINGAPORE ENGLISH" label + multi-paragraph narration where the active paragraph is highlighted in `#d1fae5` with a dark green left border, syncing with playback time.
> - Floating Bottom Nav: Centered floating pill with a circular Home icon button + "Back to Top" pill button.
>
> 3. Journey Summary (`/summary`):
> - Top App Bar: Back arrow + "Journey Summary".
> - Hero: Green "TOUR COMPLETE" pill, "Your Gallery Journey" heading, and thank-you subtitle.
> - Stats Grid: 2 columns showing total Listening Time and Stops Completed (calculated dynamically from localStorage state).
> - Bookmark Summary: Count badge + list of bookmarked exhibits/sub-stops linking back to their audio/transcript.
> - Feedback Card: "FormSG • Singapore City Gallery Visitor Survey" with interactive 5-star rating, optional textarea, and "Submit Feedback" button.
> - Continue Exploring: 3 resource cards (URA SPACE, Programmes for Local Community, Subscribe to Newsletter).
> - Floating Bottom Nav: Same centered floating Home icon + "Back to Top" pill.

---

## Prompt 2 — Exhibit Copy & Labelling Refinements

> 1 retain title and remove all sub text of all exhibits
> 2 remove L2 for conclusion
> 3 Header for exhibits should be "Audio Guide"
> 4 Update Future Visions to Future Developments
> 5 remove Protection keep 'Long Island'
> 6 Remove Hub from Paya Lebar Airbase

---

## Prompt 3 — Official Logo Replacement

> replace logo
>
> *(Attachment: Singapore City Gallery — Urban Redevelopment Authority logo PNG)*

---

## Prompt 4 — Exhibit Photography, Cropping & Face Blurring

> 1 update images according from top to bottom exhibit boxes
> 2 fit images so that plans and heads dont get cut off, adjust cropping to focus on objects and structures, not people
> 3 blur faces
>
> *(Attachments: 6 exhibit images in order — Marina Bay skyline, Singapore Long-Term Plan map, Islandwide Model, Central Area Model, Dream Lab, and Conclusion biophilic civic courtyard)*

---

## Prompt 5 — Embed FormSG Visitor Survey Iframe

> use the following iframe tag to replace the form section in Journey Summary:
> ```html
> <div
>   style="
>     font-family: Sans-Serif;
>     font-size: 15px;
>     color: #000;
>     opacity: 0.9;
>     padding-top: 5px;
>     padding-bottom: 8px;
>   "
> >
>   If the form below is not loaded, you can also fill it in at <a href="https://form.gov.sg/6b24e02302ebe2596e968e34">here</a>.
> </div>
>
> <!-- Change the width and height values to suit you best -->
> <iframe
>   id="iframe"
>   src="https://form.gov.sg/6b24e02302ebe2596e968e34"
>   style="width: 100%; height: 500px"
> ></iframe>
>
> <div
>   style="
>     font-family: Sans-Serif;
>     font-size: 12px;
>     color: #999;
>     opacity: 0.5;
>     padding-top: 5px;
>   "
> >
>   Powered by <a href="https://form.gov.sg" style="color: #999">Form</a>
> </div>
> ```

---

## Prompt 6 — Collate Prompt History

> collate all prompts and store them in PROMPTS.md
