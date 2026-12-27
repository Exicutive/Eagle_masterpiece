from rest_framework import status
from rest_framework.test import APITestCase

from .models import ContactEnquiry


class ContactEnquiryApiTests(APITestCase):
    endpoint = "/api/v1/contact/enquiries/"

    def payload(self, **overrides):
        data = {"full_name": "Ada Example", "email": "ada@example.com", "enquiry_type": "consultation", "subject": "An enquiry", "message": "This is a sufficiently detailed enquiry message."}
        data.update(overrides)
        return data

    def test_valid_enquiry_is_stored_without_internal_fields_in_response(self):
        response = self.client.post(self.endpoint, self.payload(), format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(ContactEnquiry.objects.count(), 1)
        self.assertNotIn("internal_notes", response.data)

    def test_invalid_email_and_empty_message_are_rejected(self):
        response = self.client.post(self.endpoint, self.payload(email="invalid", message=" "), format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("email", response.data)
        self.assertIn("message", response.data)
