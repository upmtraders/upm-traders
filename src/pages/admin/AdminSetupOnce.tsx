import React, { useEffect, useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';

// Temporary one-time setup page to create the admin Firestore document.
// IMPORTANT: Do not store raw passwords in Firestore. Passwords live only in Firebase Authentication.
// After running once and seeing success, remove this file and its route.

const AdminSetupOnce: React.FC = () => {
  const [status, setStatus] = useState<string>('Ready');

  useEffect(() => {
    const run = async () => {
      try {
        setStatus('Creating admin document…');

        const uid = 'v1OaHps1HTdjf4XuKCQ7rGqjua93';
        const email = 'info@upmtraders.com';

        await setDoc(
          doc(db, 'admins', uid),
          {
            email,
            displayName: 'UPM Admin',
            role: 'admin',
            isActive: true,
            createdAt: new Date().toISOString(),
            lastUpdated: new Date().toISOString(),
          },
          { merge: true }
        );

        setStatus('✅ Admin document created/updated successfully for ' + email);
      } catch (e: any) {
        console.error(e);
        setStatus('❌ Failed: ' + (e?.message || 'Unknown error'));
      }
    };
    run();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>Admin Setup (One-Time)</h1>
      <p>Status: {status}</p>
      <p>After success, delete this page for security.</p>
    </div>
  );
};

export default AdminSetupOnce;
