import logging
from datetime import datetime

from django.conf import settings
from django.db import IntegrityError
from django.shortcuts import render
from django.core.mail import send_mail
from . import models
from .forms import ReservationForm
from django.http import JsonResponse

logger = logging.getLogger(__name__)


def booking_calendar(request):
    return render(request, 'websites/booking_calendar.html')


def create_reservation(request):
    if request.method == 'POST':
        form = ReservationForm(request.POST)
        if form.is_valid():
            try:
                res = form.save()
            except IntegrityError:
                return JsonResponse({'ok': False, 'error': 'Time slot already taken.'}, status=400)

            # send admin notification only
            subject = 'Rezervace – Fitness Katka'
            body = (
                f"Dobrý den,\n\n"
                f"byla vytvořena nová rezervace:\n"
                f"Jméno: {res.name}\n"
                f"Datum: {res.date}\n"
                f"Čas: {res.time}\n"
                f"Email: {res.email}\n"
                f"Telefon: {res.phone}\n\n"
                f"Děkuji."
            )
            notification_email = settings.RESERVATION_NOTIFICATION_EMAIL
            if notification_email:
                try:
                    send_mail(
                        subject,
                        body,
                        settings.DEFAULT_FROM_EMAIL,
                        [notification_email],
                    )
                except Exception:
                    logger.exception('Failed to send reservation notification')

            return JsonResponse({'ok': True})
        else:
            return JsonResponse({'ok': False, 'errors': form.errors}, status=400)
    return JsonResponse({'ok': False, 'error': 'POST required'}, status=405)


def booking_slots(request):
    date = request.GET.get('date')
    if not date:
        return JsonResponse({'ok': False, 'error': 'date required'}, status=400)
    try:
        datetime.strptime(date, '%Y-%m-%d').date()
    except (TypeError, ValueError):
        return JsonResponse({'ok': False, 'error': 'invalid date'}, status=400)
    # find reservations for date
    qs = models.Reservation.objects.filter(date=date)
    times = [r.time.strftime('%H:%M') for r in qs]
    return JsonResponse({'ok': True, 'times': times})


def main(request):
    # reference = models.Referent.objects.all()
    # if request.method == 'POST':
    #     form = ContactForm(request.POST)
    #     if form.is_valid():
    #         subject = request.POST['name']
    #         from_email = request.POST['email']
    #         message = request.POST['message']
    #         if subject and message and from_email:
    #             try:
    #                 send_mail(subject, message + from_email, from_email, ['smetac001@gmail.com'])
    #             except BadHeaderError:
    #                 return HttpResponse('Invalid header found.')
    #     return redirect('websites:main')
    # else:
    #     form = ContactForm()
    return render(request, 'websites/main.html', )#dict(form=form, reference=reference))