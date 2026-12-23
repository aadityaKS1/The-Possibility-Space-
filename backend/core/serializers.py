from rest_framework import serializers
from .models import Guest, Episode, Article, GuestApplication, CommunityMessage, ContactMessage

class GuestSerializer(serializers.ModelSerializer):
    class Meta: model = Guest; fields = "__all__"

class EpisodeSerializer(serializers.ModelSerializer):
    guest = GuestSerializer(read_only=True)
    guest_id = serializers.PrimaryKeyRelatedField(source="guest", queryset=Guest.objects.all(), write_only=True, required=False, allow_null=True)
    class Meta: model = Episode; fields = "__all__"

class ArticleSerializer(serializers.ModelSerializer):
    class Meta: model = Article; fields = "__all__"

class GuestApplicationSerializer(serializers.ModelSerializer):
    class Meta: model = GuestApplication; fields = "__all__"; read_only_fields = ("status", "created_at")

class CommunityMessageSerializer(serializers.ModelSerializer):
    class Meta: model = CommunityMessage; fields = "__all__"; read_only_fields = ("approved", "created_at")

class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta: model = ContactMessage; fields = "__all__"; read_only_fields = ("created_at",)
