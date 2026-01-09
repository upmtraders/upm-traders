// Enhanced storage service that works across devices
// This uses localStorage as primary storage with cloud backup as fallback

export interface CloudStorage {
  brokers: any[];
  platforms: any[];
  lastUpdated: string;
  deviceId: string;
}

class CloudStorageService {
  private readonly cloudEndpoint = 'https://api.jsonbin.io/v3/b';
  private readonly cloudApiKey = 'your-api-key'; // You can get free API key from jsonbin.io
  private readonly deviceId = this.generateDeviceId();

  // Generate unique device ID
  private generateDeviceId(): string {
    let deviceId = localStorage.getItem('upm_device_id');
    if (!deviceId) {
      deviceId = 'device_' + Date.now() + '_' + Math.random().toString(36).substring(2, 15);
      localStorage.setItem('upm_device_id', deviceId);
    }
    return deviceId;
  }

  // Fallback: Use URL-based storage for cross-device sync
  private getStorageId(): string {
    // Use a combination of domain and a fixed key for your installation
    const domain = window.location.hostname;
    return btoa(`upm_traders_${domain}`)
      .replace(/[^a-zA-Z0-9]/g, '')
      .substring(0, 20);
  }

  // Try to sync data from cloud storage
  async syncFromCloud(): Promise<boolean> {
    try {
      // For now, use a simple approach with URL parameters
      // In production, you could use a service like Firebase, Supabase, or JSONBin

      // Check if there's shared data in URL hash
      const hash = window.location.hash.substring(1);
      console.log('Checking URL hash for sync data:', hash);
      if (hash.startsWith('sync=')) {
        const syncData = decodeURIComponent(hash.substring(5));
        try {
          const cloudData = JSON.parse(atob(syncData));
          if (cloudData.brokers) {
            console.log('Syncing brokers:', cloudData.brokers.length);
            localStorage.setItem('upm_brokers', JSON.stringify(cloudData.brokers));
          }
          if (cloudData.platforms) {
            console.log('Syncing platforms:', cloudData.platforms.length);
            localStorage.setItem('upm_platforms', JSON.stringify(cloudData.platforms));
          }
          // Clear the hash to prevent repeated syncing
          window.location.hash = '';
          return true;
        } catch (e) {
          console.warn('Failed to parse sync data:', e);
        }
      }

      return false;
    } catch (error) {
      console.warn('Cloud sync failed:', error);
      return false;
    }
  }

  // Generate a sync URL for sharing data across devices
  generateSyncUrl(): string {
    try {
      console.log('Generating sync URL...');
      const brokerData = localStorage.getItem('upm_brokers') || '[]';
      const platformData = localStorage.getItem('upm_platforms') || '[]';

      console.log('Raw broker data:', brokerData);
      console.log('Raw platform data:', platformData);

      const syncData = {
        brokers: JSON.parse(brokerData),
        platforms: JSON.parse(platformData),
        timestamp: Date.now(),
      };

      console.log('Sync data object:', syncData);
      console.log('Brokers count:', syncData.brokers.length);
      console.log('Platforms count:', syncData.platforms.length);

      const encoded = btoa(JSON.stringify(syncData));
      const currentUrl = window.location.origin + window.location.pathname;
      const finalUrl = `${currentUrl}#sync=${encodeURIComponent(encoded)}`;

      console.log('Generated sync URL length:', finalUrl.length);
      return finalUrl;
    } catch (error) {
      console.error('Failed to generate sync URL:', error);
      return window.location.href;
    }
  }

  // Simplified cross-device storage using browser's IndexedDB
  async saveToIndexedDB(key: string, data: any): Promise<boolean> {
    try {
      if (!('indexedDB' in window)) {
        return false;
      }

      return new Promise(resolve => {
        const request = indexedDB.open('UPMTradersDB', 1);

        request.onupgradeneeded = (event: any) => {
          const db = event.target.result;
          if (!db.objectStoreNames.contains('storage')) {
            db.createObjectStore('storage', { keyPath: 'key' });
          }
        };

        request.onsuccess = (event: any) => {
          const db = event.target.result;
          const transaction = db.transaction(['storage'], 'readwrite');
          const store = transaction.objectStore('storage');

          store.put({ key, data, timestamp: Date.now() });

          transaction.oncomplete = () => {
            resolve(true);
          };

          transaction.onerror = () => {
            resolve(false);
          };
        };

        request.onerror = () => {
          resolve(false);
        };
      });
    } catch (error) {
      console.error('IndexedDB save failed:', error);
      return false;
    }
  }

  async loadFromIndexedDB(key: string): Promise<any> {
    try {
      if (!('indexedDB' in window)) {
        return null;
      }

      return new Promise(resolve => {
        const request = indexedDB.open('UPMTradersDB', 1);

        request.onsuccess = (event: any) => {
          const db = event.target.result;
          const transaction = db.transaction(['storage'], 'readonly');
          const store = transaction.objectStore('storage');
          const getRequest = store.get(key);

          getRequest.onsuccess = () => {
            resolve(getRequest.result ? getRequest.result.data : null);
          };

          getRequest.onerror = () => {
            resolve(null);
          };
        };

        request.onerror = () => {
          resolve(null);
        };
      });
    } catch (error) {
      console.error('IndexedDB load failed:', error);
      return null;
    }
  }

  // Check if we're on a mobile device
  isMobileDevice(): boolean {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
  }

  // Enhanced storage with mobile optimization
  async setItem(key: string, value: string): Promise<boolean> {
    try {
      // Primary: localStorage
      localStorage.setItem(key, value);

      // Secondary: IndexedDB for better mobile support
      await this.saveToIndexedDB(key, value);

      return true;
    } catch (error) {
      console.error('Enhanced storage failed:', error);
      return false;
    }
  }

  async getItem(key: string): Promise<string | null> {
    try {
      // Try localStorage first
      let value = localStorage.getItem(key);

      // If not found and on mobile, try IndexedDB
      if (!value && this.isMobileDevice()) {
        value = await this.loadFromIndexedDB(key);
      }

      return value;
    } catch (error) {
      console.error('Enhanced storage retrieval failed:', error);
      return null;
    }
  }
}

export const cloudStorageService = new CloudStorageService();
export default cloudStorageService;
