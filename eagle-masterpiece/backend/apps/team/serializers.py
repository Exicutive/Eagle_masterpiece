from rest_framework import serializers

from .models import TeamMember


class TeamMemberSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    class Meta: model = TeamMember; fields = ("id", "full_name", "position", "biography", "profile_type", "image_url")
    def get_image_url(self, obj): return obj.profile_image.url if obj.profile_image else None
