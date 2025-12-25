from django.urls import path
from . import views

urlpatterns = [
    path("", views.doctor_appointment, name="doctor-appointment"),
    path("doctors/", views.get_doctors, name="doctors-list"),
]
