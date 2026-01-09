import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

export interface AdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'superadmin';
  createdAt: string;
  lastLogin: string;
  isActive: boolean;
}

class FirebaseAuthService {
  private readonly adminsCollection = 'admins';

  // Sign in admin
  async signInAdmin(email: string, password: string): Promise<AdminUser | null> {
    try {
      console.log('[FirebaseAuthService] Attempting sign in for:', email);
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log('[FirebaseAuthService] Sign in successful, UID:', user.uid);

      // Check if user is an admin
      const adminData = await this.getAdminData(user.uid);
      console.log('[FirebaseAuthService] Admin data:', adminData);

      if (!adminData || !adminData.isActive) {
        console.error('[FirebaseAuthService] Admin not found or inactive');
        await this.signOut();
        throw new Error('Access denied. Admin privileges required.');
      }

      console.log('[FirebaseAuthService] Login successful for admin:', adminData.email);
      return adminData;
    } catch (error: any) {
      console.error('[FirebaseAuthService] Admin sign in failed:', error);
      throw new Error(error.message || 'Failed to sign in');
    }
  }

  // Sign out
  async signOut(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Sign out failed:', error);
      throw error;
    }
  }

  // Create admin account (only for superadmins)
  async createAdmin(
    email: string,
    password: string,
    displayName: string,
    role: 'admin' | 'superadmin' = 'admin'
  ): Promise<AdminUser> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Update user profile
      await updateProfile(user, { displayName });

      // Create admin document
      const adminData: AdminUser = {
        uid: user.uid,
        email: user.email!,
        displayName,
        role,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        isActive: true,
      };

      await setDoc(doc(db, this.adminsCollection, user.uid), adminData);

      return adminData;
    } catch (error: any) {
      console.error('Failed to create admin:', error);
      throw new Error(error.message || 'Failed to create admin account');
    }
  }

  // Get admin data from Firestore
  async getAdminData(uid: string): Promise<AdminUser | null> {
    try {
      console.log('[FirebaseAuthService] Fetching admin data for UID:', uid);
      console.log('[FirebaseAuthService] Collection:', this.adminsCollection);
      const adminDoc = await getDoc(doc(db, this.adminsCollection, uid));
      console.log('[FirebaseAuthService] Document exists:', adminDoc.exists());
      if (adminDoc.exists()) {
        const data = adminDoc.data() as AdminUser;
        console.log('[FirebaseAuthService] Admin data retrieved:', data);
        return data;
      }
      console.log('[FirebaseAuthService] No admin document found for UID:', uid);
      return null;
    } catch (error) {
      console.error('[FirebaseAuthService] Failed to get admin data:', error);
      return null;
    }
  }

  // Update last login timestamp
  private async updateLastLogin(uid: string): Promise<void> {
    try {
      const adminRef = doc(db, this.adminsCollection, uid);
      await setDoc(adminRef, { lastLogin: new Date().toISOString() }, { merge: true });
    } catch (error) {
      console.error('Failed to update last login:', error);
    }
  }

  // Send password reset email
  async sendPasswordReset(email: string): Promise<void> {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error: any) {
      console.error('Failed to send password reset email:', error);
      throw new Error(error.message || 'Failed to send password reset email');
    }
  }

  // Listen to auth state changes
  onAuthStateChanged(callback: (user: AdminUser | null) => void): () => void {
    return onAuthStateChanged(auth, async (user: User | null) => {
      if (user) {
        const adminData = await this.getAdminData(user.uid);
        if (adminData && adminData.isActive) {
          callback(adminData);
        } else {
          callback(null);
        }
      } else {
        callback(null);
      }
    });
  }

  // Get current admin user
  async getCurrentAdmin(): Promise<AdminUser | null> {
    const user = auth.currentUser;
    if (user) {
      return await this.getAdminData(user.uid);
    }
    return null;
  }

  // Check if user is authenticated admin
  async isAuthenticated(): Promise<boolean> {
    const admin = await this.getCurrentAdmin();
    return admin !== null && admin.isActive;
  }

  // Initialize default admin (run once during setup)
  async initializeDefaultAdmin(): Promise<void> {
    try {
      // Create default admin if none exists
      // Note: In production, you should create admin accounts manually for security
      const defaultEmail = 'admin@upmtraders.com';
      const defaultPassword = 'UpmTraders2024!';

      try {
        await this.createAdmin(defaultEmail, defaultPassword, 'UPM Traders Admin', 'superadmin');
        console.log('Default admin created successfully');
        console.log('Email:', defaultEmail);
        console.log('Password:', defaultPassword);
        console.log('Please change this password immediately after first login');
      } catch (error: any) {
        // Admin might already exist
        if (error.message.includes('email-already-in-use')) {
          console.log('Default admin already exists');
        } else {
          console.error('Failed to create default admin:', error);
        }
      }
    } catch (error) {
      console.error('Failed to initialize default admin:', error);
    }
  }
}

export const firebaseAuthService = new FirebaseAuthService();
