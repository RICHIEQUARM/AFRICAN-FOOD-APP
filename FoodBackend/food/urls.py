from rest_framework.routers import DefaultRouter
from .views import FoodViewSet
from django.urls import path, include
from .views import recipes_list
from .views import OrderViewSet
from .views import dashboard_summary


router = DefaultRouter()
router.register(r'foods', FoodViewSet, basename='food')
router.register(r'orders', OrderViewSet, basename= 'order')


urlpatterns = [
    path("recipe/", recipes_list, name="recipe"),
    path("dashboard/",dashboard_summary, name="dashboard-summary"),
    path("", include(router.urls)),
]


