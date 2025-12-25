from pymongo import MongoClient
client = MongoClient("mongodb://localhost:27017/")
db = client["medconnect_db"]
for doc in db["appointments"].find().limit(20):
    print(doc)