from django.core.exceptions import ValidationError
from rest_framework.test import APITestCase

from .models import CompanyProfile


class CompanyProfileTests(APITestCase):
    def test_only_published_profile_is_public(self):
        CompanyProfile.objects.create(legal_name="Eagle Masterpiece Limited")
        self.assertEqual(self.client.get("/api/v1/company/").status_code, 404)
        profile = CompanyProfile.objects.get()
        profile.is_published = True
        profile.save()
        self.assertEqual(self.client.get("/api/v1/company/").status_code, 200)

    def test_only_one_company_profile_is_allowed(self):
        CompanyProfile.objects.create()
        profile = CompanyProfile()
        with self.assertRaises(ValidationError):
            profile.full_clean()
