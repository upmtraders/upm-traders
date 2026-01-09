const { initializeApp } = require('firebase/app');
const { getAuth, createUserWithEmailAndPassword } = require('firebase/auth');
const { getFirestore, doc, setDoc } = require('firebase/firestore');

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBKfb2o1NCiZUfjhlJ7ryHO-1DGqSEr85I",
  authDomain: "upmt-1.firebaseapp.com",
  projectId: "upmt-1",
  storageBucket: "upmt-1.firebasestorage.app",
  messagingSenderId: "216644314542",
  appId: "1:216644314542:web:fbb430419ad8479733143f"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

async function setupAuthUser() {
  const email = 'info@upmtraders.com';
  const password = 'Sajee2911@Nihar###@@@###$$$!!!';
  
  try {
    console.log('Creating Firebase Authentication user...');
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    console.log('✅ User created successfully!');
    console.log('UID:', user.uid);
    console.log('Email:', user.email);
    
    await setDoc(doc(db, 'admins', user.uid), {
      uid: user.uid,
      email: email,
      displayName: 'UPM Traders Admin',
      role: 'admin',
      isActive: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    });
    
    console.log('✅ Firestore admin document created');
    console.log('\n🎉 Setup complete! You can now log in.');
    console.log('DELETE THIS FILE after running!');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.code === 'auth/email-already-in-use') {
      console.log('\n⚠️  User already exists in Authentication.');
      console.log('Go to Firebase Console → Authentication to:');
      console.log('1. Find the user with email:', email);
      console.log('2. Copy the UID');
      console.log('3. In Firestore, rename your admin document to match that UID');
    }
    process.exit(1);
  }
}

setupAuthUser();
