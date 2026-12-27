from django.db.models.signals import post_migrate, post_save
from django.dispatch import receiver

from .models import User, UserRole
from .permissions import configure_role_groups, sync_user_role_group


@receiver(post_migrate)
def create_role_groups(sender, **kwargs):
    if sender.name == "apps.accounts":
        configure_role_groups()


@receiver(post_save, sender=User)
def apply_role_group(sender, instance, **kwargs):
    if instance.role in UserRole.values:
        sync_user_role_group(instance)
