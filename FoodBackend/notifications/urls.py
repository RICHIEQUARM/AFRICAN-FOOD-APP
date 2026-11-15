from django.urls import path
from .views import register_device

urlpatterns = [
    path("register-device/", register_device, name="register-device"),
]