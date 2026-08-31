from django.contrib.auth.models import User
from rest_framework import serializers
from .models import CustomerInfo, Products, Cart, Order
from django.contrib.auth.password_validation import validate_password

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "password", "email"]
        extra_kwargs = {"password": {"write_only": True}}
        
    def validate_password(self, value):
        validate_password(value)  # Using Django's password validation system
        return value
        
    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user
    
class CustomerInfoSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = CustomerInfo
        fields = ["id","address", "phone", "user"]

        
class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Products
        fields = ["id", "product", "price", "description", "image"]
        
class CartSerializer(serializers.ModelSerializer):
    product = serializers.PrimaryKeyRelatedField(queryset=Products.objects.all())
    
    class Meta:
        model = Cart
        fields = ["id", "product", "quantity", "user"]

        
class OrderSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    product = ProductSerializer()
    
    class Meta:
        model = Order
        fields = ["id", "user", "product", "quantity", "total_price"]
        
    def create(self, validated_data):
        product = validated_data.get('product')
        quantity = validated_data.get('quantity')
        total_price = product.price * quantity
        validated_data['total_price'] = total_price
        return super().create(validated_data)
