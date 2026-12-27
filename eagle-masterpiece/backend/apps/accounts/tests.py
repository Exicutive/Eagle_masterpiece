from django.contrib.auth.tokens import default_token_generator
from django.core import mail
from django.core.management import call_command
from django.test import TestCase
from django.urls import reverse
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_encode

from .models import User, UserRole


class RolePermissionTests(TestCase):
    def create_user(self, role):
        return User.objects.create_user(username=role, password="A-secure-password-123", role=role, is_staff=True)

    def test_content_administrator_has_content_permissions_not_enquiry_or_user_permissions(self):
        user = self.create_user(UserRole.CONTENT_ADMINISTRATOR)
        self.assertTrue(user.has_perm("services.change_service"))
        self.assertFalse(user.has_perm("contact.change_contactenquiry"))
        self.assertFalse(user.has_perm("accounts.change_user"))

    def test_enquiry_manager_can_manage_enquiries_only(self):
        user = self.create_user(UserRole.ENQUIRY_MANAGER)
        self.assertTrue(user.has_perm("contact.change_contactenquiry"))
        self.assertFalse(user.has_perm("services.change_service"))
        self.assertFalse(user.has_perm("accounts.change_user"))

    def test_super_administrator_group_has_all_model_permissions(self):
        user = self.create_user(UserRole.SUPER_ADMINISTRATOR)
        self.assertTrue(user.has_perm("services.change_service"))
        self.assertTrue(user.has_perm("contact.change_contactenquiry"))
        self.assertTrue(user.has_perm("accounts.change_user"))
        self.assertTrue(user.groups.filter(name="Super Administrators").exists())

    def test_admin_model_access_is_role_restricted(self):
        content_admin = self.create_user(UserRole.CONTENT_ADMINISTRATOR)
        enquiry_manager = self.create_user(UserRole.ENQUIRY_MANAGER)
        self.client.force_login(content_admin)
        self.assertEqual(self.client.get(reverse("admin:services_service_changelist")).status_code, 200)
        self.assertEqual(self.client.get(reverse("admin:contact_contactenquiry_changelist")).status_code, 403)
        self.client.force_login(enquiry_manager)
        self.assertEqual(self.client.get(reverse("admin:contact_contactenquiry_changelist")).status_code, 200)
        self.assertEqual(self.client.get(reverse("admin:services_service_changelist")).status_code, 403)

    def test_activation_link_sets_inactive_user_active(self):
        user = User.objects.create_user(username="inactive", email="inactive@example.com", password="Old-password-123", is_active=False)
        url = reverse("activate-account", args=[urlsafe_base64_encode(force_bytes(user.pk)), default_token_generator.make_token(user)])
        self.assertEqual(self.client.get(url).status_code, 200)
        response = self.client.post(url, {"new_password1": "New-secure-password-123", "new_password2": "New-secure-password-123"})
        self.assertRedirects(response, reverse("login"))
        user.refresh_from_db()
        self.assertTrue(user.is_active)

    def test_login_and_password_change_are_session_protected_flows(self):
        user = self.create_user(UserRole.CONTENT_ADMINISTRATOR)
        login_response = self.client.post(reverse("login"), {"username": user.username, "password": "A-secure-password-123"})
        self.assertEqual(login_response.status_code, 302)
        change_response = self.client.post(reverse("password_change"), {"old_password": "A-secure-password-123", "new_password1": "Another-secure-password-123", "new_password2": "Another-secure-password-123"})
        self.assertRedirects(change_response, reverse("password_change_done"))
        user.refresh_from_db()
        self.assertTrue(user.check_password("Another-secure-password-123"))

    def test_password_reset_endpoint_is_available_without_disclosing_accounts(self):
        response = self.client.post(reverse("password_reset"), {"email": "no-account@example.com"})
        self.assertRedirects(response, reverse("password_reset_done"))

    def test_activation_command_sends_one_time_link_for_inactive_staff_user(self):
        User.objects.create_user(username="pending", email="pending@example.com", password="Initial-password-123", is_active=False, is_staff=True)
        call_command("send_activation_email", "pending")
        self.assertEqual(len(mail.outbox), 1)
        self.assertIn("/accounts/activate/", mail.outbox[0].body)
