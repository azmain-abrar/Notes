
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  signOut,
} from "firebase/auth";

import { auth } from "./firebase.config";
import {
  DOMAIN_ERROR,
  isInstitutionalEmail,
} from "../utils/email";

function validateEmail(email) {
  const cleanEmail = email.trim();

  if (!isInstitutionalEmail(cleanEmail)) {
    throw new Error(DOMAIN_ERROR);
  }

  return cleanEmail;
}

// Register
export async function registerUser(email, password) {
  const cleanEmail = validateEmail(email);

  const credential = await createUserWithEmailAndPassword(
    auth,
    cleanEmail,
    password
  );

  await sendEmailVerification(credential.user);

  await signOut(auth);

  return credential.user;
}

// Login
export async function loginUser(email, password, rememberMe = true) {
  const cleanEmail = validateEmail(email);

  await setPersistence(
    auth,
    rememberMe
      ? browserLocalPersistence
      : browserSessionPersistence
  );

  const credential = await signInWithEmailAndPassword(
    auth,
    cleanEmail,
    password
  );

  if (!credential.user.emailVerified) {
    await signOut(auth);

    throw new Error(
      "Please verify your email first. Check your inbox."
    );
  }

  return credential.user;
}

// Forgot Password
export async function resetPassword(email) {
  const cleanEmail = validateEmail(email);

  await sendPasswordResetEmail(auth, cleanEmail);
}

// Logout
export function logoutUser() {
  return signOut(auth);
}
