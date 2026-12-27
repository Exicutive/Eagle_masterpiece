from django.db import models

from apps.core.models import PublishableModel, TimeStampedUUIDModel


class ProjectCategory(PublishableModel):
    title = models.CharField(max_length=160)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    ordering = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("ordering", "title")

    def __str__(self):
        return self.title


class Project(PublishableModel):
    category = models.ForeignKey(ProjectCategory, blank=True, null=True, on_delete=models.SET_NULL, related_name="projects")
    title = models.CharField(max_length=220)
    slug = models.SlugField(unique=True)
    summary = models.TextField()
    overview = models.TextField()
    challenge = models.TextField(blank=True)
    approach = models.TextField(blank=True)
    featured = models.BooleanField(default=False)
    meta_title = models.CharField(blank=True, max_length=70)
    meta_description = models.CharField(blank=True, max_length=160)
    related_projects = models.ManyToManyField("self", blank=True, symmetrical=False)

    class Meta:
        ordering = ("-featured", "-published_at", "title")
        indexes = [models.Index(fields=("status", "featured")), models.Index(fields=("category", "status"))]

    def __str__(self):
        return self.title


class ProjectObjective(TimeStampedUUIDModel):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="objectives")
    text = models.CharField(max_length=500)
    ordering = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("ordering",)


class ProjectOutcome(TimeStampedUUIDModel):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="outcomes")
    text = models.CharField(max_length=500)
    ordering = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("ordering",)


class ProjectImage(TimeStampedUUIDModel):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="images")
    image = models.ImageField(upload_to="projects/%Y/%m/")
    alt_text = models.CharField(blank=True, max_length=255)
    caption = models.CharField(blank=True, max_length=255)
    ordering = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("ordering",)
