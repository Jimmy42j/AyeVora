// Product types
export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  image: string;
  description: string;
  materials: string[];
  colors: string[];
  sizes: string[];
  seasons: string[];
  tempRangeC: {
    min: number;
    max: number;
  };
  tags: string[];
  // Optional fields for backward compatibility
  occasions?: string[];
  temp_range?: {
    min: number;
    max: number;
  };
  style_tags?: string[];
  brand?: string;
  rating?: number;
  in_stock?: boolean;
}

// Chat types
export interface ChatMessage {
  role: 'user' | 'bot';
  text: string;
  products?: Product[];
  timestamp: number;
}

export interface ChatHistory {
  messages: ChatMessage[];
}

// NLU API types
export interface NLURequest {
  message: string;
  user_id?: string;
}

export interface NLUResponse {
  response: string;
  intent: string;
  confidence: number;
  recommendations?: Product[];
  reasoning?: string;
  suggestions?: string[];
  entities?: Record<string, Array<{ value: string; confidence: number }>>;
}

// User types
export interface User {
  id: string;
  name?: string;
  email?: string;
  preferences?: {
    gender?: string;
    favorite_materials?: string[];
    preferred_seasons?: string[];
  };
}

// Cart types
export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
