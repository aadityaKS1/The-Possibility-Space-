from django.db import models
from django.utils import timezone

class Guest(models.Model):
    name = models.CharField(max_length=180)
    slug = models.SlugField(unique=True)
    role = models.CharField(max_length=180, blank=True)
    location = models.CharField(max_length=180, blank=True)
    country = models.CharField(max_length=100, blank=True)
    bio = models.TextField(blank=True)
    image_url = models.URLField(blank=True)
    website_url = models.URLField(blank=True)
    instagram_url = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self): return self.name

class Episode(models.Model):
    title = models.CharField(max_length=220)
    slug = models.SlugField(unique=True)
    summary = models.TextField(blank=True)
    description = models.TextField(blank=True)
    guest = models.ForeignKey(Guest, null=True, blank=True, on_delete=models.SET_NULL, related_name="episodes")
    category = models.CharField(max_length=100, default="Perspectives")
    tags = models.JSONField(default=list, blank=True)
    cover_url = models.URLField(blank=True)
    cover_image = models.ImageField(upload_to="episodes/", blank=True)
    youtube_url = models.URLField(blank=True)
    spotify_url = models.URLField(blank=True)
    apple_url = models.URLField(blank=True)
    audio_url = models.URLField(blank=True)
    transcript = models.TextField(blank=True)
    chapters = models.JSONField(default=list, blank=True)
    published = models.BooleanField(default=False)
    published_at = models.DateTimeField(null=True, blank=True)
    views = models.PositiveBigIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self): return self.title

class Article(models.Model):
    title = models.CharField(max_length=220)
    slug = models.SlugField(unique=True)
    excerpt = models.TextField(blank=True)
    body = models.TextField(blank=True)
    cover_url = models.URLField(blank=True)
    author = models.CharField(max_length=180, blank=True)
    published = models.BooleanField(default=False)
    published_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self): return self.title

class GuestApplication(models.Model):
    STATUS_CHOICES = [("new","New"),("reviewing","Reviewing"),("accepted","Accepted"),("declined","Declined")]
    name = models.CharField(max_length=180)
    email = models.EmailField()
    location = models.CharField(max_length=180, blank=True)
    profession = models.CharField(max_length=180, blank=True)
    story = models.TextField()
    links = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="new")
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self): return f"{self.name} ({self.status})"

class CommunityMessage(models.Model):
    name = models.CharField(max_length=120)
    location = models.CharField(max_length=180, blank=True)
    message = models.TextField()
    episode = models.ForeignKey(Episode, null=True, blank=True, on_delete=models.SET_NULL)
    approved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self): return self.name

class ContactMessage(models.Model):
    name = models.CharField(max_length=180)
    email = models.EmailField()
    subject = models.CharField(max_length=220, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self): return f"{self.subject or 'Contact'}: {self.name}"
