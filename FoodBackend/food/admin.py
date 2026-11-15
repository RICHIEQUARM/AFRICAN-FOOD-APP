from django.contrib import admin
from .models import Food, Order, OrderItem
from django.utils.html import format_html
        

# ✅ Inline OrderItems inside Order detail page
class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0                          # no empty extra rows
    readonly_fields = ('food', 'quantity', 'item_total')
    
    def item_total(self, obj):
        return f"${obj.food.price * obj.quantity:.2f}"
    item_total.short_description = "Item Total"


@admin.register(Food)
class FoodAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'category', 'price', 'is_available', 'created_at')
    list_filter = ('category', 'is_available')
    search_fields = ('name', 'description')
    list_editable = ('price', 'is_available')   # ✅ edit price/availability inline
    ordering = ('-created_at',)


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        'id', 'name', 'email', 'phone',
        'city', 'payment', 'order_total', 'created_at',  'colored_status', 'status', 
    )
    list_filter = ('payment', 'city', 'created_at')
    search_fields = ('name', 'email', 'phone', 'address')
    list_editable = ('status',)
    readonly_fields = ('created_at', 'order_total')
    ordering = ('-created_at',)
    inlines = [OrderItemInline]
     


    def mark_preparing(modeladmin, request, queryset):
        queryset.update(colored_status="preparing")

    def mark_delivered(modeladmin, request, queryset):
        queryset.update(colored_status="delivered")

    def mark_cancelled(modeladmin, request, queryset):
        queryset.update(colored_status="cancelled")

   
    def colored_status(self, obj):
        colors = {
            "pending": "orange",
            "preparing": "blue",
            "delivered": "green",
            "cancelled": "red",
        }
        return format_html(
            '<span style="color: {};">{}</span>',
            colors.get(obj.status, "black"),
            obj.status
        )

    colored_status.short_description = "Status"   

    action = [mark_preparing, mark_delivered, mark_cancelled]
    
    # ✅ calculated total column
    def order_total(self, obj):
        total = sum(
            item.food.price * item.quantity
            for item in obj.items.all()
        )
        return f"${total:.2f}"
    order_total.short_description = "Order Total"

    # ✅ fieldsets organize the detail page into sections
    fieldsets = (
        ('Customer Info', {
            'fields': ('user', 'name', 'email', 'phone')
        }),
        ('Delivery Address', {
            'fields': ('address', 'city', 'postal')
        }),
        ('Payment', {
            'fields': ('payment', 'order_total', 'created_at')
        }),
    )


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ('id', 'order', 'food', 'quantity', 'item_total')
    search_fields = ('order__name', 'food__name')
    ordering = ('-order__created_at',)

    def item_total(self, obj):
        return f"${obj.food.price * obj.quantity:.2f}"
    item_total.short_description = "Item Total"


# ✅ Customize admin site header
admin.site.site_header = "FoodApp Admin Dashboard"
admin.site.site_title = "FoodApp Admin"
admin.site.index_title = "Welcome to FoodApp Management"