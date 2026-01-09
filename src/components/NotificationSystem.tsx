import React, { useState, useEffect } from 'react';

interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface NotificationSystemProps {
  notifications: Notification[];
  removeNotification: (id: string) => void;
}

const NotificationSystem: React.FC<NotificationSystemProps> = ({
  notifications,
  removeNotification,
}) => {
  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    notifications.forEach(notification => {
      const timer = setTimeout(
        () => {
          removeNotification(notification.id);
        },
        notification.type === 'error' ? 6000 : 3000
      ); // Errors stay longer

      timers.push(timer);
    });

    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, [notifications, removeNotification]);

  return (
    <div
      style={{
        position: 'fixed',
        top: '5rem', // Moved down to avoid header
        right: '1rem',
        zIndex: 999, // Reduced z-index
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        maxWidth: '350px',
        maxHeight: '70vh',
        overflowY: 'auto',
      }}
    >
      {notifications.slice(0, 5).map(
        (
          notification // Limit to 5 notifications
        ) => (
          <div
            key={notification.id}
            style={{
              background:
                notification.type === 'success'
                  ? 'rgba(34, 197, 94, 0.9)'
                  : notification.type === 'error'
                    ? 'rgba(239, 68, 68, 0.9)'
                    : 'rgba(6, 182, 212, 0.9)',
              color: 'white',
              padding: '0.75rem 1rem', // Reduced padding
              borderRadius: '6px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              minWidth: '300px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              animation: 'slideInRight 0.3s ease-out',
            }}
          >
            <span style={{ fontSize: '1.2rem' }}>
              {notification.type === 'success' ? '✅' : notification.type === 'error' ? '❌' : 'ℹ️'}
            </span>
            <span style={{ flex: 1, fontWeight: '500' }}>{notification.message}</span>
            <button
              onClick={() => removeNotification(notification.id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontSize: '1.2rem',
                padding: '0.2rem',
                borderRadius: '4px',
                opacity: '0.7',
                transition: 'opacity 0.3s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '0.7')}
            >
              ×
            </button>
          </div>
        )
      )}

      <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

// Hook for managing notifications
export const useNotifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, message, type }]);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return {
    notifications,
    addNotification,
    removeNotification,
  };
};

export default NotificationSystem;
