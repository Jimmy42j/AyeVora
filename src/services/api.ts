import axios from 'axios';
import { NLURequest, NLUResponse, ApiResponse } from '../types';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// NLU API service
export const nluApi = {
  // Get recommendations from NLU
  async getRecommendations(message: string, userId?: string): Promise<NLUResponse> {
    try {
      const response = await api.post<NLUResponse>('/recommend', {
        message,
        user_id: userId || `user_${Date.now()}`,
      });
      return response.data;
    } catch (error) {
      console.error('Error getting recommendations:', error);
      throw new Error('Failed to get recommendations');
    }
  },

  // Process NLU request
  async processNLU(message: string, userId?: string): Promise<NLUResponse> {
    try {
      const response = await api.post<NLUResponse>('/nlu', {
        message,
        user_id: userId || `user_${Date.now()}`,
      });
      return response.data;
    } catch (error) {
      console.error('Error processing NLU:', error);
      throw new Error('Failed to process NLU request');
    }
  },

  // Get available intents
  async getIntents(): Promise<{ intents: string[]; entities: string[] }> {
    try {
      const response = await api.get('/intents');
      return response.data;
    } catch (error) {
      console.error('Error getting intents:', error);
      throw new Error('Failed to get intents');
    }
  },

  // Health check
  async healthCheck(): Promise<{ status: string; service: string }> {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      console.error('Error checking health:', error);
      throw new Error('Server is not available');
    }
  },
};

// Chat service
export const chatService = {
  // Save chat history to localStorage
  saveChatHistory(chatHistory: any): void {
    try {
      localStorage.setItem('chat_history', JSON.stringify(chatHistory));
    } catch (error) {
      console.error('Error saving chat history:', error);
    }
  },

  // Load chat history from localStorage
  loadChatHistory(): any {
    try {
      const history = localStorage.getItem('chat_history');
      return history ? JSON.parse(history) : { messages: [] };
    } catch (error) {
      console.error('Error loading chat history:', error);
      return { messages: [] };
    }
  },

  // Clear chat history
  clearChatHistory(): void {
    try {
      localStorage.removeItem('chat_history');
    } catch (error) {
      console.error('Error clearing chat history:', error);
    }
  },
};

// Cart service
export const cartService = {
  // Save cart to localStorage
  saveCart(cart: any): void {
    try {
      localStorage.setItem('cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Error saving cart:', error);
    }
  },

  // Load cart from localStorage
  loadCart(): any {
    try {
      const cart = localStorage.getItem('cart');
      return cart ? JSON.parse(cart) : { items: [], total: 0, itemCount: 0 };
    } catch (error) {
      console.error('Error loading cart:', error);
      return { items: [], total: 0, itemCount: 0 };
    }
  },

  // Clear cart
  clearCart(): void {
    try {
      localStorage.removeItem('cart');
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  },
};

export default api;
