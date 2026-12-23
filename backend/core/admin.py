from django.contrib import admin
from .models import Guest, Episode, Article, GuestApplication, CommunityMessage, ContactMessage

@admin.register(Guest)
class GuestAdmin(admin.ModelAdmin):
    list_display = ("name", "role", "country", "created_at")
    search_fields = ("name", "role", "country")

@admin.register(Episode)
class EpisodeAdmin(admin.ModelAdmin):
    list_display = ("title", "guest", "category", "published", "views", "published_at")
    list_filter = ("published", "category")
    search_fields = ("title", "summary", "transcript")
    prepopulated_fields = {"slug": ("title",)}

@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ("title", "author", "published", "published_at")
    list_filter = ("published",)
    search_fields = ("title", "excerpt", "body")
    prepopulated_fields = {"slug": ("title",)}

@admin.register(GuestApplication)
class GuestApplicationAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "profession", "status", "created_at")
    list_filter = ("status",)
    search_fields = ("name", "email", "story")

@admin.register(CommunityMessage)
class CommunityMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "location", "approved", "created_at")
    list_filter = ("approved",)

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "subject", "created_at")
    search_fields = ("name", "email", "subject", "message")
