from django.contrib import admin

from .models import ContactEnquiry


@admin.register(ContactEnquiry)
class ContactEnquiryAdmin(admin.ModelAdmin):
    list_display = ("subject", "full_name", "email", "enquiry_type", "status", "created_at")
    list_filter = ("status", "enquiry_type")
    list_select_related = ()
    readonly_fields = ("created_at", "updated_at")
    search_fields = ("full_name", "email", "organisation", "subject", "message")
    fieldsets = (("Enquiry", {"fields": ("full_name", "email", "phone", "organisation", "enquiry_type", "subject", "message")}), ("Staff handling", {"fields": ("status", "internal_notes")}), ("Audit", {"fields": ("created_at", "updated_at")}),)
