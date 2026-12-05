# Invitation Studio

This is for creating a video invitation for different occasions.

An animated wedding-invitation maker that runs entirely in the browser. Fill in the couple's details, add and reorder cards (Mehendi, Haldi, Sangeet, Wedding, and more), pick a theme and music, then download the invite as an MP4 video or save single cards as PNG.

## Run locally

It's a static site with no build step. Serve the folder with any static server, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

- `index.html`: the app (UI, editor, player, video export)
- `art.js`: the illustrated scenes
- `music.js`: the original music tracks
- `mp4-muxer.js`: MP4 muxing for video export

## Deploy

Hosted with GitHub Pages from the `main` branch root.
