const OFF_BASE = 'https://world.openfoodfacts.org/api/v2';

type OffNutriment = {
  energy_kcal_value?: number;
  proteins_value?: number;
  carbohydrates_value?: number;
  fat_value?: number;
};

export type OffProduct = {
  product_name?: string;
  brands?: string;
  nutriments?: OffNutriment;
  code?: string;
};

export async function lookupBarcode(barcode: string): Promise<{
  name: string;
  brand?: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  barcode?: string;
}> {
  const res = await fetch(`${OFF_BASE}/product/${encodeURIComponent(barcode)}.json`);
  if (!res.ok) throw new Error('OpenFoodFacts request failed');
  const json = await res.json();
  const product: OffProduct | undefined = json?.product;
  if (!product) throw new Error('Product not found');
  const n = product.nutriments ?? {};
  return {
    name: product.product_name || 'Food item',
    brand: product.brands,
    calories: n.energy_kcal_value ?? 0,
    protein: n.proteins_value ?? 0,
    carbs: n.carbohydrates_value ?? 0,
    fat: n.fat_value ?? 0,
    barcode
  };
}

