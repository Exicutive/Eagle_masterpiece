import uuid

from django.contrib.auth.models import AbstractUser
from django.db import models


class UserRole(models.TextChoices):
    SUPER_ADMINISTRATOR = "super_administrator", "Super Administrator"
    CONTENT_ADMINISTRATOR = "content_administrator", "Content Administrator"
    ENQUIRY_MANAGER = "enquiry_manager", "Enquiry Manager"


class User(AbstractUser):
    id = models.UUIDField(default=uuid.uuid4, editable=False, primary_key=True)
    role = models.CharField(choices=UserRole, default=UserRole.CONTENT_ADMINISTRATOR, max_length=32)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ("username",)

    def __str__(self):
        return self.get_full_name() or self.username
