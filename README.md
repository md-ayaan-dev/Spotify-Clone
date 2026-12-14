# Ayaan Music Player — Educational Project

An unofficial, educational music-player UI built with HTML, CSS, and vanilla
JavaScript to learn front-end development.

Built for learning while following CodeWithHarry's **Sigma Web Development
Course** on YouTube. The layout is a practice recreation of a streaming-app
UI; all branding in this published version is original.

## Important disclaimer

- This project is **not affiliated with Spotify** (or Spotify AB) in any way.
  It is a learning exercise only.
- There is **no login, no sign-up, and no account** of any kind.
- The project **collects no data**: no cookies, no analytics, no tracking.
  All music files are loaded from this repository and played locally in
  your browser.

## Features

- Browse playlist cards and a song library sidebar
- Play / pause, next / previous, seek bar, and volume + mute controls
- Responsive layout with a collapsible sidebar on small screens
  
## Run locally

Serve the folder with any static file server, for example:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser. (Opening `index.html`
via `file://` will not work, because the playlist data is loaded with
`fetch()`.)

## Notes on media

The tracks in `Songs/` are sample/library tracks used for learning
purposes. Before redistributing this project, check the licence of every
track and cover image and credit the original artists where required.
