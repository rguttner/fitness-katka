from django.db import models
from django.utils import timezone
from django.core.exceptions import ValidationError


RESERVATION_TIMES = (
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
)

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

    def clean(self):
        super().clean()

        if self.date and self.date < timezone.localdate():
            raise ValidationError({'date': 'Datum rezervace nesmí být v minulosti.'})

        if self.date and self.date.weekday() >= 5:
            raise ValidationError({'date': 'Rezervace není možné vytvořit o víkendu.'})

        if self.time and self.time.strftime('%H:%M') not in RESERVATION_TIMES:
            raise ValidationError({'time': 'Vybraný čas není dostupný.'})
