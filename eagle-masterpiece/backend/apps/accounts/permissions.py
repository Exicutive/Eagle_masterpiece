from django.contrib.auth.models import Group, Permission

from .models import UserRole

ROLE_GROUPS = {
    UserRole.SUPER_ADMINISTRATOR: "Super Administrators",
    UserRole.CONTENT_ADMINISTRATOR: "Content Administrators",
    UserRole.ENQUIRY_MANAGER: "Enquiry Managers",
}

CONTENT_APPS = ("services", "projects", "blog", "impact", "team")


def configure_role_groups():
    groups = {role: Group.objects.get_or_create(name=name)[0] for role, name in ROLE_GROUPS.items()}
    all_permissions = Permission.objects.all()
    groups[UserRole.SUPER_ADMINISTRATOR].permissions.set(all_permissions)

    content_permissions = Permission.objects.filter(content_type__app_label__in=CONTENT_APPS)
    groups[UserRole.CONTENT_ADMINISTRATOR].permissions.set(content_permissions)

    enquiry_permissions = Permission.objects.filter(content_type__app_label="contact", codename__in=("view_contactenquiry", "change_contactenquiry"))
    groups[UserRole.ENQUIRY_MANAGER].permissions.set(enquiry_permissions)
    return groups


def sync_user_role_group(user):
    if not user.pk:
        return
    groups = configure_role_groups()
    managed_groups = Group.objects.filter(name__in=ROLE_GROUPS.values())
    user.groups.remove(*managed_groups)
    user.groups.add(groups[user.role])
