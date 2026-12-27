from django.contrib import admin

from .models import TeamMember


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ("full_name", "position", "profile_type", "display_order", "status")
    list_filter = ("status", "profile_type")
    list_editable = ("display_order",)
    readonly_fields = ("created_at", "updated_at")
    search_fields = ("full_name", "position", "biography")
