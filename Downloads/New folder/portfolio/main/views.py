from django.shortcuts import render, redirect
from django.contrib import messages
from django.core.mail import send_mail
from django.conf import settings
import logging

def home(request):
    return render(request, 'home_new.html')

def about(request):
    return render(request, 'about.html')

def skills(request):
    return render(request, 'skills_new.html')

def projects(request):
    return render(request, 'projects_new.html')

def contact(request):
    if request.method == 'POST':
        name = request.POST.get('name')
        email = request.POST.get('email')
        subject = request.POST.get('subject')
        message = request.POST.get('message')
        
        if name and email and subject and message:
            try:
                # Compose email message
                email_subject = f"Portfolio Contact: {subject}"
                email_message = f"""
New message from your portfolio website:

Name: {name}
Email: {email}
Subject: {subject}

Message:
{message}

---
This message was sent from your portfolio contact form.
                """
                
                # Send email
                send_mail(
                    subject=email_subject,
                    message=email_message,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[settings.CONTACT_EMAIL],  # Your email address
                    fail_silently=False,
                )
                
                messages.success(request, 'Thank you for your message! I will get back to you soon.')
                return redirect('main:contact')
                
            except Exception as e:
                logging.error(f"Error sending email: {e}")
                messages.error(request, 'Sorry, there was an error sending your message. Please try again or contact me directly.')
        else:
            messages.error(request, 'Please fill in all required fields.')
        
    return render(request, 'contact.html')
