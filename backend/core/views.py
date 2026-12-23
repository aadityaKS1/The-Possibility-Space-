from django.db.models import F
from django.shortcuts import get_object_or_404
from rest_framework import viewsets, generics, permissions, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from .models import Guest, Episode, Article, GuestApplication, CommunityMessage, ContactMessage
from .serializers import GuestSerializer, EpisodeSerializer, ArticleSerializer, GuestApplicationSerializer, CommunityMessageSerializer, ContactMessageSerializer

class ReadOnlyOrAdmin(viewsets.ModelViewSet):
    def get_permissions(self):
        if self.action in ("list", "retrieve", "view"):
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]

class GuestViewSet(ReadOnlyOrAdmin):
    queryset = Guest.objects.all().order_by("-created_at")
    serializer_class = GuestSerializer

class EpisodeViewSet(ReadOnlyOrAdmin):
    serializer_class = EpisodeSerializer
    def get_queryset(self):
        qs = Episode.objects.select_related("guest").order_by("-published_at", "-created_at")
        if not self.request.user.is_staff:
            qs = qs.filter(published=True)
        return qs
    @action(detail=True, methods=["post"], permission_classes=[permissions.AllowAny])
    def view(self, request, pk=None):
        episode = get_object_or_404(Episode, pk=pk, published=True)
        Episode.objects.filter(pk=episode.pk).update(views=F("views") + 1)
        return Response({"views": episode.views + 1})

class ArticleViewSet(ReadOnlyOrAdmin):
    queryset = Article.objects.all().order_by("-published_at", "-created_at")
    serializer_class = ArticleSerializer
    def get_queryset(self):
        qs = super().get_queryset()
        return qs if self.request.user.is_staff else qs.filter(published=True)

class GuestApplicationViewSet(viewsets.ModelViewSet):
    queryset = GuestApplication.objects.all().order_by("-created_at")
    serializer_class = GuestApplicationSerializer
    def perform_create(self, serializer): serializer.save(status="new")
    def get_permissions(self):
        return [permissions.AllowAny()] if self.action == "create" else [permissions.IsAdminUser()]

class CommunityMessageViewSet(viewsets.ModelViewSet):
    queryset = CommunityMessage.objects.all().order_by("-created_at")
    serializer_class = CommunityMessageSerializer
    def perform_create(self, serializer): serializer.save(approved=False)
    def get_queryset(self):
        qs = super().get_queryset()
        return qs if self.request.user.is_staff else qs.filter(approved=True)
    def get_permissions(self):
        return [permissions.AllowAny()] if self.action == "create" else [permissions.IsAdminUser()]

class ContactMessageViewSet(viewsets.ModelViewSet):
    queryset = ContactMessage.objects.all().order_by("-created_at")
    serializer_class = ContactMessageSerializer
    def get_permissions(self):
        return [permissions.AllowAny()] if self.action == "create" else [permissions.IsAdminUser()]

@api_view(["GET"])
@permission_classes([permissions.AllowAny])
def health(request):
    return Response({"status": "ok", "service": "The Possibility Space API"})
