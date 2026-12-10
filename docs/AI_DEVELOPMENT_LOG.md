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

- `npm run lint` and `npm run build` complete without errors.
- On the deployed site: [write what you tested and the result, for example registration with a non-`@ac.bd` email, email verification, login, page refresh, note add/edit/delete, sign-out, and opening `/notes` after sign-out].

## 5. Error investigated and fixed

ESLint reported "Calling setState synchronously within an effect" in `Dashboard.jsx` and `Notes.jsx`, because the effect called a function that set state straight away. I fixed it by loading the notes inside the effect with a promise chain, setting state only when the data arrives, and using a `cancelled` flag in the cleanup. In `Notes.jsx` a `reloadKey` state is increased after saving or deleting a note to load the list again. After the change, `npm run lint` and `npm run build` both passed.

## 6. Personal reflection

[Write 3 to 4 sentences in your own words: what you learned about React Router, Firebase Authentication and Firestore Security Rules, what was difficult, and that you can explain the submitted code.]