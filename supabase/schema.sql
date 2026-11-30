-- Mate cu prof. Brim: conturi, aprobare, teste cu poze.
-- Se rulează o singură dată în Supabase: SQL Editor → New query → lipește tot → Run.
-- Poate fi rulat din nou fără probleme (este idempotent).

-- Contul profesoarei: numele de utilizator brim.alexandra (se face din formularul „Cere acces”).
-- Numele de utilizator fără „@” devin automat <nume>@ojica46-lgtm.github.io (adresă internă, nu se trimit emailuri).
create or replace function public.teacher_email() returns text
language sql immutable as $$ select lower('brim.alexandra@ojica46-lgtm.github.io') $$;

create extension if not exists pgcrypto with schema extensions;

-- ───────────── Profiluri ─────────────
create table if not exists public.profiles (
  username text not null default '',
  id uuid primary key references auth.users on delete cascade,
  full_name text not null,
  school_class text not null default '',
  role text not null default 'student' check (role in ('student', 'teacher')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);
alter table public.profiles add column if not exists username text not null default '';
alter table public.profiles enable row level security;

create or replace function public.is_teacher() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'teacher' and status = 'approved')
$$;

create or replace function public.is_approved() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and status = 'approved')
$$;

-- Profilul se creează automat la înregistrare, din datele trimise de formular.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare t boolean := lower(new.email) = public.teacher_email()
  and not exists (select 1 from profiles where role = 'teacher');
begin
  insert into profiles (id, username, full_name, school_class, role, status)
  values (
    new.id,
    split_part(lower(new.email), '@', 1),
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1)),
    coalesce(trim(new.raw_user_meta_data ->> 'school_class'), ''),
    case when t then 'teacher' else 'student' end,
    case when t then 'approved' else 'pending' end
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Conturi create înainte de rularea scriptului: le facem profilul acum.
insert into public.profiles (id, username, full_name, role, status)
select u.id, split_part(lower(u.email), '@', 1),
       coalesce(nullif(trim(u.raw_user_meta_data ->> 'full_name'), ''), split_part(u.email, '@', 1)),
       'student', 'pending'
from auth.users u
where not exists (select 1 from public.profiles p where p.id = u.id);

update public.profiles p set username = split_part(lower(u.email), '@', 1)
from auth.users u where u.id = p.id and p.username = '';

-- Dacă profesoara și-a făcut deja contul înainte de rularea scriptului:
update public.profiles p set role = 'teacher', status = 'approved'
from auth.users u where u.id = p.id and lower(u.email) = public.teacher_email();

drop policy if exists "profil propriu sau profesoara" on public.profiles;
create policy "profil propriu sau profesoara" on public.profiles
  for select using (id = auth.uid() or public.is_teacher());

drop policy if exists "doar profesoara modifica" on public.profiles;
create policy "doar profesoara modifica" on public.profiles
  for update using (public.is_teacher()) with check (public.is_teacher());

-- ───────────── Teste ─────────────
create table if not exists public.tests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  code text not null,
  spec jsonb not null,
  title text not null,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  photos text[] not null default '{}',
  grade text,
  feedback text,
  reviewed_at timestamptz
);
alter table public.tests enable row level security;

-- Un singur test deschis pe elev: dacă iese din pagină, îl regăsește pe același.
create unique index if not exists tests_one_active on public.tests (student_id) where finished_at is null;
create index if not exists tests_finished on public.tests (finished_at desc);

drop policy if exists "testele proprii sau profesoara" on public.tests;
create policy "testele proprii sau profesoara" on public.tests
  for select using (student_id = auth.uid() or public.is_teacher());

drop policy if exists "elevul aprobat incepe un test" on public.tests;
create policy "elevul aprobat incepe un test" on public.tests
  for insert with check (
    student_id = auth.uid() and public.is_approved()
    and finished_at is null and grade is null and feedback is null and reviewed_at is null
    and photos = '{}'
  );

-- Elevul nu modifică direct testul (finalizarea trece prin finish_test), profesoara da (notă, observații).
drop policy if exists "profesoara noteaza" on public.tests;
create policy "profesoara noteaza" on public.tests
  for update using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists "profesoara sterge" on public.tests;
create policy "profesoara sterge" on public.tests
  for delete using (public.is_teacher());

-- ───────────── Poze (stocare privată) ─────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('foi', 'foi', false, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = false, file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

-- Pozele unui test stau în foi/<id elev>/<id test>/...
create or replace function public.can_upload_photo(object_name text) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare
  parts text[] := string_to_array(object_name, '/');
  n int;
begin
  if array_length(parts, 1) <> 3 or parts[1] <> auth.uid()::text or not public.is_approved() then
    return false;
  end if;
  if not exists (select 1 from tests where id::text = parts[2] and student_id = auth.uid() and finished_at is null) then
    return false;
  end if;
  select count(*) into n from storage.objects
   where bucket_id = 'foi' and name like parts[1] || '/' || parts[2] || '/%';
  return n < 3;
end $$;

create or replace function public.photo_in_open_test(object_name text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from tests
     where id::text = split_part(object_name, '/', 2)
       and student_id = auth.uid() and finished_at is null
       and split_part(object_name, '/', 1) = auth.uid()::text
  )
$$;

drop policy if exists "foi: elevul incarca" on storage.objects;
create policy "foi: elevul incarca" on storage.objects
  for insert to authenticated with check (bucket_id = 'foi' and public.can_upload_photo(name));

drop policy if exists "foi: vede elevul sau profesoara" on storage.objects;
create policy "foi: vede elevul sau profesoara" on storage.objects
  for select to authenticated using (
    bucket_id = 'foi' and (split_part(name, '/', 1) = auth.uid()::text or public.is_teacher())
  );

drop policy if exists "foi: sterge cat testul e deschis" on storage.objects;
create policy "foi: sterge cat testul e deschis" on storage.objects
  for delete to authenticated using (
    bucket_id = 'foi' and (public.photo_in_open_test(name) or public.is_teacher())
  );

-- ───────────── Funcții apelate din site ─────────────
-- Elevul finalizează testul, cu pozele încărcate (1–3), aflate în folderul testului.
create or replace function public.finish_test(p_test uuid, p_photos text[]) returns void
language plpgsql security definer set search_path = public as $$
declare
  prefix text := auth.uid()::text || '/' || p_test::text || '/';
  pic text;
begin
  if coalesce(array_length(p_photos, 1), 0) < 1 then
    raise exception 'Încarcă cel puțin o poză cu foaia înainte de finalizare.';
  end if;
  if array_length(p_photos, 1) > 3 then
    raise exception 'Poți trimite cel mult 3 poze.';
  end if;
  foreach pic in array p_photos loop
    if left(pic, length(prefix)) <> prefix then
      raise exception 'Poză invalidă.';
    end if;
  end loop;
  update tests set finished_at = now(), photos = p_photos
   where id = p_test and student_id = auth.uid() and finished_at is null;
  if not found then
    raise exception 'Testul nu mai este deschis.';
  end if;
end $$;

-- Profesoara pune o parolă nouă unui elev care și-a uitat-o.
create or replace function public.teacher_set_password(p_student uuid, p_password text) returns void
language plpgsql security definer set search_path = public, extensions, auth as $$
begin
  if not public.is_teacher() then
    raise exception 'Doar profesoara poate schimba parole.';
  end if;
  if length(p_password) < 6 then
    raise exception 'Parola trebuie să aibă cel puțin 6 caractere.';
  end if;
  if not exists (select 1 from public.profiles where id = p_student and role = 'student') then
    raise exception 'Elevul nu există.';
  end if;
  update auth.users set encrypted_password = extensions.crypt(p_password, extensions.gen_salt('bf')), updated_at = now()
   where id = p_student;
end $$;

drop function if exists public.finish_test(uuid);
revoke all on function public.finish_test(uuid, text[]) from public, anon;
grant execute on function public.finish_test(uuid, text[]) to authenticated;
revoke all on function public.teacher_set_password(uuid, text) from public, anon;
grant execute on function public.teacher_set_password(uuid, text) to authenticated;

-- ───────────── Permisiuni explicite ─────────────
-- Proiectele Supabase noi nu mai dau automat acces la tabelele noi. Regulile de mai sus (RLS) decid ce vede fiecare.
grant usage on schema public to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.tests to authenticated;
grant execute on function public.is_teacher(), public.is_approved(), public.can_upload_photo(text), public.photo_in_open_test(text) to authenticated;
