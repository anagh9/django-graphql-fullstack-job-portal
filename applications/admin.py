from django.contrib import admin
from .models import JobApplication


@admin.register(JobApplication)
class JobApplicationAdmin(admin.ModelAdmin):
    list_display = (
        "user",
        "job",
        "current_ctc",
        "expected_ctc",
        "notice_period",
        "status",
        "created_at",
    )
    list_filter = ("status",)
    search_fields = ("user__email", "job__title")
