from django.db import models
from django.conf import settings
from jobs.models import Job


class JobApplication(models.Model):

    STATUS_CHOICES = [
        ("APPLIED", "Applied"),
        ("SHORTLISTED", "Shortlisted"),
        ("REJECTED", "Rejected"),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="applications"
    )

    job = models.ForeignKey(
        Job,
        on_delete=models.CASCADE,
        related_name="applications"
    )

    current_ctc = models.DecimalField(max_digits=10, decimal_places=2)
    expected_ctc = models.DecimalField(max_digits=10, decimal_places=2)

    notice_period = models.IntegerField(help_text="Notice period in days")

    comments = models.TextField(blank=True)

    preferred_interview_date = models.DateField()

    resume = models.FileField(upload_to="resumes/")

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="APPLIED"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "job")  # Prevent duplicate applications

    def __str__(self):
        return f"{self.user.email} - {self.job.title}"
