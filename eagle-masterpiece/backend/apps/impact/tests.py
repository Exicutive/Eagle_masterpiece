from rest_framework.test import APITestCase

from apps.core.models import PublicationStatus
from .models import ImpactStory


class PublicImpactApiTests(APITestCase):
    def test_only_published_impact_stories_are_public(self):
        ImpactStory.objects.create(title="Draft", slug="draft", summary="Summary", content="Content")
        ImpactStory.objects.create(title="Published", slug="published", summary="Summary", content="Content", status=PublicationStatus.PUBLISHED)
        response = self.client.get("/api/v1/impact-stories/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual([item["slug"] for item in response.data["results"]], ["published"])

# Create your tests here.
