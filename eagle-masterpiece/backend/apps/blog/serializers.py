from rest_framework import serializers

from .models import Article, BlogCategory, Tag


class BlogCategorySerializer(serializers.ModelSerializer):
    class Meta: model = BlogCategory; fields = ("id", "title", "slug", "description")


class TagSerializer(serializers.ModelSerializer):
    class Meta: model = Tag; fields = ("id", "title", "slug")


class ArticleListSerializer(serializers.ModelSerializer):
    category = BlogCategorySerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    author_name = serializers.SerializerMethodField()
    cover_image_url = serializers.SerializerMethodField()
    class Meta: model = Article; fields = ("id", "title", "slug", "excerpt", "category", "tags", "author_name", "cover_image_url", "featured", "published_at")
    def get_author_name(self, obj): return obj.author.get_full_name() or obj.author.username if obj.author else None
    def get_cover_image_url(self, obj): return obj.cover_image.url if obj.cover_image else None


class ArticleDetailSerializer(ArticleListSerializer):
    related_articles = ArticleListSerializer(many=True, read_only=True)
    class Meta(ArticleListSerializer.Meta): fields = ArticleListSerializer.Meta.fields + ("content", "meta_title", "meta_description", "related_articles")
