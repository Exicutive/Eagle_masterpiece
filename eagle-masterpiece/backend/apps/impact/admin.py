from django.contrib import admin

from .models import FocusArea, ImpactStory, Initiative


@admin.register(FocusArea)
class FocusAreaAdmin(admin.ModelAdmin):
    list_display = ("title", "status", "ordering")
    list_filter = ("status",)
    prepopulated_fields = {"slug": ("title",)}


@admin.register(Initiative)
class InitiativeAdmin(admin.ModelAdmin):
    list_display = ("title", "status", "ordering", "published_at")
    list_filter = ("status", "focus_areas")
    filter_horizontal = ("focus_areas",)
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("created_at", "updated_at")
    search_fields = ("title", "summary", "description")


@admin.register(ImpactStory)
class ImpactStoryAdmin(admin.ModelAdmin):
    list_display = ("title", "initiative", "status", "published_at")
    list_filter = ("status", "initiative")
    list_select_related = ("initiative",)
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("created_at", "updated_at")
    search_fields = ("title", "summary", "content")
