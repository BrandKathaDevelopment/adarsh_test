-- ============================================================================
-- Brand Katha — make your owner + map employee logins (run this SECOND)
-- Run each block in: Supabase dashboard -> SQL Editor.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- STEP A — Create your first account
--   Easiest: Supabase dashboard -> Authentication -> Users -> "Add user"
--   Use your real email and a strong password. (Tick "Auto confirm" so you can
--   log in immediately.) A profile row is created automatically by the trigger.
-- ----------------------------------------------------------------------------

-- ----------------------------------------------------------------------------
-- STEP B — Promote that account to OWNER (full access, never gated by approvals).
--   Replace the email with the one you just created.
-- ----------------------------------------------------------------------------
update public.profiles p
set is_owner = true, access = 'admin', name = 'Owner'
from auth.users u
where p.id = u.id and u.email = 'owner@brandkatha.in';

-- ----------------------------------------------------------------------------
-- STEP C — Add each employee's login and map it to the app.
--   The profile `name` MUST match the person's name in the app's Team list
--   exactly, so the app can attach their tasks / attendance / reports.
--   Seeded names you can use right away:
--     Nitin Srinivas (admin) · Rita Pawar (manager) · Kshitij Sanjay Bhilare
--     Shreya Gajanan Thakre · Sourabh Taikar · Khushi Mantri · Parth Patwardhan
--     Adarsh Manwade · Sumit Ubale · Saana Patil · Deepak
--
--   1) Create the user in Authentication -> Users -> Add user (email + password,
--      Auto confirm ON).
--   2) Then set their name / access / dept by running an update like this
--      (repeat per person, change the email + values):
-- ----------------------------------------------------------------------------
update public.profiles p
set name = 'Rita Pawar', access = 'manager', dept = 'Marketing'
from auth.users u
where p.id = u.id and u.email = 'rita@brandkatha.in';

-- access values: 'member' (employee) | 'manager' | 'admin'
-- dept values:   'Design' | 'Marketing' | 'Development' | 'Management'

-- ----------------------------------------------------------------------------
-- TIP — set name/access at invite time instead of updating afterwards:
--   When adding a user in the dashboard you can add "User metadata" JSON, e.g.
--     { "name": "Rita Pawar", "access": "manager", "dept": "Marketing" }
--   and the trigger will fill the profile for you (no STEP C update needed).
-- ----------------------------------------------------------------------------

-- ----------------------------------------------------------------------------
-- OPTIONAL — check everything looks right:
-- ----------------------------------------------------------------------------
-- select u.email, p.name, p.access, p.dept, p.is_owner
-- from public.profiles p join auth.users u on u.id = p.id
-- order by p.is_owner desc, p.name;

-- NOTE: You do NOT need to seed app_state. The app loads its built-in sample
-- agency data on first run and saves it to Supabase automatically. From then on
-- it reads/writes the live document. (To start empty instead, delete the sample
-- records inside the app once you're in.)
