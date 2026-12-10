# AI-Assisted Development Log

## Campus Workspace

## 1. Task Understanding

I understood the task as extending the earlier Secure Login
Portal and Notes application into a React single-page Campus Workspace.

The application includes three public pages---Home, Login, and
Register---and two protected pages---Dashboard and My Notes. The private
workspace is available only to authenticated users whose institutional
email addresses are verified and end in `@ac.bd`.

Each user can create, view, edit, and delete personal notes stored in
one Firestore collection named `notes`.

## 2. AI Assistance Used

I used AI assistance to compare the project source code with the
MP5--MP6 specification, identify mismatches, revise React components and
Firebase service logic, review Firestore Security Rules, and improve the
project documentation.

I retained the existing dark visual theme while adapting the
resource-sharing screens and fields into a private personal-notes
workflow.

## 3. Implementation Decisions

-   I retained the existing dark navy and violet visual style,
    responsive layout, typography, cards, and authentication page
    design.
-   I kept the required routes: `/`, `/login`, `/register`,
    `/dashboard`, `/notes`, and the not-found fallback.
-   I removed the Explore/resource-sharing route and public notes
    listing because the assignment requires private, user-owned notes.
-   I updated email validation to accept `@ac.bd` and institutional
    subdomains such as `@iiuc.ac.bd`.
-   I used Firebase Authentication for email/password registration,
    verification email, login, password reset, and sign-out.
-   I used `onAuthStateChanged` to track authentication state and
    restore a valid session after a browser refresh.
-   I replaced resource fields such as `subject`, `department`,
    `semester`, and Drive URL with the required `title`, `content`,
    `userId`, and `createdAt` fields.
-   I restricted note listing to the signed-in user's UID and added
    ownership checks to Firestore read, update, and delete rules.
-   I restricted Firestore access to the single `notes` collection and
    denied access elsewhere.
-   I excluded the real `.env` file from the project package and
    retained `.env.example` with placeholders.
-   I did not implement Google sign-in because it is optional in the
    assignment.

## 4. Testing Performed

I completed the following tests and recorded the results.

  -----------------------------------------------------------------------
  Test                    Result                  Date
  ----------------------- ----------------------- -----------------------
  `npm run lint`          Passed                  10 December 2026

  `npm run build`         Passed                  10 December 2026

  Registration with a     Passed                  10 December 2026
  non-`@ac.bd` address is                         
  rejected                                        

  Registration with an    Passed                  10 December 2026
  institutional address                           
  sends a verification                            
  email                                           

  Login before email      Passed                  10 December 2026
  verification is blocked                         

  Login after email       Passed                  10 December 2026
  verification succeeds                           

  Refresh on `/dashboard` Passed                  10 December 2026
  preserves the valid                             
  session                                         

  A signed-out user       Passed                  10 December 2026
  opening `/notes` is                             
  redirected to `/login`                          

  Add, view, edit, and    Passed                  10 December 2026
  delete a note                                   

  A second account cannot Passed                  10 December 2026
  access the first                                
  account's notes                                 

  Sign-out blocks access  Passed                  10 December 2026
  to private pages                                

  Direct deployed routes  Passed                  10 December 2026
  work after refresh                              
  -----------------------------------------------------------------------

## 5. One Issue Investigated and Fixed

During testing, I found that the institutional email validation was too
restrictive. It accepted only a specific IIUC email subdomain, which
could reject other valid institutional addresses covered by the
assignment.

I updated the validation logic to accept email addresses ending in
ac.bd, including institutional subdomains such as iiuc.ac.bd. I
then checked the accepted and rejected email formats to make sure the
validation matched the assignment's institutional email requirement.

## 6. Personal Reflection

Through this project, I gained practical experience with React Router
for separating public and protected pages, React state for managing the
notes interface, Firebase Authentication for verifying institutional
users, and Firestore Security Rules for protecting user-owned data.

I learned that hiding another user's notes in the interface is not
enough; database security rules must also enforce document ownership. I
also developed a better understanding of how authentication state, email
verification, and Firestore operations work together in a React
application.

Completing the project helped me understand how to connect a React
frontend to Firebase services while keeping personal user data private.

------------------------------------------------------------------------