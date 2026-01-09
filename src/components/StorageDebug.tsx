import React, { useState, useEffect } from 'react';
import { StorageUtils } from '../utils/StorageUtils';

interface StorageDebugProps {
  isOpen: boolean;
  onClose: () => void;
}

const StorageDebug: React.FC<StorageDebugProps> = ({ isOpen, onClose }) => {
  const [storageInfo, setStorageInfo] = useState({
    isAvailable: false,
    size: 0,
    brokerCount: 0,
    platformCount: 0,
    brokerData: '',
    platformData: '',
  });

  const refreshStorageInfo = () => {
    const isAvailable = StorageUtils.isStorageAvailable();
    const size = StorageUtils.getStorageSize();

    const brokerData = StorageUtils.getItem('upm_brokers') || '[]';
    const platformData = StorageUtils.getItem('upm_platforms') || '[]';

    const brokers = StorageUtils.parseJSON(brokerData, []);
    const platforms = StorageUtils.parseJSON(platformData, []);

    setStorageInfo({
      isAvailable,
      size,
      brokerCount: brokers.length,
      platformCount: platforms.length,
      brokerData: brokerData.substring(0, 500) + (brokerData.length > 500 ? '...' : ''),
      platformData: platformData.substring(0, 500) + (platformData.length > 500 ? '...' : ''),
    });
  };

  useEffect(() => {
    if (isOpen) {
      refreshStorageInfo();
    }
  }, [isOpen]);

  const clearAllData = () => {
    if (
      window.confirm(
        'Are you sure you want to clear all stored data? This will reset all brokers and platforms to defaults.'
      )
    ) {
      StorageUtils.removeItem('ump_brokers');
      StorageUtils.removeItem('upm_platforms');
      refreshStorageInfo();
      alert('Data cleared! Refresh the page to reload defaults.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '800px' }}>
        <div className="modal-header">
          <h2>🔧 Storage Debug Information</h2>
          <button onClick={onClose} className="close-btn">
            ✕
          </button>
        </div>

        <div style={{ padding: '2rem' }}>
          <div style={{ marginBottom: '2rem' }}>
            <h3>Storage Status</h3>
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.8)',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1rem',
              }}
            >
              <div>
                <strong>Available:</strong> {storageInfo.isAvailable ? '✅ Yes' : '❌ No'}
              </div>
              <div>
                <strong>Size:</strong> {(storageInfo.size / 1024).toFixed(2)} KB
              </div>
              <div>
                <strong>Brokers Stored:</strong> {storageInfo.brokerCount}
              </div>
              <div>
                <strong>Platforms Stored:</strong> {storageInfo.platformCount}
              </div>
              <div>
                <strong>Near Full:</strong> {StorageUtils.isStorageNearFull() ? '⚠️ Yes' : '✅ No'}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3>Broker Data (Preview)</h3>
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.8)',
                padding: '1rem',
                borderRadius: '8px',
                fontSize: '0.8rem',
                fontFamily: 'monospace',
                maxHeight: '200px',
                overflow: 'auto',
                whiteSpace: 'pre-wrap',
              }}
            >
              {storageInfo.brokerData || 'No broker data found'}
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3>Platform Data (Preview)</h3>
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.8)',
                padding: '1rem',
                borderRadius: '8px',
                fontSize: '0.8rem',
                fontFamily: 'monospace',
                maxHeight: '200px',
                overflow: 'auto',
                whiteSpace: 'pre-wrap',
              }}
            >
              {storageInfo.platformData || 'No platform data found'}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button
              onClick={refreshStorageInfo}
              style={{
                background: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
                border: 'none',
                borderRadius: '8px',
                padding: '0.8rem 1.5rem',
                color: 'white',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              🔄 Refresh Info
            </button>

            <button
              onClick={clearAllData}
              style={{
                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                border: 'none',
                borderRadius: '8px',
                padding: '0.8rem 1.5rem',
                color: 'white',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              🗑️ Clear All Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StorageDebug;
