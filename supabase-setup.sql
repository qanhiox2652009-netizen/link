-- Chạy toàn bộ SQL này trong Supabase > SQL Editor.
create table if not exists public.ihax_profile (
  id bigint primary key check (id = 1),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.ihax_profile enable row level security;

-- Khách truy cập chỉ được đọc hồ sơ công khai.
drop policy if exists "Public can read IHAX profile" on public.ihax_profile;
create policy "Public can read IHAX profile"
on public.ihax_profile for select using (true);

-- Chỉ tài khoản đã đăng nhập mới được cập nhật hồ sơ.
drop policy if exists "Authenticated can edit IHAX profile" on public.ihax_profile;
create policy "Authenticated can edit IHAX profile"
on public.ihax_profile for all to authenticated
using (true) with check (true);

insert into public.ihax_profile (id, content)
values (1, '{"displayName":"IHAX","handle":"@ihax","bio":"Welcome to my little world.\nGaming • Music • Creativity","gameStatus":"Playing Free Fire","font":"Be Vietnam Pro"}'::jsonb)
on conflict (id) do nothing;

-- Tạo bucket public để website hiển thị ảnh/nhạc đã upload.
insert into storage.buckets (id, name, public)
values ('ihax-media', 'ihax-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view IHAX media" on storage.objects;
create policy "Public can view IHAX media"
on storage.objects for select using (bucket_id = 'ihax-media');

drop policy if exists "Authenticated can upload IHAX media" on storage.objects;
create policy "Authenticated can upload IHAX media"
on storage.objects for insert to authenticated
with check (bucket_id = 'ihax-media');

drop policy if exists "Authenticated can update IHAX media" on storage.objects;
create policy "Authenticated can update IHAX media"
on storage.objects for update to authenticated
using (bucket_id = 'ihax-media') with check (bucket_id = 'ihax-media');
