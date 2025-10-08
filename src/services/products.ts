// Product data and business logic
export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  sizes: string[];
  colors: string[];
  image: string;
  description: string;
  seasons: string[];
  tempRangeC: {
    min: number;
    max: number;
  };
  materials: string[];
  tags: string[];
}

// Product data from your script.js
export const products: Product[] = [
  {
    "id": "men01",
    "name": "Ultra Light Down Jacket",
    "category": "Men",
    "subcategory": "Outerwear",
    "price": 89.08,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Black", "Forest"],
    "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/470067/item/goods_57_470067_3x4.jpg?width=400",
    "description": "Ultra Light Down Jacket designed for comfort and style across seasons.",
    "seasons": ["Fall", "Winter"],
    "tempRangeC": { "min": -8, "max": 12 },
    "materials": ["Nylon", "Down"],
    "tags": ["warm", "windproof", "packable"]
  },
  {
    "id": "men02",
    "name": "Supima Cotton Tee",
    "category": "Men",
    "subcategory": "T-Shirts",
    "price": 12.35,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Grey", "Forest"],
    "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/455365/sub/goods_455365_sub14_3x4.jpg?width=400",
    "description": "Supima Cotton Tee designed for comfort and style across seasons.",
    "seasons": ["Spring", "Summer"],
    "tempRangeC": { "min": 18, "max": 38 },
    "materials": ["Cotton"],
    "tags": ["breathable", "basic"]
  },
  {
    "id": "men03",
    "name": "Slim Fit Chinos",
    "category": "Men",
    "subcategory": "Pants",
    "price": 53.43,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Khaki", "Navy"],
    "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/450251/sub/goods_450251_sub14_3x4.jpg?width=369",
    "description": "Slim Fit Chinos designed for comfort and style across seasons.",
    "seasons": ["Spring", "Fall"],
    "tempRangeC": { "min": 10, "max": 24 },
    "materials": ["Cotton", "Spandex"],
    "tags": ["stretch", "smart-casual"]
  },
  {
    "id": "men04",
    "name": "Merino Crew Sweater",
    "category": "Men",
    "subcategory": "Knitwear",
    "price": 50.54,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Navy", "Beige"],
    "image": "https://www.uniqlo.com/jp/ja/contents/feature/masterpiece/common/img/product/item_10_03_03.jpg?250710",
    "description": "Merino Crew Sweater designed for comfort and style across seasons.",
    "seasons": ["Fall", "Winter"],
    "tempRangeC": { "min": -2, "max": 16 },
    "materials": ["Merino Wool"],
    "tags": ["soft", "warm"]
  },
  {
    "id": "men05",
    "name": "Linen Blend Shirt",
    "category": "Men",
    "subcategory": "Shirts",
    "price": 37.48,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Black", "Khaki"],
    "image": "https://image.hm.com/assets/hm/1c/12/1c128de18d1c30890a24c617cfd4068e1550a41f.jpg?imwidth=2160",
    "description": "Linen Blend Shirt designed for comfort and style across seasons.",
    "seasons": ["Summer"],
    "tempRangeC": { "min": 24, "max": 40 },
    "materials": ["Linen", "Cotton"],
    "tags": ["cooling", "vacation"]
  },
  {
    "id": "women01",
    "name": "RIB MOCK NECK T-SHIRT",
    "category": "Women",
    "subcategory": "T-Shirts",
    "price": 27.37,
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Olive", "Indigo"],
    "image": "https://static.zara.net/assets/public/4037/933a/fe50438cabc7/98fe3c382d15/03431632719-e1/03431632719-e1.jpg?ts=1757931305672&w=750",
    "description": "Mock neck T-shirt with drop shoulders. Ribbed fabric. Straight hem.",
    "seasons": ["Spring", "Summer"],
    "tempRangeC": { "min": 18, "max": 36 },
    "materials": ["Cotton"],
    "tags": ["breathable", "minimal"]
  },
  {
    "id": "women02",
    "name": "BUTTON CARDIGAN",
    "category": "Women",
    "subcategory": "Knitwear",
    "price": 57.14,
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Grey", "Khaki"],
    "image": "https://static.zara.net/assets/public/0594/e25a/9deb49b6a749/3690f4b5bc0c/02756138962-e1/02756138962-e1.jpg?ts=1757942233751&w=750",
    "description": "Short round neck, long sleeve cardigan. Ribbed trim. Front button closure.",
    "seasons": ["Fall", "Winter"],
    "tempRangeC": { "min": -2, "max": 16 },
    "materials": ["Merino Wool"],
    "tags": ["warm", "soft"]
  },
  {
    "id": "kids1",
    "name": "Volume Down Jacket",
    "category": "Kids",
    "subcategory": "Outerwear",
    "price": 27.45,
    "sizes": ["S", "M", "L"],
    "colors": ["Navy", "Khaki"],
    "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/478148/sub/goods_478148_sub14_3x4.jpg?width=400",
    "description": "Lightweight jacket for easy layering.",
    "seasons": ["Fall", "Spring"],
    "tempRangeC": { "min": 10, "max": 20 },
    "materials": ["Polyester", "Down"],
    "tags": ["layering", "lightweight"]
  },
  {
    "id": "kids2",
    "name": "Warm Lined Pants",
    "category": "Kids",
    "subcategory": "Bottoms",
    "price": 32.90,
    "sizes": ["S", "M", "L"],
    "colors": ["Charcoal", "Navy"],
    "image": "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/480181/sub/goods_480181_sub14_3x4.jpg?width=400",
    "description": "Warm Lined Pants for winter play.",
    "seasons": ["Winter"],
    "tempRangeC": { "min": -12, "max": 5 },
    "materials": ["Polyester", "Fleece"],
    "tags": ["water-resistant", "insulated"]
  },
  {
    "id": "acc01",
    "name": "Cashmere Scarf",
    "category": "Accessories",
    "subcategory": "Scarves",
    "price": 32.90,
    "sizes": ["One Size"],
    "colors": ["Grey", "Navy"],
    "image": "https://raisedbysociety.com/cdn/shop/files/BLACKSCARF1.webp?v=1731082679",
    "description": "Luxury cashmere scarf to complete any outfit.",
    "seasons": ["Fall", "Winter"],
    "tempRangeC": { "min": -12, "max": 12 },
    "materials": ["Cashmere"],
    "tags": ["warm", "soft"]
  }
];

// Product Service Class for business logic
export class ProductService {
  private static products = products;

  // Get all products
  static getAllProducts(): Product[] {
    return [...this.products];
  }

  // Get products by category
  static getProductsByCategory(category: string): Product[] {
    return this.products.filter(product => 
      product.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Get products by season
  static getProductsBySeason(season: string): Product[] {
    return this.products.filter(product => 
      product.seasons.some(s => s.toLowerCase() === season.toLowerCase())
    );
  }

  // Get products by material
  static getProductsByMaterial(material: string): Product[] {
    return this.products.filter(product => 
      product.materials.some(m => 
        m.toLowerCase().includes(material.toLowerCase())
      )
    );
  }

  // Get products by temperature range
  static getProductsByTemperature(temp: number): Product[] {
    return this.products.filter(product => 
      temp >= product.tempRangeC.min && temp <= product.tempRangeC.max
    );
  }

  // Search products
  static searchProducts(query: string): Product[] {
    const lowerQuery = query.toLowerCase();
    return this.products.filter(product => 
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.materials.some(m => m.toLowerCase().includes(lowerQuery)) ||
      product.tags.some(t => t.toLowerCase().includes(lowerQuery)) ||
      product.subcategory.toLowerCase().includes(lowerQuery)
    );
  }

  // Get product by ID
  static getProductById(id: string): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  // Get products by multiple criteria
  static getProductsByCriteria(criteria: {
    category?: string;
    season?: string;
    material?: string;
    temperature?: number;
    priceRange?: { min: number; max: number };
  }): Product[] {
    return this.products.filter(product => {
      let matches = true;

      if (criteria.category) {
        matches = matches && product.category.toLowerCase() === criteria.category.toLowerCase();
      }

      if (criteria.season) {
        matches = matches && product.seasons.some(s => s.toLowerCase() === criteria.season!.toLowerCase());
      }

      if (criteria.material) {
        matches = matches && product.materials.some(m => 
          m.toLowerCase().includes(criteria.material!.toLowerCase())
        );
      }

      if (criteria.temperature) {
        matches = matches && 
          criteria.temperature >= product.tempRangeC.min && 
          criteria.temperature <= product.tempRangeC.max;
      }

      if (criteria.priceRange) {
        matches = matches && 
          product.price >= criteria.priceRange.min && 
          product.price <= criteria.priceRange.max;
      }

      return matches;
    });
  }

  // Get unique categories
  static getCategories(): string[] {
    const categories = new Set(this.products.map(p => p.category));
    return Array.from(categories);
  }

  // Get unique seasons
  static getSeasons(): string[] {
    const seasons = new Set(this.products.flatMap(p => p.seasons));
    return Array.from(seasons);
  }

  // Get unique materials
  static getMaterials(): string[] {
    const materials = new Set(this.products.flatMap(p => p.materials));
    return Array.from(materials);
  }
}
