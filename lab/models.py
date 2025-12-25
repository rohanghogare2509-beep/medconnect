from django.db import models

class LabBooking(models.Model):
    patient_name = models.CharField(max_length=100)
    test_name = models.CharField(max_length=100)
    date = models.DateField()
    time = models.TimeField()
    status = models.CharField(max_length=20, default="Booked")

    def __str__(self):
        return self.patient_name
