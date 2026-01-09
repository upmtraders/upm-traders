const { initializeApp } = require('firebase/app');
const { getAuth, signInWithEmailAndPassword } = require('firebase/auth');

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

async function testLogin() {
  const email = 'info@upmtraders.com';
  const password = 'Sajee2911@Nihar###@@@###$$$!!!';
  
  try {
    console.log('Testing login...');
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log('✅ Login successful!');
    console.log('UID:', userCredential.user.uid);
    console.log('Email:', userCredential.user.email);
    process.exit(0);
  } catch (error) {
    console.error('❌ Login failed:', error.code);
    console.error('Message:', error.message);
    console.log('\n⚠️  The password in Firebase Authentication is different.');
    console.log('To fix: Go to Firebase Console → Authentication → Users');
    console.log('Find info@upmtraders.com and reset the password to:');
    console.log('Sajee2911@Nihar###@@@###$$$!!!');
    process.exit(1);
  }
}

testLogin();
