from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["medconnect_db"]

lab_collection = db["lab_bookings"]
appointment_collection = db["appointments"]
