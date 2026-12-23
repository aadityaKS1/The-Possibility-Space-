from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import GuestViewSet, EpisodeViewSet, ArticleViewSet, GuestApplicationViewSet, CommunityMessageViewSet, ContactMessageViewSet, health

router = DefaultRouter()
router.register("guests", GuestViewSet)
router.register("episodes", EpisodeViewSet, basename="episode")
router.register("articles", ArticleViewSet)
router.register("applications", GuestApplicationViewSet)
router.register("community", CommunityMessageViewSet)
router.register("contact", ContactMessageViewSet)

urlpatterns = [path("health/", health), path("", include(router.urls))]
