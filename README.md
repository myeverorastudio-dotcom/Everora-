# EVERORA

**Meet. Connect. Explore.**

A meetup and connection platform for adults.

## Current stage

Startup (loading) screen, followed by a placeholder landing screen.

## Run it

Open `index.html` in a browser. There is nothing to install or build.
Refresh the page to replay the intro.

## Structure

```
.
├── index.html          Page markup, logo mark and wordmark
├── css/styles.css      Colors, layout, glass effects, animations
├── js/splash.js        Loading bar and screen transition
├── assets/favicon.svg  Browser tab icon
├── .gitignore
└── README.md
```

## Common edits

| Change              | Where                                       |
| ------------------- | ------------------------------------------- |
| Colors              | `:root` in `css/styles.css` and the SVG gradients in `index.html` |
| Time on screen      | `CONFIG.duration` in `js/splash.js`         |
| Loading messages    | `CONFIG.messages` in `js/splash.js`         |
| Landing placeholder | `<main id="landing">` in `index.html`       |

**Note:** the landing placeholder reuses the wordmark defined inside the startup
screen (`#wordmark-letters`). If you remove the startup screen's markup, move
that wordmark definition first.
