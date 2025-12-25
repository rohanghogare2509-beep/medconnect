from rest_framework.decorators import api_view
from rest_framework.response import Response
from medconnect.mongo import lab_collection

# Sample lab tests data
LAB_TESTS = [
    {
        "id": 1,
        "name": "Complete Blood Count (CBC)",
        "category": "Hematology",
        "price": "$45",
        "description": "Measures red and white blood cells, hemoglobin, and platelets.",
        "timing": "Same day",
        "preparation": "No special preparation required",
        "icon": "🩸"
    },
    {
        "id": 2,
        "name": "Lipid Profile",
        "category": "Biochemistry",
        "price": "$65",
        "description": "Measures cholesterol levels including HDL, LDL, and triglycerides.",
        "timing": "Same day",
        "preparation": "Fasting for 12 hours required",
        "icon": "❤️"
    },
    {
        "id": 3,
        "name": "Thyroid Function Test (TSH)",
        "category": "Endocrinology",
        "price": "$55",
        "description": "Checks thyroid hormone levels and TSH for thyroid health.",
        "timing": "Same day",
        "preparation": "No special preparation required",
        "icon": "🧬"
    },
    {
        "id": 4,
        "name": "Liver Function Test (LFT)",
        "category": "Biochemistry",
        "price": "$75",
        "description": "Measures liver enzymes and bilirubin levels.",
        "timing": "1-2 days",
        "preparation": "Fasting preferred",
        "icon": "🫀"
    },
    {
        "id": 5,
        "name": "Kidney Function Test (KFT)",
        "category": "Biochemistry",
        "price": "$70",
        "description": "Checks kidney function through creatinine and BUN levels.",
        "timing": "Same day",
        "preparation": "No special preparation required",
        "icon": "💧"
    },
    {
        "id": 6,
        "name": "COVID-19 RT-PCR",
        "category": "Virology",
        "price": "$35",
        "description": "Detects SARS-CoV-2 virus for COVID-19 diagnosis.",
        "timing": "24 hours",
        "preparation": "No special preparation required",
        "icon": "🦠"
    }
]

@api_view(["POST", "GET"])
def lab_booking(request):
    if request.method == "POST":
        lab_collection.insert_one(request.data)
        # Return booking data without _id field (not JSON serializable)
        booking_data = {k: v for k, v in request.data.items() if k != "_id"}
        return Response({
            "message": "Lab booked successfully",
            "booking": booking_data
        })

    # Get patient_name from query params to filter bookings
    patient_name = request.query_params.get("patient_name")
    
    if patient_name:
        data = list(lab_collection.find({"patient_name": patient_name}, {"_id": 0}))
    else:
        data = list(lab_collection.find({}, {"_id": 0}))
    
    return Response(data)

@api_view(["GET"])
def get_lab_tests(request):
    """Get list of available lab tests"""
    return Response(LAB_TESTS)
