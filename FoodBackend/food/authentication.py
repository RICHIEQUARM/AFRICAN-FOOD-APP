import firebase_admin
from firebase_admin import auth, credentials
from django.contrib.auth import get_user_model;
from rest_framework import authentication, exceptions
import os

User = get_user_model()
# Initialize Firebase Admin SDK
# Ensure you have your service account JSON file!
if not firebase_admin._apps:
    # Replace 'path/to/serviceAccount.json' with your actual file path
    # Example: os.path.join(os.path.dirname(__file__), 'firebase_config.json')
    creds = credentials.Certificate(
        os.path.join(os.path.dirname(os.path.dirname(__file__)), "firebase-api.json") 
    )
    firebase_admin.initialize_app(creds)

class FirebaseAuthentication(authentication.BaseAuthentication):
    def authenticate(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION')
        if not auth_header or not auth_header.startswith('Bearer '):
            return None

        id_token = auth_header.split(' ')[1].strip()
        try:
            # Verify the token with Firebase
            decoded_token = auth.verify_id_token(id_token)
        except Exception as e:
            raise exceptions.AuthenticationFailed(f'Invalid Firebase Token: {str(e)}')

        # Get or create the user in your local Django database
        # Firebase 'uid' is unique, so we use it as the username
        
        uid = decoded_token.get('uid')
        email = decoded_token.get('email', '')
        name = decoded_token.get('name', '')

        if not email:
            raise exceptions.AuthenticationFailed('Getting email token error')

    #    mapping the user models to the rihts custom models
        try:
            user, created = User.objects.get_or_create (
            email = email,
            defaults = {
                'email': email,
                'name' : name,
                'is_active': True,
                }
            )

            #check to update email and see if its changed
            if not created and user.email != email:
                user.email = email
                user.save()
            
            print(f"firebase Auth: {email} ({'new' if created else 'existing'} user)") 

        except Exception as e:        
            raise exceptions.AuthenticationFailed(f'User creation failed: {str(e)}')
        print(f"AUTH RESULTS: user={user}, email={user.email}, is_staff={user.is_staff}")
        return (user, None)