from django.db import models

from apps.core.models import TimeStampedUUIDModel


class EnquiryType(models.TextChoices):
    GENERAL = "general", "General enquiry"
    PARTNERSHIP = "partnership", "Partnership enquiry"
    CONSULTATION = "consultation", "Consultation enquiry"


class EnquiryStatus(models.TextChoices):
    NEW = "new", "New"
    IN_PROGRESS = "in_progress", "In progress"
    CLOSED = "closed", "Closed"


class ContactEnquiry(TimeStampedUUIDModel):
    full_name = models.CharField(max_length=120)
    email = models.EmailField(db_index=True)
    phone = models.CharField(blank=True, max_length=40)
    organisation = models.CharField(blank=True, max_length=160)
    enquiry_type = models.CharField(choices=EnquiryType, default=EnquiryType.GENERAL, max_length=32)
    subject = models.CharField(max_length=200)
    message = models.TextField()
    status = models.CharField(choices=EnquiryStatus, db_index=True, default=EnquiryStatus.NEW, max_length=24)
    internal_notes = models.TextField(blank=True)

    class Meta:
        ordering = ("-created_at",)
        indexes = [models.Index(fields=("status", "created_at"))]

    def __str__(self):
        return f"{self.subject} — {self.full_name}"
