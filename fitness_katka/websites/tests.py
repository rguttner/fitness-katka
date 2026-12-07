from datetime import date, time, timedelta

from django.core.exceptions import ValidationError
from django.db import IntegrityError
from django.test import TestCase
from django.urls import reverse

from .models import Reservation


class ReservationTests(TestCase):
    def test_booking_slots_requires_date(self):
        response = self.client.get(reverse('websites:booking_slots'))
        self.assertEqual(response.status_code, 400)

    def test_booking_slots_rejects_invalid_date(self):
        response = self.client.get(
            reverse('websites:booking_slots'),
            {'date': 'not-a-date'},
        )
        self.assertEqual(response.status_code, 400)

    def test_reservation_rejects_past_date(self):
        reservation = Reservation(
            name='Test',
            email='test@example.com',
            date=date.today() - timedelta(days=1),
            time=time(10, 0),
        )

        with self.assertRaises(ValidationError):
            reservation.full_clean()

    def test_reservation_rejects_unavailable_time(self):
        reservation = Reservation(
            name='Test',
            email='test@example.com',
            date=date.today() + timedelta(days=1),
            time=time(9, 0),
        )

        with self.assertRaises(ValidationError):
            reservation.full_clean()

    def test_reservation_rejects_weekend(self):
        booking_date = date.today()
        while booking_date.weekday() < 5:
            booking_date += timedelta(days=1)

        reservation = Reservation(
            name='Test',
            email='test@example.com',
            date=booking_date,
            time=time(10, 0),
        )

        with self.assertRaises(ValidationError):
            reservation.full_clean()

    def test_reservation_enforces_unique_slot(self):
        booking_date = date.today() + timedelta(days=1)
        Reservation.objects.create(
            name='First',
            email='first@example.com',
            date=booking_date,
            time=time(10, 0),
        )

        with self.assertRaises(IntegrityError):
            Reservation.objects.create(
                name='Second',
                email='second@example.com',
                date=booking_date,
                time=time(10, 0),
            )
