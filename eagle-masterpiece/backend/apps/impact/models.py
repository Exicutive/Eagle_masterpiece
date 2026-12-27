from django.db import models

from apps.core.models import PublishableModel


class FocusArea(PublishableModel):
    title = models.CharField(max_length=180)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    ordering = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("ordering", "title")

    def __str__(self):
        return self.title


class Initiative(PublishableModel):
    focus_areas = models.ManyToManyField(FocusArea, blank=True, related_name="initiatives")
    title = models.CharField(max_length=220)
    slug = models.SlugField(unique=True)
    summary = models.TextField()
    description = models.TextField()
    image = models.ImageField(blank=True, upload_to="impact/initiatives/%Y/%m/")
    ordering = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("ordering", "-published_at", "title")
        indexes = [models.Index(fields=("status", "ordering"))]

    def __str__(self):
        return self.title


class ImpactStory(PublishableModel):
    initiative = models.ForeignKey(Initiative, blank=True, null=True, on_delete=models.SET_NULL, related_name="stories")
    title = models.CharField(max_length=220)
    slug = models.SlugField(unique=True)
    summary = models.TextField()
    content = models.TextField()
    image = models.ImageField(blank=True, upload_to="impact/stories/%Y/%m/")

    class Meta:
        ordering = ("-published_at", "title")
        indexes = [models.Index(fields=("status", "published_at"))]

    def __str__(self):
        return self.title
