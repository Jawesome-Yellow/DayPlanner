# Day Planner

A day and week routine planner in a block-game inventory style. It is live at https://dayplanner.joshawesome.com.

- **Hosting:** GitHub Pages serves the site from the `main` branch. The `CNAME` file sets the custom domain.
- **Saving and sync:** Firebase stores the data in Firestore and handles Google sign-in. Every device sees each change within about a second, and changes made offline sync when the device reconnects.
- **Who can sign in:** only the Google accounts listed in Firestore at `access/family` (field `emails`, all lowercase).
- **Without Firebase:** if `firebase-config.js` is missing, for example when you open the file straight from disk, the planner saves to that browser only.

## Files

| File | What it is |
|---|---|
| `index.html` | the whole app |
| `bg.jpg` | the backdrop image |
| `firebase-config.js` | the Firebase web config (not secret) |
| `firestore.rules` | the security rules, pasted into Firebase console > Firestore > Rules |

## Add someone later

1. Go to Firebase console > Firestore Database > Data > `access` > `family`.
2. Add their Google email in lowercase to the `emails` array.

## Backups

Go to Admin > Backup. **Download backup** saves a file with everything in the planner. **Restore from backup** adds the entries from a backup file back in.
