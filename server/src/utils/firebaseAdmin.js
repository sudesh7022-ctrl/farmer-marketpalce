const admin = require('firebase-admin');

// IMPORTANT: In production, you should initialize this with a Service Account JSON
// You can download it from Firebase Console -> Project Settings -> Service Accounts
// And place it in server/firebase-service-account.json
let serviceAccount;
try {
  serviceAccount = require('../../firebase-service-account.json');
} catch (e) {
  console.warn("Firebase Service Account JSON not found. Set FIREBASE_PROJECT_ID environment variable for partial initialization.");
}

if (serviceAccount) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
} else {
  // Fallback for limited functionality if service account is missing
  admin.initializeApp({
    projectId: process.env.FIREBASE_PROJECT_ID
  });
}

module.exports = admin;
