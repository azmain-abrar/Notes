# Campus Workspace

Campus Workspace is a student-focused campus workspace built as a React single-page application. Students can register with an institutional email address, verify their email, sign in, and manage personal study notes. Each student's notes are stored in Cloud Firestore and protected by Firebase Authentication and Firestore Security Rules.

> Before submitting, replace the two links below with your actual project URLs.

- **GitHub repository:** `https://github.com/azmain-abrar/Notes.git`
- **Live application:** `ADD_YOUR_DEPLOYED_WEBSITE_URL`

---

## 1. Project features

### React single-page application

- Landing page introducing the Campus Workspace.
- Login and registration pages.
- Dashboard with a welcome message, the signed-in user's email, personal note count, and recent notes.
- My Notes page to create, view, edit, and delete personal notes.
- Shared navigation with active-route indication, signed-in email, and sign-out action.
- React Router navigation and a Not Found page.
- Reusable React components, props, and state for interactive UI behaviour.
- ShadCN/ui components used in the interface: `Button` (landing page, sign-in/register form, navbar, notes, 404 page), `Card` (dashboard summary cards and note items), `Input` (login/register fields and note title) and `Textarea` (note content). They live in `src/components/ui/`.
- Responsive layout for mobile and desktop screens.

### Firebase Authentication and Cloud Firestore

- Email/password registration and login using Firebase Authentication.
- Institutional email validation for addresses ending in `@ac.bd`, including subdomains such as `student@iiuc.ac.bd`.
- Verification email sent after registration. Unverified users are not allowed into protected pages.
- Firebase authentication state is observed with `onAuthStateChanged` so the app can restore the signed-in user after a page refresh.
- Protected `/dashboard` and `/notes` routes.
- Personal note CRUD using one Firestore collection named `notes`.
- Firestore Security Rules enforce authentication, verified institutional email, and document ownership.
- Firebase web configuration is read from Vite environment variables.

Google sign-in is optional in the project brief and is not included in this implementation.

---

## 2. Technology stack

- **Frontend:** React, JavaScript, React Router
- **Build tool:** Vite
- **Styling:** Tailwind CSS
- **UI:** ShadCN/ui (Button, Card, Input, Textarea)
- **Icons:** Lucide React
- **Authentication:** Firebase Authentication
- **Database:** Cloud Firestore
- **Deployment:** Vercel (configure your own deployment)

---

## 3. Application routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Landing page |
| `/login` | Public | Institutional user login |
| `/register` | Public | New user registration |
| `/dashboard` | Protected | Personal workspace overview |
| `/notes` | Protected | Personal notes management |
| `*` | Public fallback | Not Found page |

A user must be signed in with a verified institutional email address to access `/dashboard` and `/notes`. If the user is not authorized, the application redirects them to `/login`.

---

## 4. Firestore data model

The application uses **exactly one Firestore collection**:

`notes`

Each document in `notes` contains these four fields:

| Field | Firestore type | Description |
|---|---|---|
| `title` | String | Note title |
| `content` | String | Note content/body |
| `userId` | String | UID of the Firebase Authentication user who owns the note |
| `createdAt` | Timestamp | Server-generated creation timestamp |

The notes query filters documents by the current user's UID (`userId == currentUser.uid`). The Firestore Security Rules also check ownership; client-side filtering alone is not used as the security boundary.

---

## 5. Requirements before running

Install the following:

- Node.js (use a version supported by the installed Vite release; Node.js 22.12 or newer is recommended).
- npm (included with Node.js).
- A Firebase project with a registered Web app.

In the Firebase project, enable:

1. **Authentication → Sign-in method → Email/Password**.
2. **Cloud Firestore**.

---

## 6. Run the project locally

### Step 1 — Get the source code

Clone your repository:

```bash
git clone https://github.com/azmain-abrar/Notes.git
```

Open the project folder:

```bash
cd Notes
```

If you are working from the downloaded ZIP instead, extract it and open a terminal in the folder that contains `package.json`.

### Step 2 — Install dependencies

```bash
npm install
```

### Step 3 — Create the environment file

Copy `.env.example` to a new file named `.env` in the project root (the same folder as `package.json`). Then replace the placeholder values with the configuration from your Firebase Web app.

PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS/Linux:

```bash
cp .env.example .env
```

### Step 4 — Start the development server

```bash
npm run dev
```

Open the local URL shown in the terminal by Vite, usually `http://localhost:5173`.

### Step 5 — Build and preview

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

---

## 7. Firebase environment variables

The application reads the Firebase Web app configuration from these Vite environment variables:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

The `.env.example` file contains placeholder values only. Create your own local `.env` file and add the real Firebase configuration there.

**Important:** Do not commit the real `.env` file to GitHub and do not include it in the submitted ZIP. The `.gitignore` file excludes `.env` files. For Vercel, add the same six variables in the project's **Settings → Environment Variables** section.

Firebase Web configuration values are used by the browser application. Firestore Security Rules—not the secrecy of the web configuration—must protect users' data.

---

## 8. Firebase project setup

1. Open the [Firebase Console](https://console.firebase.google.com/) and create or select your Firebase project.
2. Register a Web app in **Project settings**.
3. Copy the Firebase Web app configuration values into your local `.env` file using the variable names listed above.
4. Open **Authentication → Sign-in method** and enable **Email/Password**.
5. Open **Authentication → Settings → Authorized domains** and add the domain used by your deployed website. Keep `localhost` available for local development if you test locally.
6. Create a Cloud Firestore database.
7. Open **Firestore Database → Rules**.
8. Copy the contents of the project's `firestore.rules` file into the Rules editor and click **Publish**.
9. Make sure the deployed application uses the same Firebase project where Authentication and Firestore were configured.

After registration, the user must open the verification email and verify the address before signing in to the private workspace.

---

## 9. Firestore Security Rules

The project's Firestore rules are stored in `firestore.rules` at the root of the repository. Publish these rules in the Firebase Console.

The rules are designed to:

- Require an authenticated Firebase user.
- Require `email_verified == true`.
- Allow only institutional email addresses ending in `@ac.bd`, including institutional subdomains.
- Allow a user to read or delete only notes whose `userId` matches that user's UID.
- Require newly created notes to contain exactly `title`, `content`, `userId`, and `createdAt`.
- Prevent a note's ownership UID from being changed during an update.
- Deny access to documents outside the `notes` collection.

When testing the notes list, the query must include the current user's UID filter. Firestore evaluates queries against the security rules; it does not automatically remove documents the user is not allowed to read.

---

## 10. Deploy to Vercel

1. Push the project source to GitHub. Confirm that `.env` is not included in the repository.
2. Sign in to [Vercel](https://vercel.com/) and import the GitHub repository.
3. Select the Vite framework preset and keep the default build command (`npm run build`) and output directory (`dist`).
4. Add all six `VITE_FIREBASE_*` environment variables in **Project Settings → Environment Variables**.
5. Deploy the project.
6. Add the deployed Vercel domain to Firebase Authentication's **Authorized domains**.
7. Confirm that the correct `firestore.rules` have been published in the Firebase project used by the deployment.
8. Test the application on the live URL using the checklist below.

The repository includes `vercel.json` for SPA route handling. After deployment, directly open `/login`, `/register`, `/dashboard`, and `/notes` to verify that routes load correctly. Protected pages should still require a verified signed-in user.

---

## 11. Testing checklist

Run these tests on the deployed website and record the actual results in `docs/AI_DEVELOPMENT_LOG.md`.

### Authentication

- [ ] Registration rejects an email address that does not end in `@ac.bd` (including accepted institutional subdomains).
- [ ] Registration with an eligible institutional email creates an account.
- [ ] A verification email is sent after registration.
- [ ] An unverified user cannot access `/dashboard` or `/notes`.
- [ ] After verifying the email, the user can sign in.
- [ ] Refreshing a protected page preserves a valid Firebase Authentication session.
- [ ] Sign-out ends the session and protected pages redirect to `/login`.

### Notes and access control

- [ ] A signed-in user can create a note with a title and content.
- [ ] The note appears in that user's notes list and dashboard overview.
- [ ] The user can edit their own note.
- [ ] The user can delete their own note.
- [ ] A second account cannot read, edit, or delete the first account's notes.
- [ ] Firestore documents contain only `title`, `content`, `userId`, and `createdAt`.

### Routes and responsive layout

- [ ] `/`, `/login`, and `/register` load as public pages.
- [ ] `/dashboard` and `/notes` are protected.
- [ ] An unknown route displays the Not Found page.
- [ ] Directly opening application routes on the deployed site works.
- [ ] The interface is usable on both mobile and desktop screen sizes.

Do not mark a test as complete until you have actually performed it.

---

## 12. Project structure

```text
project-root/
├── docs/
│   └── AI_DEVELOPMENT_LOG.md
├── src/
│   ├── components/
│   │   ├── ui/
│   │   ├── AuthForm.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── NoteForm.jsx
│   │   ├── NoteItem.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── ...
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── firebase/
│   │   ├── auth.js
│   │   └── firebase.config.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Notes.jsx
│   │   └── NotFound.jsx
│   ├── services/
│   │   └── notes.js
│   ├── utils/
│   │   └── email.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── firestore.rules
├── index.html
├── package.json
├── vercel.json
└── README.md
```

---

## 13. Submission package

Prepare the following items for submission:

1. GitHub repository URL.
2. Live deployed application URL.
3. ZIP file containing the source code, excluding `node_modules`, build output (`dist`), and the real `.env` file.
4. This `README.md`, including the actual GitHub and live application URLs.
5. `firestore.rules` containing the rules published to Firebase.
6. `docs/AI_DEVELOPMENT_LOG.md`, completed with your actual development decisions, AI assistance, tests performed, one error investigated and fixed, and personal reflection.

---

## 14. Important notes

- This project extends the earlier Secure Login Portal and Notes practical work.
- Use only one Firestore collection: `notes`.
- Do not store passwords or authentication tokens in Firestore or `localStorage`.
- Do not use unrestricted public Firestore read/write rules.
- Review and understand the source code so you can explain the implementation during evaluation.
