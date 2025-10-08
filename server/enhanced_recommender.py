"""
Enhanced Recommendation Engine with NLU Integration
Provides intelligent fashion recommendations based on natural language understanding
"""

import json
import logging
from typing import Dict, List, Optional, Any, Tuple
from dataclasses import dataclass
from nlu_model import FashionNLU, Intent, Entity, NLUResult
import random

logger = logging.getLogger(__name__)

@dataclass
class Product:
    id: str
    name: str
    category: str
    subcategory: str
    price: float
    image: str
    description: str
    materials: List[str]
    colors: List[str]
    sizes: List[str]
    seasons: List[str]
    occasions: List[str]
    temp_range: Dict[str, int]
    style_tags: List[str]
    brand: str
    rating: float
    in_stock: bool

@dataclass
class Recommendation:
    product: Product
    reason: str
    confidence: float
    match_score: float

class EnhancedRecommender:
    def __init__(self, nlu_model: FashionNLU):
        self.nlu = nlu_model
        self.products = self._load_sample_products()
        self.conversation_context = {}
        
    def _load_sample_products(self) -> List[Product]:
        """Load sample product catalog"""
        return [
            Product(
                id="1", name="Classic Cotton T-Shirt", category="Men", subcategory="T-Shirts",
                price=19.99, image="https://via.placeholder.com/300x300", 
                description="100% cotton, comfortable fit", materials=["cotton"], 
                colors=["white", "black", "navy", "gray"], sizes=["S", "M", "L", "XL"],
                seasons=["summer", "spring"], occasions=["casual", "sport"], 
                temp_range={"min": 20, "max": 35}, style_tags=["basic", "comfortable"], 
                brand="AyeVora", rating=4.5, in_stock=True
            ),
            Product(
                id="2", name="Wool Blend Sweater", category="Men", subcategory="Knitwear",
                price=49.99, image="https://via.placeholder.com/300x300",
                description="Warm wool blend, perfect for winter", materials=["wool", "cotton"],
                colors=["black", "gray", "navy"], sizes=["S", "M", "L", "XL"],
                seasons=["winter", "autumn"], occasions=["casual", "work"],
                temp_range={"min": 5, "max": 20}, style_tags=["warm", "classic"], 
                brand="AyeVora", rating=4.3, in_stock=True
            ),
            Product(
                id="3", name="Lightweight Summer Dress", category="Women", subcategory="Dresses",
                price=39.99, image="https://via.placeholder.com/300x300",
                description="Breathable fabric, perfect for hot weather", materials=["cotton", "linen"],
                colors=["white", "blue", "pink", "yellow"], sizes=["XS", "S", "M", "L"],
                seasons=["summer"], occasions=["casual", "party", "work"],
                temp_range={"min": 25, "max": 40}, style_tags=["elegant", "comfortable"],
                brand="AyeVora", rating=4.7, in_stock=True
            ),
            Product(
                id="4", name="Waterproof Rain Jacket", category="Unisex", subcategory="Outerwear",
                price=79.99, image="https://via.placeholder.com/300x300",
                description="Fully waterproof, wind-resistant", materials=["polyester", "nylon"],
                colors=["black", "navy", "red"], sizes=["S", "M", "L", "XL"],
                seasons=["monsoon", "rainy"], occasions=["outdoor", "casual"],
                temp_range={"min": 10, "max": 25}, style_tags=["practical", "weatherproof"],
                brand="AyeVora", rating=4.4, in_stock=True
            ),
            Product(
                id="5", name="Denim Jeans", category="Men", subcategory="Pants",
                price=59.99, image="https://via.placeholder.com/300x300",
                description="Classic blue denim, all-season staple", materials=["denim", "cotton"],
                colors=["blue", "black", "gray"], sizes=["28", "30", "32", "34", "36"],
                seasons=["all"], occasions=["casual", "work"], 
                temp_range={"min": 15, "max": 30}, style_tags=["classic", "versatile"],
                brand="AyeVora", rating=4.2, in_stock=True
            ),
            Product(
                id="6", name="Running Sneakers", category="Unisex", subcategory="Shoes",
                price=89.99, image="https://via.placeholder.com/300x300",
                description="Lightweight, breathable running shoes", materials=["mesh", "rubber"],
                colors=["white", "black", "blue"], sizes=["7", "8", "9", "10", "11"],
                seasons=["all"], occasions=["sport", "casual"],
                temp_range={"min": 10, "max": 35}, style_tags=["sporty", "comfortable"],
                brand="AyeVora", rating=4.6, in_stock=True
            )
        ]

    def process_request(self, message: str, user_id: Optional[str] = None) -> Dict[str, Any]:
        """Process a user request and return recommendations"""
        logger.info(f"Processing request: {message}")
        
        # Parse with NLU
        nlu_result = self.nlu.process(message)
        
        # Update conversation context
        if user_id:
            self._update_context(user_id, nlu_result)
        
        # Generate response based on intent
        response = self._generate_response(nlu_result, user_id)
        
        return response

    def _update_context(self, user_id: str, nlu_result: NLUResult):
        """Update conversation context for user"""
        if user_id not in self.conversation_context:
            self.conversation_context[user_id] = {}
        
        context = self.conversation_context[user_id]
        
        # Update with new entities
        for entity in nlu_result.entities:
            entity_type = entity.entity_type.value
            if entity_type not in context:
                context[entity_type] = []
            if entity.value not in context[entity_type]:
                context[entity_type].append(entity.value)

    def _generate_response(self, nlu_result: NLUResult, user_id: Optional[str]) -> Dict[str, Any]:
        """Generate response based on NLU result"""
        intent = nlu_result.intent
        entities = nlu_result.entities
        context = nlu_result.context
        
        if intent == Intent.GREETING:
            return self._handle_greeting()
        elif intent == Intent.GOODBYE:
            return self._handle_goodbye()
        elif intent == Intent.HELP:
            return self._handle_help()
        elif intent == Intent.RECOMMEND:
            return self._handle_recommendation(nlu_result, user_id)
        elif intent == Intent.SEARCH:
            return self._handle_search(nlu_result, user_id)
        elif intent == Intent.COMPARE:
            return self._handle_compare(nlu_result, user_id)
        elif intent == Intent.FILTER:
            return self._handle_filter(nlu_result, user_id)
        elif intent == Intent.SIZE_QUERY:
            return self._handle_size_query(nlu_result, user_id)
        elif intent == Intent.PRICE_QUERY:
            return self._handle_price_query(nlu_result, user_id)
        elif intent == Intent.AVAILABILITY:
            return self._handle_availability(nlu_result, user_id)
        elif intent == Intent.COMPLAINT:
            return self._handle_complaint(nlu_result, user_id)
        elif intent == Intent.COMPLIMENT:
            return self._handle_compliment(nlu_result, user_id)
        else:
            return self._handle_unknown(nlu_result, user_id)

    def _handle_greeting(self) -> Dict[str, Any]:
        """Handle greeting intent"""
        greetings = [
            "Hello! I'm your personal style assistant. How can I help you today?",
            "Hi there! I'm here to help you find the perfect outfit. What are you looking for?",
            "Welcome! I can help you with fashion recommendations, product searches, and style advice. What do you need?"
        ]
        return {
            "response": random.choice(greetings),
            "intent": "greeting",
            "confidence": 1.0,
            "suggestions": [
                "Recommend an outfit for 25°C summer casual",
                "Show me winter jackets for women",
                "What should I wear to a job interview?"
            ]
        }

    def _handle_goodbye(self) -> Dict[str, Any]:
        """Handle goodbye intent"""
        goodbyes = [
            "Thank you for shopping with us! Have a great day!",
            "Goodbye! I hope I helped you find what you were looking for.",
            "See you next time! Happy shopping!"
        ]
        return {
            "response": random.choice(goodbyes),
            "intent": "goodbye",
            "confidence": 1.0
        }

    def _handle_help(self) -> Dict[str, Any]:
        """Handle help intent"""
        return {
            "response": "I can help you with:\n• Fashion recommendations based on weather, occasion, and style\n• Product searches and comparisons\n• Size and fit advice\n• Price and availability information\n• Style tips and outfit ideas\n\nJust tell me what you need!",
            "intent": "help",
            "confidence": 1.0,
            "suggestions": [
                "Recommend for 30°C summer casual",
                "Show me formal wear for men",
                "What's the difference between these products?"
            ]
        }

    def _handle_recommendation(self, nlu_result: NLUResult, user_id: Optional[str]) -> Dict[str, Any]:
        """Handle recommendation intent"""
        entities = nlu_result.entities
        context = nlu_result.context
        
        # Extract key parameters
        temperature = self._extract_temperature(entities)
        season = self._extract_season(entities)
        occasion = self._extract_occasion(entities)
        gender = self._extract_gender(entities)
        color = self._extract_color(entities)
        style = self._extract_style(entities)
        
        # Get recommendations
        recommendations = self._get_recommendations(
            temperature=temperature,
            season=season,
            occasion=occasion,
            gender=gender,
            color=color,
            style=style,
            context=context
        )
        
        # Generate response
        if recommendations:
            response = self._format_recommendation_response(recommendations, nlu_result)
        else:
            response = "I'd be happy to help you find the perfect outfit! Could you tell me more about what you're looking for? For example, what's the weather like, what's the occasion, and who is this for?"
        
        return {
            "response": response,
            "intent": "recommend",
            "confidence": nlu_result.confidence,
            "recommendations": [self._product_to_dict(rec.product) for rec in recommendations],
            "reasoning": self._generate_reasoning(recommendations, nlu_result)
        }

    def _handle_search(self, nlu_result: NLUResult, user_id: Optional[str]) -> Dict[str, Any]:
        """Handle search intent"""
        entities = nlu_result.entities
        search_terms = []
        
        # Extract search terms from entities
        for entity in entities:
            if entity.entity_type in [Entity.PRODUCT_TYPE, Entity.COLOR, Entity.BRAND, Entity.MATERIAL]:
                search_terms.append(entity.value)
        
        # Search products
        results = self._search_products(search_terms)
        
        if results:
            response = f"I found {len(results)} products matching your search:"
        else:
            response = "I couldn't find any products matching your search. Could you try different keywords?"
        
        return {
            "response": response,
            "intent": "search",
            "products": [self._product_to_dict(product) for product in results]
        }

    def _handle_compare(self, nlu_result: NLUResult, user_id: Optional[str]) -> Dict[str, Any]:
        """Handle compare intent"""
        return {
            "response": "I can help you compare products! Please specify which products you'd like to compare, or I can suggest similar items to compare.",
            "intent": "compare",
            "suggestions": [
                "Compare these two shirts",
                "Show me similar products",
                "What's the difference between cotton and wool?"
            ]
        }

    def _handle_filter(self, nlu_result: NLUResult, user_id: Optional[str]) -> Dict[str, Any]:
        """Handle filter intent"""
        entities = nlu_result.entities
        filters = {}
        
        # Extract filter criteria
        for entity in entities:
            if entity.entity_type == Entity.PRICE_RANGE:
                filters["price_range"] = entity.value
            elif entity.entity_type == Entity.COLOR:
                filters["color"] = entity.value
            elif entity.entity_type == Entity.SIZE:
                filters["size"] = entity.value
        
        # Apply filters
        filtered_products = self._apply_filters(filters)
        
        response = f"I found {len(filtered_products)} products matching your filters."
        
        return {
            "response": response,
            "intent": "filter",
            "products": [self._product_to_dict(product) for product in filtered_products]
        }

    def _handle_size_query(self, nlu_result: NLUResult, user_id: Optional[str]) -> Dict[str, Any]:
        """Handle size query intent"""
        return {
            "response": "I can help you with sizing! Our size guide is available on each product page. You can also tell me your measurements or usual size, and I can recommend the best fit.",
            "intent": "size_query",
            "suggestions": [
                "What size should I get?",
                "How do your sizes run?",
                "Size guide for this product"
            ]
        }

    def _handle_price_query(self, nlu_result: NLUResult, user_id: Optional[str]) -> Dict[str, Any]:
        """Handle price query intent"""
        entities = nlu_result.entities
        product_type = self.nlu.get_entity_value(entities, Entity.PRODUCT_TYPE)
        
        if product_type:
            # Find products of this type
            matching_products = [p for p in self.products if product_type.lower() in p.subcategory.lower()]
            if matching_products:
                prices = [p.price for p in matching_products]
                min_price = min(prices)
                max_price = max(prices)
                response = f"Our {product_type}s range from ${min_price:.2f} to ${max_price:.2f}."
            else:
                response = f"I don't have specific pricing for {product_type}s right now."
        else:
            response = "I can help you with pricing information! What specific product or category are you interested in?"
        
        return {
            "response": response,
            "intent": "price_query"
        }

    def _handle_availability(self, nlu_result: NLUResult, user_id: Optional[str]) -> Dict[str, Any]:
        """Handle availability intent"""
        return {
            "response": "I can check product availability for you! Most of our products are in stock, but I can verify specific items if you let me know which ones you're interested in.",
            "intent": "availability",
            "suggestions": [
                "Is this product in stock?",
                "When will this be available?",
                "Check availability for my size"
            ]
        }

    def _handle_complaint(self, nlu_result: NLUResult, user_id: Optional[str]) -> Dict[str, Any]:
        """Handle complaint intent"""
        return {
            "response": "I'm sorry to hear about your concern. I'd be happy to help resolve any issues. Could you tell me more about what went wrong?",
            "intent": "complaint",
            "suggestions": [
                "Contact customer service",
                "Return or exchange policy",
                "Product quality issue"
            ]
        }

    def _handle_compliment(self, nlu_result: NLUResult, user_id: Optional[str]) -> Dict[str, Any]:
        """Handle compliment intent"""
        compliments = [
            "Thank you so much! I'm glad I could help!",
            "That's wonderful to hear! I love helping people find great style!",
            "Thank you! Your feedback means a lot to me!"
        ]
        return {
            "response": random.choice(compliments),
            "intent": "compliment"
        }

    def _handle_unknown(self, nlu_result: NLUResult, user_id: Optional[str]) -> Dict[str, Any]:
        """Handle unknown intent"""
        return {
            "response": "I'm not sure I understand. Could you rephrase that? I can help with fashion recommendations, product searches, sizing, and more!",
            "intent": "unknown",
            "suggestions": [
                "Recommend an outfit",
                "Search for products",
                "Help with sizing"
            ]
        }

    def _extract_temperature(self, entities: List) -> Optional[float]:
        """Extract temperature from entities"""
        temp_entity = self.nlu.get_entity_value(entities, Entity.TEMPERATURE)
        if temp_entity:
            # Extract number from temperature string
            import re
            match = re.search(r'(\d+)', str(temp_entity))
            if match:
                return float(match.group(1))
        return None

    def _extract_season(self, entities: List) -> Optional[str]:
        """Extract season from entities"""
        return self.nlu.get_entity_value(entities, Entity.SEASON)

    def _extract_occasion(self, entities: List) -> Optional[str]:
        """Extract occasion from entities"""
        return self.nlu.get_entity_value(entities, Entity.OCCASION)

    def _extract_gender(self, entities: List) -> Optional[str]:
        """Extract gender from entities"""
        return self.nlu.get_entity_value(entities, Entity.GENDER)

    def _extract_color(self, entities: List) -> Optional[str]:
        """Extract color from entities"""
        return self.nlu.get_entity_value(entities, Entity.COLOR)

    def _extract_style(self, entities: List) -> Optional[str]:
        """Extract style from entities"""
        return self.nlu.get_entity_value(entities, Entity.STYLE)

    def _get_recommendations(self, temperature: Optional[float], season: Optional[str], 
                           occasion: Optional[str], gender: Optional[str], 
                           color: Optional[str], style: Optional[str], 
                           context: Dict[str, Any]) -> List[Recommendation]:
        """Get product recommendations based on criteria"""
        recommendations = []
        
        for product in self.products:
            match_score = 0.0
            reasons = []
            
            # Temperature matching
            if temperature is not None and product.temp_range:
                if product.temp_range["min"] <= temperature <= product.temp_range["max"]:
                    match_score += 0.3
                    reasons.append(f"Perfect for {temperature}°C")
                elif abs(temperature - (product.temp_range["min"] + product.temp_range["max"]) / 2) <= 5:
                    match_score += 0.2
                    reasons.append(f"Good for {temperature}°C")
            
            # Season matching
            if season and season.lower() in [s.lower() for s in product.seasons]:
                match_score += 0.2
                reasons.append(f"Great for {season}")
            
            # Occasion matching
            if occasion and occasion.lower() in [o.lower() for o in product.occasions]:
                match_score += 0.2
                reasons.append(f"Perfect for {occasion}")
            
            # Gender matching
            if gender and (product.category.lower() == gender.lower() or product.category.lower() == "unisex"):
                match_score += 0.15
                reasons.append(f"Designed for {gender}")
            
            # Color matching
            if color and color.lower() in [c.lower() for c in product.colors]:
                match_score += 0.1
                reasons.append(f"Available in {color}")
            
            # Style matching
            if style and style.lower() in [s.lower() for s in product.style_tags]:
                match_score += 0.05
                reasons.append(f"Matches {style} style")
            
            # Stock availability
            if product.in_stock:
                match_score += 0.1
                reasons.append("In stock")
            
            if match_score > 0.1:  # Only include products with some relevance
                recommendations.append(Recommendation(
                    product=product,
                    reason=" • ".join(reasons),
                    confidence=match_score,
                    match_score=match_score
                ))
        
        # Sort by match score and return top recommendations
        recommendations.sort(key=lambda x: x.match_score, reverse=True)
        return recommendations[:6]  # Return top 6 recommendations

    def _search_products(self, search_terms: List[str]) -> List[Product]:
        """Search products based on terms"""
        if not search_terms:
            return []
        
        results = []
        for product in self.products:
            score = 0
            product_text = f"{product.name} {product.description} {product.subcategory} {' '.join(product.materials)} {' '.join(product.style_tags)}".lower()
            
            for term in search_terms:
                if term.lower() in product_text:
                    score += 1
            
            if score > 0:
                results.append((product, score))
        
        # Sort by relevance and return products
        results.sort(key=lambda x: x[1], reverse=True)
        return [product for product, score in results[:10]]

    def _apply_filters(self, filters: Dict[str, Any]) -> List[Product]:
        """Apply filters to products"""
        filtered = self.products.copy()
        
        if "color" in filters:
            color = filters["color"].lower()
            filtered = [p for p in filtered if color in [c.lower() for c in p.colors]]
        
        if "size" in filters:
            size = filters["size"].upper()
            filtered = [p for p in filtered if size in p.sizes]
        
        if "price_range" in filters:
            # This would need more sophisticated parsing in a real implementation
            pass
        
        return filtered

    def _format_recommendation_response(self, recommendations: List[Recommendation], nlu_result: NLUResult) -> str:
        """Format recommendation response"""
        if not recommendations:
            return "I couldn't find any products matching your criteria. Could you try different parameters?"
        
        response = f"Here are my recommendations for you:\n\n"
        
        for i, rec in enumerate(recommendations[:3], 1):
            response += f"{i}. **{rec.product.name}** - ${rec.product.price:.2f}\n"
            response += f"   {rec.reason}\n\n"
        
        if len(recommendations) > 3:
            response += f"... and {len(recommendations) - 3} more options available!"
        
        return response

    def _generate_reasoning(self, recommendations: List[Recommendation], nlu_result: NLUResult) -> str:
        """Generate enhanced reasoning for recommendations using NLU insights"""
        if not recommendations:
            return "No specific reasoning available."
        
        # Use the enhanced reasoning from NLU model
        detailed_reasoning = self.nlu.generate_fashion_reasoning(nlu_result.entities, nlu_result.context)
        
        # Add compatibility analysis
        compatibility = self.nlu.analyze_compatibility(nlu_result.entities)
        
        reasoning_parts = [detailed_reasoning]
        
        # Add compatibility warnings and suggestions
        if compatibility["warnings"]:
            reasoning_parts.append("⚠️ " + " • ".join(compatibility["warnings"]))
        
        if compatibility["suggestions"]:
            reasoning_parts.append("💡 " + " • ".join(compatibility["suggestions"]))
        
        # Add recommendation-specific insights
        if recommendations:
            top_rec = recommendations[0]
            product_insights = []
            
            # Material insights
            if hasattr(top_rec.product, 'materials') and top_rec.product.materials:
                material_benefits = []
                for material in top_rec.product.materials:
                    if material.lower() == "cotton":
                        material_benefits.append("Cotton provides breathability and comfort")
                    elif material.lower() == "wool":
                        material_benefits.append("Wool offers natural insulation and warmth")
                    elif material.lower() == "polyester":
                        material_benefits.append("Polyester ensures durability and easy care")
                    elif material.lower() == "linen":
                        material_benefits.append("Linen delivers superior cooling in hot weather")
                
                if material_benefits:
                    product_insights.extend(material_benefits)
            
            # Temperature range insights
            if hasattr(top_rec.product, 'temp_range') and top_rec.product.temp_range:
                temp_range = top_rec.product.temp_range
                if 'min' in temp_range and 'max' in temp_range:
                    product_insights.append(f"Optimal comfort range: {temp_range['min']}°C - {temp_range['max']}°C")
            
            # Season compatibility
            if hasattr(top_rec.product, 'seasons') and top_rec.product.seasons:
                seasons_text = ", ".join(top_rec.product.seasons)
                product_insights.append(f"Best for: {seasons_text} seasons")
            
            if product_insights:
                reasoning_parts.append("🎯 " + " • ".join(product_insights))
        
        return " • ".join(reasoning_parts) if reasoning_parts else "Based on your preferences and requirements"

    def _product_to_dict(self, product: Product) -> Dict[str, Any]:
        """Convert Product to dictionary for JSON serialization"""
        return {
            "id": product.id,
            "name": product.name,
            "category": product.category,
            "subcategory": product.subcategory,
            "price": product.price,
            "image": product.image,
            "description": product.description,
            "materials": product.materials,
            "colors": product.colors,
            "sizes": product.sizes,
            "seasons": product.seasons,
            "occasions": product.occasions,
            "temp_range": product.temp_range,
            "style_tags": product.style_tags,
            "brand": product.brand,
            "rating": product.rating,
            "in_stock": product.in_stock
        }
