from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User, UserRole


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (("Administrative role", {"fields": ("role",)}),)
    list_display = ("username", "email", "role", "is_staff", "is_active", "last_login")
    list_filter = ("role", "is_staff", "is_active")
    readonly_fields = ("last_login", "date_joined")
    search_fields = ("username", "email", "first_name", "last_name")
    ordering = ("username",)

    def has_module_permission(self, request):
        return request.user.is_superuser or request.user.role == UserRole.SUPER_ADMINISTRATOR

    def has_view_permission(self, request, obj=None):
        return request.user.is_superuser or request.user.role == UserRole.SUPER_ADMINISTRATOR

    def has_add_permission(self, request):
        return request.user.is_superuser or request.user.role == UserRole.SUPER_ADMINISTRATOR

    def has_change_permission(self, request, obj=None):
        return request.user.is_superuser or request.user.role == UserRole.SUPER_ADMINISTRATOR

    def has_delete_permission(self, request, obj=None):
        return request.user.is_superuser

    def save_model(self, request, obj, form, change):
        if obj.role in UserRole.values:
            obj.is_staff = True
        super().save_model(request, obj, form, change)
