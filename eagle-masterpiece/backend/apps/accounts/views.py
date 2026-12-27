from django.contrib.auth.tokens import default_token_generator
from django.contrib.auth.views import PasswordContextMixin
from django.shortcuts import get_object_or_404, redirect, render
from django.urls import reverse
from django.utils.encoding import force_str
from django.utils.http import urlsafe_base64_decode
from django.views import View

from .forms import ActivationSetPasswordForm
from .models import User


class ActivateAccountView(PasswordContextMixin, View):
    template_name = "registration/activate_account.html"

    def dispatch(self, request, uidb64, token, *args, **kwargs):
        try:
            self.user = get_object_or_404(User, pk=force_str(urlsafe_base64_decode(uidb64)))
        except (TypeError, ValueError, OverflowError):
            self.user = None
        self.validlink = bool(self.user and default_token_generator.check_token(self.user, token))
        return super().dispatch(request, uidb64, token, *args, **kwargs)

    def get(self, request, *args, **kwargs):
        if not self.validlink:
            return render(request, self.template_name, {"validlink": False})
        return render(request, self.template_name, {"form": ActivationSetPasswordForm(self.user), "validlink": True})

    def post(self, request, *args, **kwargs):
        if not self.validlink:
            return render(request, self.template_name, {"validlink": False})
        form = ActivationSetPasswordForm(self.user, request.POST)
        if not form.is_valid():
            return render(request, self.template_name, {"form": form, "validlink": True})
        user = form.save(commit=False)
        user.is_active = True
        user.save()
        return redirect(reverse("login"))
