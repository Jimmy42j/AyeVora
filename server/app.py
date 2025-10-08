import os
import logging
from typing import Optional, List, Dict, Any
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

# Import our NLU components
try:
    from nlu_model import FashionNLU, Intent, Entity
    from enhanced_recommender import EnhancedRecommender
    from real_product_recommender import RealProductRecommender
    NLU_AVAILABLE = True
except ImportError as e:
    print(f"Warning: NLU components not fully available: {e}")
    NLU_AVAILABLE = False

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

load_dotenv()

app = FastAPI(title="AyeVora Fashion NLU API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten to your domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize NLU components
if NLU_AVAILABLE:
    nlu_model = FashionNLU()
    recommender = RealProductRecommender(nlu_model)  # Use real product data
    logger.info("✅ NLU system with real product data initialized successfully")
else:
    nlu_model = None
    recommender = None
    logger.warning("⚠️ NLU system not available, using fallback mode")

class RecommendRequest(BaseModel):
    message: Optional[str] = None  # free-form user prompt
    temperature_c: Optional[float] = None
    season: Optional[str] = None   # e.g., "summer", "winter", "rainy"
    occasion: Optional[str] = None # e.g., "casual", "formal", "outdoor"
    gender: Optional[str] = None   # e.g., "men", "women", "kids"
    user_id: Optional[str] = None  # for conversation context

class RecommendResponse(BaseModel):
    response: str
    intent: str
    confidence: Optional[float] = 0.0
    recommendations: Optional[List[Dict[str, Any]]] = None
    reasoning: Optional[str] = None
    suggestions: Optional[List[str]] = None
    entities: Optional[Dict[str, List[Dict[str, Any]]]] = None

class NLURequest(BaseModel):
    message: str
    user_id: Optional[str] = None

class NLUResponse(BaseModel):
    intent: str
    confidence: float
    entities: Dict[str, List[Dict[str, Any]]]
    context: Dict[str, Any]
    response: str

@app.post("/recommend", response_model=RecommendResponse)
def recommend(req: RecommendRequest):
    """Enhanced recommendation endpoint with NLU"""
    try:
        if not req.message:
            raise HTTPException(status_code=400, detail="Message is required")
        
        logger.info(f"Processing recommendation request: {req.message}")
        
        if NLU_AVAILABLE and recommender:
            # Process with enhanced recommender
            result = recommender.process_request(req.message, req.user_id)
            return RecommendResponse(**result)
        else:
            # Fallback response
            return RecommendResponse(
                response="Hello! I'm your fashion assistant. The enhanced NLU system is loading. Please try: 'Cotton shirts for men in summer' or 'What should I wear for 25°C weather?'",
                intent="greeting",
                confidence=1.0,
                suggestions=["Cotton shirts for men in summer", "What should I wear for 25°C weather?", "Show me winter clothes for women"]
            )
        
    except Exception as e:
        logger.error(f"Error processing recommendation: {str(e)}")
        return RecommendResponse(
            response=f"I'm having some technical difficulties, but I'm here to help with fashion advice! Error: {str(e)}",
            intent="error",
            confidence=0.0
        )

@app.post("/nlu", response_model=NLUResponse)
def process_nlu(req: NLURequest):
    """NLU processing endpoint"""
    try:
        logger.info(f"Processing NLU request: {req.message}")
        
        # Process with NLU model
        nlu_result = nlu_model.process(req.message)
        
        # Generate response based on intent
        if req.user_id:
            recommender._update_context(req.user_id, nlu_result)
        
        response_data = recommender._generate_response(nlu_result, req.user_id)
        
        return NLUResponse(
            intent=nlu_result.intent.value,
            confidence=nlu_result.confidence,
            entities=nlu_model.format_entities_for_response(nlu_result.entities),
            context=nlu_result.context,
            response=response_data.get("response", "I understand your request.")
        )
        
    except Exception as e:
        logger.error(f"Error processing NLU: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing NLU: {str(e)}")

@app.get("/intents")
def get_available_intents():
    """Get list of available intents"""
    return {
        "intents": [intent.value for intent in Intent],
        "entities": [entity.value for entity in Entity]
    }

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "AyeVora Fashion NLU API"}

# Legacy endpoint for backward compatibility
@app.post("/recommend-legacy", response_model=Dict[str, Any])
def recommend_legacy(req: RecommendRequest):
    """Legacy recommendation endpoint (rule-based)"""
    temp = req.temperature_c
    season = (req.season or "").lower()
    occasion = (req.occasion or "").lower()
    gender = (req.gender or "").lower()

    items = []

    def add(name, note):
        items.append({"name": name, "note": note})

    # Temperature logic
    if temp is not None:
        if temp >= 30:
            add("Lightweight T-shirt", "Breathable cotton/linen • Keeps you cool in heat")
            add("Shorts", "Ventilated and airy for 30°C+")
            add("Cap", "Sun protection, reduce glare")
        elif 20 <= temp < 30:
            add("Polo or short-sleeve shirt", "Versatile in warm, non‑humid days")
            add("Chinos or jeans", "Balanced comfort and structure")
            add("Light sneakers", "Breathable, everyday wear")
        elif 10 <= temp < 20:
            add("Long-sleeve tee + light jacket", "Layer for changing weather")
            add("Jeans", "All-season staple")
            add("Trainers", "Comfort and traction")
        else:
            add("Thermal base layer", "Retains warmth near 10°C and below")
            add("Sweater + insulated jacket", "Wind and heat retention")
            add("Warm trousers", "Fleece/lined for comfort")
            add("Beanie & gloves", "Protect extremities")

    # Season tweaks
    if "summer" in season:
        add("UV-cut hoodie", "Sun protection without bulk • Lightweight")
        add("Sandal or breathable sneaker", "Ventilation for hot days")
    if "winter" in season:
        add("Down jacket", "High warmth-to-weight • Wind resistant")
        add("Heattech/thermal", "Base layer for insulation")
    if "rain" in season or "monsoon" in season:
        add("Water-repellent parka", "Stay dry in showers")
        add("Waterproof shoes", "Grip for wet conditions")

    # Occasion tweaks
    if "formal" in occasion:
        add("Blazer", "Polished look • Sharp lines")
        add("Oxford shirt", "Classic formal staple")
    if "outdoor" in occasion or "sport" in occasion:
        add("Quick-dry top", "Moisture management • Fast drying")
        add("Active shorts/pants", "Mobility and stretch")

    # Gender hints (optional – can be ignored)
    if gender == "women":
        add("Midi skirt or tailored pants", "Balanced silhouette; adjust fabric to temp")
    elif gender == "men":
        add("Tailored chinos", "Smart versatile base; easy to dress up/down")
    elif gender == "kids":
        add("Easy-care tees", "Durable and comfy for play")

    if not items:
        add("Basic outfit", "Provide temperature/season for tailored tips")

    reasoning = "LLM-free: Rule engine used with temperature/season/occasion/gender context."
    return {"suggestions": items, "reasoning": reasoning}