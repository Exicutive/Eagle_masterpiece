from rest_framework import serializers

from .models import ContactEnquiry


class ContactEnquiryCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactEnquiry
        fields = ("full_name", "email", "phone", "organisation", "enquiry_type", "subject", "message")
        extra_kwargs = {"phone": {"required": False}, "organisation": {"required": False}}

    def validate_full_name(self, value): return value.strip()
    def validate_subject(self, value): return value.strip()
    def validate_message(self, value):
        value = value.strip()
        if len(value) < 20: raise serializers.ValidationError("Please provide at least 20 characters.")
        return value
