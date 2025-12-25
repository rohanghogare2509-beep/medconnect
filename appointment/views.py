from rest_framework.decorators import api_view
from rest_framework.response import Response
from medconnect.mongo import appointment_collection

# Sample doctors data
DOCTORS = [
    {
        "id": 1,
        "name": "Dr. Sarah Johnson",
        "specialty": "Cardiology",
        "experience": "15 years experience",
        "rating": 4.9,
        "reviews": 234,
        "location": "Building A, Floor 2",
        "fee": "$150 / visit",
        "image": "👩‍⚕️"
    },
    {
        "id": 2,
        "name": "Dr. Michael Chen",
        "specialty": "Neurology",
        "experience": "12 years experience",
        "rating": 4.8,
        "reviews": 189,
        "location": "Building B, Floor 3",
        "fee": "$175 / visit",
        "image": "👨‍⚕️"
    },
    {
        "id": 3,
        "name": "Dr. Emily Williams",
        "specialty": "Orthopedics",
        "experience": "10 years experience",
        "rating": 4.7,
        "reviews": 156,
        "location": "Building A, Floor 1",
        "fee": "$160 / visit",
        "image": "👩‍⚕️"
    },
    {
        "id": 4,
        "name": "Dr. James Martinez",
        "specialty": "General Medicine",
        "experience": "8 years experience",
        "rating": 4.6,
        "reviews": 98,
        "location": "Building C, Floor 2",
        "fee": "$120 / visit",
        "image": "👨‍⚕️"
    }
]

@api_view(["POST", "GET"])
def doctor_appointment(request):
    if request.method == "POST":
        appointment_collection.insert_one(request.data)
        # Return booking data without _id field (not JSON serializable)
        booking_data = {k: v for k, v in request.data.items() if k != "_id"}
        return Response({
            "message": "Appointment booked",
            "booking": booking_data
        })

    # Get patient_name from query params to filter appointments
    patient_name = request.query_params.get("patient_name")
    
    if patient_name:
        data = list(appointment_collection.find({"patient_name": patient_name}, {"_id": 0}))
    else:
        data = list(appointment_collection.find({}, {"_id": 0}))
    
    return Response(data)

@api_view(["GET"])
def get_doctors(request):
    """Get list of available doctors"""
    return Response(DOCTORS)
