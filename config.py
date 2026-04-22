import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.environ.get("MONGO_URI", "")
SENDGRID_API_KEY = os.environ.get("SENDGRID_API_KEY", "")
JWT_SECRET = os.environ.get("JWT_SECRET", "change-this-in-production")

SYLITHE_MODEL_BASE = os.environ.get("SYLITHE_MODEL_BASE", "https://ml.sylithe.com/v2")
SYLITHE_MODEL_KEY  = os.environ.get("SYLITHE_MODEL_KEY", "")
SYLITHE_TILE_BASE  = os.environ.get("SYLITHE_TILE_BASE", "https://tiles.sylithe.com")

FROM_EMAIL = "info@sylithe.com"
JWT_EXPIRY_DAYS = 7
CACHE_TTL_HOURS = 24

CORS_ORIGINS = [
    "https://sylithe-frontend.vercel.app",
    "https://sylithe.com",
    "https://www.sylithe.com",
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5176",
    "http://localhost:5177",
]

REGISTRY_COLORS = {
    "Verra VCS": "#2563eb",
    "Gold Standard": "#d97706",
    "ACR": "#ea580c",
    "CAR": "#7c3aed",
    "Plan Vivo": "#16a34a",
}
