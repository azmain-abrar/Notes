# Campus Workspace

Campus Workspace is a React single-page application where students sign in with a verified institutional email address (`@ac.bd`) and keep private personal notes. It extends the earlier Secure Login Portal and Notes project, using Firebase Authentication for access control and Cloud Firestore for storing notes.

- GitHub repository: https://github.com/azmain-abrar/Notes
- Live application: https://workspace-phi-blush-11.vercel.app
- Note: MP5 (React SPA) and MP6 (Firebase) were developed and deployed together in this single release.

## Features

- Landing page with sign-in and registration links.
- Email/password registration and login; only `@ac.bd` emails (including subdomains such as `student@iiuc.ac.bd`) are accepted.
- Email verification is sent on registration; only verified users can open the private pages.
- Auth state is tracked, so refreshing the browser does not sign out a valid user.
- Protected routes `/dashboard` and `/notes`; unauthenticated users are redirected to `/login`.
- Dashboard with a welcome message and a summary of the user's notes.
- My Notes page to add, view, edit and delete personal notes (Firestore collection `notes`; each user can only access their own notes).
- Navigation with the active page highlighted, the signed-in email and a sign-out button.
- Responsive layout for mobile and desktop, built with React, Vite, React Router, Tailwind CSS and ShadCN/ui (`Button`, `Card`, `Input`, `Textarea`).

## Installation

Requirements: Node.js and npm.

```bash
git clone https://github.com/azmain-abrar/Notes.git
cd Notes
npm install
```

Create the `.env` file (see below), then start the app:

```bash
npm run dev
```

## Environment variables

Copy `.env.example` to `.env` and replace the placeholders with your Firebase web app values:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

The real `.env` file is listed in `.gitignore` and must not be committed or included in the submitted ZIP.

## Firebase configuration

1. Create a project in the Firebase Console and register a Web app; copy its configuration into `.env`.
2. Authentication → Sign-in method: enable **Email/Password**.
3. Authentication → Settings → Authorized domains: add the deployed domain.
4. Create a Firestore database.
5. Firestore → Rules: paste the rules below and publish them.

Firestore uses one collection, `notes`, with the fields `title` (string), `content` (string), `userId` (Firebase Auth UID string) and `createdAt` (Timestamp).

## Firestore Security Rules

The same rules are in `firestore.rules`.

```
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    function verifiedInstitutionalUser() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.lower().matches(
          '^[^@]+@([a-zA-Z0-9-]+[.])*ac[.]bd$'
        );
    }

    match /notes/{noteId} {
      // A query must be constrained by userId == the signed-in user's UID.
      allow read: if verifiedInstitutionalUser()
        && resource.data.userId == request.auth.uid;

      allow create: if verifiedInstitutionalUser()
        && request.resource.data.keys().hasAll(['title', 'content', 'userId', 'createdAt'])
        && request.resource.data.keys().hasOnly(['title', 'content', 'userId', 'createdAt'])
        && request.resource.data.title is string
        && request.resource.data.content is string
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.createdAt is timestamp;

      allow update: if verifiedInstitutionalUser()
        && resource.data.userId == request.auth.uid
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.keys().hasAll(['title', 'content', 'userId', 'createdAt'])
        && request.resource.data.keys().hasOnly(['title', 'content', 'userId', 'createdAt'])
        && request.resource.data.title is string
        && request.resource.data.content is string
        && request.resource.data.createdAt == resource.data.createdAt;

      allow delete: if verifiedInstitutionalUser()
        && resource.data.userId == request.auth.uid;
    }

    // No other collections or documents are accessible.
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

## Deployment (Vercel)

1. Push the project to a public GitHub repository (without `.env`).
2. Import the repository in Vercel (Vite framework preset).
3. Add all `VITE_FIREBASE_*` variables in Project Settings → Environment Variables.
4. Deploy. `vercel.json` rewrites all paths to `index.html`, so routes work on refresh.
5. Add the Vercel domain to Firebase Authorized domains.
6. Test on the live site: register, verify email, log in, refresh, add/edit/delete a note, and sign out.