from rest_framework.test import APITestCase

from apps.core.models import PublicationStatus
from .models import Project


class PublicProjectApiTests(APITestCase):
    def test_only_published_projects_are_listed(self):
        Project.objects.create(title="Draft", slug="draft", summary="Summary", overview="Overview")
        Project.objects.create(title="Published", slug="published", summary="Summary", overview="Overview", status=PublicationStatus.PUBLISHED)
        response = self.client.get("/api/v1/projects/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual([item["slug"] for item in response.data["results"]], ["published"])
