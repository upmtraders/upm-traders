import { StorageUtils } from '../utils/StorageUtils';

export interface Broker {
  id: string;
  name: string;
  description: string;
  website: string;
  logo?: string;
  features: string[];
  rating: number;
  minDeposit: string;
  leverage: string;
  spreads: string;
  regulation: string[];
  tradingPlatforms: string[];
  accountTypes: string[];
  contactEmail: string;
  referralLink: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

class BrokerService {
  private readonly storageKey = 'upm_brokers';

  // Initialize with your real brokers
  private defaultBrokers: Broker[] = [
    {
      id: '1',
      name: 'Exness',
      description:
        'Global multi-asset broker offering forex, commodities, cryptocurrencies, and indices with unlimited leverage and instant withdrawals.',
      website: 'https://www.exness.com',
      logo: 'https://www.exness.com/favicon.ico',
      features: [
        'Unlimited Leverage',
        'Instant Withdrawals',
        'No Swap on Gold',
        '24/7 Support',
        'Multi-Asset Trading',
      ],
      rating: 4.8,
      minDeposit: '$1',
      leverage: 'Unlimited',
      spreads: 'From 0.3 pips',
      regulation: ['FSA', 'CySEC', 'FCA', 'FSCA'],
      tradingPlatforms: ['MT4', 'MT5', 'Exness Terminal'],
      accountTypes: ['Standard', 'Pro', 'Raw Spread', 'Zero'],
      contactEmail: 'support@exness.com',
      referralLink: 'https://one.exness.link/a/upmtraders',
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'XM Group',
      description:
        'Award-winning forex and CFD broker with over 5 million clients worldwide, offering comprehensive trading solutions and education.',
      website: 'https://www.xm.com',
      logo: 'https://www.xm.com/favicon.ico',
      features: [
        'No Re-quotes',
        'No Rejection',
        'Micro Lots',
        'Educational Resources',
        'Multilingual Support',
      ],
      rating: 4.7,
      minDeposit: '$5',
      leverage: 'Up to 1:888',
      spreads: 'From 1 pip',
      regulation: ['CySEC', 'ASIC', 'IFSC'],
      tradingPlatforms: ['MT4', 'MT5', 'XM WebTrader'],
      accountTypes: ['Micro', 'Standard', 'XM Ultra Low'],
      contactEmail: 'support@xm.com',
      referralLink: 'https://clicks.pipaffiliates.com/c?c=550036&l=en&p=0',
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      name: 'FP Markets',
      description:
        'Australian regulated broker with institutional-grade trading conditions, deep liquidity, and cutting-edge technology.',
      website: 'https://www.fpmarkets.com',
      logo: 'https://www.fpmarkets.com/favicon.ico',
      features: [
        'ECN Execution',
        'Deep Liquidity',
        'Advanced Charting',
        'Copy Trading',
        'VPS Hosting',
      ],
      rating: 4.6,
      minDeposit: '$100',
      leverage: 'Up to 1:500',
      spreads: 'From 0.0 pips',
      regulation: ['ASIC', 'CySEC', 'FSCA'],
      tradingPlatforms: ['MT4', 'MT5', 'cTrader', 'IRESS'],
      accountTypes: ['Standard', 'Raw', 'Professional'],
      contactEmail: 'support@fpmarkets.com',
      referralLink: 'https://www.fpmarkets.com/au/?affiliates=upmtraders',
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '4',
      name: 'FBS',
      description:
        'International broker serving traders worldwide with innovative trading solutions, high leverage, and competitive conditions.',
      website: 'https://www.fbs.com',
      logo: 'https://www.fbs.com/favicon.ico',
      features: [
        'High Leverage',
        'Bonus Programs',
        'CopyTrade',
        'Mobile Trading',
        'Fast Execution',
      ],
      rating: 4.5,
      minDeposit: '$1',
      leverage: 'Up to 1:3000',
      spreads: 'From 0.5 pips',
      regulation: ['CySEC', 'IFSC'],
      tradingPlatforms: ['MT4', 'MT5', 'FBS Trader'],
      accountTypes: ['Cent', 'Standard', 'Zero Spread', 'ECN'],
      contactEmail: 'support@fbs.com',
      referralLink: 'https://fbs.com/?ppu=upmtraders',
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '5',
      name: 'IC Markets',
      description:
        'Leading forex CFD provider with award-winning customer service, tight spreads, and lightning-fast execution.',
      website: 'https://www.icmarkets.com',
      logo: 'https://www.icmarkets.com/favicon.ico',
      features: [
        'Tight Spreads',
        'Fast Execution',
        'Award Winning',
        'True ECN',
        'Professional Tools',
      ],
      rating: 4.9,
      minDeposit: '$200',
      leverage: 'Up to 1:500',
      spreads: 'From 0.0 pips',
      regulation: ['ASIC', 'CySEC', 'FSA'],
      tradingPlatforms: ['MT4', 'MT5', 'cTrader'],
      accountTypes: ['Standard', 'Raw Spread', 'cTrader'],
      contactEmail: 'support@icmarkets.com',
      referralLink: 'https://www.icmarkets.com/?camp=upmtraders',
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  // Initialize storage with default brokers if empty
  private initializeStorage(): void {
    try {
      const existingData = StorageUtils.getItem(this.storageKey);
      if (!existingData) {
        const success = StorageUtils.setItem(
          this.storageKey,
          StorageUtils.stringify(this.defaultBrokers) || '[]'
        );
        if (!success) {
          console.warn('Failed to initialize broker storage, using memory-only mode');
        }
      }
    } catch (error) {
      console.error('Failed to initialize broker storage:', error);
      // Fallback: use default brokers if localStorage fails
    }
  }

  // Get all brokers
  async getAllBrokers(): Promise<Broker[]> {
    try {
      this.initializeStorage();
      const data = StorageUtils.getItem(this.storageKey);
      return StorageUtils.parseJSON(data, this.defaultBrokers);
    } catch (error) {
      console.error('Failed to get brokers from storage:', error);
      return this.defaultBrokers;
    }
  }

  // Get active brokers only
  async getActiveBrokers(): Promise<Broker[]> {
    const allBrokers = await this.getAllBrokers();
    return allBrokers.filter(broker => broker.isActive);
  }

  // Get broker by ID
  async getBrokerById(id: string): Promise<Broker | null> {
    const brokers = await this.getAllBrokers();
    return brokers.find(broker => broker.id === id) || null;
  }

  // Add new broker
  async addBroker(brokerData: Omit<Broker, 'id' | 'createdAt' | 'updatedAt'>): Promise<Broker> {
    try {
      const brokers = await this.getAllBrokers();
      const newBroker: Broker = {
        ...brokerData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      brokers.push(newBroker);
      const dataString = StorageUtils.stringify(brokers);

      if (!dataString) {
        throw new Error('Failed to serialize broker data');
      }

      const success = StorageUtils.setItem(this.storageKey, dataString);
      if (!success) {
        throw new Error('Failed to save broker to storage');
      }

      // Verify the save was successful
      const savedData = StorageUtils.getItem(this.storageKey);
      const savedBrokers = StorageUtils.parseJSON(savedData, []);
      if (!savedBrokers.find((b: Broker) => b.id === newBroker.id)) {
        throw new Error('Broker was not properly saved to storage');
      }

      return newBroker;
    } catch (error) {
      console.error('Failed to add broker:', error);
      throw error;
    }
  }

  // Update broker
  async updateBroker(
    id: string,
    updates: Partial<Omit<Broker, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<Broker | null> {
    try {
      const brokers = await this.getAllBrokers();
      const brokerIndex = brokers.findIndex(broker => broker.id === id);

      if (brokerIndex === -1) {
        return null;
      }

      brokers[brokerIndex] = {
        ...brokers[brokerIndex],
        ...updates,
        updatedAt: new Date().toISOString(),
      };

      localStorage.setItem(this.storageKey, JSON.stringify(brokers));

      // Verify the update was successful
      const savedData = localStorage.getItem(this.storageKey);
      const updatedBroker = savedData
        ? JSON.parse(savedData).find((b: Broker) => b.id === id)
        : null;
      if (!updatedBroker) {
        throw new Error('Failed to update broker in storage');
      }

      return brokers[brokerIndex];
    } catch (error) {
      console.error('Failed to update broker:', error);
      throw error;
    }
  }

  // Delete broker
  async deleteBroker(id: string): Promise<boolean> {
    const brokers = await this.getAllBrokers();
    const filteredBrokers = brokers.filter(broker => broker.id !== id);

    if (filteredBrokers.length === brokers.length) {
      return false; // Broker not found
    }

    localStorage.setItem(this.storageKey, JSON.stringify(filteredBrokers));
    return true;
  }

  // Toggle broker active status
  async toggleBrokerStatus(id: string): Promise<Broker | null> {
    const brokers = await this.getAllBrokers();
    const brokerIndex = brokers.findIndex(broker => broker.id === id);

    if (brokerIndex === -1) {
      return null;
    }

    brokers[brokerIndex].isActive = !brokers[brokerIndex].isActive;
    brokers[brokerIndex].updatedAt = new Date().toISOString();

    localStorage.setItem(this.storageKey, JSON.stringify(brokers));
    return brokers[brokerIndex];
  }

  // Search brokers
  async searchBrokers(searchTerm: string): Promise<Broker[]> {
    const brokers = await this.getAllBrokers();
    const lowerSearchTerm = searchTerm.toLowerCase();

    return brokers.filter(
      broker =>
        broker.name.toLowerCase().includes(lowerSearchTerm) ||
        broker.description.toLowerCase().includes(lowerSearchTerm) ||
        broker.features.some(feature => feature.toLowerCase().includes(lowerSearchTerm))
    );
  }
}

export const brokerService = new BrokerService();
