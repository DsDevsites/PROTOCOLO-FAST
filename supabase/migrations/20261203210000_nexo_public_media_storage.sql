-- Public media bucket for non-sensitive NEXO brand assets (e.g. homepage helmet video).
-- Sensitive SST documents must use a separate private bucket with user-scoped RLS.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'nexo-public-media',
  'nexo-public-media',
  true,
  20971520,
  array['video/mp4','image/jpeg','image/png','image/webp']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;
