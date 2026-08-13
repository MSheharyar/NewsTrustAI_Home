# App screenshots

Drop screenshots here as `.png` (or `.jpg`/`.webp`) and they appear in the
"What it looks like in your hand" section automatically — **no code change
needed**. Files that aren't here simply don't render, and the whole section
hides itself while this folder is empty.

The **filename decides the caption and the ordering**. Use these names:

| Filename | Caption shown |
|---|---|
| `splash.png` | Verify before you believe |
| `login.png` | Sign in |
| `home.png` | Home & trending |
| `verify-text.png` | Verify a claim |
| `result.png` | The verdict |
| `lime.png` | Explained, not asserted |
| `verify-link.png` | Verify by link |
| `scan.png` | Scan a screenshot |
| `all-news.png` | Browse by category |
| `chatbot.png` | Ask the assistant |
| `analytics.png` | History & analytics |
| `profile.png` | Your account |

Any other filename still renders — it just gets a caption derived from the name
(`my-screen.png` → "My Screen") and sorts to the end.

## Capturing

Portrait phone aspect works best; the frame is 9:19.5 and crops from the top.
From a Chrome tab running the app, set a mobile viewport in DevTools
(Ctrl+Shift+M) before capturing so the layout is the phone layout, not a
stretched desktop one.

Editing captions: `src/components/Screens.tsx`, the `CAPTIONS` map.
