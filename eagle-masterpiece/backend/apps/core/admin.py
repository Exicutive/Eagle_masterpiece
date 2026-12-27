from django.contrib import admin

from .models import CompanyProfile, CoreValue, SocialLink, WebsiteSettings


class CoreValueInline(admin.TabularInline):
    extra = 0
    model = CoreValue


class SocialLinkInline(admin.TabularInline):
    extra = 0
    model = SocialLink


@admin.register(CompanyProfile)
class CompanyProfileAdmin(admin.ModelAdmin):
    inlines = (CoreValueInline, SocialLinkInline)
    list_display = ("legal_name", "is_published", "updated_at")
    readonly_fields = ("created_at", "updated_at")
    fieldsets = ((None, {"fields": ("legal_name", "introduction", "mission", "vision", "philosophy", "is_published")}), ("Contact", {"fields": ("email", "phone", "address")}), ("Audit", {"fields": ("created_at", "updated_at")}),)


@admin.register(WebsiteSettings)
class WebsiteSettingsAdmin(admin.ModelAdmin):
    list_display = ("site_name", "updated_at")
    readonly_fields = ("created_at", "updated_at")
