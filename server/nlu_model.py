"""
Advanced NLU Model for Fashion Recommendation Chatbot
Handles intent recognition, entity extraction, and context understanding
"""

import re
import json
from typing import Dict, List, Optional, Tuple, Any
from dataclasses import dataclass
from enum import Enum
import logging

# Try to import spacy, but make it optional
try:
    import spacy
    SPACY_AVAILABLE = True
except ImportError:
    spacy = None
    SPACY_AVAILABLE = False

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class Intent(Enum):
    RECOMMEND = "recommend"
    SEARCH = "search"
    COMPARE = "compare"
    FILTER = "filter"
    GREETING = "greeting"
    GOODBYE = "goodbye"
    HELP = "help"
    COMPLAINT = "complaint"
    COMPLIMENT = "compliment"
    SIZE_QUERY = "size_query"
    PRICE_QUERY = "price_query"
    AVAILABILITY = "availability"
    UNKNOWN = "unknown"

class Entity(Enum):
    TEMPERATURE = "temperature"
    SEASON = "season"
    OCCASION = "occasion"
    GENDER = "gender"
    COLOR = "color"
    SIZE = "size"
    BRAND = "brand"
    MATERIAL = "material"
    STYLE = "style"
    PRICE_RANGE = "price_range"
    PRODUCT_TYPE = "product_type"
    WEATHER = "weather"
    LOCATION = "location"

@dataclass
class ExtractedEntity:
    value: Any
    confidence: float
    start_pos: int
    end_pos: int
    entity_type: Entity

@dataclass
class NLUResult:
    intent: Intent
    confidence: float
    entities: List[ExtractedEntity]
    context: Dict[str, Any]
    original_text: str

class FashionNLU:
    def __init__(self):
        self.intent_patterns = self._load_intent_patterns()
        self.entity_patterns = self._load_entity_patterns()
        self.context_keywords = self._load_context_keywords()
        
        # Try to load spaCy model, fallback to basic processing
        if SPACY_AVAILABLE:
            try:
                self.nlp = spacy.load("en_core_web_sm")
                logger.info("✓ spaCy model loaded successfully")
            except OSError:
                logger.warning("⚠ spaCy model not found, using basic text processing")
                self.nlp = None
        else:
            logger.info("ℹ spaCy not installed, using basic text processing (this is fine!)")
            self.nlp = None

    def _load_intent_patterns(self) -> Dict[Intent, List[str]]:
        """Load regex patterns for intent recognition"""
        return {
            Intent.RECOMMEND: [
                r"recommend|suggest|what should i wear|outfit for|clothes for",
                r"what to wear|help me choose|pick out|find me",
                r"i need|looking for|want to buy|shopping for"
            ],
            Intent.SEARCH: [
                r"search|find|look for|where is|show me",
                r"do you have|available|in stock"
            ],
            Intent.COMPARE: [
                r"compare|difference|better|which is|vs|versus",
                r"pros and cons|advantages|disadvantages"
            ],
            Intent.FILTER: [
                r"filter|sort|arrange|organize|by price|by color|by size",
                r"cheap|expensive|under|over|between"
            ],
            Intent.GREETING: [
                r"hello|hi|hey|good morning|good afternoon|good evening",
                r"how are you|what's up|greetings"
            ],
            Intent.GOODBYE: [
                r"bye|goodbye|see you|thanks|thank you|that's all",
                r"no more|nothing else|done|finished"
            ],
            Intent.HELP: [
                r"help|how to|what can you|what do you|instructions",
                r"guide|tutorial|explain|tell me about"
            ],
            Intent.COMPLAINT: [
                r"problem|issue|wrong|bad|terrible|awful|hate|dislike",
                r"broken|defective|not working|disappointed"
            ],
            Intent.COMPLIMENT: [
                r"love|like|great|awesome|amazing|perfect|excellent",
                r"beautiful|nice|good|wonderful|fantastic"
            ],
            Intent.SIZE_QUERY: [
                r"size|sizing|fit|measurement|small|medium|large|xl|xxl",
                r"too big|too small|runs|sizing guide"
            ],
            Intent.PRICE_QUERY: [
                r"price|cost|expensive|cheap|budget|affordable",
                r"how much|dollar|dollars|\$|pound|euro"
            ],
            Intent.AVAILABILITY: [
                r"available|in stock|out of stock|when|delivery|shipping",
                r"backorder|preorder|coming soon"
            ]
        }

    def _load_entity_patterns(self) -> Dict[Entity, List[str]]:
        """Load enhanced regex patterns for entity extraction with focus on fashion"""
        return {
            Entity.TEMPERATURE: [
                r"(\d{1,2})\s*°?\s*c(?:elsius)?|(\d{1,2})\s*°?\s*f(?:ahrenheit)?|(\d{1,2})\s*degrees?",
                r"hot|cold|warm|cool|freezing|boiling|mild|chilly|scorching|sweltering|frigid|icy"
            ],
            Entity.SEASON: [
                r"summer|winter|spring|autumn|fall|monsoon|rainy|dry|wet season",
                r"season|weather|climate|seasonal|year-round|all-season"
            ],
            Entity.OCCASION: [
                r"formal|casual|business|work|office|party|wedding|date|cocktail",
                r"outdoor|sport|gym|exercise|running|hiking|camping|athletic",
                r"dinner|lunch|meeting|interview|travel|vacation|beach|pool",
                r"professional|corporate|social|evening|daytime|weekend"
            ],
            Entity.GENDER: [
                r"men|man|male|boys|boy|gentlemen|guy|masculine|mens|men's",
                r"women|woman|female|girls|girl|lady|ladies|feminine|womens|women's",
                r"kids|kid|children|child|baby|toddler|unisex|gender-neutral|boys|girls"
            ],
            Entity.COLOR: [
                r"black|white|red|blue|green|yellow|orange|purple|pink|violet",
                r"brown|gray|grey|navy|maroon|beige|cream|tan|khaki|olive",
                r"dark|light|bright|dull|vibrant|muted|pastel|neon|metallic",
                r"burgundy|turquoise|coral|mint|lavender|charcoal|ivory|emerald"
            ],
            Entity.SIZE: [
                r"xs|small|s|medium|m|large|l|xl|xxl|xxxl|extra small|extra large",
                r"petite|tall|regular|plus size|oversized|slim fit|loose fit|tight fit",
                r"size \d+|us \d+|eu \d+|uk \d+"
            ],
            Entity.BRAND: [
                r"nike|adidas|puma|uniqlo|zara|h&m|gap|levi|calvin klein|ck",
                r"gucci|prada|versace|armani|hugo boss|ralph lauren|polo",
                r"tommy hilfiger|lacoste|burberry|chanel|dior|louis vuitton"
            ],
            Entity.MATERIAL: [
                r"cotton|wool|silk|linen|polyester|nylon|leather|denim|canvas",
                r"cashmere|merino|spandex|elastane|viscose|rayon|bamboo|hemp",
                r"synthetic|natural|organic|recycled|sustainable|eco-friendly",
                r"breathable|moisture-wicking|waterproof|water-resistant|windproof",
                r"fleece|flannel|corduroy|tweed|satin|chiffon|velvet|suede"
            ],
            Entity.STYLE: [
                r"vintage|modern|classic|trendy|casual|elegant|sporty|athletic",
                r"minimalist|bohemian|preppy|edgy|romantic|chic|sophisticated",
                r"streetwear|formal|smart casual|business casual|boho|retro"
            ],
            Entity.PRICE_RANGE: [
                r"under \$(\d+)|over \$(\d+)|between \$(\d+) and \$(\d+)",
                r"cheap|affordable|budget|expensive|luxury|premium|high-end|low-cost",
                r"under (\d+) dollars|less than \$(\d+)|more than \$(\d+)"
            ],
            Entity.PRODUCT_TYPE: [
                r"shirt|t-shirt|tee|polo|blouse|dress|skirt|pants|jeans|trousers",
                r"jacket|coat|sweater|hoodie|cardigan|blazer|suit|vest|waistcoat",
                r"shoes|sneakers|boots|sandals|heels|flats|socks|stockings|tights",
                r"hat|cap|scarf|gloves|belt|bag|backpack|watch|jewelry|accessories",
                r"underwear|bra|panties|boxers|briefs|sleepwear|pajamas|nightgown",
                r"swimwear|bikini|swimsuit|boardshorts|tankini|cover-up"
            ],
            Entity.WEATHER: [
                r"sunny|rainy|cloudy|snowy|windy|humid|dry|foggy|misty",
                r"storm|thunder|lightning|drizzle|shower|blizzard|hail|sleet",
                r"clear|overcast|partly cloudy|bright|gloomy|muggy|crisp"
            ],
            Entity.LOCATION: [
                r"office|home|gym|beach|mountain|city|countryside|mall|store",
                r"indoor|outdoor|inside|outside|travel|vacation|resort|hotel",
                r"workplace|school|university|restaurant|club|bar|theater"
            ]
        }

    def _load_context_keywords(self) -> Dict[str, List[str]]:
        """Load context keywords for better understanding"""
        return {
            "urgency": ["urgent", "asap", "quickly", "fast", "immediately", "now"],
            "preference": ["prefer", "like", "love", "hate", "avoid", "favorite"],
            "quantity": ["one", "two", "three", "several", "many", "few", "all"],
            "time": ["today", "tomorrow", "weekend", "next week", "soon", "later"],
            "style_preference": ["comfortable", "stylish", "professional", "trendy", "simple"]
        }

    def extract_intent(self, text: str) -> Tuple[Intent, float]:
        """Extract intent from text with confidence score"""
        text_lower = text.lower()
        intent_scores = {}
        
        for intent, patterns in self.intent_patterns.items():
            score = 0
            for pattern in patterns:
                matches = len(re.findall(pattern, text_lower, re.IGNORECASE))
                score += matches
            intent_scores[intent] = score
        
        if not any(intent_scores.values()):
            return Intent.UNKNOWN, 0.0
        
        best_intent = max(intent_scores, key=intent_scores.get)
        max_score = intent_scores[best_intent]
        total_score = sum(intent_scores.values())
        confidence = min(max_score / total_score, 1.0) if total_score > 0 else 0.0
        
        return best_intent, confidence

    def extract_entities(self, text: str) -> List[ExtractedEntity]:
        """Extract entities from text"""
        entities = []
        text_lower = text.lower()
        
        for entity_type, patterns in self.entity_patterns.items():
            for pattern in patterns:
                for match in re.finditer(pattern, text_lower, re.IGNORECASE):
                    value = match.group(0)
                    confidence = 0.8  # Base confidence
                    
                    # Adjust confidence based on context
                    if entity_type == Entity.TEMPERATURE and re.search(r'\d+', value):
                        confidence = 0.95
                    elif entity_type == Entity.GENDER and value in ['men', 'women', 'kids']:
                        confidence = 0.9
                    elif entity_type == Entity.SEASON and value in ['summer', 'winter', 'spring', 'autumn']:
                        confidence = 0.9
                    
                    entities.append(ExtractedEntity(
                        value=value,
                        confidence=confidence,
                        start_pos=match.start(),
                        end_pos=match.end(),
                        entity_type=entity_type
                    ))
        
        # Remove duplicates and sort by position
        unique_entities = []
        seen = set()
        for entity in entities:
            key = (entity.value, entity.entity_type, entity.start_pos)
            if key not in seen:
                unique_entities.append(entity)
                seen.add(key)
        
        return sorted(unique_entities, key=lambda x: x.start_pos)

    def extract_context(self, text: str, entities: List[ExtractedEntity]) -> Dict[str, Any]:
        """Extract contextual information"""
        context = {
            "urgency": "normal",
            "preferences": [],
            "quantity": 1,
            "time_reference": None,
            "style_preference": None
        }
        
        text_lower = text.lower()
        
        # Check for urgency
        for keyword in self.context_keywords["urgency"]:
            if keyword in text_lower:
                context["urgency"] = "high"
                break
        
        # Extract preferences
        for keyword in self.context_keywords["preference"]:
            if keyword in text_lower:
                context["preferences"].append(keyword)
        
        # Extract quantity
        quantity_patterns = [
            r"(\d+)\s*(?:pieces?|items?|clothes?)",
            r"(\d+)\s*(?:shirts?|pants?|dresses?)"
        ]
        for pattern in quantity_patterns:
            match = re.search(pattern, text_lower)
            if match:
                context["quantity"] = int(match.group(1))
                break
        
        # Extract time reference
        for keyword in self.context_keywords["time"]:
            if keyword in text_lower:
                context["time_reference"] = keyword
                break
        
        # Extract style preference
        for keyword in self.context_keywords["style_preference"]:
            if keyword in text_lower:
                context["style_preference"] = keyword
                break
        
        return context

    def process(self, text: str) -> NLUResult:
        """Main NLU processing function"""
        logger.info(f"Processing text: {text}")
        
        # Extract intent
        intent, intent_confidence = self.extract_intent(text)
        
        # Extract entities
        entities = self.extract_entities(text)
        
        # Extract context
        context = self.extract_context(text, entities)
        
        # Create result
        result = NLUResult(
            intent=intent,
            confidence=intent_confidence,
            entities=entities,
            context=context,
            original_text=text
        )
        
        logger.info(f"NLU Result: Intent={intent.value}, Confidence={intent_confidence:.2f}, Entities={len(entities)}")
        
        return result

    def get_entity_value(self, entities: List[ExtractedEntity], entity_type: Entity) -> Optional[Any]:
        """Get the first entity value of a specific type"""
        for entity in entities:
            if entity.entity_type == entity_type:
                return entity.value
        return None

    def get_all_entity_values(self, entities: List[ExtractedEntity], entity_type: Entity) -> List[Any]:
        """Get all entity values of a specific type"""
        return [entity.value for entity in entities if entity.entity_type == entity_type]

    def generate_fashion_reasoning(self, entities: List[ExtractedEntity], context: Dict[str, Any]) -> str:
        """Generate detailed reasoning for fashion recommendations based on extracted entities"""
        reasoning_parts = []
        
        # Gender-specific reasoning
        gender = self.get_entity_value(entities, Entity.GENDER)
        if gender:
            gender_reasons = {
                "men": "Tailored for masculine style preferences and fit",
                "women": "Designed for feminine silhouettes and style",
                "kids": "Child-friendly designs with comfort and durability",
                "unisex": "Versatile designs suitable for all genders"
            }
            reasoning_parts.append(gender_reasons.get(gender.lower(), f"Suitable for {gender}"))
        
        # Season-specific reasoning
        season = self.get_entity_value(entities, Entity.SEASON)
        if season:
            season_reasons = {
                "summer": "Lightweight, breathable fabrics for hot weather comfort",
                "winter": "Insulating materials to retain body heat and warmth",
                "spring": "Layerable pieces for transitional weather conditions",
                "autumn": "Medium-weight fabrics for cooling temperatures",
                "monsoon": "Water-resistant materials for wet weather protection",
                "rainy": "Quick-dry and waterproof features for rain protection"
            }
            reasoning_parts.append(season_reasons.get(season.lower(), f"Appropriate for {season} conditions"))
        
        # Material-specific reasoning
        materials = self.get_all_entity_values(entities, Entity.MATERIAL)
        if materials:
            material_benefits = {
                "cotton": "Natural fiber that's breathable, soft, and easy to care for",
                "wool": "Excellent insulation properties, naturally odor-resistant",
                "silk": "Luxurious feel with natural temperature regulation",
                "linen": "Highly breathable and moisture-wicking for hot climates",
                "polyester": "Durable, wrinkle-resistant, and quick-drying",
                "denim": "Sturdy cotton weave that's versatile and long-lasting",
                "leather": "Durable, weather-resistant with timeless appeal",
                "cashmere": "Ultra-soft luxury fiber with superior warmth",
                "bamboo": "Eco-friendly, naturally antibacterial and moisture-wicking",
                "merino": "Fine wool that's soft, breathable, and temperature-regulating"
            }
            for material in materials:
                benefit = material_benefits.get(material.lower())
                if benefit:
                    reasoning_parts.append(f"{material.title()}: {benefit}")
        
        # Temperature-specific reasoning
        temp_entity = self.get_entity_value(entities, Entity.TEMPERATURE)
        if temp_entity:
            import re
            temp_match = re.search(r'(\d+)', str(temp_entity))
            if temp_match:
                temp = int(temp_match.group(1))
                if temp >= 30:
                    reasoning_parts.append("High temperature requires maximum breathability and minimal coverage")
                elif 20 <= temp < 30:
                    reasoning_parts.append("Moderate temperature allows for versatile layering options")
                elif 10 <= temp < 20:
                    reasoning_parts.append("Cool temperature needs insulating layers and wind protection")
                else:
                    reasoning_parts.append("Cold temperature requires maximum insulation and coverage")
        
        # Occasion-specific reasoning
        occasion = self.get_entity_value(entities, Entity.OCCASION)
        if occasion:
            occasion_reasons = {
                "formal": "Professional appearance with structured silhouettes and refined details",
                "casual": "Relaxed comfort with easy-going style for everyday wear",
                "business": "Professional yet approachable look suitable for workplace",
                "outdoor": "Functional design with weather protection and mobility features",
                "sport": "Performance-oriented with moisture management and flexibility",
                "party": "Eye-catching style with elevated details for social occasions",
                "wedding": "Elegant sophistication appropriate for special celebrations"
            }
            reasoning_parts.append(occasion_reasons.get(occasion.lower(), f"Suitable for {occasion} events"))
        
        # Style preference reasoning
        style = self.get_entity_value(entities, Entity.STYLE)
        if style:
            style_reasons = {
                "classic": "Timeless designs that never go out of style",
                "trendy": "Current fashion-forward pieces reflecting latest trends",
                "minimalist": "Clean, simple lines with focus on quality over decoration",
                "vintage": "Retro-inspired pieces with nostalgic charm",
                "bohemian": "Free-spirited designs with artistic and eclectic elements",
                "elegant": "Sophisticated refinement with graceful silhouettes"
            }
            reasoning_parts.append(style_reasons.get(style.lower(), f"Reflects {style} aesthetic"))
        
        # Context-based reasoning
        if context.get("urgency") == "high":
            reasoning_parts.append("Quick selection for immediate needs")
        
        if context.get("style_preference"):
            reasoning_parts.append(f"Prioritizes {context['style_preference']} comfort and fit")
        
        return " • ".join(reasoning_parts) if reasoning_parts else "Recommended based on your preferences"

    def analyze_compatibility(self, entities: List[ExtractedEntity]) -> Dict[str, Any]:
        """Analyze compatibility between different fashion entities"""
        compatibility = {
            "score": 1.0,
            "warnings": [],
            "suggestions": []
        }
        
        gender = self.get_entity_value(entities, Entity.GENDER)
        season = self.get_entity_value(entities, Entity.SEASON)
        materials = self.get_all_entity_values(entities, Entity.MATERIAL)
        occasion = self.get_entity_value(entities, Entity.OCCASION)
        
        # Check season-material compatibility
        if season and materials:
            incompatible_combinations = {
                "summer": ["wool", "cashmere", "fleece", "leather"],
                "winter": ["linen", "silk", "cotton"],
                "rainy": ["suede", "velvet", "silk"]
            }
            
            for material in materials:
                if material.lower() in incompatible_combinations.get(season.lower(), []):
                    compatibility["score"] -= 0.2
                    compatibility["warnings"].append(f"{material.title()} may not be ideal for {season} weather")
        
        # Check occasion-style compatibility
        formal_materials = ["wool", "silk", "cashmere", "cotton"]
        casual_materials = ["denim", "cotton", "polyester", "fleece"]
        
        if occasion == "formal" and materials:
            for material in materials:
                if material.lower() not in formal_materials:
                    compatibility["suggestions"].append(f"Consider {', '.join(formal_materials)} for formal occasions")
        
        return compatibility

    def format_entities_for_response(self, entities: List[ExtractedEntity]) -> Dict[str, Any]:
        """Format entities for API response"""
        formatted = {}
        for entity in entities:
            entity_type = entity.entity_type.value
            if entity_type not in formatted:
                formatted[entity_type] = []
            formatted[entity_type].append({
                "value": entity.value,
                "confidence": entity.confidence
            })
        return formatted

# Global NLU instance
nlu_model = FashionNLU()
