from rest_framework import serializers

from .models import FocusArea, ImpactStory, Initiative


class FocusAreaSerializer(serializers.ModelSerializer):
    class Meta: model = FocusArea; fields = ("id", "title", "slug", "description")


class InitiativeSerializer(serializers.ModelSerializer):
    focus_areas = FocusAreaSerializer(many=True, read_only=True)
    image_url = serializers.SerializerMethodField()
    class Meta: model = Initiative; fields = ("id", "title", "slug", "summary", "description", "focus_areas", "image_url", "published_at")
    def get_image_url(self, obj): return obj.image.url if obj.image else None


class ImpactStorySerializer(serializers.ModelSerializer):
    class Meta: model = ImpactStory; fields = ("id", "title", "slug", "summary", "content", "published_at")
