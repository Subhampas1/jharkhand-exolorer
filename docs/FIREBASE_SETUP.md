# Firebase Setup & Deployment Guide (Spark Free Tier)

1. **Create or select a Firebase project** in the Firebase Console and keep it on the **Spark (no-cost)** plan. Do not link a billing account unless you explicitly choose to upgrade.
2. **Provisioned project details (current workspace)**:
   - Project ID: `gen-lang-client-0495475682`
   - Firestore Database ID: `ai-studio-jharkhand3dexplo-daa53655-224f-4eb2-b045-5a01ea5e22a2`
   - Client config file: `firebase-applet-config.json` (passed explicitly to `getFirestore(app, firebaseConfig.firestoreDatabaseId)`).
3. **Authentication**:
   - Google sign-in is enabled via the platform setup using `signInWithPopup`.
   - To add Email/Password login later, open **Firebase Console → Authentication → Sign-in method → Email/Password → Enable**. Do not enable SMS phone auth (it requires billing).
4. **Administrator UID allowlist**:
   - Sign in once to obtain your Firebase Auth UID.
   - In **Firestore → Data**, create collection `admins` and document ID `<your-uid>` containing `{ uid: "<your-uid>", createdAt: <server timestamp> }`.
   - Client SDK writes to `/admins` are permanently blocked by `firestore.rules`.
5. **Security Rules & Indexes**:
   - Lint locally: `npm run lint:rules`
   - Deploy via Firebase CLI (only when you explicitly want to deploy): `firebase deploy --only firestore:rules,firestore:indexes`
6. **Firebase Hosting (Static Export)**:
   - Build static assets: `npm run build` (outputs `dist/`).
   - Deploy manually when ready: `firebase deploy --only hosting`
7. **Firebase App Check (optional)**:
   - When deploying publicly, you may register a reCAPTCHA v3/Enterprise site key in the Firebase Console and configure debug tokens for local development so local requests are never blocked.
8. **Data Seeding**:
   - Verify all district boundaries, destination coordinates, opening hours, and media licenses before inserting documents and marking `verificationStatus: "verified"`.
