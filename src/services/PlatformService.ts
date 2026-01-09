import { StorageUtils } from '../utils/StorageUtils';

export interface Platform {
  id: string;
  name: string;
  description: string;
  detailedDescription?: string;
  logo?: string;
  downloadLink?: string;
  features: string[];
  supported: {
    windows: boolean;
    mac: boolean;
    android: boolean;
    ios: boolean;
    webTrader: boolean;
  };
  minDeposit?: string;
  spreads?: string;
  leverage?: string;
  instruments?: number;
  languages?: string[];
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface PlatformFormData {
  name: string;
  description: string;
  detailedDescription: string;
  logo: string;
  downloadLink: string;
  features: string;
  supportedWindows: boolean;
  supportedMac: boolean;
  supportedAndroid: boolean;
  supportedIos: boolean;
  supportedWebTrader: boolean;
  minDeposit: string;
  spreads: string;
  leverage: string;
  instruments: string;
  languages: string;
  sortOrder: string;
}

class PlatformService {
  private readonly storageKey = 'upm_platforms';

  // Default platforms that will be loaded initially
  private defaultPlatforms: Platform[] = [
    {
      id: '1',
      name: 'MetaTrader 5',
      description:
        'MetaTrader 5 offers advanced charting, technical analysis, and automated trading capabilities',
      detailedDescription:
        'MetaTrader 5 is a powerful multi-asset platform that supports trading in forex, stocks, futures, and CFDs. It features advanced charting tools, algorithmic trading capabilities, and a built-in economic calendar.',
      logo: '/images/mt5-logo.png',
      downloadLink: 'https://download.mql5.com/cdn/web/metaquotes.software.corp/mt5/mt5setup.exe',
      features: [
        'Advanced charting tools',
        'Expert Advisors (EAs)',
        'Multi-asset trading',
        'Market depth',
        'Economic calendar',
        'Copy trading',
        '38 built-in indicators',
        'MQL5 programming language',
      ],
      supported: {
        windows: true,
        mac: true,
        android: true,
        ios: true,
        webTrader: true,
      },
      minDeposit: '$100',
      spreads: 'From 0.0 pips',
      leverage: 'Up to 1:500',
      instruments: 500,
      languages: ['English', 'Arabic', 'Chinese', 'Russian', 'Spanish'],
      isActive: true,
      sortOrder: 1,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date(),
    },
    {
      id: '2',
      name: 'MetaTrader 4',
      description:
        "MetaTrader 4 is the world's most popular trading platform for retail forex traders",
      detailedDescription:
        'MetaTrader 4 is the industry standard for forex trading. Known for its reliability and ease of use, MT4 provides comprehensive tools for market analysis and automated trading.',
      logo: '/images/mt4-logo.png',
      downloadLink: 'https://download.mql5.com/cdn/web/metaquotes.software.corp/mt4/mt4setup.exe',
      features: [
        'User-friendly interface',
        'Expert Advisors support',
        'Advanced charting',
        '30 built-in indicators',
        'One-click trading',
        'Mobile trading',
        'Market news',
        'MQL4 programming',
      ],
      supported: {
        windows: true,
        mac: true,
        android: true,
        ios: true,
        webTrader: true,
      },
      minDeposit: '$50',
      spreads: 'From 0.1 pips',
      leverage: 'Up to 1:400',
      instruments: 200,
      languages: ['English', 'Arabic', 'French', 'German', 'Italian'],
      isActive: true,
      sortOrder: 2,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date(),
    },
    {
      id: '3',
      name: 'cTrader',
      description: 'Trade on cTrader for institutional-grade trading technology and features',
      detailedDescription:
        'cTrader is a modern trading platform that offers institutional-grade features including Level II pricing, advanced order types, and sophisticated charting tools.',
      logo: '/images/ctrader-logo.png',
      downloadLink: 'https://ctrader.com/download',
      features: [
        'Level II pricing',
        'Advanced order types',
        'cBot automated trading',
        'Multi-asset trading',
        'Advanced charting',
        'Copy trading',
        'Risk management tools',
        'Algorithmic trading',
      ],
      supported: {
        windows: true,
        mac: true,
        android: true,
        ios: true,
        webTrader: true,
      },
      minDeposit: '$200',
      spreads: 'From 0.0 pips',
      leverage: 'Up to 1:500',
      instruments: 300,
      languages: ['English', 'Arabic', 'Spanish', 'Portuguese'],
      isActive: true,
      sortOrder: 3,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date(),
    },
  ];

  // Initialize storage with default platforms if empty
  private initializeStorage(): void {
    try {
      const existingData = StorageUtils.getItem(this.storageKey);
      if (!existingData) {
        const success = StorageUtils.setItem(
          this.storageKey,
          StorageUtils.stringify(this.defaultPlatforms) || '[]'
        );
        if (!success) {
          console.warn('Failed to initialize platform storage, using memory-only mode');
        }
      }
    } catch (error) {
      console.error('Failed to initialize platform storage:', error);
    }
  }

  private async getNextId(): Promise<string> {
    const platforms = await this.getAllPlatforms();
    const maxId = Math.max(...platforms.map(p => parseInt(p.id)), 0);
    return (maxId + 1).toString();
  }

  async getAllPlatforms(): Promise<Platform[]> {
    try {
      this.initializeStorage();
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      const data = StorageUtils.getItem(this.storageKey);
      const platforms = StorageUtils.parseJSON(data, this.defaultPlatforms);
      return platforms.sort((a: Platform, b: Platform) => a.sortOrder - b.sortOrder);
    } catch (error) {
      console.error('Failed to get platforms from storage:', error);
      return this.defaultPlatforms;
    }
  }

  async getActivePlatforms(): Promise<Platform[]> {
    const platforms = await this.getAllPlatforms();
    return platforms.filter(platform => platform.isActive);
  }

  async getPlatformById(id: string): Promise<Platform | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    const platforms = await this.getAllPlatforms();
    return platforms.find(platform => platform.id === id) || null;
  }

  async addPlatform(
    platformData: Omit<Platform, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<Platform> {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));

      const platforms = await this.getAllPlatforms();
      const newPlatform: Platform = {
        ...platformData,
        id: await this.getNextId(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      platforms.push(newPlatform);
      const dataString = StorageUtils.stringify(platforms);

      if (!dataString) {
        throw new Error('Failed to serialize platform data');
      }

      const success = StorageUtils.setItem(this.storageKey, dataString);
      if (!success) {
        throw new Error('Failed to save platform to storage');
      }

      return newPlatform;
    } catch (error) {
      console.error('Failed to add platform:', error);
      throw error;
    }
  }

  async updatePlatform(id: string, platformData: Partial<Platform>): Promise<Platform> {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));

      const platforms = await this.getAllPlatforms();
      const index = platforms.findIndex(platform => platform.id === id);
      if (index === -1) {
        throw new Error('Platform not found');
      }

      platforms[index] = {
        ...platforms[index],
        ...platformData,
        updatedAt: new Date(),
      };

      const dataString = StorageUtils.stringify(platforms);
      if (!dataString) {
        throw new Error('Failed to serialize platform data');
      }

      const success = StorageUtils.setItem(this.storageKey, dataString);
      if (!success) {
        throw new Error('Failed to update platform in storage');
      }

      return platforms[index];
    } catch (error) {
      console.error('Failed to update platform:', error);
      throw error;
    }
  }

  async deletePlatform(id: string): Promise<void> {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));

      const platforms = await this.getAllPlatforms();
      const filteredPlatforms = platforms.filter(platform => platform.id !== id);

      if (filteredPlatforms.length === platforms.length) {
        throw new Error('Platform not found');
      }

      const dataString = StorageUtils.stringify(filteredPlatforms);
      if (!dataString) {
        throw new Error('Failed to serialize platform data');
      }

      const success = StorageUtils.setItem(this.storageKey, dataString);
      if (!success) {
        throw new Error('Failed to delete platform from storage');
      }
    } catch (error) {
      console.error('Failed to delete platform:', error);
      throw error;
    }
  }

  async togglePlatformStatus(id: string): Promise<Platform> {
    const platform = await this.getPlatformById(id);
    if (!platform) {
      throw new Error('Platform not found');
    }

    return this.updatePlatform(id, { isActive: !platform.isActive });
  }

  async updateSortOrder(platformIds: string[]): Promise<void> {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));

      const platforms = await this.getAllPlatforms();
      platformIds.forEach((id, index) => {
        const platform = platforms.find(p => p.id === id);
        if (platform) {
          platform.sortOrder = index + 1;
          platform.updatedAt = new Date();
        }
      });

      const dataString = StorageUtils.stringify(platforms);
      if (!dataString) {
        throw new Error('Failed to serialize platform data');
      }

      const success = StorageUtils.setItem(this.storageKey, dataString);
      if (!success) {
        throw new Error('Failed to update platform sort order in storage');
      }
    } catch (error) {
      console.error('Failed to update platform sort order:', error);
      throw error;
    }
  }
}

export const platformService = new PlatformService();
export default platformService;
