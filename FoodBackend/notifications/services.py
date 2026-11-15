from firebase_admin.messaging import Message, Notification
from fcm_django.models import FCMDevice
import logging

logger = logging.getLogger(__name__)

def notify_user(user, title, body):
    device = FCMDevice.objects.filter(user=user).first()
    if not device:
        return
    try:
        device.send_message(Message(notification=Notification(title=title, body=body)))
    except Exception as e:
        logger.error(f"FCM send failed for {user}: {e}")
