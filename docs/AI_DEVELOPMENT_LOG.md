# AI-Assisted Development Log

## 1. Task understanding

The task was to extend my earlier Secure Login Portal and Notes project into "Campus Workspace": a React single-page application with a landing page, login and registration, a private dashboard and a My Notes page. Only verified `@ac.bd` users may enter the private pages. Notes are stored in one Firestore collection, `notes`, with the fields `title`, `content`, `userId` and `createdAt`, and each user can only access their own notes. Firebase secrets must stay out of GitHub.

## 2. AI assistance used

- Compared my earlier project with the project brief and listed what was missing.
- Helped write the routes, shared layout, reusable components, ShadCN/ui components, Firebase authentication functions, the notes service and the Firestore Security Rules.
- Helped write the README and fix ESLint errors.

## 3. Implementation decisions

- Kept the same repository and extended the earlier project.
- Removed the features that were not in the brief, including the extra Firestore subcollection, so only the `notes` collection is used.
- Registration sends a verification email and signs the user out. Login checks `emailVerified` again.
- `ProtectedRoute` allows only signed-in, email-verified `@ac.bd` users.
- Notes are queried with `where("userId", "==", uid)`.
- Firestore rules check authentication, verified email, the `@ac.bd` domain and document ownership.
- Firebase configuration is read from environment variables; only `.env.example` is committed.

## 4. Testing performed

`npm run lint` and `npm run build` complete without errors. The following tests were performed on the deployed site (https://workspace-phi-blush-11.vercel.app):

| Test | Result |
|---|---|
| Registration with a non-`@ac.bd` email is rejected | Passed |
| Registration with an `@ac.bd` email sends a verification email | Passed |
| Login before email verification is blocked | Passed |
| Login after email verification works | Passed |
| Refreshing `/dashboard` keeps the user signed in | Passed |
| Opening `/notes` while signed out redirects to `/login` | Passed |
| Note add, edit and delete work | Passed |
| A second account cannot see the first account's notes | Passed |
| Sign-out blocks access to private pages | Passed |
| Opening `/notes` directly on the live site works | Passed |

## 5. Error investigated and fixed

ESLint reported "Calling setState synchronously within an effect" in `Dashboard.jsx` and `Notes.jsx`, because the effect called a function that set state straight away. I fixed it by loading the notes inside the effect with a promise chain, setting state only when the data arrives, and using a `cancelled` flag in the cleanup. In `Notes.jsx` a `reloadKey` state is increased after saving or deleting a note to load the list again. After the change, `npm run lint` and `npm run build` both passed.

## 6. Personal reflection

Through this project I learned how React Router separates public pages from protected pages, and how a ProtectedRoute can redirect users who are not signed in or not verified. I learned that Firebase Authentication can restore a session after a refresh with onAuthStateChanged, and that email verification must be checked again at login. The most important lesson was that hiding other users' notes in the interface is not enough, because Firestore Security Rules must also check authentication, the @ac.bd domain and document ownership. The difficult part was making the interface, the Firebase logic and the security rules agree with each other, and I have reviewed the submitted code so that I can explain it.