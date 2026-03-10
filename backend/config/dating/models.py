from django.db import models
from django.contrib.auth.models import User


# Create your models here.

class Profile(models.Model):
    owner = models.ForeignKey(User, on_delete=models.CASCADE, blank=False)
    picture = models.CharField(max_length=50)

    matches = models.ManyToManyField(User, related_name="matches", blank = True)
    passes = models.ManyToManyField(User, related_name="passes", blank = True)