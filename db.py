from pymongo import MongoClient, ASCENDING
from config import MONGO_URI

client = MongoClient(MONGO_URI)
db = client["sylithe"]

users_collection      = db["users"]
newsletter_collection = db["newsletter"]
projects_collection   = db["projects_cache"]
otp_collection        = db["otp_tokens"]

# Indexes for fast email lookups (run once on startup — no-op if already exist)
users_collection.create_index([("email", ASCENDING)], unique=True)
otp_collection.create_index([("email", ASCENDING)])
projects_collection.create_index([("country", ASCENDING), ("cached_at", ASCENDING)])
