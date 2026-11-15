from rest_framework import viewsets
from rest_framework import status 
from rest_framework.decorators import action
from .models import Food
import json
from .serializers import FoodSerializer
from rest_framework.response import Response
from rest_framework.decorators import api_view,permission_classes
from .service import get_african_recipes
from rest_framework.permissions import AllowAny, IsAuthenticated; 
from .serializers import OrderSerializer
from .models import Order, OrderItem
from core.models import Recipe
from recipe.serializers import RecipeSerializer
from .permissions import IsAdminUser
from django.conf import settings
from fcm_django.models import FCMDevice
from notifications.services import notify_user
from django.db.models import Count

class FoodViewSet(viewsets.ModelViewSet):
    queryset = Food.objects.all().order_by("-created_at")
    serializer_class = FoodSerializer
    permission_classes = [AllowAny]


class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]    

               
    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).order_by('-created_at')
        
    def partial_update(self, request, *args, **kwargs):
        order = self.get_object()
        new_status = request.data.get("status")
    
        if new_status not in dict(Order.STATUS_CHOICES):
            return Response (
                {"error": "Invalid status"},
                status = status.HTTP_400_BAD_REQUEST
            )    
    
        order.status = new_status
        order.save()

        notify_user(order.user, "Order Update", f"Your Order now is {new_status}")

        return Response(OrderSerializer(order).data)
        
    def create(self, request, *args, **kwargs):        
        print("full request data:", request.data)

        if isinstance(request.data, dict):
            data = request.data.copy()
            items_data = data.pop("items", [])
       
        else:
            data = request.data.dict()
            items_raw = data.pop("items", "[]")
            items_data = json.loads(items_raw) if isinstance(items_raw, str) else items_raw
                        
        print("Items Received:", items_data)
        print("Items Type:", type(items_data))

        if not items_data:
            return Response({"No item in Order"}, status=status.HTTP_400_BAD_REQUEST)
    
        serializer = self.get_serializer(data=data)
        serializer.is_valid(raise_exception=True)
        order = serializer.save(user=request.user)       

        print("Order Created:", order.id)
        
        for item in items_data:
            print("Item LOop:", item)
            OrderItem.objects.create (
                order=order,
                food_id=item["food"],
                quantity=item["quantity"],
                )

        total = OrderItem.objects.filter(order=order).count()    
        print("Total items saved", total)
                
            
        
        return Response(self.get_serializer(order).data, status=status.HTTP_201_CREATED) 

    @action(detail="True", methods=["patch"], url_path ='cancel') 
    def cancel(self, request, pk=None):
        order = self.get_object()


        if order.user != request.user:
            return Response(
                {"error" : "Can be cancelled by only user"},
                status = status.HTTP_400_BAD_REQUEST
            )

        if order.status !="pending":
            return Response(
                {"error": "Only pending Orders can be cancelled"},
                status= status.HTTP_400_BAD_REQUEST
            )

        order.status = "cancelled"
        order.save()

        return Response({"message": "Order cancelled"})    


@api_view(["GET"])
@permission_classes([IsAdminUser])
def admin_dashboard(request):
    from django.db.models import Sum, Count
    from datetime import datetime, timedelta

    today = datetime.now().date()
    last_30_days = today - timedelta(days=30)

    stats = {
        "total_orders": Order.objects.count(),
        "pending_orders": Order.objects.filter(status='pending').count(),
        "delivered_orders": Order.objects.filter(status='delivered').count(),
        "total_revenue": str(
            OrderItem.objects.aggregate(
                total=Sum(models.F('food__price') * models.F('quantity'))
            )['total'] or 0
        ),
        "total_customers": User.objects.count(),
        "total_foods": Food.objects.count(),
        "recent_orders": OrderSerializer(
            Order.objects.order_by('-created_at')[:5],
            many=True
        ).data,
    }
    return Response(stats)


def recipes_list(request):
    recipes = Recipe.objects.all()
    serializer = RecipeSerializer(recipes, many=True)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def initialize_payment(request):
    order_id = request.data.get('order_id')
    order = Order.objects.get(id=order_id, user=request.user)

    total = sum(
        item.food.price * item.quantity
        for item in order.items.all()
    )    

    url = "https://api.paystack.co/transaction/initialize"
    headers = {
        "Authorization": f"Bearer {settings.PAYSTACK_SECRET_KEY}",
        "Content-Type": "application/json",
    }

    payload = {
         "email": order.email,
         "amount": int(total * 100),
         "currency": "GHS",
         "callback_url" : "http://localhost:5173/payment/callback",
         "metadata" : {"order_id": order.id},
         
       }
    
    response = requests.post(url, json=payload, headers=headers)
    data = response.json()

    return Response(data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def verify_payment(request, reference):
    url = f"https:api.paystack.co/transaction/verify/{reference}"
    headers = {"Authorization": f"Bearer {settings.PAYSTACK_SECRET_KEY}"}

    response = requests.get(url, headers=headers)
    data = response.json()

    if data['data']['status'] == 'success':
        order_id =  data['data']['metadata']['order_id']
        order = Order.objects.get(id=order_id)
        order.status = 'confirmed'
        order.save()
    
    return Response(data)

@api_view(["GET"])
@permission_classes([IsAdminUser])   
def dashboard_summary(request):
    order_counts = Order.objects.values("status").annotate(count=Count("id"))
    status_map = {item["status"]: item["count"] for item in order_counts}
    print("USER:", request.user, "IS_STAFF:", getattr(request.user, "is_staff", "NO ATTR"))

    data = {
        "total_orders": Order.objects.count(),
        "pending_orders": status_map.get("pending", 0),
        "preparing_orders": status_map.get("preparing", 0),
        "delivered_orders": status_map.get("delivered", 0),
        "cancelled_orders": status_map.get("cancelled", 0),
        "total_foods": Food.objects.count(),
    }

    return Response(data)
