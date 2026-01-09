import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from './config/firebase';

// Run this ONCE to create the Firebase Authentication user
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

    // Create/update Firestore admin document with matching UID
    await setDoc(doc(db, 'admins', user.uid), {
      uid: user.uid,
      email: email,
      displayName: 'UPM Traders Admin',
      role: 'admin',
      isActive: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    });

    console.log('✅ Firestore admin document created with matching UID');
    console.log('You can now log in with these credentials');
    console.log('DELETE THIS FILE after running once!');
  } catch (error: any) {
    console.error('❌ Error:', error.message);
    if (error.code === 'auth/email-already-in-use') {
      console.log(
        'User already exists. Try password reset or check the UID matches Firestore doc.'
      );
    }
  }
}

setupAuthUser();
