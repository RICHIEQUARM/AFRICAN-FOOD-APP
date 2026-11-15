from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

class Food(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)
    category = models.CharField(max_length=100, blank=True, null=True)  # e.g. Rice, Soups, Drinks
    image_url = models.URLField(blank=True, null=True)
    image = models.ImageField(upload_to="foods/", null=True, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

class Order(models.Model):
    
    user = models.ForeignKey(
    User, 
    blank=True, null=True,
    on_delete =models.CASCADE,
    related_name = "orders"
    ) 

    paystack_reference = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    STATUS_CHOICES = [
        ("pending",   "Pending"),
        ("preparing", "Preparing"),
        ("delivered", "Delivered"),
        ("cancelled", "Cancelled"),
    ]

    PAYMENT_CHOICES = [
     ("cash", "Cash on Delivery"),
     ("card", "Card"),
     ("momo", "Mobile Money"),
     
        ]
    

    name = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=20)

    address = models.CharField(max_length=255)
    city = models.CharField(max_length=100)
    postal = models.CharField(max_length=20)

    payment = models.CharField(max_length=10, choices=PAYMENT_CHOICES)
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="pending"
    )
    created_at = models.DateTimeField(auto_now_add=True)


    def __str__(self):
         return self.name

class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
    food = models.ForeignKey(Food, on_delete=models.CASCADE)
    quantity = models.IntegerField()