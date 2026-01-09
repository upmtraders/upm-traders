import React, { useEffect, useState } from 'react';
import { firebaseAuthService } from '../services/FirebaseAuthService';

const SetupAdmin: React.FC = () => {
  const [status, setStatus] = useState<string>('Setting up...');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const setup = async () => {
      try {
        setStatus('Creating admin account...');

        const admin = await firebaseAuthService.createAdmin(
          'admin@upmtraders.com',
          'Sajee2911@Nihar###@@@###$$$!!!',
          'UPM Traders Admin',
          'superadmin'
        );

        setStatus('✅ Admin created successfully!');
        console.log('Admin created:', admin);
      } catch (error: any) {
        if (error.message.includes('email-already-in-use')) {
          setStatus('⚠️ Admin account already exists');
          setError('You can login with the existing account at /admin/login');
        } else {
          setStatus('❌ Failed to create admin');
          setError(error.message);
        }
      }
    };

    setup();
  }, []);

  return (
    <div
      style={{
        padding: '40px',
        maxWidth: '600px',
        margin: '0 auto',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1>Admin Setup</h1>
      <div
        style={{
          padding: '20px',
          background: '#f5f5f5',
          borderRadius: '8px',
          marginTop: '20px',
        }}
      >
        <h2>{status}</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}

        {status.includes('✅') && (
          <div style={{ marginTop: '20px' }}>
            <p>
              <strong>Email:</strong> admin@upmtraders.com
            </p>
            <p>
              <strong>Password:</strong> Sajee2911@Nihar###@@@###$$$!!!
            </p>
            <a
              href="/admin/login"
              style={{
                display: 'inline-block',
                marginTop: '20px',
                padding: '10px 20px',
                background: '#4CAF50',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '4px',
              }}
            >
              Go to Login
            </a>
          </div>
        )}

        {status.includes('⚠️') && (
          <a
            href="/admin/login"
            style={{
              display: 'inline-block',
              marginTop: '20px',
              padding: '10px 20px',
              background: '#2196F3',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px',
            }}
          >
            Go to Login
          </a>
        )}
      </div>

      <div style={{ marginTop: '30px', color: '#666' }}>
        <p>
          <strong>Note:</strong> After logging in, you can delete this setup page for security.
        </p>
      </div>
    </div>
  );
};

export default SetupAdmin;
