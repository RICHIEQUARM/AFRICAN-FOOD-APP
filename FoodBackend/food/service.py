import requests
from .models import Food


AFRECIPE_API = "https://afrecipeapi.onrender.com/api/recipe/"  # base URL

def get_african_recipes():
    try:
        response = requests.get(AFRECIPE_API)
        response.raise_for_status()
        data = response.json()

        for item in data:
            Food.objects.update_or_create(
                name=item.get("title"),  # adapt if AfRecipe returns "title" or "name"
                defaults={
                    "description": item.get("instructions", ""),
                    "category": item.get("category", "African Meal"),
                    "image_url": item.get("image", ""),
                    "price": 50.00,  # you assign a default price since API won’t give one
                    "is_available": True,
                }
            )
        return True
    except Exception as e:
        print(f"Error fetching AfRecipe API: {e}")
        return False
