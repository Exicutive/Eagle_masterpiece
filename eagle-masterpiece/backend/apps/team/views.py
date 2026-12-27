from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from apps.core.models import PublicationStatus
from .models import TeamMember
from .serializers import TeamMemberSerializer


class TeamMemberViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = (AllowAny,); filterset_fields = ("profile_type",)
    queryset = TeamMember.objects.filter(status=PublicationStatus.PUBLISHED)
    serializer_class = TeamMemberSerializer
