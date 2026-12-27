from rest_framework import serializers

from .models import CompanyProfile, CoreValue, SocialLink


class CoreValueSerializer(serializers.ModelSerializer):
    class Meta:
        model = CoreValue
        fields = ("id", "title", "description", "ordering")


class SocialLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocialLink
        fields = ("id", "label", "url", "ordering")


class CompanyProfileSerializer(serializers.ModelSerializer):
    core_values = CoreValueSerializer(many=True, read_only=True)
    social_links = SocialLinkSerializer(many=True, read_only=True)

    class Meta:
        model = CompanyProfile
        fields = ("legal_name", "introduction", "mission", "vision", "philosophy", "email", "phone", "address", "core_values", "social_links")
