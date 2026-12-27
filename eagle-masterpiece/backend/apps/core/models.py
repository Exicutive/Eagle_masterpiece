import uuid

from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone


class TimeStampedUUIDModel(models.Model):
    id = models.UUIDField(default=uuid.uuid4, editable=False, primary_key=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class PublicationStatus(models.TextChoices):
    DRAFT = "draft", "Draft"
    PUBLISHED = "published", "Published"
    ARCHIVED = "archived", "Archived"


class PublishableModel(TimeStampedUUIDModel):
    status = models.CharField(choices=PublicationStatus, db_index=True, default=PublicationStatus.DRAFT, max_length=16)
    published_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        abstract = True

    def clean(self):
        super().clean()
        if self.status == PublicationStatus.PUBLISHED and self.published_at is None:
            raise ValidationError({"published_at": "Published content requires a publication date."})

    def save(self, *args, **kwargs):
        if self.status == PublicationStatus.PUBLISHED and self.published_at is None:
            self.published_at = timezone.now()
        super().save(*args, **kwargs)


class CompanyProfile(TimeStampedUUIDModel):
    legal_name = models.CharField(default="Eagle Masterpiece Limited", max_length=255)
    introduction = models.TextField(blank=True)
    mission = models.TextField(blank=True)
    vision = models.TextField(blank=True)
    philosophy = models.TextField(blank=True)
    email = models.EmailField(blank=True)
    phone = models.CharField(blank=True, max_length=40)
    address = models.TextField(blank=True)
    is_published = models.BooleanField(default=False, help_text="Controls public API visibility.")

    class Meta:
        verbose_name = "company profile"
        verbose_name_plural = "company profile"

    def clean(self):
        super().clean()
        if self.pk and CompanyProfile.objects.exclude(pk=self.pk).exists():
            raise ValidationError("Only one company profile may exist.")

    def __str__(self):
        return self.legal_name


class CoreValue(TimeStampedUUIDModel):
    company_profile = models.ForeignKey(CompanyProfile, on_delete=models.CASCADE, related_name="core_values")
    title = models.CharField(max_length=120)
    description = models.TextField(blank=True)
    ordering = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("ordering", "title")
        constraints = [models.UniqueConstraint(fields=("company_profile", "title"), name="unique_company_core_value")]

    def __str__(self):
        return self.title


class SocialLink(TimeStampedUUIDModel):
    company_profile = models.ForeignKey(CompanyProfile, on_delete=models.CASCADE, related_name="social_links")
    label = models.CharField(max_length=80)
    url = models.URLField()
    ordering = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("ordering", "label")
        constraints = [models.UniqueConstraint(fields=("company_profile", "label"), name="unique_company_social_link")]

    def __str__(self):
        return self.label


class WebsiteSettings(TimeStampedUUIDModel):
    site_name = models.CharField(default="Eagle Masterpiece Limited", max_length=255)
    default_meta_description = models.TextField(blank=True)
    public_site_url = models.URLField(blank=True)

    class Meta:
        verbose_name = "website settings"
        verbose_name_plural = "website settings"

    def clean(self):
        super().clean()
        if self.pk and WebsiteSettings.objects.exclude(pk=self.pk).exists():
            raise ValidationError("Only one website settings record may exist.")

    def __str__(self):
        return self.site_name
