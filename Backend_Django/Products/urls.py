from django.urls import path

from Products.views import ProductView, CategoryView, MyProductView, AddProductView

urlpatterns = [
    path("todos-productos/", ProductView.as_view()),
    path("mis-productos/", MyProductView.as_view()),
    path("categorias/", CategoryView.as_view()),
    path("crear-producto/", AddProductView.as_view())
]
