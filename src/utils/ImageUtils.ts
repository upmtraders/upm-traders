// Image utilities for better mobile compatibility
export class ImageUtils {
  // Cache for loaded images to prevent re-downloading
  private static loadedImages = new Set<string>();

  // Check if image is already cached
  static isImageCached(src: string): boolean {
    return this.loadedImages.has(src);
  }

  // Preload image and cache it
  static preloadImage(src: string): Promise<boolean> {
    return new Promise(resolve => {
      if (this.isImageCached(src)) {
        resolve(true);
        return;
      }

      const img = new Image();

      img.onload = () => {
        this.loadedImages.add(src);
        resolve(true);
      };

      img.onerror = () => {
        console.warn(`Failed to preload image: ${src}`);
        resolve(false);
      };

      // Add cache-busting for external URLs on mobile
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
      if (isMobile && src.startsWith('http')) {
        img.src = `${src}?mobile=1&t=${Date.now()}`;
      } else {
        img.src = src;
      }
    });
  }

  // Get optimized image source for mobile
  static getOptimizedSrc(originalSrc: string, defaultSrc: string): string {
    if (!originalSrc) return defaultSrc;

    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );

    // For mobile, prefer local/SVG images when possible
    if (isMobile) {
      // If it's an external URL, add mobile-friendly parameters
      if (originalSrc.startsWith('http')) {
        // Add compression and mobile parameters
        return `${originalSrc}?mobile=1&w=100&h=100&q=80`;
      }
    }

    return originalSrc;
  }

  // Handle image error with fallback chain
  static handleImageError(e: React.SyntheticEvent<HTMLImageElement>, fallbackSrc: string): void {
    const target = e.target as HTMLImageElement;
    const currentSrc = target.src;

    console.warn(`Image failed to load: ${currentSrc}`);

    // If we're not already using the fallback, switch to it
    if (!currentSrc.includes(fallbackSrc)) {
      target.src = fallbackSrc;
    } else {
      // If even the fallback failed, create a data URL placeholder
      target.src =
        'data:image/svg+xml;base64,' +
        btoa(`
        <svg width="100" height="100" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="100" fill="#f3f4f6"/>
          <text x="50" y="50" text-anchor="middle" dominant-baseline="middle" 
                fill="#6b7280" font-family="Arial" font-size="12">No Image</text>
        </svg>
      `);
    }
  }

  // Batch preload multiple images
  static async preloadImages(srcs: string[]): Promise<boolean[]> {
    return Promise.all(srcs.map(src => this.preloadImage(src)));
  }
}

export default ImageUtils;
