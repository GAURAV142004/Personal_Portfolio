# Email Configuration Guide

## Current Setup
Your contact form is currently configured to display emails in the console during development. To enable real email sending for production, follow these steps:

## 1. Gmail SMTP Setup (Recommended)

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account settings
2. Enable 2-Factor Authentication if not already enabled

### Step 2: Generate App Password
1. Go to Google Account > Security > 2-Step Verification > App passwords
2. Generate a new app password for "Mail"
3. Copy the 16-character password (save it securely)

### Step 3: Update settings.py
Replace the email configuration in `portfolio/settings.py` with:

```python
# Email Configuration for Production
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = 'smtp.gmail.com'
EMAIL_HOST_USER = 'gauravpawar158@gmail.com'  # Your Gmail address
EMAIL_HOST_PASSWORD = 'your_16_character_app_password'  # Your Gmail app password
EMAIL_PORT = 587
EMAIL_USE_TLS = True

# Contact form settings
DEFAULT_FROM_EMAIL = 'gauravpawar158@gmail.com'
CONTACT_EMAIL = 'gauravpawar158@gmail.com'  # Where contact form emails will be sent
```

## 2. Alternative Email Services

### SendGrid (Professional option)
```python
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = 'smtp.sendgrid.net'
EMAIL_HOST_USER = 'apikey'
EMAIL_HOST_PASSWORD = 'your_sendgrid_api_key'
EMAIL_PORT = 587
EMAIL_USE_TLS = True
```

### Mailgun
```python
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = 'smtp.mailgun.org'
EMAIL_HOST_USER = 'your_mailgun_smtp_login'
EMAIL_HOST_PASSWORD = 'your_mailgun_smtp_password'
EMAIL_PORT = 587
EMAIL_USE_TLS = True
```

## 3. Environment Variables (Security Best Practice)

Create a `.env` file in your project root:
```
EMAIL_HOST_PASSWORD=your_app_password_here
EMAIL_HOST_USER=gauravpawar158@gmail.com
```

Then update settings.py:
```python
import os
from dotenv import load_dotenv

load_dotenv()

# Email Configuration
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = 'smtp.gmail.com'
EMAIL_HOST_USER = os.getenv('EMAIL_HOST_USER')
EMAIL_HOST_PASSWORD = os.getenv('EMAIL_HOST_PASSWORD')
EMAIL_PORT = 587
EMAIL_USE_TLS = True
```

Install python-dotenv: `pip install python-dotenv`

## 4. Testing Email Setup

To test if email is working, run Django shell:
```bash
python manage.py shell
```

Then test:
```python
from django.core.mail import send_mail
from django.conf import settings

send_mail(
    'Test Email',
    'This is a test email from your portfolio.',
    settings.DEFAULT_FROM_EMAIL,
    [settings.CONTACT_EMAIL],
    fail_silently=False,
)
```

## 5. Security Notes

- Never commit passwords to version control
- Use environment variables for sensitive data
- Consider using app passwords instead of your main Gmail password
- For production, consider professional email services like SendGrid or Mailgun

## Current Contact Information Updated
- Email: gauravpawar158@gmail.com
- Phone: +91 6381689371
- Social links updated to match across all pages