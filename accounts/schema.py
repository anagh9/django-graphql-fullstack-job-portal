import graphql_jwt
import graphene
from graphene_django.types import DjangoObjectType
from django.contrib.auth import authenticate
from django.contrib.auth import get_user_model
from numpy import info
from rest_framework_simplejwt.tokens import RefreshToken


User = get_user_model()


# -------------------------
# User Type
# -------------------------

class UserType(DjangoObjectType):
    class Meta:
        model = User
        fields = ("id", "email", "created_at")


# -------------------------
# Signup Mutation
# -------------------------

class Signup(graphene.Mutation):
    class Arguments:
        email = graphene.String(required=True)
        password = graphene.String(required=True)

    user = graphene.Field(UserType)
    message = graphene.String()

    def mutate(self, info, email, password):
        if User.objects.filter(email=email).exists():
            raise Exception("Email already registered")

        user = User.objects.create_user(
            email=email,
            password=password
        )

        return Signup(user=user, message="User created successfully")


# -------------------------
# Login Mutation
# -------------------------

class Login(graphene.Mutation):
    class Arguments:
        email = graphene.String(required=True)
        password = graphene.String(required=True)

    access_token = graphene.String()
    refresh_token = graphene.String()
    user = graphene.Field(UserType)

    def mutate(self, info, email, password):
        user = authenticate(email=email, password=password)

        if user is None:
            raise Exception("Invalid credentials")

        refresh = RefreshToken.for_user(user)

        return Login(
            access_token=str(refresh.access_token),
            refresh_token=str(refresh),
            user=user
        )


# -------------------------
# Query
# -------------------------

class Query(graphene.ObjectType):
    me = graphene.Field(UserType)

    def resolve_me(self, info):
        user = info.context.user
        if user.is_anonymous:
            raise Exception("Authentication required")
        return user


# -------------------------
# Mutation
# -------------------------

class Mutation(graphene.ObjectType):
    signup = Signup.Field()
    token_auth = graphql_jwt.ObtainJSONWebToken.Field()
    verify_token = graphql_jwt.Verify.Field()
    refresh_token = graphql_jwt.Refresh.Field()
    
