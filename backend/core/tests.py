from django.urls import reverse
from rest_framework.test import APITestCase

from .models import CommunityMessage, Episode, Guest, GuestApplication


class PublicApiTests(APITestCase):
    def setUp(self):
        self.guest = Guest.objects.create(
            name="Test Guest",
            slug="test-guest",
            role="Writer",
        )

    def test_public_episode_list_hides_unpublished_episodes(self):
        Episode.objects.create(
            title="Published episode",
            slug="published-episode",
            guest=self.guest,
            published=True,
        )
        Episode.objects.create(
            title="Draft episode",
            slug="draft-episode",
            guest=self.guest,
            published=False,
        )

        response = self.client.get(reverse("episode-list"))

        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["slug"], "published-episode")

    def test_episode_view_counter_is_public_and_increments(self):
        episode = Episode.objects.create(
            title="Public episode",
            slug="public-episode",
            guest=self.guest,
            published=True,
        )

        response = self.client.post(
            reverse("episode-view", args=[episode.pk])
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["views"], 1)
        episode.refresh_from_db()
        self.assertEqual(episode.views, 1)

    def test_public_guest_application_is_created_as_new(self):
        response = self.client.post(
            reverse("guestapplication-list"),
            {
                "name": "A Guest",
                "email": "guest@example.com",
                "story": "A story worth sharing.",
                "status": "accepted",
            },
            format="json",
        )

        self.assertEqual(response.status_code, 201)
        application = GuestApplication.objects.get()
        self.assertEqual(application.status, "new")

    def test_public_community_message_requires_moderation(self):
        response = self.client.post(
            reverse("communitymessage-list"),
            {
                "name": "Listener",
                "message": "I enjoyed this conversation.",
                "approved": True,
            },
            format="json",
        )

        self.assertEqual(response.status_code, 201)
        message = CommunityMessage.objects.get()
        self.assertFalse(message.approved)
