-- ============================================================================
-- Migration 0002: seed content migrated 1:1 from the legacy HTML site.
-- Safe to re-run (uses on conflict / where-not-exists guards).
-- ============================================================================

-- ---- Site settings: hero, mission, about, contact, social -----------------
insert into public.site_settings (key, value) values
('hero', jsonb_build_object(
  'badge', 'Welcome to Shehjaar Homes',
  'title', 'A loving home for our senior citizens',
  'subtitle', 'Join us in our mission to provide care, support, and a loving home for senior citizens across India.',
  'primary_cta_label', 'Get Involved',
  'primary_cta_href', '/volunteer',
  'secondary_cta_label', 'Learn More',
  'secondary_cta_href', '/about',
  'images', jsonb_build_array('/images/center-1.png', '/images/center-2.png')
)),
('mission', jsonb_build_object(
  'statement', 'Shehjaar Homes operates with the single-minded focus of empowering the elderly in India — through best practices, modern technology and timeless values.',
  'help_heading', 'We are here to help elderly in need',
  'help_body', 'Shehjaar Homes for Senior Citizens is a Section 8 "Not-for-Profit" Company since Jan 2005, presently registered in Haridwar, Uttarakhand, with four Senior Centres operating in Haridwar, Pune, Bhubaneshwar and Faridabad.'
)),
('about', jsonb_build_object(
  'description', 'Shehjaar Homes for Senior Citizens is a Section 8 "Not-for-Profit" Company, registered in Pune in January 2005 under the Companies Act. It operates with the single-minded focus of empowering the elderly in India, working for the care and welfare of senior citizens across the country. "Shehjaar" (Sheetal Chhaya) signifies the cool shade under a big tree. The Company is run by a professional Board of Directors and has been granted income-tax exemption under Section 80G.',
  'vision', 'A society where every senior citizen lives with dignity, purpose and joy — supported by community, free from isolation, and with easy access to the care they need.',
  'mission', 'To be involved in all initiatives leading to improvement of quality of life of senior citizens through awareness generation and an enabled society — leading to protective and productive lives with easy access to opportunities and required support services.',
  'values', jsonb_build_array(
    jsonb_build_object('title','Compassion','body','We treat every elder with warmth, patience and respect.'),
    jsonb_build_object('title','Dignity','body','We protect the dignity and independence of every member.'),
    jsonb_build_object('title','Community','body','We bring the elderly together so no one ages alone.'),
    jsonb_build_object('title','Integrity','body','A professional board and Section 80G transparency.')
  )
)),
('contact', jsonb_build_object(
  'org_name', 'Shehjaar Homes for Senior Citizens',
  'address', 'A-55 Shivalik Nagar, Haridwar 249403, Uttarakhand',
  'email', 'shehjaarhomes@gmail.com',
  'email_secondary', '',
  'phone', '+91 97600 02072',
  'phone_secondary', '+91 97590 08400'
)),
('social', jsonb_build_object(
  'facebook', 'https://www.facebook.com/uttranpyaarisi/',
  'twitter', '',
  'instagram', 'https://www.instagram.com/invites/contact/?i=5yh4rzwd49r9&utm_content=gfw0lwm',
  'linkedin', '',
  'youtube', 'https://www.youtube.com/channel/UCEVWWWt2dvc8mJL4jtO06Ag'
)),
('leadership', jsonb_build_object(
  'patron', 'Dr. N L Zutshi',
  'directors', jsonb_build_array('Dr. A P Das','Mr. M K Raina','Mr. Sarvesh Gupta','Mr. Suresh Palgay','Mrs. Vishakha Bhatt')
))
on conflict (key) do nothing;

-- ---- Programs (migrated from programs.html) -------------------------------
insert into public.programs (title, slug, summary, description, icon, sort_order, status, published_at)
select * from (values
  ('Healthcare Access','healthcare-access','Essential medical care, medicines and health education for our members.','Delivering essential medical care, medicines, and health education to the elderly we serve.','heart-pulse',1,'published'::public.content_status, now()),
  ('Nutritious Meals','nutritious-meals','Healthy, delicious meals every day.','Providing healthy and delicious meals for all our members every day.','utensils',2,'published'::public.content_status, now()),
  ('Recreational Activities','recreational-activities','Engaging activities for active, happy ageing.','Computer Awareness, "Kuchh Bhi Boliye", music, Geeta classes and festival celebrations keep members active and happy.','gamepad-2',3,'published'::public.content_status, now()),
  ('Companionship','companionship','Regular social interaction so no one is lonely.','Ensuring our members never feel lonely with regular social interaction and care.','users',4,'published'::public.content_status, now())
) as v(title,slug,summary,description,icon,sort_order,status,published_at)
where not exists (select 1 from public.programs p where p.slug = v.slug);

-- ---- Gallery album + the two real photos ----------------------------------
insert into public.gallery_albums (title, slug, description, cover_url, status)
select 'Our Centres', 'our-centres', 'Moments from our senior centres across India.', '/images/center-1.png', 'published'
where not exists (select 1 from public.gallery_albums where slug = 'our-centres');

insert into public.gallery_images (album_id, image_url, caption, alt_text, sort_order)
select a.id, v.image_url, v.caption, v.alt_text, v.sort_order
from public.gallery_albums a
cross join (values
  ('/images/center-1.png','A home for senior citizens','Shehjaar Homes centre',1),
  ('/images/center-2.png','National Conference at Haridwar','Shehjaar Homes event',2)
) as v(image_url,caption,alt_text,sort_order)
where a.slug = 'our-centres'
  and not exists (select 1 from public.gallery_images gi where gi.image_url = v.image_url);

-- ---- Volunteer opportunities (migrated from contact.html "Get Involved") --
insert into public.volunteer_opportunities (title, slug, description, commitment, sort_order, status)
select * from (values
  ('Volunteer with us','volunteer-with-us','Join our team and make an impact directly with the elderly at our centres.','Flexible',1,'published'::public.content_status),
  ('Partner with us','partner-with-us','Collaborate with Shehjaar Homes for greater social impact.','Ongoing',2,'published'::public.content_status)
) as v(title,slug,description,commitment,sort_order,status)
where not exists (select 1 from public.volunteer_opportunities o where o.slug = v.slug);

-- ---- A welcome news article + sample newsletter so pages aren't empty -----
insert into public.news_articles (title, slug, excerpt, body, status, published_at)
select 'Shehjaar Sewa Sammaan awarded on International Day for Senior Citizens',
       'shehjaar-sewa-sammaan-2024',
       'Mr Hargovind Sharma honoured for providing space for our Faridabad centre.',
       '<p>A young entrepreneur, Mr Hargovind Sharma, was so impressed by our Haridwar initiative that he provided the ground floor of his newly built house in Green Fields, Faridabad, for the use of senior members. On 1st October 2024, the International Day for Senior Citizens, Shehjaar Homes awarded him the <strong>Shehjaar Sewa Sammaan</strong>.</p>',
       'published', now()
where not exists (select 1 from public.news_articles where slug = 'shehjaar-sewa-sammaan-2024');

-- ---- Newsletters (migrated from the live newsletter archive) --------------
-- issue_number is chronological (Aug 2023 = 1 … Feb 2026 = 11); PDFs link to the live wp-content store.
insert into public.newsletters (title, slug, issue_number, summary, body, pdf_url, status, published_at)
select v.title, v.slug, v.issue_number, v.summary, v.body, v.pdf_url, 'published'::public.content_status, v.published_at
from (values
  ('Shehjaar Newsletter — February 2026','feb-2026',11,'Quarterly news, events and member highlights from across our Senior Centres.','<p>The February 2026 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>','https://shehjaarhomes.in/wp-content/uploads/2026/02/Shehjaar-Newsletter-Feb-2026-FINAL-A.pdf', timestamptz '2026-02-01'),
  ('Shehjaar Newsletter — November 2025','nov-2025',10,'Quarterly news, events and member highlights from across our Senior Centres.','<p>The November 2025 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>','https://shehjaarhomes.in/wp-content/uploads/2025/11/Shehjaar-Newsletter-NOV-25-.pdf', timestamptz '2025-11-01'),
  ('Shehjaar Newsletter — August 2025','aug-2025',9,'Quarterly news, events and member highlights from across our Senior Centres.','<p>The August 2025 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>','https://shehjaarhomes.in/wp-content/uploads/2025/09/SHEHJAAR-NEWSLETTER-AUG-2025.pdf', timestamptz '2025-08-01'),
  ('Shehjaar Newsletter — May 2025','may-2025',8,'Quarterly news, events and member highlights from across our Senior Centres.','<p>The May 2025 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>','https://shehjaarhomes.in/wp-content/uploads/2025/06/Shehjaar-Newsletter-May25.pdf', timestamptz '2025-05-01'),
  ('Shehjaar Newsletter — February 2025','feb-2025',7,'Quarterly news, events and member highlights from across our Senior Centres.','<p>The February 2025 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>','https://shehjaarhomes.in/wp-content/uploads/2025/03/Shehjaar-Newsletter-feb2025.pdf', timestamptz '2025-02-01'),
  ('Shehjaar Newsletter — November 2024','nov-2024',6,'Quarterly news, events and member highlights from across our Senior Centres.','<p>The November 2024 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>','https://shehjaarhomes.in/wp-content/uploads/2024/12/SHEHJAAR-NEWSLETTER-NOV-2024.pdf', timestamptz '2024-11-01'),
  ('Shehjaar Newsletter — August 2024','aug-2024',5,'Quarterly news, events and member highlights from across our Senior Centres.','<p>The August 2024 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>','https://shehjaarhomes.in/wp-content/uploads/2024/10/SHEHJAAR-NEWSLETTER-AUG-2024.pdf', timestamptz '2024-08-01'),
  ('Shehjaar Newsletter — May 2024','may-2024',4,'Quarterly news, events and member highlights from across our Senior Centres.','<p>The May 2024 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>','https://shehjaarhomes.in/wp-content/uploads/2024/06/Shehjaar-Newsletter-May-2024.pdf', timestamptz '2024-05-01'),
  ('Shehjaar Newsletter — February 2024','feb-2024',3,'Quarterly news, events and member highlights from across our Senior Centres.','<p>The February 2024 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>','https://shehjaarhomes.in/wp-content/uploads/2024/02/Shehjaar_Newsletter-_February_2024.pdf', timestamptz '2024-02-01'),
  ('Shehjaar Newsletter — November 2023','nov-2023',2,'Quarterly news, events and member highlights from across our Senior Centres.','<p>The November 2023 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>','https://shehjaarhomes.in/wp-content/uploads/2023/11/Shehjaar-Newsletter-NOVEMBER-2023.pdf', timestamptz '2023-11-01'),
  ('Shehjaar Newsletter — August 2023','aug-2023',1,'Quarterly news, events and member highlights from across our Senior Centres.','<p>The August 2023 issue of the Shehjaar quarterly newsletter. Download the PDF for the full edition.</p>','https://shehjaarhomes.in/wp-content/uploads/2023/07/Shehjaar-newsletter-August-2023.pdf', timestamptz '2023-08-01')
) as v(title,slug,issue_number,summary,body,pdf_url,published_at)
where not exists (select 1 from public.newsletters n where n.slug = v.slug);

-- ---- Events: National Conferences on Ageing at Haridwar (migrated from live Conference/Event pages) ----
insert into public.events (title, slug, summary, body, location, starts_at, ends_at, cover_url, status, published_at)
select v.title, v.slug, v.summary, v.body, v.location, v.starts_at, v.ends_at, v.cover_url, 'published'::public.content_status, v.published_at
from (values
  ('4th Shehjaar National Conference','national-conference-2026','Theme: "Healthy Ageing: Challenges and Opportunities – Our Role & Responsibilities".','<p>The 4th Shehjaar National Conference will be held on <strong>20th January 2026</strong> at Hotel Gardenia, Haridwar, on the theme <em>"Healthy Ageing: Challenges and Opportunities – Our Role &amp; Responsibilities"</em>. The day-long event features expert addresses on ageing, followed by an evening of cultural programming by local and Prayagraj artists led by Sri Rahul Arora and Dr. P K Sinha.</p>','Hotel Gardenia, Haridwar, Uttarakhand', timestamptz '2026-01-20 09:00', timestamptz '2026-01-20 21:00','/images/center-2.png', timestamptz '2026-01-20'),
  ('National Conference — Ageing: A National Challenge, Our Responsibility','national-conference-2024','Held on the International Day for Senior Citizens, with conference report, resolution and souvenir.','<p>On <strong>1st October 2024</strong>, the International Day for Senior Citizens, Shehjaar Homes held its National Conference at Haridwar on the theme <em>"Ageing A National Challenge — Our Responsibility"</em>. The conference produced a published report, a conference resolution and a commemorative souvenir book, and was documented in an extensive photo gallery.</p>','Haridwar, Uttarakhand', timestamptz '2024-10-01 10:00', timestamptz '2024-10-01 17:00','/images/center-2.png', timestamptz '2024-10-01'),
  ('National Conference — Ageing: A National Challenge & Our Initiatives','national-conference-2023','Two-day annual conference at Haridwar on ageing and senior care.','<p>The Shehjaar Annual Conference was held on <strong>11th–12th October 2023</strong> at Haridwar on the theme <em>"Ageing A National Challenge &amp; Our Initiatives"</em>. The proceedings brought together senior-citizen leaders and members from across the country and were documented in a photo gallery.</p>','Haridwar, Uttarakhand', timestamptz '2023-10-11 10:00', timestamptz '2023-10-12 17:00','/images/center-2.png', timestamptz '2023-10-11'),
  ('Conference on Ageing & Senior Care','conference-2019','Theme: "Ageing & Senior Care — A Collective National Responsibility".','<p>The Senior Citizen Forum and Shehjaar Homes Haridwar held a Conference on Ageing &amp; Senior Care on <strong>12th–13th October 2019</strong> at Haridwar, on the theme <em>"Ageing &amp; Senior Care — A Collective National Responsibility"</em>. The conference was documented in a photo gallery of the proceedings.</p>','Haridwar, Uttarakhand', timestamptz '2019-10-12 10:00', timestamptz '2019-10-13 17:00','/images/center-2.png', timestamptz '2019-10-12')
) as v(title,slug,summary,body,location,starts_at,ends_at,cover_url,published_at)
where not exists (select 1 from public.events e where e.slug = v.slug);
