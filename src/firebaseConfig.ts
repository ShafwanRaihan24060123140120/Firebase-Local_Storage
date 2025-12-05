import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// pakai config punyamu sendiri di sini
const firebaseConfig = {
  apiKey: 'AIzaSyBTBded-AsoAJLk8shrBVb7ebFTCZ_iGJ0',
  authDomain: 'pengembangan-berbasis-platform.firebaseapp.com',
  projectId: 'pengembangan-berbasis-platform',
  storageBucket: 'pengembangan-berbasis-platform.firebasestorage.app',
  messagingSenderId: '888844616813',
  appId: '1:888844616813:web:fc5bdde2d1b801966c6b64',
  measurementId: 'G-EWHDJHN0B3',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
