import graphene
from graphene_django.types import DjangoObjectType
from graphene_file_upload.scalars import Upload
from django.contrib.auth import get_user_model
from django.utils import timezone

from .models import JobApplication
from jobs.models import Job

User = get_user_model()


# -------------------------
# Application Type
# -------------------------

class JobApplicationType(DjangoObjectType):
    class Meta:
        model = JobApplication
        fields = "__all__"


# -------------------------
# Apply To Job Mutation
# -------------------------

class ApplyToJob(graphene.Mutation):
    class Arguments:
        job_id = graphene.ID(required=True)
        current_ctc = graphene.Float(required=True)
        expected_ctc = graphene.Float(required=True)
        notice_period = graphene.Int(required=True)
        comments = graphene.String()
        preferred_interview_date = graphene.Date(required=True)
        resume = Upload(required=True)

    application = graphene.Field(JobApplicationType)
    message = graphene.String()

    def mutate(
        self,
        info,
        job_id,
        current_ctc,
        expected_ctc,
        notice_period,
        preferred_interview_date,
        resume,
        comments=None,
    ):
        user = info.context.user

        if user.is_anonymous:
            raise Exception("Authentication required")

        job = Job.objects.filter(id=job_id, is_active=True).first()
        if not job:
            raise Exception("Job not found")

        # Prevent duplicate applications
        if JobApplication.objects.filter(user=user, job=job).exists():
            raise Exception("You already applied to this job")

        # Basic file validation
        if resume.size > 5 * 1024 * 1024:
            raise Exception("Resume file too large (max 5MB)")

        allowed_extensions = ["pdf", "doc", "docx"]
        if resume.name.split(".")[-1].lower() not in allowed_extensions:
            raise Exception("Invalid file type")

        application = JobApplication.objects.create(
            user=user,
            job=job,
            current_ctc=current_ctc,
            expected_ctc=expected_ctc,
            notice_period=notice_period,
            comments=comments,
            preferred_interview_date=preferred_interview_date,
            resume=resume,
        )

        return ApplyToJob(
            application=application,
            message="Application submitted successfully"
        )


# -------------------------
# My Applications Query
# -------------------------

class Query(graphene.ObjectType):
    my_applications = graphene.List(JobApplicationType)

    def resolve_my_applications(self, info):
        user = info.context.user

        if user.is_anonymous:
            raise Exception("Authentication required")

        return JobApplication.objects.filter(user=user).order_by("-created_at")


# -------------------------
# Mutation
# -------------------------

class Mutation(graphene.ObjectType):
    apply_to_job = ApplyToJob.Field()
