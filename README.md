# Fitness Katka

Django website and training reservation demo for a personal fitness trainer.

## Features

- Responsive trainer presentation website
- Training service and pricing overview
- Reservation calendar with booked-slot loading
- Server-side reservation validation
- Django admin for reservation management
- Environment-based production settings

## Tech stack

- Python 3.12+
- Django 6
- SQLite for local development
- HTML, CSS and JavaScript

## Local setup

```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .\fitness_katka\_project\.env.example .\fitness_katka\_project\.env
cd fitness_katka
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/`.

## Tests

```powershell
cd fitness_katka
python manage.py test
```
