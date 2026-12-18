# Credits

## Bibliotheken
| Bibliothek | Datei | Quelle | Lizenz |
|---|---|---|---|
| jsQR 1.4.0 (QR-Code-Erkennung, lokal eingebunden) | jsQR.js | https://github.com/cozmo/jsQR | Apache License 2.0 |
| ZXing (@zxing/library) 0.23.0 (Strichcode-Erkennung EAN-13, EAN-8, UPC-A, UPC-E, lokal eingebunden) | zxing.min.js (Lizenztext: LICENSE-zxing.txt) | https://github.com/zxing-js/library | Apache License 2.0 |

| Tesseract.js 7.0.0 + tesseract.js-core 6.1.2 (MHD-Texterkennung, lokal eingebunden, wird erst beim ersten „MHD scannen“ geladen) | ocr/tesseract.min.js, ocr/worker.min.js, ocr/tesseract-core-*-lstm.wasm.js (Lizenztexte: LICENSE-tesseract.txt, LICENSE-tesseract-core.txt) | https://github.com/naptha/tesseract.js | Apache License 2.0 |
| Tesseract-Sprachdaten Englisch 4.0.0 best_int | ocr/eng.traineddata.gz | https://github.com/naptha/tessdata | Apache License 2.0 |

## Daten
Der Bestand liegt ausschließlich verschlüsselt (AES-256-GCM) im Branch `daten` (Datei `bestand.enc.json`). Im Repo stehen keine Klartextdaten und keine Schlüssel.
