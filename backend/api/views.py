from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework import generics
from .serializers import UserSerializer, ProductSerializer, CustomerInfoSerializer, CartSerializer, OrderSerializer
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Products, CustomerInfo, Cart, Order

# Create your views here.
class CreateUserView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]
    
class CreateProductView(generics.ListCreateAPIView):
    queryset = Products.objects.all()
    permission_classes = [AllowAny]
    serializer_class = ProductSerializer
    
class CreateCustomerView(generics.ListCreateAPIView):
    queryset = CustomerInfo.objects.all()
    permission_classes = [IsAuthenticated]
    serializer_class = CustomerInfoSerializer
    
    def perform_create(self, serializer):
        if serializer.is_valid():
            serializer.save(user = self.request.user)
        else:
            print(serializer.errors)
    
    
class CreateCartView(generics.ListCreateAPIView):
    serializer_class = CartSerializer
    permission_classes = [AllowAny]
    queryset = Cart.objects.all()
    
    # def get_queryset(self):
    #     user = self.request.user
    #     return Cart.objects.filter(user = user)
    
    # def perform_create(self, serializer):
    #     pass
    
class CreateOrderView(generics.ListCreateAPIView):
    serializer_class = OrderSerializer
    queryset = Order.objects.all()