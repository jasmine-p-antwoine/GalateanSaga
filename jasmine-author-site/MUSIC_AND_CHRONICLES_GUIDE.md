# Music and December Chronicles

The homepage and both collections link to /music/res-publica-galatea/. The annual collection also links to the existing novella.

Edit content/music/res-publica-galatea.md for release details and data/albums/res-publica-galatea.json for ordered tracks, lyrics, durations and listening notes. Copy both files with matching new slugs for a new album. Update album, date, title, cover, artist and edition. Store artwork in static/images. Omit edition for standalone albums. Update the featured path in layouts/index.html.

For this workspace preview, run hugo server --config "hugo.toml,../local.toml" --port 1326 from preview. Local MP3s are in ../devmedia/listen/res-publica-galatea/. Keep recordings outside Git. Set media to a public HTTPS directory ending in / containing 01.mp3 through 16.mp3 with byte range support. Set booklet to the final PDF URL when approved. Empty values hide production controls.

From D:\websites run git apply --check followed by git apply with the same absolute patch filename. Review changes with git status. From jasmine-author-site run hugo --gc --minify. Verify playback on the built site before publishing via the existing Git and Netlify workflow. No deployment is included.

## Dispatch downloads

For the local demonstration start python parts.py in the workspace and run hugo server --config "hugo.toml,../r2.toml" --port 1326 from preview. Keep private-preview, r2.toml and devmedia outside the site. The preview pass simulates access only. Never deploy it. Streaming uses Cloudflare and individual downloads use local copies.

For production set downloads to a same-origin path ending in / serving the individual MP3s. Set subscriberurl only after a service enforcing subscriber access is ready. Keep the ZIP private. The Substack signup link alone does not verify subscription. The optional song invitation appears once per tab session.
Set mediahost on the album to the verified production HTTPS origin. It supplies /music/res-publica-galatea/ and /booklets/. For direct downloads allow browser GET from the site origin via R2 CORS. Keep the subscriber archive private.
