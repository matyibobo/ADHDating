# Create your views here.

from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework import generics
from .serializers import UserSerializer, ProfileSerializer
from rest_framework.permissions import AllowAny
from rest_framework.decorators import api_view
from django.http import JsonResponse

from .models import Profile

class RegisterUserView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

class GetProfiles(generics.ListAPIView):
    serializer_class = ProfileSerializer


    def get_queryset(self):
        userProfile = Profile.objects.all().get(owner = self.request.user)

        queryset = Profile.objects.all().exclude(owner = self.request.user)

        print(queryset.values())

        for i in userProfile.matches.all():
            queryset.all().filter(owner = i).delete()

        for i in userProfile.passes.all():
            queryset.all().filter(owner = i).delete()

        return queryset

class CreateProfile(generics.ListCreateAPIView):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer

@api_view(['POST'])
def matchProfile(req):
    profile = Profile.objects.all().get(owner = req.user)

    profile.matches.add(Profile.objects.all().get(owner = req.data.get('id')))

    return JsonResponse({'result': "added match"}, status=200)

@api_view(['POST'])
def passProfile(req):
    profile = Profile.objects.all().get(owner = req.user)

    profile.passes.add(Profile.objects.all().get(owner = req.data.get('id')))

    return JsonResponse({'result': "added pass"}, status=200)