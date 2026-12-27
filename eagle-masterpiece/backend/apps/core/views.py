from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.http import require_GET
from rest_framework.generics import RetrieveAPIView
from rest_framework.permissions import AllowAny

from .models import CompanyProfile
from .serializers import CompanyProfileSerializer


@require_GET
def health_check(request):
    return JsonResponse({"status": "ok"})


class CompanyProfileView(RetrieveAPIView):
    permission_classes = (AllowAny,)
    serializer_class = CompanyProfileSerializer

    def get_object(self):
        return get_object_or_404(
            CompanyProfile.objects.filter(is_published=True).prefetch_related("core_values", "social_links")
        )
