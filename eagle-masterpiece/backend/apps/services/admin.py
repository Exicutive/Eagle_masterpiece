from django.contrib import admin
from django.utils.html import format_html

from .models import Service, ServiceArea, ServiceCategory


class ServiceAreaInline(admin.TabularInline):
    extra = 0
    model = ServiceArea


@admin.register(ServiceCategory)
class ServiceCategoryAdmin(admin.ModelAdmin):
    list_display = ("title", "status", "ordering", "published_at")
    list_filter = ("status",)
    prepopulated_fields = {"slug": ("title",)}
    search_fields = ("title", "description")


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    inlines = (ServiceAreaInline,)
    list_display = ("title", "category", "status", "ordering", "published_at")
    list_filter = ("status", "category")
    list_select_related = ("category",)
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("created_at", "updated_at", "image_preview")
    search_fields = ("title", "summary", "description")
    fieldsets = ((None, {"fields": ("title", "slug", "category", "summary", "description", "business_value", "image", "image_preview")}), ("Publication", {"fields": ("status", "published_at", "ordering")}), ("SEO", {"fields": ("meta_title", "meta_description")}), ("Audit", {"fields": ("created_at", "updated_at")}),)

    @admin.display(description="Current image")
    def image_preview(self, obj):
        if obj and obj.image:
            return format_html('<img src="{}" alt="" style="max-height: 140px;" />', obj.image.url)
        return "No image uploaded"
