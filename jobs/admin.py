from django.contrib import admin
from .models import Job


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ('title', 'location', 'min_ctc', 'max_ctc', 'is_active')
    list_filter = ('is_active', 'location')
    search_fields = ('title', 'location')
