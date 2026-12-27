from rest_framework import serializers

from .models import Service, ServiceArea, ServiceCategory


class ServiceCategorySerializer(serializers.ModelSerializer):
    class Meta: model = ServiceCategory; fields = ("id", "title", "slug", "description")


class ServiceAreaSerializer(serializers.ModelSerializer):
    class Meta: model = ServiceArea; fields = ("id", "title", "ordering")


class ServiceListSerializer(serializers.ModelSerializer):
    category = ServiceCategorySerializer(read_only=True)
    image_url = serializers.SerializerMethodField()
    class Meta: model = Service; fields = ("id", "title", "slug", "summary", "category", "image_url", "meta_title", "meta_description")
    def get_image_url(self, obj): return obj.image.url if obj.image else None


class ServiceDetailSerializer(ServiceListSerializer):
    key_areas = ServiceAreaSerializer(many=True, read_only=True)
    class Meta(ServiceListSerializer.Meta): fields = ServiceListSerializer.Meta.fields + ("description", "business_value", "key_areas")
