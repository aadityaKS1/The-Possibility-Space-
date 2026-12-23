# The Possibility Space platform

## Included
- Responsive editorial podcast website
- Conversation library with keyword search, topic filters and sorting
- Episode detail views with video/audio platform links, chapters and transcript search
- Guest directory and guest profile views
- Editorial journal
- Guest application, community message wall and contact forms
- Quote card generator with downloadable SVG artwork
- Illustrative recording-location map, ready for real guest coordinates
- Supabase-backed content and submissions
- Private admin workspace with authentication and episode, guest, article, submission and community moderation tools

## Local setup
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local`
3. Create a Supabase project and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Run `supabase/schema.sql` in the Supabase SQL Editor.
5. Create your first user in Supabase Authentication, then run the profile promotion SQL at the bottom of the schema with your email.
6. Run `npm run dev`.

Without Supabase credentials, the website runs in preview mode with clearly marked sample episodes and guests. Public form submissions and admin functions require Supabase.

## Media
Upload images to the public `tps-media` storage bucket from the admin workspace. Store the resulting public URLs in episode and guest records.

## Security
Only the Supabase anon key belongs in frontend environment variables. Never put a service-role key in the browser. RLS policies protect editorial operations. Configure Supabase Auth email settings and add your production domain before launch.
