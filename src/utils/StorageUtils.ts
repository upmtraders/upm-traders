// Utility functions for localStorage operations with error handling

export class StorageUtils {
  // Check if localStorage is available
  static isStorageAvailable(): boolean {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      return false;
    }
  }

  // Safe localStorage.getItem with error handling
  static getItem(key: string): string | null {
    try {
      if (!this.isStorageAvailable()) {
        console.warn('localStorage is not available');
        return null;
      }
      return localStorage.getItem(key);
    } catch (error) {
      console.error('Failed to get item from localStorage:', error);
      return null;
    }
  }

  // Safe localStorage.setItem with error handling
  static setItem(key: string, value: string): boolean {
    try {
      if (!this.isStorageAvailable()) {
        console.warn('localStorage is not available');
        return false;
      }
      localStorage.setItem(key, value);

      // Verify the data was actually saved
      const saved = localStorage.getItem(key);
      return saved === value;
    } catch (error) {
      console.error('Failed to save item to localStorage:', error);
      return false;
    }
  }

  // Safe localStorage.removeItem with error handling
  static removeItem(key: string): boolean {
    try {
      if (!this.isStorageAvailable()) {
        console.warn('localStorage is not available');
        return false;
      }
      localStorage.removeItem(key);
      return localStorage.getItem(key) === null;
    } catch (error) {
      console.error('Failed to remove item from localStorage:', error);
      return false;
    }
  }

  // Parse JSON safely
  static parseJSON<T>(jsonString: string | null, fallback: T): T {
    if (!jsonString) {
      return fallback;
    }

    try {
      return JSON.parse(jsonString);
    } catch (error) {
      console.error('Failed to parse JSON:', error);
      return fallback;
    }
  }

  // Stringify with error handling
  static stringify(data: any): string | null {
    try {
      return JSON.stringify(data);
    } catch (error) {
      console.error('Failed to stringify data:', error);
      return null;
    }
  }

  // Clear all storage (useful for reset functionality)
  static clear(): boolean {
    try {
      if (!this.isStorageAvailable()) {
        console.warn('localStorage is not available');
        return false;
      }
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Failed to clear localStorage:', error);
      return false;
    }
  }

  // Get storage size in bytes (approximate)
  static getStorageSize(): number {
    try {
      if (!this.isStorageAvailable()) {
        return 0;
      }

      let total = 0;
      for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          total += localStorage[key].length + key.length;
        }
      }
      return total;
    } catch (error) {
      console.error('Failed to calculate storage size:', error);
      return 0;
    }
  }

  // Check if storage is getting full (warn at 80% of 5MB limit)
  static isStorageNearFull(): boolean {
    const maxSize = 5 * 1024 * 1024; // 5MB typical localStorage limit
    const currentSize = this.getStorageSize();
    return currentSize > maxSize * 0.8;
  }
}

export default StorageUtils;
