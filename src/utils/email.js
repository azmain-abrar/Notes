// Accept @ac.bd and institutional subdomains such as @iiuc.ac.bd.
export function isInstitutionalEmail(email = "") {
  return /^[a-z0-9._%+-]+@(?:[a-z0-9-]+\.)*ac\.bd$/i.test(email.trim());
}

export const DOMAIN_ERROR =
  "Only institutional email addresses ending in @ac.bd are allowed (for example, student@iiuc.ac.bd).";
