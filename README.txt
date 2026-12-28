OMREF CHESS ANALYZER — Android web app starter

WHAT'S INCLUDED
- Responsive chessboard
- PGN text/file import
- Move navigation
- Stockfish.js 19 lite single-threaded WebAssembly engine integration
- Depth setting and best-move/evaluation display

IMPORTANT
This is a web-app project, not a signed APK. It must be served from HTTPS or localhost
for browser module/worker support. On Android, publish the folder to an HTTPS static
host, open the page in Chrome, then use Chrome menu > Add to Home screen / Install app.

ENGINE
The app loads Stockfish.js 19.0.2 lite single-threaded from jsDelivr:
https://cdn.jsdelivr.net/npm/stockfish@19.0.2/stockfish-19-lite-single.js
Its WASM file is loaded by the worker from the same CDN package. Internet is required.
The lite engine is about 1.7 MB. Stockfish code is GPL-3.0; see:
https://github.com/nmrugg/stockfish.js

LIMITATIONS OF THIS FIRST BUILD
- PGN import and move navigation are implemented.
- Analysis currently evaluates positions sequentially but displays the selected
  position's best move/evaluation. Full move-by-move mistake classification,
  arrows, saved game library, and offline engine bundling are not yet implemented.
- The board is for viewing/navigation; manual move entry is not a full chess editor.
