from django.conf import settings
from django.contrib.auth.tokens import default_token_generator
from django.core.management.base import BaseCommand, CommandError
from django.core.mail import send_mail
from django.urls import reverse
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_encode

from apps.accounts.models import User


class Command(BaseCommand):
    help = "Email a one-time account activation link to an inactive staff user."

    def add_arguments(self, parser):
        parser.add_argument("username")

    def handle(self, *args, **options):
        user = User.objects.filter(username=options["username"]).first()
        if not user:
            raise CommandError("No user exists with that username.")
        if not user.email:
            raise CommandError("The user needs an email address before an activation link can be sent.")
        if not user.is_staff:
            raise CommandError("Activation emails can only be sent for staff accounts.")
        if user.is_active:
            raise CommandError("The user is already active. Use the password reset flow instead.")

        path = reverse(
            "activate-account",
            args=[urlsafe_base64_encode(force_bytes(user.pk)), default_token_generator.make_token(user)],
        )
        activation_url = f"{settings.DJANGO_ADMIN_BASE_URL}{path}"
        send_mail(
            subject="Activate your Eagle Masterpiece Limited account",
            message=f"Use this one-time link to activate your account and choose a password:\n\n{activation_url}",
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[user.email],
            fail_silently=False,
        )
        self.stdout.write(self.style.SUCCESS(f"Activation email sent to {user.email}."))
