import { Identifiable } from '@/shared/crud/crud';

import { Category } from '../category/category';

export interface Item extends Identifiable {
  name: string;
  description: string;
  price: number;
  category: Category;
  assets: Asset[];
  siorg: string;
  location: string;
  quantity: number;
  code?: string;
  minimumStock: number;
  type: ItemType;

  classification?: ItemClassification | null;
  returnPolicy?: ItemReturnPolicy | null;
  stockControlType?: StockControlType | null;
  individualControl?: boolean | null;

  images: any;
}

export interface Asset extends Identifiable {
  id: number;
  location: string;
  serialNumber: string;
  status: AssetStatus;
}

export type ItemType = 'CONSUMABLE' | 'DURABLE';

export type ItemClassification =
  | 'EQUIPMENT'
  | 'BOARD_MODULE'
  | 'ELECTRONIC_COMPONENT'
  | 'CABLE_ADAPTER'
  | 'TOOL'
  | 'ACCESSORY'
  | 'CONSUMABLE_MATERIAL'
  | 'OTHER';

export type ItemReturnPolicy =
  | 'SAME_DAY'
  | 'CUSTOM_DATE'
  | 'END_OF_SEMESTER'
  | 'NON_RETURNABLE';

export type StockControlType = 'CONTROLLED' | 'UNLIMITED';

export type AssetStatus =
  | 'AVAILABLE'
  | 'LOANED'
  | 'RESERVED'
  | 'UNDER_MAINTENANCE';