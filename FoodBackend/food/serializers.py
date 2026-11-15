from rest_framework import serializers
from .models import Food, Order, OrderItem


class FoodSerializer(serializers.ModelSerializer):
    class Meta:
        model = Food
        fields = "__all__"

    def get_image(self, obj):
        if obj.image:
            return f"http://127.0.0.1:8000{obj.image.url}"
        if obj.image_url:
            return obj.image_url
        return None 

class OrderItemSerializer(serializers.ModelSerializer):
    food = FoodSerializer(read_only=True)

    class Meta:
        model = OrderItem
        fields = ['id', 'food',  'quantity']

class OrderSerializer(serializers.ModelSerializer):
    items = serializers.SerializerMethodField()


    class Meta:
        model = Order
        fields = [
            "id", "name", "email", "phone",
            "address", "city", "postal",
            "payment", "status",
            "paystack_reference",   
            "items", "created_at",
        ]


        read_only_fields = ["user", "created_at","status"]

    def get_items(self, obj):
        items = obj.items.all() 
        return OrderItemSerializer(items, many=True).data

    

     