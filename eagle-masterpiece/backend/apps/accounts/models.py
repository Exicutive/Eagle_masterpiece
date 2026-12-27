import uuid

from django.contrib.auth.models import AbstractUser
from django.db import models


class UserRole(models.TextChoices):
    ADMINISTRATOR = "administrator", "Administrator"
    EDITOR = "editor", "Editor"


class User(AbstractUser):
    id = models.UUIDField(default=uuid.uuid4, editable=False, primary_key=True)
    role = models.CharField(choices=UserRole, default=UserRole.EDITOR, max_length=32)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ("username",)

    def __str__(self):
        return self.get_full_name() or self.username
