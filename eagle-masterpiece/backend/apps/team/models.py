from django.db import models

from apps.core.models import PublishableModel


class TeamMember(PublishableModel):
    class ProfileType(models.TextChoices):
        LEADERSHIP = "leadership", "Leadership"
        TEAM = "team", "Team"

    full_name = models.CharField(max_length=160)
    position = models.CharField(max_length=180)
    biography = models.TextField(blank=True)
    profile_image = models.ImageField(blank=True, upload_to="team/%Y/%m/")
    profile_type = models.CharField(choices=ProfileType, default=ProfileType.TEAM, max_length=16)
    display_order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("display_order", "full_name")
        indexes = [models.Index(fields=("status", "profile_type", "display_order"))]

    def __str__(self):
        return self.full_name
