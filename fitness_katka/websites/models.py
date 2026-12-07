from django.db import models

from django.utils import timezone

class Reservation(models.Model):
    name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    date = models.DateField()
    time = models.TimeField()
    created = models.DateTimeField(default=timezone.now)
    confirmed = models.BooleanField(default=False)

    class Meta:
        unique_together = (('date', 'time'),)

    def __str__(self):
        return f"{self.name} — {self.date} {self.time}"
