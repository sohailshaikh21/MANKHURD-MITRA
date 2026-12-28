-- 0003_seed.sql — categories, localities, message templates, settings

insert into public.categories (slug, name_en, name_hi, sort_order, is_active) values
('plumber', 'Plumber', 'प्लंबर', 1, true),
('electrician', 'Electrician', 'इलेक्ट्रीशियन', 2, true),
('welder', 'Welder', 'वेल्डर', 3, true),
('carpenter', 'Carpenter', 'कारपेंटर', 4, true),
('painter', 'Painter', 'पेंटर', 5, true),
('mason', 'Mason', 'राज मिस्त्री', 6, true),
('ac-repair', 'AC Repair', 'AC रिपेयर', 7, true),
('house-helper', 'House Helper', 'घरेलू सहायक', 8, true),
('labour', 'Labour', 'मज़दूर', 9, true),
('shifting', 'Shifting', 'सामान शिफ्टिंग', 10, true),
('other', 'Other', 'अन्य', 11, true)
on conflict (slug) do nothing;

insert into public.localities (slug, name_en, name_hi, sort_order, is_active) values
('mankhurd-west', 'Mankhurd West', 'मानखुर्द पश्चिम', 1, true),
('mankhurd-east', 'Mankhurd East', 'मानखुर्द पूर्व', 2, true),
('mandala', 'Mandala', 'मंडाला', 3, true),
('lallubhai-compound', 'Lallubhai Compound', 'लल्लूभाई कंपाउंड', 4, true),
('shivaji-nagar', 'Shivaji Nagar', 'शिवाजी नगर', 5, true),
('govandi', 'Govandi', 'गोवंडी', 6, true),
('baiganwadi', 'Baiganwadi', 'बैगनवाड़ी', 7, true),
('cheeta-camp', 'Cheeta Camp', 'चीता कैंप', 8, true)
on conflict (slug) do nothing;

insert into public.message_templates (key, text_en, text_hi) values
('msg.otp', '{otp} is your Mankhurd Mitra OTP. Do not share it with anyone.', '{otp} आपका Mankhurd Mitra OTP है। इसे किसी को न बताएँ।'),
('msg.approved', 'Congratulations! Your Mankhurd Mitra profile is live.', 'मुबारक हो! आपकी Mankhurd Mitra प्रोफ़ाइल अब लाइव है।'),
('msg.rejected', 'Your profile needs changes: {reason}', 'आपकी प्रोफ़ाइल में सुधार चाहिए: {reason}'),
('msg.blocked', 'Your profile has been blocked. Please contact support.', 'आपकी प्रोफ़ाइल बंद कर दी गई है। कृपया सपोर्ट से बात करें।'),
('msg.reviewAsk', 'Did {name} do your work? Please rate.', 'क्या {name} ने आपका काम किया? कृपया रेटिंग दें।'),
('msg.stillAvail', 'Are you still available for work?', 'क्या आप अभी भी काम के लिए उपलब्ध हैं?')
on conflict (key) do nothing;

insert into public.app_settings (key, value) values
('support_whatsapp', '91XXXXXXXXXX')
on conflict (key) do nothing;