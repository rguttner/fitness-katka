from django.urls import path
from . import views

app_name = 'websites'

urlpatterns = [
    path('', views.main, name='main'),
    path('book/', views.booking_calendar, name='booking_calendar'),
    path('book/create/', views.create_reservation, name='create_reservation'),
    path('book/slots/', views.booking_slots, name='booking_slots'),
]
