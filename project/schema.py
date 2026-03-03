import graphene
import accounts.schema
import jobs.schema
import applications.schema
from graphql_jwt.middleware import JSONWebTokenMiddleware

class Query(
    accounts.schema.Query,
    jobs.schema.Query,
    applications.schema.Query,
    graphene.ObjectType,
):
    pass


class Mutation(
    accounts.schema.Mutation,
    jobs.schema.Mutation,
    applications.schema.Mutation,
    graphene.ObjectType,
):
    pass


schema = graphene.Schema(query=Query, mutation=Mutation)
