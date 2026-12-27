from rest_framework import serializers

from .models import Project, ProjectCategory, ProjectImage, ProjectObjective, ProjectOutcome


class ProjectCategorySerializer(serializers.ModelSerializer):
    class Meta: model = ProjectCategory; fields = ("id", "title", "slug", "description")


class TextItemSerializer(serializers.ModelSerializer):
    class Meta: fields = ("id", "text", "ordering")


class ProjectImageSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    class Meta: model = ProjectImage; fields = ("id", "image_url", "alt_text", "caption", "ordering")
    def get_image_url(self, obj): return obj.image.url


class ProjectListSerializer(serializers.ModelSerializer):
    category = ProjectCategorySerializer(read_only=True)
    class Meta: model = Project; fields = ("id", "title", "slug", "summary", "featured", "category", "published_at")


class ProjectDetailSerializer(ProjectListSerializer):
    objectives = TextItemSerializer(many=True, read_only=True)
    outcomes = TextItemSerializer(many=True, read_only=True)
    images = ProjectImageSerializer(many=True, read_only=True)
    related_projects = ProjectListSerializer(many=True, read_only=True)
    class Meta(ProjectListSerializer.Meta): fields = ProjectListSerializer.Meta.fields + ("overview", "challenge", "approach", "objectives", "outcomes", "images", "related_projects")
