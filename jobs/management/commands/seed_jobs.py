from django.core.management.base import BaseCommand
from faker import Faker
import random

from jobs.models import Job


class Command(BaseCommand):
    help = "Seed database with sample job listings"

    def handle(self, *args, **kwargs):
        fake = Faker()

        job_titles = [
            "Software Engineer",
            "Backend Developer",
            "Frontend Developer",
            "Full Stack Developer",
            "Data Analyst",
            "Data Scientist",
            "DevOps Engineer",
            "QA Engineer",
            "Product Manager",
            "UI/UX Designer",
            "Mobile Developer",
            "Cloud Engineer",
            "AI Engineer",
            "Python Developer",
            "Django Developer",
        ]

        locations = [
            "Bangalore",
            "Hyderabad",
            "Mumbai",
            "Delhi",
            "Pune",
            "Chennai",
            "Remote",
        ]

        created_count = 0

        for _ in range(100):
            title = random.choice(job_titles)
            location = random.choice(locations)

            min_ctc = random.randint(300000, 1200000)
            max_ctc = min_ctc + random.randint(200000, 800000)

            Job.objects.create(
                title=title,
                description=fake.paragraph(nb_sentences=5),
                location=location,
                min_ctc=min_ctc,
                max_ctc=max_ctc,
                is_active=True,
            )

            created_count += 1

        self.stdout.write(
            self.style.SUCCESS(f"Successfully created {created_count} jobs 🎉")
        )
