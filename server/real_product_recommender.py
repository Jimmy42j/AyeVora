"""
Real Product Recommendation Engine with NLU Integration
Uses actual product data from the frontend for accurate recommendations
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
    tempRangeC: Dict[str, int]
    tags: List[str]

@dataclass
class Recommendation:
    product: Product
    reason: str
    confidence: float
    match_score: float

class RealProductRecommender:
    def __init__(self, nlu_model: FashionNLU):
        self.nlu = nlu_model
        self.products = self._load_real_products()
        self.conversation_context = {}
        
    def _load_real_products(self) -> List[Product]:
        """Load real product catalog from frontend data"""
        return [
            Product(
                id="men01",
                name="Ultra Light Down Jacket",
                category="Men",
                subcategory="Outerwear",
                price=89.08,
                image="https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/470067/item/goods_57_470067_3x4.jpg?width=400",
                description="Ultra Light Down Jacket designed for comfort and style across seasons.",
                materials=["Nylon", "Down"],
                colors=["Black", "Forest"],
                sizes=["S", "M", "L", "XL"],
                seasons=["Fall", "Winter"],
                tempRangeC={"min": -8, "max": 12},
                tags=["warm", "windproof", "packable"]
            ),
            Product(
                id="men02",
                name="Supima Cotton Tee",
                category="Men",
                subcategory="T-Shirts",
                price=12.35,
                image="https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/455365/sub/goods_455365_sub14_3x4.jpg?width=400",
                description="Supima Cotton Tee designed for comfort and style across seasons.",
                materials=["Cotton"],
                colors=["Grey", "Forest"],
                sizes=["S", "M", "L", "XL"],
                seasons=["Spring", "Summer"],
                tempRangeC={"min": 18, "max": 38},
                tags=["breathable", "basic"]
            ),
            Product(
                id="men03",
                name="Slim Fit Chinos",
                category="Men",
                subcategory="Pants",
                price=53.43,
                image="https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/450251/sub/goods_450251_sub14_3x4.jpg?width=369",
                description="Slim Fit Chinos designed for comfort and style across seasons.",
                materials=["Cotton", "Spandex"],
                colors=["Khaki", "Navy"],
                sizes=["S", "M", "L", "XL"],
                seasons=["Spring", "Fall"],
                tempRangeC={"min": 10, "max": 24},
                tags=["stretch", "smart-casual"]
            ),
            Product(
                id="men04",
                name="Merino Crew Sweater",
                category="Men",
                subcategory="Knitwear",
                price=50.54,
                image="https://www.uniqlo.com/jp/ja/contents/feature/masterpiece/common/img/product/item_10_03_03.jpg?250710",
                description="Merino Crew Sweater designed for comfort and style across seasons.",
                materials=["Merino Wool"],
                colors=["Navy", "Beige"],
                sizes=["S", "M", "L", "XL"],
                seasons=["Fall", "Winter"],
                tempRangeC={"min": -2, "max": 16},
                tags=["soft", "warm"]
            ),
            Product(
                id="men05",
                name="Linen Blend Shirt",
                category="Men",
                subcategory="Shirts",
                price=37.48,
                image="https://image.hm.com/assets/hm/1c/12/1c128de18d1c30890a24c617cfd4068e1550a41f.jpg?imwidth=2160",
                description="Linen Blend Shirt designed for comfort and style across seasons.",
                materials=["Linen", "Cotton"],
                colors=["Black", "Khaki"],
                sizes=["S", "M", "L", "XL"],
                seasons=["Summer"],
                tempRangeC={"min": 24, "max": 40},
                tags=["cooling", "vacation"]
            ),
            Product(
                id="women01",
                name="RIB MOCK NECK T-SHIRT",
                category="Women",
                subcategory="T-Shirts",
                price=27.37,
                image="https://static.zara.net/assets/public/4037/933a/fe50438cabc7/98fe3c382d15/03431632719-e1/03431632719-e1.jpg?ts=1757931305672&w=750",
                description="Mock neck T-shirt with drop shoulders. Ribbed fabric. Straight hem.",
                materials=["Cotton"],
                colors=["Olive", "Indigo"],
                sizes=["XS", "S", "M", "L"],
                seasons=["Spring", "Summer"],
                tempRangeC={"min": 18, "max": 36},
                tags=["breathable", "minimal"]
            ),
            Product(
                id="women02",
                name="BUTTON CARDIGAN",
                category="Women",
                subcategory="Knitwear",
                price=57.14,
                image="https://static.zara.net/assets/public/0594/e25a/9deb49b6a749/3690f4b5bc0c/02756138962-e1/02756138962-e1.jpg?ts=1757942233751&w=750",
                description="Short round neck, long sleeve cardigan. Ribbed trim. Front button closure.",
                materials=["Merino Wool"],
                colors=["Grey", "Khaki"],
                sizes=["XS", "S", "M", "L"],
                seasons=["Fall", "Winter"],
                tempRangeC={"min": -2, "max": 16},
                tags=["warm", "soft"]
            ),
            Product(
                id="kids1",
                name="Volume Down Jacket",
                category="Kids",
                subcategory="Outerwear",
                price=27.45,
                image="https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/478148/sub/goods_478148_sub14_3x4.jpg?width=400",
                description="Lightweight jacket for easy layering.",
                materials=["Polyester", "Down"],
                colors=["Navy", "Khaki"],
                sizes=["S", "M", "L"],
                seasons=["Fall", "Spring"],
                tempRangeC={"min": 10, "max": 20},
                tags=["layering", "lightweight"]
            ),
            Product(
                id="kids2",
                name="Warm Lined Pants",
                category="Kids",
                subcategory="Bottoms",
                price=32.90,
                image="https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/480181/sub/goods_480181_sub14_3x4.jpg?width=400",
                description="Warm Lined Pants for winter play.",
                materials=["Polyester", "Fleece"],
                colors=["Charcoal", "Navy"],
                sizes=["S", "M", "L"],
                seasons=["Winter"],
                tempRangeC={"min": -12, "max": 5},
                tags=["water-resistant", "insulated"]
            ),
            Product(
                id="acc01",
                name="Cashmere Scarf",
                category="Accessories",
                subcategory="Scarves",
                price=32.90,
                image="https://raisedbysociety.com/cdn/shop/files/BLACKSCARF1.webp?v=1731082679",
                description="Luxury cashmere scarf to complete any outfit.",
                materials=["Cashmere"],
                colors=["Grey", "Navy"],
                sizes=["One Size"],
                seasons=["Fall", "Winter"],
                tempRangeC={"min": -12, "max": 12},
                tags=["warm", "soft"]
            )
        ]

    def process_request(self, message: str, user_id: str = "default") -> Dict[str, Any]:
        """Process user request and return recommendations"""
        try:
            # Update conversation context
            self.conversation_context[user_id] = self.conversation_context.get(user_id, {
                "previous_intent": None,
                "preferences": {},
                "last_products": []
            })

            # Process with NLU
            nlu_result = self.nlu.process_text(message)
            logger.info(f"NLU Result: Intent={nlu_result.intent}, Confidence={nlu_result.confidence:.2f}, Entities={len(nlu_result.entities)}")

            # Route to appropriate handler
            if nlu_result.intent == Intent.GREETING:
                return self._handle_greeting(nlu_result)
            elif nlu_result.intent == Intent.GOODBYE:
                return self._handle_goodbye(nlu_result)
            elif nlu_result.intent == Intent.HELP:
                return self._handle_help(nlu_result)
            elif nlu_result.intent == Intent.RECOMMEND:
                return self._handle_recommendation(nlu_result, user_id)
            elif nlu_result.intent == Intent.SEARCH:
                return self._handle_search(nlu_result, user_id)
            elif nlu_result.intent == Intent.COMPARE:
                return self._handle_compare(nlu_result, user_id)
            else:
                return self._handle_fallback(nlu_result)

        except Exception as e:
            logger.error(f"Error processing request: {e}")
            return {
                "response": "I'm sorry, I encountered an error processing your request. Please try again.",
                "intent": "error",
                "confidence": 0.0,
                "recommendations": [],
                "reasoning": "System error occurred during processing"
            }

    def _handle_greeting(self, nlu_result: NLUResult) -> Dict[str, Any]:
        """Handle greeting intent"""
        greetings = [
            "Hello! I'm your AI fashion assistant. I can help you find the perfect clothing based on your preferences, weather, and style needs. What would you like to wear today?",
            "Hi there! I'm here to help you discover amazing fashion pieces. Tell me about your style preferences, the weather, or what occasion you're dressing for!",
            "Welcome! I can recommend clothing based on season, material, temperature, and your personal style. What can I help you find today?"
        ]
        
        return {
            "response": random.choice(greetings),
            "intent": "greeting",
            "confidence": nlu_result.confidence,
            "recommendations": [],
            "reasoning": "Greeting detected - offering assistance",
            "suggestions": [
                "Recommend me summer clothes",
                "What should I wear in winter?",
                "Show me cotton t-shirts",
                "I need formal wear"
            ]
        }

    def _handle_goodbye(self, nlu_result: NLUResult) -> Dict[str, Any]:
        """Handle goodbye intent"""
        goodbyes = [
            "Thank you for using AyeVora! I hope I helped you find some great fashion pieces. Have a wonderful day!",
            "Goodbye! It was great helping you with your fashion needs. Come back anytime for more style advice!",
            "See you later! I'm always here when you need fashion recommendations. Take care!"
        ]
        
        return {
            "response": random.choice(goodbyes),
            "intent": "goodbye",
            "confidence": nlu_result.confidence,
            "recommendations": [],
            "reasoning": "Goodbye detected - ending conversation"
        }

    def _handle_help(self, nlu_result: NLUResult) -> Dict[str, Any]:
        """Handle help intent"""
        help_text = """I can help you find the perfect clothing! Here's what I can do:

🎯 **Recommendations**: Tell me your preferences like "summer clothes for men" or "warm winter jacket"

🌡️ **Weather-based**: Mention temperature like "clothes for 25°C" or "winter wear"

👔 **Occasion**: Ask for "formal wear", "casual clothes", or "work outfit"

👕 **Materials**: Request specific fabrics like "cotton t-shirts" or "wool sweaters"

🔍 **Search**: Look for specific items like "blue jeans" or "black dress"

Just tell me what you're looking for in natural language!"""
        
        return {
            "response": help_text,
            "intent": "help",
            "confidence": nlu_result.confidence,
            "recommendations": [],
            "reasoning": "Help request - providing guidance",
            "suggestions": [
                "Recommend me summer clothes",
                "What should I wear in winter?",
                "Show me cotton t-shirts",
                "I need formal wear"
            ]
        }

    def _handle_recommendation(self, nlu_result: NLUResult, user_id: str) -> Dict[str, Any]:
        """Handle recommendation intent with real product matching"""
        try:
            # Extract entities for filtering
            gender = self._get_entity_value(nlu_result.entities, Entity.GENDER)
            season = self._get_entity_value(nlu_result.entities, Entity.SEASON)
            material = self._get_entity_value(nlu_result.entities, Entity.MATERIAL)
            temperature = self._get_entity_value(nlu_result.entities, Entity.TEMPERATURE)
            occasion = self._get_entity_value(nlu_result.entities, Entity.OCCASION)
            style = self._get_entity_value(nlu_result.entities, Entity.STYLE)

            # Filter products based on entities
            filtered_products = self._filter_products_by_entities(
                gender, season, material, temperature, occasion, style
            )

            if not filtered_products:
                return {
                    "response": "I couldn't find products matching your criteria. Try being more specific or ask for help!",
                    "intent": "recommend",
                    "confidence": nlu_result.confidence,
                    "recommendations": [],
                    "reasoning": "No products found matching the criteria",
                    "suggestions": [
                        "Try a different season",
                        "Ask for different materials",
                        "Be more specific about style"
                    ]
                }

            # Generate recommendations
            recommendations = self._generate_recommendations(filtered_products, nlu_result)
            
            # Update context
            self.conversation_context[user_id]["last_products"] = [r.product.id for r in recommendations[:3]]

            response_text = self._generate_response_text(recommendations, nlu_result)
            reasoning = self._generate_reasoning(recommendations, nlu_result)

            return {
                "response": response_text,
                "intent": "recommend",
                "confidence": nlu_result.confidence,
                "recommendations": [self._product_to_dict(r.product) for r in recommendations],
                "reasoning": reasoning,
                "suggestions": self._generate_suggestions(nlu_result)
            }

        except Exception as e:
            logger.error(f"Error in recommendation handling: {e}")
            return {
                "response": "I encountered an error while finding recommendations. Please try again!",
                "intent": "recommend",
                "confidence": 0.0,
                "recommendations": [],
                "reasoning": "Error occurred during recommendation processing"
            }

    def _filter_products_by_entities(self, gender, season, material, temperature, occasion, style):
        """Filter products based on extracted entities"""
        filtered = self.products.copy()

        if gender:
            filtered = [p for p in filtered if p.category.lower() == gender.lower()]

        if season:
            filtered = [p for p in filtered if any(s.lower() == season.lower() for s in p.seasons)]

        if material:
            filtered = [p for p in filtered if any(m.lower().find(material.lower()) != -1 for m in p.materials)]

        if temperature:
            # Extract temperature number
            import re
            temp_match = re.search(r'(\d+)', str(temperature))
            if temp_match:
                temp = int(temp_match.group(1))
                filtered = [p for p in filtered if temp >= p.tempRangeC["min"] and temp <= p.tempRangeC["max"]]

        if occasion:
            # Map occasion to tags or categories
            occasion_mapping = {
                "formal": ["smart-casual", "work"],
                "casual": ["basic", "minimal"],
                "work": ["smart-casual"],
                "party": ["elegant"],
                "outdoor": ["windproof", "water-resistant"]
            }
            relevant_tags = occasion_mapping.get(occasion.lower(), [])
            if relevant_tags:
                filtered = [p for p in filtered if any(tag in p.tags for tag in relevant_tags)]

        if style:
            style_mapping = {
                "minimalist": ["minimal", "basic"],
                "classic": ["smart-casual"],
                "trendy": ["elegant"],
                "casual": ["basic", "minimal"]
            }
            relevant_tags = style_mapping.get(style.lower(), [])
            if relevant_tags:
                filtered = [p for p in filtered if any(tag in p.tags for tag in relevant_tags)]

        return filtered

    def _generate_recommendations(self, products: List[Product], nlu_result: NLUResult) -> List[Recommendation]:
        """Generate recommendations from filtered products"""
        recommendations = []
        
        # Limit to top 5 recommendations
        for product in products[:5]:
            match_score = self._calculate_match_score(product, nlu_result)
            reason = self._generate_product_reason(product, nlu_result)
            
            recommendations.append(Recommendation(
                product=product,
                reason=reason,
                confidence=nlu_result.confidence,
                match_score=match_score
            ))

        # Sort by match score
        recommendations.sort(key=lambda x: x.match_score, reverse=True)
        return recommendations

    def _calculate_match_score(self, product: Product, nlu_result: NLUResult) -> float:
        """Calculate how well a product matches the user's request"""
        score = 0.0
        
        # Base score
        score += 0.3
        
        # Entity matching
        for entity in nlu_result.entities:
            if entity.type == Entity.GENDER and product.category.lower() == entity.value.lower():
                score += 0.2
            elif entity.type == Entity.SEASON and any(s.lower() == entity.value.lower() for s in product.seasons):
                score += 0.2
            elif entity.type == Entity.MATERIAL and any(m.lower().find(entity.value.lower()) != -1 for m in product.materials):
                score += 0.2
            elif entity.type == Entity.TEMPERATURE:
                import re
                temp_match = re.search(r'(\d+)', str(entity.value))
                if temp_match:
                    temp = int(temp_match.group(1))
                    if temp >= product.tempRangeC["min"] and temp <= product.tempRangeC["max"]:
                        score += 0.2

        return min(score, 1.0)

    def _generate_product_reason(self, product: Product, nlu_result: NLUResult) -> str:
        """Generate reason why this product was recommended"""
        reasons = []
        
        # Season-based reason
        season = self._get_entity_value(nlu_result.entities, Entity.SEASON)
        if season and any(s.lower() == season.lower() for s in product.seasons):
            reasons.append(f"Perfect for {season} weather")
        
        # Material-based reason
        material = self._get_entity_value(nlu_result.entities, Entity.MATERIAL)
        if material and any(m.lower().find(material.lower()) != -1 for m in product.materials):
            reasons.append(f"Made with {material} for comfort")
        
        # Temperature-based reason
        temperature = self._get_entity_value(nlu_result.entities, Entity.TEMPERATURE)
        if temperature:
            import re
            temp_match = re.search(r'(\d+)', str(temperature))
            if temp_match:
                temp = int(temp_match.group(1))
                if temp >= product.tempRangeC["min"] and temp <= product.tempRangeC["max"]:
                    reasons.append(f"Comfortable in {temp}°C weather")
        
        # Category reason
        gender = self._get_entity_value(nlu_result.entities, Entity.GENDER)
        if gender and product.category.lower() == gender.lower():
            reasons.append(f"Designed for {gender}")
        
        return " • ".join(reasons) if reasons else "Great choice for your needs"

    def _generate_response_text(self, recommendations: List[Recommendation], nlu_result: NLUResult) -> str:
        """Generate response text for recommendations"""
        if not recommendations:
            return "I couldn't find products matching your criteria. Try being more specific!"

        count = len(recommendations)
        if count == 1:
            return f"I found 1 perfect item for you:"
        else:
            return f"I found {count} great items for you:"

    def _generate_reasoning(self, recommendations: List[Recommendation], nlu_result: NLUResult) -> str:
        """Generate detailed reasoning for recommendations"""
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

        return " • ".join(reasoning_parts) if reasoning_parts else "Based on your preferences and requirements"

    def _generate_suggestions(self, nlu_result: NLUResult) -> List[str]:
        """Generate follow-up suggestions"""
        suggestions = []
        
        # Add suggestions based on missing entities
        has_gender = any(e.type == Entity.GENDER for e in nlu_result.entities)
        has_season = any(e.type == Entity.SEASON for e in nlu_result.entities)
        has_material = any(e.type == Entity.MATERIAL for e in nlu_result.entities)
        
        if not has_gender:
            suggestions.append("Specify gender: 'men's clothes' or 'women's wear'")
        if not has_season:
            suggestions.append("Mention season: 'summer clothes' or 'winter wear'")
        if not has_material:
            suggestions.append("Request materials: 'cotton shirts' or 'wool sweaters'")
        
        # Add general suggestions
        suggestions.extend([
            "Try different temperature ranges",
            "Ask for specific occasions",
            "Request different styles"
        ])
        
        return suggestions[:4]  # Limit to 4 suggestions

    def _product_to_dict(self, product: Product) -> Dict[str, Any]:
        """Convert Product object to dictionary for JSON response"""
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
            "tempRangeC": product.tempRangeC,
            "tags": product.tags
        }

    def _get_entity_value(self, entities: List, entity_type: Entity) -> Optional[str]:
        """Get value of specific entity type from entities list"""
        for entity in entities:
            if entity.type == entity_type:
                return entity.value
        return None

    def _handle_search(self, nlu_result: NLUResult, user_id: str) -> Dict[str, Any]:
        """Handle search intent"""
        return self._handle_recommendation(nlu_result, user_id)

    def _handle_compare(self, nlu_result: NLUResult, user_id: str) -> Dict[str, Any]:
        """Handle compare intent"""
        return self._handle_recommendation(nlu_result, user_id)

    def _handle_fallback(self, nlu_result: NLUResult) -> Dict[str, Any]:
        """Handle fallback for unrecognized intents"""
        return {
            "response": "I'm not sure I understand. Could you try rephrasing your request? I can help you find clothing based on season, material, temperature, or style preferences.",
            "intent": "fallback",
            "confidence": 0.0,
            "recommendations": [],
            "reasoning": "Intent not recognized",
            "suggestions": [
                "Recommend me summer clothes",
                "What should I wear in winter?",
                "Show me cotton t-shirts",
                "I need formal wear"
            ]
        }
