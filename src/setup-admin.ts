// Run this once to create your admin account
// Usage: Add this code to a temporary component or run in browser console

import { firebaseAuthService } from './services/FirebaseAuthService';

async function setupAdmin() {
  try {
    console.log('Creating admin account...');

    const admin = await firebaseAuthService.createAdmin(
      'admin@upmtraders.com',
      'Sajee2911@Nihar###@@@###$$$!!!',
      'UPM Traders Admin',
      'superadmin'
    );

    console.log('✅ Admin created successfully!');
    console.log('Email:', admin.email);
    console.log('Role:', admin.role);
    console.log('\nYou can now login at: /admin/login');
  } catch (error: any) {
    if (error.message.includes('email-already-in-use')) {
      console.log('⚠️ Admin account already exists');
      console.log('You can login with the existing account');
    } else {
      console.error('❌ Failed to create admin:', error.message);
    }
  }
}

// Call this function
setupAdmin();

export default setupAdmin;
