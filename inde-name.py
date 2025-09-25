from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["school"]
collection = db["students"]

# Create index on 'name' field
collection.create_index([("name", 1)])

print("Index on 'name' field created successfully.")