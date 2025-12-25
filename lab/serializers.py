from rest_framework import serializers
from .models import LabBooking

class LabBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = LabBooking
        fields = '__all__'
