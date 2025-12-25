from django.urls import path, include
from lab.views import lab_booking
from appointment.views import doctor_appointment

urlpatterns = [
    path("lab/", include("lab.urls")),
    path("appointment/", include("appointment.urls")),
]

