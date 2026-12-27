from django.conf import settings
from django.db import models

from apps.core.models import PublishableModel, TimeStampedUUIDModel


class BlogCategory(PublishableModel):
    title = models.CharField(max_length=160)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    ordering = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("ordering", "title")

    def __str__(self):
        return self.title


class Tag(TimeStampedUUIDModel):
    title = models.CharField(max_length=80, unique=True)
    slug = models.SlugField(unique=True)

    class Meta:
        ordering = ("title",)

    def __str__(self):
        return self.title


class Article(PublishableModel):
    author = models.ForeignKey(settings.AUTH_USER_MODEL, blank=True, null=True, on_delete=models.SET_NULL, related_name="articles")
    category = models.ForeignKey(BlogCategory, blank=True, null=True, on_delete=models.SET_NULL, related_name="articles")
    tags = models.ManyToManyField(Tag, blank=True, related_name="articles")
    related_articles = models.ManyToManyField("self", blank=True, symmetrical=False)
    title = models.CharField(max_length=220)
    slug = models.SlugField(unique=True)
    excerpt = models.TextField()
    content = models.TextField()
    cover_image = models.ImageField(blank=True, upload_to="articles/%Y/%m/")
    featured = models.BooleanField(default=False)
    meta_title = models.CharField(blank=True, max_length=70)
    meta_description = models.CharField(blank=True, max_length=160)

    class Meta:
        ordering = ("-featured", "-published_at", "title")
        indexes = [models.Index(fields=("status", "featured")), models.Index(fields=("category", "status"))]

    def __str__(self):
        return self.title
