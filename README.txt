Dalia Physics Tutor: question-paper-first update

1. Replace physics-chat.js in GitHub.
2. For automatic matching, populate QUESTION_PAPER_INDEX_EXAMPLE.js with real, verified question texts, paper PDFs and mark-scheme URLs. Include this file BEFORE physics-chat.js in physics-tutor.html. Without this data, the tutor cannot identify exams automatically.
3. Optional PaddleOCR: host your own service and set window.DALIA_OCR_ENDPOINT before physics-chat.js. Browser-only PaddleOCR was NOT installed. Without an endpoint, existing Tesseract OCR remains.
4. No new backend, paid API, or Cambridge question bank is included. No official mark-scheme PDF links are fabricated.
5. Temporary photos are not sent to Supabase. If you configure an OCR endpoint, photos are sent to that endpoint for processing; configure it to avoid storage.
