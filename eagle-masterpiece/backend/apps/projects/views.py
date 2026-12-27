from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from apps.core.models import PublicationStatus
from .models import Project, ProjectCategory
from .serializers import ProjectCategorySerializer, ProjectDetailSerializer, ProjectListSerializer


class ProjectCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    lookup_field = "slug"; permission_classes = (AllowAny,); queryset = ProjectCategory.objects.filter(status=PublicationStatus.PUBLISHED); serializer_class = ProjectCategorySerializer


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    lookup_field = "slug"; permission_classes = (AllowAny,); filterset_fields = ("category__slug", "featured"); search_fields = ("title", "summary", "overview")
    queryset = Project.objects.filter(status=PublicationStatus.PUBLISHED).select_related("category").prefetch_related("objectives", "outcomes", "images", "related_projects")
    def get_serializer_class(self): return ProjectDetailSerializer if self.action == "retrieve" else ProjectListSerializer
