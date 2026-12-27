from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from apps.core.models import PublicationStatus
from .models import ImpactStory, Initiative
from .serializers import ImpactStorySerializer, InitiativeSerializer


class InitiativeViewSet(viewsets.ReadOnlyModelViewSet):
    lookup_field = "slug"; permission_classes = (AllowAny,); filterset_fields = ("focus_areas__slug",); search_fields = ("title", "summary", "description")
    queryset = Initiative.objects.filter(status=PublicationStatus.PUBLISHED).prefetch_related("focus_areas")
    serializer_class = InitiativeSerializer


class ImpactStoryViewSet(viewsets.ReadOnlyModelViewSet):
    lookup_field = "slug"; permission_classes = (AllowAny,); search_fields = ("title", "summary", "content")
    queryset = ImpactStory.objects.filter(status=PublicationStatus.PUBLISHED).select_related("initiative")
    serializer_class = ImpactStorySerializer
