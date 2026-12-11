/* Firebase web configuration for the Nidaun Nahda International Madrasa site.
 *
 * SETUP (to be done once, in the Firebase console):
 *  1. Create a NEW Firebase project for this madrasa (do not reuse another
 *     project's config).
 *  2. In the console, enable Cloud Firestore and Authentication
 *     (Google sign-in provider).
 *  3. Register a Web App in the project and copy its firebaseConfig here,
 *     replacing every "YOUR_..." placeholder value below.
 *  4. Set the Firestore security rules as described in README.md
 *     (public read; write only by muhammadashikmadani08@gmail.com).
 *
 * Until the real values are pasted in, the site runs on its built-in
 * placeholder content and the admin page shows a "setup pending" message.
 * NEVER commit a real config from another project into this file.
 */
window.NIDAUN_FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
