from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

from apps.core.views import health_check
from apps.accounts.views import ActivateAccountView

admin.site.site_header = "Eagle Masterpiece Limited Administration"
admin.site.site_title = "Eagle Masterpiece Admin"
admin.site.index_title = "Website content and operations"

urlpatterns = [
    path("admin/", admin.site.urls),
    path("accounts/", include("django.contrib.auth.urls")),
    path("accounts/activate/<uidb64>/<token>/", ActivateAccountView.as_view(), name="activate-account"),
    path("api/v1/health/", health_check, name="health-check"),
    path("api/v1/", include("apps.api_urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
