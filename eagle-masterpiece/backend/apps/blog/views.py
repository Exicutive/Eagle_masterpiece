from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from apps.core.models import PublicationStatus
from .models import Article, BlogCategory
from .serializers import ArticleDetailSerializer, ArticleListSerializer, BlogCategorySerializer


class BlogCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    lookup_field = "slug"; permission_classes = (AllowAny,); queryset = BlogCategory.objects.filter(status=PublicationStatus.PUBLISHED); serializer_class = BlogCategorySerializer


class ArticleViewSet(viewsets.ReadOnlyModelViewSet):
    lookup_field = "slug"; permission_classes = (AllowAny,); filterset_fields = ("category__slug", "tags__slug", "featured"); search_fields = ("title", "excerpt", "content")
    queryset = Article.objects.filter(status=PublicationStatus.PUBLISHED).select_related("author", "category").prefetch_related("tags", "related_articles")
    def get_serializer_class(self): return ArticleDetailSerializer if self.action == "retrieve" else ArticleListSerializer
