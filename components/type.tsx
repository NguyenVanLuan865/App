export interface Product {
  id: string;
  name: string;
  price: number;
  discount: number;
  soldCount?: number;
  stockCount?: number;
}

export interface SubCategoryItem {
  id: string;
  name: string;
  image: string;
}

export interface SubCategorySection {
  title: string;
  data: SubCategoryItem[];
}

export interface MasterCategoryItem {
  id: string;
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
}
