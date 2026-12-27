from django import forms
from django.contrib.auth.forms import SetPasswordForm


class ActivationSetPasswordForm(SetPasswordForm):
    email = forms.EmailField(disabled=True, required=False)

    def __init__(self, user, *args, **kwargs):
        super().__init__(user, *args, **kwargs)
        self.fields["email"].initial = user.email
