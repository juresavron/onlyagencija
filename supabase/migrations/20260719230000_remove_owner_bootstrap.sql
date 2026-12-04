-- Remove the owner-bootstrap signup trigger. Admin roles are now granted
-- exclusively by inserting into public.user_roles directly (via the Supabase
-- dashboard/SQL) — no signup-time auto-grant of any kind.
drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user();
