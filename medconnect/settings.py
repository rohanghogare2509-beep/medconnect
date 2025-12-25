from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

import os

# DEBUG: read from env var `DJANGO_DEBUG` (default True for local dev)
DEBUG = os.getenv('DJANGO_DEBUG', 'True').lower() in ('1', 'true', 'yes')

# ALLOWED_HOSTS: read from env var `DJANGO_ALLOWED_HOSTS` (comma-separated).
# If not provided, allow localhost addresses for development.
_env_allowed = os.getenv('DJANGO_ALLOWED_HOSTS', '')
if _env_allowed:
    ALLOWED_HOSTS = [h.strip() for h in _env_allowed.split(',') if h.strip()]
else:
    ALLOWED_HOSTS = ['localhost', '127.0.0.1']

# Secret key (use env var in production)
SECRET_KEY = os.getenv('DJANGO_SECRET_KEY', 'insecure-development-key')

# Root URL configuration
ROOT_URLCONF = 'medconnect.urls'

# WSGI application
WSGI_APPLICATION = 'medconnect.wsgi.application'

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    'rest_framework',
    'corsheaders',

    'lab',
    'appointment',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / 'templates'],  # optional but good
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]



DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}



CORS_ALLOW_ALL_ORIGINS = True

# Static files (CSS, JavaScript, Images)
# URL to use when referring to static files (where they will be served from)
STATIC_URL = '/static/'

# Directory where `collectstatic` will collect static files for production
STATIC_ROOT = BASE_DIR / 'staticfiles'

# Additional directories to look for static files in development
STATICFILES_DIRS = [BASE_DIR / 'static']
