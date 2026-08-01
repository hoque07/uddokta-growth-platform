insert into public.programs (id,slug,status,display_order) values
('00000000-0000-0000-0000-000000000001','accelerator','published',1),
('00000000-0000-0000-0000-000000000002','incubator','published',2)
on conflict do nothing;

insert into public.program_translations(program_id,locale,name,summary) values
('00000000-0000-0000-0000-000000000001','en','Accelerator','Scale with clarity, confidence and community.'),
('00000000-0000-0000-0000-000000000001','bn','অ্যাক্সিলারেটর','স্বচ্ছতা, আত্মবিশ্বাস ও কমিউনিটির সাথে ব্যবসা বাড়ান।'),
('00000000-0000-0000-0000-000000000002','en','Incubator','Give a promising idea its strongest first chapter.'),
('00000000-0000-0000-0000-000000000002','bn','ইনকিউবেটর','সম্ভাবনাময় আইডিয়াকে শক্তিশালী শুরু দিন।')
on conflict do nothing;

insert into public.cohorts(program_id,name,slug,status,application_opens_at,application_closes_at,starts_at,ends_at)
values('00000000-0000-0000-0000-000000000001','Cohort 06','accelerator-cohort-06','open','2026-08-01T00:00:00Z','2026-08-28T17:59:59Z','2026-10-12T00:00:00Z','2027-03-28T00:00:00Z')
on conflict do nothing;
