import graphene
from graphene_django.types import DjangoObjectType
from .models import Job


# -------------------------
# Job Type
# -------------------------

class JobType(DjangoObjectType):
    class Meta:
        model = Job
        fields = (
            "id",
            "title",
            "description",
            "location",
            "min_ctc",
            "max_ctc",
            "is_active",
            "created_at",
        )


# -------------------------
# Queries
# -------------------------

class Query(graphene.ObjectType):
    all_jobs = graphene.List(JobType)
    job_by_id = graphene.Field(JobType, id=graphene.ID(required=True))

    def resolve_all_jobs(self, info):
        return Job.objects.filter(is_active=True).order_by("-created_at")

    def resolve_job_by_id(self, info, id):
        return Job.objects.filter(id=id, is_active=True).first()


# -------------------------
# No Mutations for MVP
# -------------------------

class Mutation(graphene.ObjectType):
    pass
