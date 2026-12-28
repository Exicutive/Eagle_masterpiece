from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.http import require_GET
from django.db import connections
from django.db.utils import OperationalError
from rest_framework.generics import RetrieveAPIView
from rest_framework.permissions import AllowAny

from .models import CompanyProfile
from .serializers import CompanyProfileSerializer


@require_GET
def health_check(request):
    try:
        with connections["default"].cursor() as cursor:
            cursor.execute("SELECT 1")
    except OperationalError:
        return JsonResponse({"status": "error", "database": "unavailable"}, status=503)
    return JsonResponse({"status": "ok", "database": "ok"})


class CompanyProfileView(RetrieveAPIView):
    permission_classes = (AllowAny,)
    serializer_class = CompanyProfileSerializer

    def get_object(self):
        return get_object_or_404(
            CompanyProfile.objects.filter(is_published=True).prefetch_related("core_values", "social_links")
        )
