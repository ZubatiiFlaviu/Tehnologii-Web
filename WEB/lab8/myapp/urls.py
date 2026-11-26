from django.urls import path

from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("loading/", views.loadingscreen, name="loadingscreen"),
    path("login/", views.login, name="login"),
    path("home/", views.home, name="home"),
    path("register/", views.register, name="register"),
    path("universities/", views.universities, name="universities"),
    path("galerie/", views.galerie, name="galerie"),
    path("chatbot/", views.chatbot, name="chatbot"),
    path("library/", views.library, name="library"),
]
