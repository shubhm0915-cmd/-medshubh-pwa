MEDSHUBH V71 — Navigation + QBank Topic Organisation

This package is based on the latest available V70 project and preserves its existing content, question datasets, OBG/Pediatrics master bank, concept-only Pearls, OBG lecture material, Study Command Centre and local progress logic.

V71 fixes:
1. One active main section at a time: Home, Q Bank, Test, Study Plan, Pearls, Videos or Medical Search. Switching tabs first closes unrelated screens.
2. Q Bank navigation is now Subject → Topic → Subtopic → Questions for the existing tagged PYT question bank.
3. OBG keeps its dedicated subject workspace and its existing topic-wise OBG question bank.
4. Pearls remains theory/concept-only. MCQs and options remain in Q Bank.
5. Service-worker cache is updated to medshubh-v71.

Important content note:
The topic/subtopic hierarchy uses the existing V61 question metadata classifier and explicit topic tags. Any question shown under “Unclassified — review needed” is retained, not discarded, and needs manual topic verification. Do not treat auto-classification as a guarantee of exhaustive exam coverage. The V70 Pearls roadmap correctly distinguishes published Pearls from topics still in the build queue.

Deployment:
1. Extract this ZIP.
2. Upload the complete extracted project contents to the existing GitHub Development/test branch (not Production).
3. Replace the existing index.html and sw.js with the files from this package; keep all included JSON/JS assets and folders alongside index.html.
4. Deploy the test branch on Vercel and test tab switching, QBank topic flow, Pearls, OBG workspace, Videos and Study Plan on iPhone and tablet before promoting to Production.

Do not upload the ZIP itself as the website root. Do not delete existing browser localStorage if you want to retain locally saved study progress.
