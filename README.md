# r2modman

Isolated **Thunderstore** profile manager and share-code validator for **r2modman / r2modmanPlus**—keeping base game folders untouched across **Valheim**, **Lethal Company**, **Risk of Rain 2**, and Linux Flatpak installs.

<p align="center">
<img width="200" height="200" alt="images1" src="https://github.com/user-attachments/assets/9a656b6c-9077-4a90-af43-412e56802247" />
<img width="515" height="388" alt="images2" src="https://github.com/user-attachments/assets/2bcd2cc5-0e6d-4404-b30b-b863060fc386" />
<img width="515" height="388" alt="images3" src="https://github.com/user-attachments/assets/c5864189-5c7d-4891-8a92-73d8c76aef46" />


## Profile Isolation & Share Codes

- **Clean Game Directories:** Launches modded sessions via BepInEx/MIO doorstop arguments without overwriting base files.
- **Profile Manifest Checker (`src/profile_guard.ts`)** — verifies dependency versions and Thunderstore share-code exports.
<img width="756" height="405" alt="images4" src="https://github.com/user-attachments/assets/068c83c7-0da1-424f-979c-832083811a5e" />

<img width="1461" height="1096" alt="images5" src="https://github.com/user-attachments/assets/d9c01900-750c-4114-9a52-5f7d6187075e" />

```bash
node --experimental-strip-types src/profile_guard.ts
```

<p align="center">
<img width="551" height="362" alt="images6" src="https://github.com/user-attachments/assets/d78cf961-189c-453a-85e2-18c5022c7a88" />
