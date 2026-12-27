from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from apps.core.models import PublicationStatus
from .models import Initiative
from .serializers import InitiativeSerializer


class InitiativeViewSet(viewsets.ReadOnlyModelViewSet):
    lookup_field = "slug"; permission_classes = (AllowAny,); filterset_fields = ("focus_areas__slug",); search_fields = ("title", "summary", "description")
    queryset = Initiative.objects.filter(status=PublicationStatus.PUBLISHED).prefetch_related("focus_areas")
    serializer_class = InitiativeSerializer
