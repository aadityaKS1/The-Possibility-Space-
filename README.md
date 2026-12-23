# The Possibility Space

An independent English-language podcast and editorial platform for people, stories and perspectives.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```

Configure the Supabase URL and anon key in `.env.local`, then run the database setup in [supabase/schema.sql](supabase/schema.sql).

## Platform setup and feature guide
See [README_PLATFORM.md](README_PLATFORM.md) for the full feature list, Supabase setup, admin access, storage configuration and security notes.

Built with React, Vite, Motion, Lucide and Supabase.
