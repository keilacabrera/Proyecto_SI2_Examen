from django.contrib import admin
from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import * 
from .views import UserViewset


router = DefaultRouter()
router.register('register', RegisterViewset, basename='register')
router.register('login', LoginViewset, basename='login')
router.register(r'users', UserViewset, basename='users')

urlpatterns = router.urls