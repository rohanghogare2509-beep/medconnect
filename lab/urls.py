from django.urls import path
from . import views

urlpatterns = [
    path("", views.lab_booking, name="lab-booking"),
    path("tests/", views.get_lab_tests, name="lab-tests-list"),
]
