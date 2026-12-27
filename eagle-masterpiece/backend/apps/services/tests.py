from django.urls import reverse
from rest_framework.test import APITestCase

from apps.core.models import PublicationStatus
from .models import Service


class PublicServiceApiTests(APITestCase):
    def test_draft_services_are_not_public(self):
        Service.objects.create(title="Draft service", slug="draft-service", summary="Summary", description="Description")
        response = self.client.get(reverse("service-list"))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["count"], 0)

    def test_published_service_is_public_but_write_is_forbidden(self):
        service = Service.objects.create(title="Published service", slug="published-service", summary="Summary", description="Description", status=PublicationStatus.PUBLISHED)
        self.assertEqual(self.client.get(reverse("service-detail", args=[service.slug])).status_code, 200)
        self.assertEqual(self.client.post(reverse("service-list"), {}).status_code, 405)
