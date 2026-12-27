from django.http import JsonResponse
from django.views.decorators.http import require_GET


@require_GET
def health_check(request):
    """Provide a lightweight process health response without database access."""
    return JsonResponse({"status": "ok"})
