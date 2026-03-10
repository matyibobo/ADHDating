from django.urls import path
from .views import GetProfiles, CreateProfile, matchProfile, passProfile

urlpatterns = [
    path('getProfiles/', GetProfiles.as_view(), name='getProfiles'),
    path('createProfile/', CreateProfile.as_view(), name='CreateProfile'),
    path('match/', matchProfile, name='match'),
    path('pass/', passProfile, name='pass'),
]