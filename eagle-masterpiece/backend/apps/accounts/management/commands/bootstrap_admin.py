import os

from django.core.management.base import BaseCommand

from apps.accounts.models import User, UserRole


class Command(BaseCommand):
    help = "Create or promote the initial Django superuser from environment variables."

    def handle(self, *args, **options):
        username = os.environ.get("DJANGO_ADMIN_USERNAME", "").strip()
        email = os.environ.get("DJANGO_ADMIN_EMAIL", "").strip()
        password = os.environ.get("DJANGO_ADMIN_PASSWORD", "")

        if not username or not email or not password:
            self.stdout.write(
                "Admin bootstrap skipped; set DJANGO_ADMIN_USERNAME, "
                "DJANGO_ADMIN_EMAIL, and DJANGO_ADMIN_PASSWORD."
            )
            return

        user, created = User.objects.get_or_create(
            username=username,
            defaults={
                "email": email,
                "role": UserRole.SUPER_ADMINISTRATOR,
                "is_staff": True,
                "is_superuser": True,
                "is_active": True,
            },
        )

        if not created:
            changed_fields = []
            if user.role != UserRole.SUPER_ADMINISTRATOR:
                user.role = UserRole.SUPER_ADMINISTRATOR
                changed_fields.append("role")
            if not user.is_staff:
                user.is_staff = True
                changed_fields.append("is_staff")
            if not user.is_superuser:
                user.is_superuser = True
                changed_fields.append("is_superuser")
            if not user.is_active:
                user.is_active = True
                changed_fields.append("is_active")
            if changed_fields:
                user.save(update_fields=changed_fields)
            self.stdout.write(f"Superuser '{username}' already exists.")
            return

        user.set_password(password)
        user.save(update_fields=["password"])
        self.stdout.write(f"Created superuser '{username}'.")
