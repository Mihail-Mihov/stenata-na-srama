import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyCqvYvaEH87cBvzsRPVk-pRQXZv0MFIvfo",
  authDomain: "stenata-na-srama.firebaseapp.com",
  projectId: "stenata-na-srama",
  storageBucket: "stenata-na-srama.firebasestorage.app",
  messagingSenderId: "244200297489",
  appId: "1:244200297489:web:0ea3c50716817e48d4cdb0"
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const auth = getAuth(app)