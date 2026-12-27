from django.db import models

from apps.core.models import PublishableModel, TimeStampedUUIDModel


class ServiceCategory(PublishableModel):
    title = models.CharField(max_length=160)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    ordering = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("ordering", "title")

    def __str__(self):
        return self.title


class Service(PublishableModel):
    category = models.ForeignKey(ServiceCategory, blank=True, null=True, on_delete=models.SET_NULL, related_name="services")
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    summary = models.TextField()
    description = models.TextField()
    business_value = models.TextField(blank=True)
    image = models.ImageField(blank=True, upload_to="services/%Y/%m/")
    ordering = models.PositiveSmallIntegerField(default=0)
    meta_title = models.CharField(blank=True, max_length=70)
    meta_description = models.CharField(blank=True, max_length=160)

    class Meta:
        ordering = ("ordering", "title")
        indexes = [models.Index(fields=("status", "ordering")), models.Index(fields=("category", "status"))]

    def __str__(self):
        return self.title


class ServiceArea(TimeStampedUUIDModel):
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name="key_areas")
    title = models.CharField(max_length=180)
    ordering = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("ordering", "title")
        constraints = [models.UniqueConstraint(fields=("service", "title"), name="unique_service_area")]

    def __str__(self):
        return self.title
