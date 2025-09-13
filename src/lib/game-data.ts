import type { ImagePlaceholder } from './placeholder-images';
import { placeholderImages } from './placeholder-images';
import watches from './watches.json';
import customers from './customers.json';

export type WatchCondition = 'Mint' | 'Good' | 'Fair' | 'Poor';
export type WatchRarity = 'Common' | 'Uncommon' | 'Rare' | 'Very Rare' | 'Unique';
export type WatchMaterial = 'Stainless Steel' | 'Gold' | 'Titanium' | 'Bronze' | 'Ceramic';
export type WatchStyle = 'Dive' | 'Dress' | 'Chronograph' | 'Field' | 'Digital' | 'Pilot';

export interface Watch {
  id: string;
  brand: string;
  model: string;
  era: string;
  condition: WatchCondition;
  rarity: WatchRarity;
  material: WatchMaterial;
  style: WatchStyle;
  baseValue: number;
  knownIssues: string;
  description: string;
  imageId: string;
}

export interface Customer {
    id: string;
    name: string;
    persona: string;
    preferredStyle: WatchStyle;
    imageId: string;
}

export const getWatchImage = (watch: Watch): ImagePlaceholder => {
    const defaultImage = { id: 'default', imageUrl: '/images/default-watch.jpg', description: 'A placeholder watch', imageHint: 'watch' };
    return placeholderImages.find(img => img.id === watch.imageId) || defaultImage;
}

export const getCustomerImage = (customer: Customer): ImagePlaceholder => {
    const defaultImage = placeholderImages.find(img => img.id === 'client001')!;
    return placeholderImages.find(img => img.id === customer.imageId) || defaultImage;
}

export const WATCH_CATALOG: Watch[] = watches as Watch[];
export const CUSTOMER_PERSONAS: Customer[] = customers as Customer[];

export interface ShopUpgrade {
    id: string;
    name: string;
    description: string;
    cost: number;
    effect: (state: any) => any;
}

export const SHOP_UPGRADES: ShopUpgrade[] = [
    {
        id: 'upgrade001',
        name: 'Better Lighting',
        description: 'Improves the look of your shop, attracting more customers each day.',
        cost: 1000,
        effect: (state) => ({ ...state, customerTraffic: state.customerTraffic * 1.1 })
    },
    {
        id: 'upgrade002',
        name: 'Repair Toolkit',
        description: 'A basic toolkit to perform minor repairs, increasing the value of all your watches by 10%.',
        cost: 2500,
        effect: (state) => ({ ...state, canRepair: true })
    },
    {
        id: 'upgrade003',
        name: 'Marketing Campaign',
        description: 'Runs a local ad campaign, boosting initial client offers by 10%.',
        cost: 500,
        effect: (state) => ({ ...state, salesBoost: true })
    },
    {
        id: 'upgrade004',
        name: 'Authentication Tools',
        description: 'Loupes and caseback openers to verify authenticity, increasing client trust and offers.',
        cost: 1500,
        effect: (state) => ({ ...state, hasAuthTools: true })
    }
]
