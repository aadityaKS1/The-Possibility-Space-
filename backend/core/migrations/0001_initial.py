# Generated initial schema for The Possibility Space.
from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):
    initial = True
    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Guest",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=180)),
                ("slug", models.SlugField(unique=True)),
                ("role", models.CharField(blank=True, max_length=180)),
                ("location", models.CharField(blank=True, max_length=180)),
                ("country", models.CharField(blank=True, max_length=100)),
                ("bio", models.TextField(blank=True)),
                ("image_url", models.URLField(blank=True)),
                ("website_url", models.URLField(blank=True)),
                ("instagram_url", models.URLField(blank=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
            ],
        ),
        migrations.CreateModel(
            name="Article",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=220)),
                ("slug", models.SlugField(unique=True)),
                ("excerpt", models.TextField(blank=True)),
                ("body", models.TextField(blank=True)),
                ("cover_url", models.URLField(blank=True)),
                ("author", models.CharField(blank=True, max_length=180)),
                ("published", models.BooleanField(default=False)),
                ("published_at", models.DateTimeField(blank=True, null=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
            ],
        ),
        migrations.CreateModel(
            name="Episode",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=220)),
                ("slug", models.SlugField(unique=True)),
                ("summary", models.TextField(blank=True)),
                ("description", models.TextField(blank=True)),
                ("category", models.CharField(default="Perspectives", max_length=100)),
                ("tags", models.JSONField(blank=True, default=list)),
                ("cover_url", models.URLField(blank=True)),
                ("cover_image", models.ImageField(blank=True, upload_to="episodes/")),
                ("youtube_url", models.URLField(blank=True)),
                ("spotify_url", models.URLField(blank=True)),
                ("apple_url", models.URLField(blank=True)),
                ("audio_url", models.URLField(blank=True)),
                ("transcript", models.TextField(blank=True)),
                ("chapters", models.JSONField(blank=True, default=list)),
                ("published", models.BooleanField(default=False)),
                ("published_at", models.DateTimeField(blank=True, null=True)),
                ("views", models.PositiveBigIntegerField(default=0)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("guest", models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.SET_NULL, related_name="episodes", to="core.guest")),
            ],
        ),
        migrations.CreateModel(
            name="GuestApplication",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=180)),
                ("email", models.EmailField(max_length=254)),
                ("location", models.CharField(blank=True, max_length=180)),
                ("profession", models.CharField(blank=True, max_length=180)),
                ("story", models.TextField()),
                ("links", models.TextField(blank=True)),
                ("status", models.CharField(choices=[("new", "New"), ("reviewing", "Reviewing"), ("accepted", "Accepted"), ("declined", "Declined")], default="new", max_length=20)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
            ],
        ),
        migrations.CreateModel(
            name="ContactMessage",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=180)),
                ("email", models.EmailField(max_length=254)),
                ("subject", models.CharField(blank=True, max_length=220)),
                ("message", models.TextField()),
                ("created_at", models.DateTimeField(auto_now_add=True)),
            ],
        ),
        migrations.CreateModel(
            name="CommunityMessage",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=120)),
                ("location", models.CharField(blank=True, max_length=180)),
                ("message", models.TextField()),
                ("approved", models.BooleanField(default=False)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("episode", models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.SET_NULL, to="core.episode")),
            ],
        ),
    ]
