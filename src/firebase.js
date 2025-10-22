// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, collection, getDocs, addDoc } from "firebase/firestore";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration  
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB_sSD_HdmBkokPSpeNd71KCweLgftVaks",
  authDomain: "cartoonmaker-38f7d.firebaseapp.com",
  projectId: "cartoonmaker-38f7d",
  storageBucket: "cartoonmaker-38f7d.firebasestorage.app",
  messagingSenderId: "105812298607",
  appId: "1:105812298607:web:db129e74a5547aea68769a",
  measurementId: "G-ENWLWT0LB5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app); // Initialize Firestore if required
const getPasswordResetRequests = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "passwordResetRequests"));
    querySnapshot.forEach((doc) => {
      console.log(doc.id, " => ", doc.data()); // Log each document's ID and data
    });
  } catch (e) {
    console.error("Error fetching documents: ", e);
  }
};

export { getPasswordResetRequests };

export const savePasswordResetRequest = async (email) => {
  try {
      // Adding the email to a Firestore collection called 'passwordResetRequests'
      await addDoc(collection(db, "passwordResetRequests"), {
          email: email,
          timestamp: new Date(), // You can store the timestamp of when the request was made
      });
      console.log("Password reset request saved to Firestore.");
  } catch (err) {
      console.error("Error saving password reset request:", err);
  }
};

export default app;
export { auth, db };