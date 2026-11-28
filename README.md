# VisionCheck V7 – Simple User Profiles

## Setup (Windows / VS Code)
1. Extract this ZIP.
2. Open the `VisionCheck` folder in VS Code (the folder containing `package.json`).
3. Open Terminal → New Terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the localhost URL printed by Vite (usually http://localhost:5173).

## Profile history
Enter a user's name on the welcome screen and choose Get started. The History page now shows only records belonging to that name. Matching ignores capitalization and extra spaces (for example, `Samta Talreja` and ` samta  talreja ` are treated as the same profile). A new name starts with an empty history. Clearing history clears only the currently selected profile.

Existing records in the previous V7 browser storage are retained and separated by the name saved on each record. No old records are intentionally deleted.

## Storage and privacy
Data remains in the same browser's localStorage on that device. Name-based profiles separate histories for convenience but are not password-protected or secure; anyone with access to the browser can enter another name and view that profile. Clearing browser site data may erase records. This prototype does not sync across devices.

VisionCheck is an educational screening prototype, not a medical device. Its results and virtual lens effect do not diagnose conditions or determine an eyeglass prescription.
