from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from apps.core.models import PublicationStatus
from .models import Service
from .serializers import ServiceDetailSerializer, ServiceListSerializer


class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    lookup_field = "slug"
    permission_classes = (AllowAny,)
    filterset_fields = ("category__slug",)
    search_fields = ("title", "summary", "description")
    queryset = Service.objects.filter(status=PublicationStatus.PUBLISHED).select_related("category").prefetch_related("key_areas")
    def get_serializer_class(self): return ServiceDetailSerializer if self.action == "retrieve" else ServiceListSerializer
