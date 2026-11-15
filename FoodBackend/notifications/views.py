from django.shortcuts import render
from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from fcm_django.models import FCMDevice

# Create your views here.
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def register_device(request):
    token = request.data.get("registration_id")
    FCMDevice.objects.update_or_create(
        registration_id=token,
        defaults={"user":request.user, "type":"web"}
    )
    return Response({"status": "registered"})