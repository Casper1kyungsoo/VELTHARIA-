# Veltharia Website

Starter scaffold for a multi-page fantasy-world website with a bilingual (FA/EN) interface and a private Supabase-backed admin area.

## Setup
1. Create a Supabase project.
2. Copy the Project URL and anon/public key into `src/config.js`.
3. Run `supabase/schema.sql` in the Supabase SQL Editor.
4. Create the first user in Supabase Auth.
5. Copy that user's UUID and run the owner bootstrap INSERT at the bottom of the SQL file.
6. Never put the Supabase `service_role` key in browser code.

## Run locally
Use VS Code with Live Server or another local static web server.

## Deploy
Push the project to GitHub and import the repository into Vercel.

## Important security notes
- RLS is enabled for the core tables and storage bucket.
- Owner/admin roles are stored in the database, not trusted from browser state.
- The initial owner must be bootstrapped manually.
- Adding admins should be implemented through a trusted server-side Supabase Edge Function. Do not expose service-role credentials.
- This is a starter version: full content CRUD, admin invitation workflow, profile management, persistent theme editor, preview/publish workflow and audit logging remain planned modules.
