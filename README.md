# 4track.app

Marketing site for 4TRACK, the four-track recorder for iPhone. Vue 3 + Vite, no UI framework.

- `src/content.ts` holds every fact that appears in more than one place (store link, version, effects list, legal date).
- `src/guide.ts` is the guide: topics made of slides, each with its text and the phone shot. Edit it directly.
- `src/scenes.ts` has the camera helpers; `src/components/mock/` is the app replica the phone runs.
- `src/views/` holds the home (contents), a topic page, and the legal pages; `src/components/doc/` the sidebar, footer and section renderer.
- `/privacy` and `/terms` are linked from inside the app and required by App Store review. The router uses
  history mode, so the host needs a single-page fallback to `index.html`.

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview
```
