/**
 * ============================================================================
 * ZAFAR G'ULOMOV - DEVOPS ENGINEER & NETWORK ADMINISTRATOR
 * Modern 2026 Portfolio Engine
 * Multi-language (UZ/EN), Dark/Light Mode, Dynamic Typing,
 * Interactive CV Modal & Print Support
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// RELOAD SCROLL RESET: Always open at the very top (Hero section) on refresh
// ----------------------------------------------------------------------------
function resetToHeroTop() {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  } catch (e) {
    window.scrollTo(0, 0);
  }
  if (document.documentElement) document.documentElement.scrollTop = 0;
  if (document.body) document.body.scrollTop = 0;
}

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

if (window.location.hash) {
  try {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  } catch (e) {}
}

resetToHeroTop();

window.addEventListener('beforeunload', () => {
  resetToHeroTop();
});

window.addEventListener('load', () => {
  resetToHeroTop();
  requestAnimationFrame(resetToHeroTop);
});

document.addEventListener('DOMContentLoaded', () => {
  resetToHeroTop();

  // --------------------------------------------------------------------------
  // 1. MULTI-LANGUAGE TRANSLATIONS (UZ & EN)
  // --------------------------------------------------------------------------
  const translations = {
    uz: {
      // Nav
      nav_home: "Bosh sahifa",
      nav_about: "Men haqimda",
      nav_skills: "Texnologiyalar",
      nav_services: "Xizmatlar",
      nav_experience: "Ta'lim & Tajriba",
      nav_netlab: "NetLab",
      nav_tutorials: "<i class='fa-solid fa-book-open'></i> Tutorials",
      nav_tutorials: "<i class='fa-solid fa-book-open'></i> Учебники",
      nav_tutorials: "<i class='fa-solid fa-book-open'></i> Дарсликлар",
      nav_tutorials: "<i class='fa-solid fa-book-open'></i> Darsliklar",
      nav_contact: "Bog'lanish",
      nav_cta: "Aloqaga chiqish",

      // Hero
      hero_status: "Bank-moliya akademiyasi Tarmoq administratori | Yangi loyihalarga ochiq",
      hero_greeting: "Salom, mening ismim",
      hero_name: "Zafar G'ulomov",
      hero_prefix: "Men — ",
      hero_desc: "Mirzo Ulug'bek nomidagi O'zbekiston Milliy Universiteti Axborot xavfsizligi yo'nalishi bitiruvchisiman. Hozirda Bank-moliya akademiyasida Tarmoq administratori bo'lib faoliyat yuritaman. Infratuzilmani avtomatlashtirish (IaC), CI/CD, konteynerlash (Docker, Kubernetes), monitoring va tarmoq xavfsizligi bo'yicha mutaxassisman.",
      hero_btn_skills: "Texnologik Stek",
      hero_btn_contact: "Bog'lanish",
      hero_btn_cv: "Rezyume / CV",
      hero_follow: "Ijtimoiy tarmoqlar:",
      hero_scroll_hint: "Pastga scroll qiling — Kabel ulanishi",
      nav_status_offline: "OFFLINE",
      nav_status_online: "ONLINE (1 Gbps)",
      noc_status: "BMA CORE NOC &bull; <strong>ONLINE</strong>",
      noc_switch_lbl: "GIGABIT CORE SWITCH (802.1Q)",

      // Stats
      stat_years_num: "4+",
      stat_years_lbl: "Yillik IT & Infratuzilma tajribasi",
      stat_projects_num: "99.9%",
      stat_projects_lbl: "Tizimlar barqarorligi (Uptime)",
      stat_tech_num: "25+",
      stat_tech_lbl: "DevOps & Server texnologiyalari",
      stat_code_num: "100%",
      stat_code_lbl: "Axborot xavfsizligi standarti",

      // About
      about_tag: "Men haqimda",
      about_title: "Xavfsiz, barqaror va avtomatlashtirilgan infratuzilma barpo etaman",
      about_subtitle: "Axborot xavfsizligi poydevori, tarmoq administratsiyasi va DevOps amaliyotlari uyg'unligi.",
      about_p1: "Men <strong>Zafar G'ulomov</strong> — 2001-yil 30-avgustda Qashqadaryo viloyati Yakkabog' tumanida tug'ilganman. 2007 — 2016-yillarda Yakkabog' tumanidagi 50-sonli umumta'lim maktabida, 2016 — 2019-yillarda Yakkabog' tumanidagi kasb-hunar kollejining Avtotransport yo'nalishida tahsil olganman. 2020 — 2024-yillarda <strong>Mirzo Ulug'bek nomidagi O'zbekiston Milliy universitetining</strong> Axborot xavfsizligi yo'nalishini muvaffaqiyatli tamomlaganman.",
      about_p2: "2024-yildan buyon nufuzli <strong>Bank-moliya akademiyasida Tarmoq administratori</strong> lavozimida faoliyat yuritib kelmoqdaman. Hozirda Toshkent shahri <strong>Yashnobod tumanida</strong> istiqomat qilaman. Asosiy ixtisosligim — korporativ tarmoqlar administratsiyasi, xavfsizlik devorlari, Linux serverlar, Ansible orqali avtomatlashtirish, Docker va Kubernetes klasterlari, GitLab CI/CD, ArgoCD va 24/7 monitoring (Prometheus, Grafana, Loki) tizimlarini qurishdan iborat.",
      feat_performance: "Yuqori unumdorlik & High Availability (HA)",
      feat_responsive: "Konteynerlash & Kubernetes klasterlari",
      feat_security: "Axborot xavfsizligi & Tarmoq himoyasi",
      feat_clean_code: "Infratuzilma kod sifatida (Ansible & IaC)",

      // Info Rows
      info_birthday_lbl: "Tug'ilgan sana",
      info_birthday_val: "30-avgust, 2001-yil",
      info_birthplace_lbl: "Tug'ilgan joyi",
      info_birthplace_val: "Qashqadaryo viloyati, Yakkabog' tumani",
      info_workplace_lbl: "Ish joyi",
      info_workplace_val: "Bank-moliya akademiyasi (Tarmoq admin)",
      info_degree_lbl: "Oliy ta'lim",
      info_degree_val: "O'zMU (Axborot xavfsizligi, 2020-2024)",
      info_location_lbl: "Hozirgi yashash joyi",
      info_location_val: "Toshkent shahri, Yashnobod tumani",
      info_freelance_lbl: "Bandlik holati",
      info_freelance_val: "DevOps & Infratuzilma loyihalariga ochiq",
      info_languages_lbl: "Tillar",
      info_languages_val: "O'zbekcha (Ona tili), Rus tili, Ingliz tili",

      // Skills
      skills_tag: "Texnologik Stek",
      skills_title: "DevOps, Tarmoq va Tizim Boshqaruvi",
      skills_subtitle: "Infratuzilmani loyihalash, avtomatlashtirish va himoyalashda qo'llaydigan asosiy vositalarim",
      skills_cat_linux: "Linux & Skript yaratish (Scripting)",
      skills_cat_containers: "Konteynerlash & Orxestratsiya (Docker & K8s)",
      skills_cat_cicd: "CI/CD & Infratuzilma kod sifatida (IaC)",
      skills_cat_monitoring: "Monitoring & Virtualizatsiya (Observability & HA)",
      skills_cat_network: "Korporativ Tarmoq & Uskunalar (Network Administration)",

      // Services
      services_tag: "Xizmatlar",
      services_title: "Professional IT, Veb va Infratuzilma Xizmatlari",
      services_subtitle: "Veb-saytlarni 0 dan 100% gacha ishga tushirish, server va domen sozlash, hisob-kitob tizimlari va videokuzatuv kameralarini o'rnatish",

      srv_1_title: "Veb-saytlar Yaratish (Web Development)",
      srv_1_desc: "O'quv markazlari, xususiy klinikalar, do'konlar va har qanday korxonalar uchun zamonaviy dizaynli, mobil moslashuvchan veb-saytlar yaratish.",
      srv_1_b1: "O'quv markazi, klinika va biznes saytlari",
      srv_1_b2: "Smartfon va planshetlarga 100% mos dizayn",
      srv_1_b3: "Tezkor yuklanish va qulay boshqaruv paneli",

      srv_2_title: "Server & Domen (0 dan 100% gacha)",
      srv_2_desc: "Domen (.uz, .com) sotib olish, eng maqbul server/hosting tanlash, xavfsizlik (SSL) o'rnatish va saytni kalit topshirish tarzida to'liq ishga tushirish.",
      srv_2_b1: "Domen tanlash, ro'yxatdan o'tkazish & DNS",
      srv_2_b2: "Linux VPS / VDS serverlarni noldan sozlash",
      srv_2_b3: "Bepul SSL sertifikat va 99.9% barqarorlik",

      srv_3_title: "Hisob-kitob & CRM Tizimlari",
      srv_3_desc: "Korxona, klinika va o'quv markazlari uchun to'lovlar, mijozlar bazasi, daromad-xarajatlar va qarzlar hisobini avtomatlashtirish tizimlari.",
      srv_3_b1: "Mijozlar, o'quvchilar va bemorlar bazasi",
      srv_3_b2: "Kassa, to'lovlar va moliyaviy hisobotlar",
      srv_3_b3: "Telegram bot orqali tezkor hisobot olish",

      srv_4_title: "Elektron Taklifnomalar (To'y & Tantanalar)",
      srv_4_desc: "To'y, nishon va tantanali tadbirlar uchun zamonaviy interaktiv taklifnoma saytlari: musiqa, kelin-kuyov fotosuratlari va to'yxona lokatsiyasi.",
      srv_4_b1: "Zamonaviy animatsiya va musiqa jo'rligi",
      srv_4_b2: "To'yxona lokatsiyasi (Google / Yandex Maps)",
      srv_4_b3: 'Mehmonlar uchun "Tashrifni tasdiqlash" tizimi',

      srv_5_title: "Videokuzatuv Kameralari (CCTV)",
      srv_5_desc: "Xonadon, do'kon, ofis, klinika va o'quv markazlariga sifatli IP va HD videokuzatuv kameralarini professional o'rnatish va sozlash.",
      srv_5_b1: "IP va HD kameralarni sifatli montaj qilish",
      srv_5_b2: "Telefonda 24/7 onlayn jonli kuzatuv o'rnatish",
      srv_5_b3: "Ovoz yozish, tungi ko'rish va arxiv saqlash",

      srv_6_title: "Lokal Tarmoq (LAN) & Wi-Fi Sozlash",
      srv_6_desc: "Ofis va korxonalarda tezkor kabel tarmog'i montaji, butun hudud bo'ylab kuchli va barqaror Wi-Fi qamrovi yaratish hamda tizim xavfsizligi.",
      srv_6_b1: "Korxona va ofislar uchun LAN kabel tortish",
      srv_6_b2: "Keng qamrovli uzluksiz Wi-Fi zonalari",
      srv_6_b3: "Router, switch va tarmoq xavfsizligini sozlash",

      // Timeline / Experience & Education
      exp_tag: "Karyera & Ta'lim",
      exp_title: "Ta'lim va Professional Tajriba",
      exp_subtitle: "Maktabdan boshlab Bank-moliya akademiyasigacha bo'lgan ta'lim va kasbiy yo'l",
      exp_col_edu: "Ta'lim yo'nalishi",
      exp_col_work: "Mehnat faoliyati",

      edu_1_date: "2020 — 2024",
      edu_1_title: "Mirzo Ulug'bek nomidagi O'zMU",
      edu_1_place: "Amaliy matematika fakulteti — Axborot xavfsizligi",
      edu_1_text: "Axborot xavfsizligi, kriptografiya, operatsion tizimlar arxitekturasi, tarmoq protokollari va algoritmlar bo'yicha tahsil olib, bakalavr diplomini muvaffaqiyatli tamomladim.",

      edu_2_date: "2016 — 2019",
      edu_2_title: "Yakkabog' tumani kasb-hunar kolleji",
      edu_2_place: "Avtotransport yo'nalishi",
      edu_2_text: "Yakkabog' tumanidagi kasb-hunar kollejida Avtotransport yo'nalishi bo'yicha o'rta-maxsus kasbiy ta'lim olib, texnik diplomga ega bo'lganman.",

      edu_3_date: "2007 — 2016",
      edu_3_title: "50-sonli umumta'lim maktabi",
      edu_3_place: "Qashqadaryo viloyati, Yakkabog' tumani",
      edu_3_text: "Yakkabog' tumanidagi 50-sonli umumta'lim maktabida 9 yillik o'rta ta'limni muvaffaqiyatli tamomlab, fanlar asoslarini o'rganganman.",

      work_1_date: "2024 — Hozirgacha",
      work_1_title: "Tarmoq Administratori (Network Administrator)",
      work_1_place: "Bank-moliya akademiyasi (BMA)",
      work_1_text: "Akademiya korporativ va lokal tarmoqlari boshqaruvi, tarmoq xavfsizligi (Firewall, VLAN, VPN), serverlar barqarorligi, ma'lumotlar zaxirasi (Backup) va IT infratuzilmaning uzluksiz ishlashini ta'minlash.",

      work_2_date: "2023 — 2024",
      work_2_title: "DevOps & Veb Infratuzilma Mutaxassisi",
      work_2_place: "Frilans & Shartnoma asosidagi loyihalar",
      work_2_text: "Kompaniyalar va mijozlar uchun serverlarni sozlash (Nginx, SSL, Linux), ilovalarni konteynerlash, CI/CD quvurlarini o'rnatish va texnik qo'llab-quvvatlash.",

      work_3_date: "2022 — 2023",
      work_3_title: "Informatika va Matematika o'qituvchisi",
      work_3_place: "Toshkent Arxitektura-qurilish universiteti litseyi",
      work_3_text: "Talabalarga kompyuter tarmoqlari, algoritmlash va zamonaviy axborot texnologiyalarini o'rgatdim. Texnik muloqot va jamoaviy boshqaruv tajribasini oshirdim.",

      // Contact
      contact_tag: "Bog'lanish",
      contact_title: "Infratuzilma yoki DevOps bo'yicha savollaringiz bormi?",
      contact_subtitle: "Yangi loyihalar, tizim optimallashtirish yoki hamkorlik bo'yicha menga istalgan vaqtda yozishingiz mumkin!",
      contact_phone_lbl: "Telefon",
      contact_telegram_lbl: "Telegram",
      contact_insta_lbl: "Instagram",
      contact_email_lbl: "Elektron pochta",
      contact_email_desc: "Loyiha va hamkorlik takliflari",
      contact_loc_lbl: "Hozirgi manzil",
      contact_location_lbl: "Manzil & Ish joyi",
      contact_location_val: "Toshkent shahri (Bank-moliya akademiyasi) / Qashqadaryo (Yakkabog')",
      contact_loc_val: "Toshkent shahri, Yashnobod tumani (Ish joyi: Bank-moliya akademiyasi)",
      btn_copy: "Nusxa olish",
      btn_copied: "Nusxalandi!",
      btn_send_tg: "Telegramda yozish",
      btn_open_profile: "Profilni ochish",
      btn_call: "Qo'ng'iroq qilish",
      reveal_show: "Ko'rish",
      reveal_hide: "Yashirish",
      contact_form_title: "Xabar yuborish",
      form_name_lbl: "Ismingiz",
      form_name_ph: "Masalan: Jasur Aliyev",
      form_email_lbl: "Email manzilingiz",
      form_email_ph: "jasur@example.com",
      form_subj_lbl: "Mavzu",
      form_subj_ph: "Veb-sayt / Server / Taklif",
      form_msg_lbl: "Xabaringiz",
      form_msg_ph: "Loyiha yoki taklif haqida qisqacha ma'lumot bering...",
      btn_submit: "Telegram orqali yuborish",
      btn_sending: "Telegram ochilmoqda...",
      toast_tg_sent: "Xabaringiz Telegramga muvaffaqiyatli yetkazildi!",
      toast_tg_error: "Xatolik yuz berdi. Xabar Telegram profilingizga ochilmoqda...",

      // NetLab & Mini-Games
      netlab_title: "Tarmoq Admini Laboratoriyasi & O'yinlar",
      netlab_subtitle: "DDoS hujumlarini qaytaring, RJ-45 kabelni T568B standartida siqing yoki real Linux/Cisco terminalini sinab ko'ring",
      netlab_tab_fw: "Firewall O'yini",
      netlab_tab_cable: "RJ-45 Kabel Usta",
      netlab_tab_quiz: "Tarmoq Qutqaruv",
      netlab_tab_term: "SSH Terminal",
      fw_score_lbl: "Ball:",
      fw_best_lbl: "Rekord:",
      fw_wave_lbl: "To'lqin:",
      fw_uptime_lbl: "Server Uptime",
      fw_skill_emp: "Fail2Ban EMP",
      fw_skill_slow: "Rate Limit (5s)",
      fw_ready_title: "Firewall Mudofaa O'yini",
      fw_ready_desc: "Qizil hujumlarni (DDoS, SQLi, BruteForce) bosib bloklang! Yashil paketlarni (HTTPS, DNS) serverga o'tkazib yuboring.",
      fw_leg_bad: "Qizil = Bosib bloklang",
      fw_leg_good: "Yashil = Tegmang",
      fw_leg_patch: "Oltin = +15% Uptime",
      fw_leg_boss: "Boss = 3x zarba",
      fw_start_btn: "O'yinni Boshlash",
      fw_over_title: "Server Quladi!",
      fw_over_desc: "Natija: {score} ball | Bloklangan hujumlar: {blocked}",
      fw_restart_btn: "Qayta O'ynash",
      cable_hint_action: "2 ta simni ketma-ket bosib o'rnini almashtiring va standartga keltiring!",
      cable_btn_hint: "Jadval",
      cable_btn_test: "Testerda Tekshirish",
      cable_btn_shuffle: "Aralashtirish",
      cable_ok: "🎉 LINK UP — 1000 Mbps Full-Duplex! {std} kabel {time}s da to'g'ri siqildi!",
      cable_err: "❌ {matched}/8 pin to'g'ri. Qizil chiroq bergan simlarni almashtiring!",
      quiz_next_btn: "Keyingi muammo",
      quiz_new5_btn: "Yangi 5 ta",
      quiz_pool_lbl: "100 ta savol",
      quiz_restart_btn: "Qayta boshlash",
      quiz_done_title: "Diagnostika yakunlandi!",
      quiz_done_desc: "Siz {score}/5 ta tarmoq nosozligini to'g'ri topdingiz va infratuzilmani barqarorlashtirdingiz.",
      netlab_tab_fiber: "Optika Yo'li",
      netlab_tab_blitz: "Port Blitz",
      fiber_lvl_lbl: "Daraja:",
      fiber_moves_lbl: "Harakat:",
      fiber_hint_txt: "ISP Router dan Server gacha optik yo'lni ulang (katakni bosing)",
      fiber_new_btn: "Yangi xarita",
      fiber_next_btn: "Keyingi daraja",
      fiber_win_txt: "⚡ LINK ESTABLISHED! Ping: 0.4ms ({moves} ta harakat)",
      blitz_time_lbl: "Qolgan vaqt",
      blitz_ready_title: "Port & Subnet Tezkor Sinovi (45s)",
      blitz_ready_desc: "45 soniya ichida TCP/UDP portlar va IPv4 subnet maskalarini maksimal tez va to'g'ri toping!",
      blitz_start_btn: "Boshlash (45s)",
      blitz_over_title: "Vaqt tugadi!",
      blitz_over_desc: "Natija: {score} ball | To'g'ri javoblar: {hits} ta",
      blitz_restart_btn: "Qayta o'ynash",

      // CV Modal
      cv_modal_title: "Zafar G'ulomov — Rezyume / CV",
      cv_modal_subtitle: "DevOps Engineer & Network Administrator",
      cv_print_btn: "Chop etish / PDF saqlash",

      // Footer
      footer_copy: "© 2026 Barcha huquqlar himoyalangan. Zafar G'ulomov — DevOps Engineer & Network Administrator.",
      toast_copied: "Email manzili nusxalandi!",
      toast_form_sent: "Telegram ochilmoqda... Xabarni @zafar0830 ga yuborishingiz mumkin!"
    },

    cr: {
      // Nav
      nav_home: "Бош саҳифа",
      nav_about: "Мен ҳақимда",
      nav_skills: "Технологиялар",
      nav_services: "Хизматлар",
      nav_experience: "Таълим & Тажриба",
      nav_netlab: "NetLab",
      nav_tutorials: "<i class='fa-solid fa-book-open'></i> Darsliklar",
      nav_contact: "Боғланиш",
      nav_cta: "Алоқага чиқиш",

      // Hero
      hero_status: "Банк-молия академияси Тармоқ администратори | Янги лойиҳаларга очиқ",
      hero_greeting: "Салом, менинг исмим",
      hero_name: "Зафар Ғуломов",
      hero_prefix: "Мен — ",
      hero_desc: "Мирзо Улуғбек номидаги Ўзбекистон Миллий Университети Ахборот хавфсизлиги йўналиши битирувчисиман. Ҳозирда Банк-молия академиясида Тармоқ администратори бўлиб фаолият юритаман. Веб-сайтларни 0 дан 100% гача яратиш, инфратузилмани автоматлаштириш (IaC), CI/CD, контейнерлаш (Docker, Kubernetes), мониторинг ва видеокузатув тизимлари бўйича мутахассисман.",
      hero_btn_skills: "Технологик Стек",
      hero_btn_contact: "Боғланиш",
      hero_btn_cv: "Резюме / CV",
      hero_follow: "Ижтимоий тармоқлар:",
      hero_scroll_hint: "Пастга скролл қилинг — Кабель уланиши",
      nav_status_offline: "OFFLINE",
      nav_status_online: "ONLINE (1 Gbps)",
      noc_status: "BMA CORE NOC &bull; <strong>ONLINE</strong>",
      noc_switch_lbl: "ГИГАБИТ CORE SWITCH (802.1Q)",

      // Stats
      stat_years_num: "4+",
      stat_years_lbl: "Йиллик IT & Инфратузилма тажрибаси",
      stat_projects_num: "99.9%",
      stat_projects_lbl: "Тизимлар барқарорлиги (Uptime)",
      stat_tech_num: "25+",
      stat_tech_lbl: "DevOps & Сервер технологиялари",
      stat_code_num: "100%",
      stat_code_lbl: "Ахборот хавфсизлиги стандарти",

      // About
      about_tag: "Мен ҳақимда",
      about_title: "Хавфсиз, барқарор ва автоматлаштирилган инфратузилма барпо этаман",
      about_subtitle: "Ахборот хавфсизлиги пойдевори, тармоқ администрацияси ва DevOps амалиётлари уйғунлиги.",
      about_p1: "Мен <strong>Зафар Ғуломов</strong> — 2001 йил 30 августда Қашқадарё вилояти Яккабоғ туманида туғилганман. 2007 — 2016 йилларда Яккабоғ туманидаги 50-сонли умумтаълим мактабида, 2016 — 2019 йилларда Яккабоғ туманидаги касб-ҳунар коллежининг Автотранспорт йўналишида таҳсил олганман. 2020 — 2024 йилларда <strong>Мирзо Улуғбек номидаги Ўзбекистон Миллий университетининг</strong> Ахборот хавфсизлиги йўналишини муваффақиятли тамомлаганман.",
      about_p2: "2024 йилдан буён нуфузли <strong>Банк-молия академиясида Тармоқ администратори</strong> лавозимида фаолият юритиб келмоқдаман. Ҳозирда Тошкент шаҳри <strong>Яшнобод туманида</strong> истиқомат қиламан. Асосий ихтисослигим — веб-сайтларни калит топшириш асосида яратиш, корпоратив тармоқлар администрацияси, хавфсизлик деворлари, Linux серверлар, Ansible автоматлаштириш, Docker ва Kubernetes кластерлари, видеокузатув камераларини ўрнатиш ва 24/7 мониторинг тизимларини қуришдан иборат.",
      feat_performance: "Юқори унумдорлик & High Availability (HA)",
      feat_responsive: "Контейнерлаш & Kubernetes кластерлари",
      feat_security: "Ахборот хавфсизлиги & Тармоқ ҳимояси",
      feat_clean_code: "Инфратузилма код сифатида (Ansible & IaC)",

      // Info Rows
      info_birthday_lbl: "Туғилган сана",
      info_birthday_val: "30-август, 2001-йил",
      info_birthplace_lbl: "Туғилган жойи",
      info_birthplace_val: "Қашқадарё вилояти, Яккабоғ тумани",
      info_workplace_lbl: "Иш жойи",
      info_workplace_val: "Банк-молия академияси (Тармоқ админ)",
      info_degree_lbl: "Олий таълим",
      info_degree_val: "ЎзМУ (Ахборот хавфсизлиги, 2020-2024)",
      info_location_lbl: "Ҳозирги яшаш жойи",
      info_location_val: "Тошкент шаҳри, Яшнобод тумани",
      info_freelance_lbl: "Бандлик ҳолати",
      info_freelance_val: "DevOps & Веб лойиҳаларга очиқ",
      info_languages_lbl: "Тиллар",
      info_languages_val: "Ўзбекча (Она тили), Рус тили, Инглиз тили",

      // Skills
      skills_tag: "Технологик Стек",
      skills_title: "DevOps, Тармоқ ва Тизим Бошқаруви",
      skills_subtitle: "Инфратузилмани лойиҳалаш, автоматлаштириш ва ҳимоялашда қўллайдиган асосий воситаларим",
      skills_cat_linux: "Linux & Скрипт яратиш (Scripting)",
      skills_cat_containers: "Контейнерлаш & Орхестрация (Docker & K8s)",
      skills_cat_cicd: "CI/CD & Инфратузилма код сифатида (IaC)",
      skills_cat_monitoring: "Мониторинг & Виртуаллаштириш (Observability & HA)",
      skills_cat_network: "Корпоратив Тармоқ & Ускуналар (Network Administration)",

      // Services
      services_tag: "Хизматлар",
      services_title: "Профессионал IT, Веб ва Инфратузилма Хизматлари",
      services_subtitle: "Веб-сайтларни 0 дан 100% гача ишга тушириш, сервер ва домен созлаш, ҳисоб-китоб тизимлари ва видеокузатув камераларини ўрнатиш",

      srv_1_title: "Веб-сайтлар Яратиш (Web Development)",
      srv_1_desc: "Ўқув марказлари, хусусий клиникалар, дўконлар ва ҳар қандай корхоналар учун замонавий дизайнли, мобил мослашувчан веб-сайтлар яратиш.",
      srv_1_b1: "Ўқув маркази, клиника ва бизнес сайтлари",
      srv_1_b2: "Смартфон ва планшетларга 100% мос дизайн",
      srv_1_b3: "Тезкор юкланиш ва қулай бошқарув панели",

      srv_2_title: "Сервер & Домен (0 дан 100% гача)",
      srv_2_desc: "Домен (.uz, .com) сотиб олиш, энг мақбул сервер/ҳостинг танлаш, хавфсизлик (SSL) ўрнатиш ва сайтни калит топшириш тарзида тўлиқ ишга тушириш.",
      srv_2_b1: "Домен танлаш, рўйхатдан ўтказиш & DNS",
      srv_2_b2: "Linux VPS / VDS серверларни нолдан созлаш",
      srv_2_b3: "Бепул SSL сертификат ва 99.9% барқарорлик",

      srv_3_title: "Ҳисоб-китоб & CRM Тизимлари",
      srv_3_desc: "Корхона, клиника ва ўқув марказлари учун тўловлар, мижозлар базаси, даромад-харажатлар ва қарзлар ҳисобини автоматлаштириш тизимлари.",
      srv_3_b1: "Мижозлар, ўқувчилар ва беморлар базаси",
      srv_3_b2: "Касса, тўловлар ва молиявий ҳисоботлар",
      srv_3_b3: "Telegram бот орқали тезкор ҳисобот олиш",

      srv_4_title: "Электрон Таклифномалар (Тўй & Тантаналар)",
      srv_4_desc: "Тўй, нишон ва тантанали тадбирлар учун замонавий интерактив таклифнома сайтлари: мусиқа, келин-куёв фотосуратлари ва тўйхона локацияси.",
      srv_4_b1: "Замонавий анимация ва мусиқа жўрлиги",
      srv_4_b2: "Тўйхона локацияси (Google / Yandex Maps)",
      srv_4_b3: 'Меҳмонлар учун "Ташрифни тасдиқлаш" тизими',

      srv_5_title: "Видеокузатув Камералари (CCTV)",
      srv_5_desc: "Хонадон, дўкон, офис, клиника ва ўқув марказларига сифатли IP ва HD видеокузатув камераларини профессионал ўрнатиш ва созлаш.",
      srv_5_b1: "IP ва HD камераларни сифатли монтаж қилиш",
      srv_5_b2: "Телефонда 24/7 онлайн жонли кузатув ўрнатиш",
      srv_5_b3: "Овоз ёзиш, тунги кўриш ва архив сақлаш",

      srv_6_title: "Локал Тармоқ (LAN) & Wi-Fi Созлаш",
      srv_6_desc: "Офис ва корхоналарда тезкор кабель тармоғи монтажи, бутун ҳудуд бўйлаб кучли ва барқарор Wi-Fi қамрови яратиш ҳамда тизим хавфсизлиги.",
      srv_6_b1: "Корхона ва офислар учун LAN кабель тортиш",
      srv_6_b2: "Кенг қамровли узлуксиз Wi-Fi зоналари",
      srv_6_b3: "Роутер, свитч ва тармоқ хавфсизлигини созлаш",

      // Timeline / Experience & Education
      exp_tag: "Карьера & Таълим",
      exp_title: "Таълим ва Профессионал Тажриба",
      exp_subtitle: "Мактабдан бошлаб Банк-молия академиясигача бўлган таълим ва касбий йўл",
      exp_col_edu: "Таълим йўналиши",
      exp_col_work: "Меҳнат фаолияти",

      edu_1_date: "2020 — 2024",
      edu_1_title: "Мирзо Улуғбек номидаги ЎзМУ",
      edu_1_place: "Амалий математика факультети — Ахборот хавфсизлиги",
      edu_1_text: "Ахборот хавфсизлиги, криптография, операцион тизимлар архитектураси, тармоқ протоколлари ва алгоритмлар бўйича таҳсил олиб, бакалавр дипломини муваффақиятли тамомладим.",

      edu_2_date: "2016 — 2019",
      edu_2_title: "Яккабоғ тумани касб-ҳунар коллежи",
      edu_2_place: "Автотранспорт йўналиши",
      edu_2_text: "Яккабоғ туманидаги касб-ҳунар коллежида Автотранспорт йўналиши бўйича ўрта-махсус касбий таълим олиб, техник дипломга эга бўлганман.",

      edu_3_date: "2007 — 2016",
      edu_3_title: "50-сонли умумтаълим мактаби",
      edu_3_place: "Қашқадарё вилояти, Яккабоғ тумани",
      edu_3_text: "Яккабоғ туманидаги 50-сонли умумтаълим мактабида 9 йиллик ўрта таълимни муваффақиятли тамомлаб, фанлар асосларини ўрганганман.",

      work_1_date: "2024 — Ҳозиргача",
      work_1_title: "Тармоқ Администратори (Network Administrator)",
      work_1_place: "Банк-молия академияси (БМА)",
      work_1_text: "Академия корпоратив ва локал тармоқлари бошқаруви, тармоқ хавфсизлиги (Firewall, VLAN, VPN), серверлар барқарорлиги, маълумотлар захираси (Backup) ва IT инфратузилманинг узлуксиз ишлашини таъминлаш.",

      work_2_date: "2023 — 2024",
      work_2_title: "DevOps & Веб Инфратузилма Мутахассиси",
      work_2_place: "Фриланс & Шартнома асосидаги лойиҳалар",
      work_2_text: "Компаниялар ва мижозлар учун серверларни созлаш (Nginx, SSL, Linux), иловаларни контейнерлаш, CI/CD қувурларини ўрнатиш ва техник қўллаб-қувватлаш.",

      work_3_date: "2022 — 2023",
      work_3_title: "Информатика ва Математика ўқитувчиси",
      work_3_place: "Тошкент Архитектура-қурилиш университети лицейи",
      work_3_text: "Талабаларга компьютер тармоқлари, алгоритмлаш ва замонавий ахборот технологияларини ўргатдим. Техник мулоқот ва жамоавий бошқарув тажрибасини оширдим.",

      // Contact
      contact_tag: "Боғланиш",
      contact_title: "Инфратузилма, веб-сайт ёки видеокузатув бўйича саволларингиз борми?",
      contact_subtitle: "Янги лойиҳалар, сайт яратиш, сервер созлаш ёки ҳамкорлик бўйича менга исталган вақтда ёзишингиз мумкин!",
      contact_phone_lbl: "Телефон",
      contact_telegram_lbl: "Telegram",
      contact_insta_lbl: "Instagram",
      contact_email_lbl: "Электрон почта",
      contact_email_desc: "Лойиҳа ва ҳамкорлик таклифлари",
      contact_loc_lbl: "Ҳозирги манзил",
      contact_location_lbl: "Манзил & Иш жойи",
      contact_location_val: "Тошкент шаҳри (Банк-молия академияси) / Қашқадарё (Яккабоғ)",
      contact_loc_val: "Тошкент шаҳри, Яшнобод тумани (Иш жойи: Банк-молия академияси)",
      btn_copy: "Нусха олиш",
      btn_copied: "Нусхаланди!",
      btn_send_tg: "Telegramда ёзиш",
      btn_open_profile: "Профилни очиш",
      btn_call: "Қўнғироқ қилиш",
      reveal_show: "Кўриш",
      reveal_hide: "Яшириш",
      contact_form_title: "Хабар юбориш",
      form_name_lbl: "Исмингиз",
      form_name_ph: "Масалан: Жасур Алиев",
      form_email_lbl: "Email манзилингиз",
      form_email_ph: "jasur@example.com",
      form_subj_lbl: "Мавзу",
      form_subj_ph: "Веб-сайт / Сервер / Видеокузатув / Таклиф",
      form_msg_lbl: "Хабарингиз",
      form_msg_ph: "Лойиҳа ёки таклиф ҳақида қисқача маълумот беринг...",
      btn_submit: "Telegram орқали юбориш",
      btn_sending: "Telegram очилмоқда...",
      toast_tg_sent: "Хабарингиз Telegramга муваффақиятли етказилди!",
      toast_tg_error: "Хатолик юз берди. Хабар Telegram профилингизга очилмоқда...",

      // NetLab & Mini-Games
      netlab_title: "Тармоқ Админи Лабораторияси & Ўйинлар",
      netlab_subtitle: "DDoS ҳужумларини қайтаринг, RJ-45 кабелни T568B стандартида сиқинг ёки реал Linux/Cisco терминалини синаб кўринг",
      netlab_tab_fw: "Firewall Ўйини",
      netlab_tab_cable: "RJ-45 Кабел Уста",
      netlab_tab_quiz: "Тармоқ Қутқарув",
      netlab_tab_term: "SSH Терминал",
      fw_score_lbl: "Балл:",
      fw_best_lbl: "Рекорд:",
      fw_wave_lbl: "Тўлқин:",
      fw_uptime_lbl: "Сервер Uptime",
      fw_skill_emp: "Fail2Ban EMP",
      fw_skill_slow: "Rate Limit (5s)",
      fw_ready_title: "Firewall Мудофаа Ўйини",
      fw_ready_desc: "Қизил ҳужумларни (DDoS, SQLi, BruteForce) босиб блокланг! Яшил пакетларни (HTTPS, DNS) серверга ўтказиб юборинг.",
      fw_leg_bad: "Қизил = Босиб блокланг",
      fw_leg_good: "Яшил = Тегманг",
      fw_leg_patch: "Олтин = +15% Uptime",
      fw_leg_boss: "Boss = 3x зарба",
      fw_start_btn: "Ўйинни Бошлаш",
      fw_over_title: "Сервер Қулади!",
      fw_over_desc: "Натижа: {score} балл | Блокланган ҳужумлар: {blocked}",
      fw_restart_btn: "Қайта Ўйнаш",
      cable_hint_action: "2 та симни кетма-кет босиб ўрнини алмаштиринг ва стандартга келтиринг!",
      cable_btn_hint: "Жадвал",
      cable_btn_test: "Тестерда Текшириш",
      cable_btn_shuffle: "Аралаштириш",
      cable_ok: "🎉 LINK UP — 1000 Mbps Full-Duplex! {std} кабел {time}s да тўғри сиқилди!",
      cable_err: "❌ {matched}/8 пин тўғри. Қизил чироқ берган симларни алмаштиринг!",
      quiz_next_btn: "Кейинги муаммо",
      quiz_new5_btn: "Янги 5 та",
      quiz_pool_lbl: "100 та савол",
      quiz_restart_btn: "Қайта бошлаш",
      quiz_done_title: "Диагностика якунланди!",
      quiz_done_desc: "Сиз {score}/5 та тармоқ носозлигини тўғри топдингиз ва инфратузилмани барқарорлаштирдингиз.",
      netlab_tab_fiber: "Оптика Йўли",
      netlab_tab_blitz: "Port Blitz",
      fiber_lvl_lbl: "Даража:",
      fiber_moves_lbl: "Ҳаракат:",
      fiber_hint_txt: "ISP Router дан Server гача оптик йўлни уланг (катакни босинг)",
      fiber_new_btn: "Янги харита",
      fiber_next_btn: "Кейинги даража",
      fiber_win_txt: "⚡ LINK ESTABLISHED! Ping: 0.4ms ({moves} та ҳаракат)",
      blitz_time_lbl: "Қолган вақт",
      blitz_ready_title: "Port & Subnet Тезкор Синови (45s)",
      blitz_ready_desc: "45 сония ичида TCP/UDP портлар ва IPv4 subnet маскаларини максимал тез ва тўғри топинг!",
      blitz_start_btn: "Бошлаш (45s)",
      blitz_over_title: "Вақт тугади!",
      blitz_over_desc: "Натижа: {score} балл | Тўғри жавоблар: {hits} та",
      blitz_restart_btn: "Қайта ўйнаш",

      // CV Modal
      cv_modal_title: "Зафар Ғуломов — Резюме / CV",
      cv_modal_subtitle: "DevOps Engineer & Network Administrator",
      cv_print_btn: "Чоп этиш / PDF сақлаш",

      // Footer
      footer_copy: "© 2026 Барча ҳуқуқлар ҳимояланган. Зафар Ғуломов — DevOps Engineer & Network Administrator.",
      toast_copied: "Email манзили нусхаланди!",
      toast_form_sent: "Telegram очилмоқда... Хабарни @zafar0830 га юборишингиз мумкин!"
    },

    ru: {
      // Nav
      nav_home: "Главная",
      nav_about: "Обо мне",
      nav_skills: "Технологии",
      nav_services: "Услуги",
      nav_experience: "Опыт & Образование",
      nav_netlab: "NetLab",
      nav_tutorials: "<i class='fa-solid fa-book-open'></i> Darsliklar",
      nav_contact: "Контакты",
      nav_cta: "Связаться",

      // Hero
      hero_status: "Сетевой администратор в Банковско-финансовой академии | Открыт к проектам",
      hero_greeting: "Здравствуйте, меня зовут",
      hero_name: "Зафар Гулямов",
      hero_prefix: "Я — ",
      hero_desc: "Выпускник направления «Информационная безопасность» Национального университета Узбекистана (НУУз). В настоящее время работаю сетевым администратором в Банковско-финансовой академии (БМА). Специализируюсь на веб-разработке под ключ, автоматизации инфраструктуры (IaC), CI/CD, контейнеризации (Docker, Kubernetes), серверах и системах видеонаблюдения.",
      hero_btn_skills: "Технологический стек",
      hero_btn_contact: "Связаться со мной",
      hero_btn_cv: "Резюме / CV",
      hero_follow: "Социальные сети:",
      hero_scroll_hint: "Прокрутите вниз — Подключение кабеля",
      nav_status_offline: "OFFLINE",
      nav_status_online: "ONLINE (1 Гбит/с)",
      noc_status: "BMA CORE NOC &bull; <strong>ONLINE</strong>",
      noc_switch_lbl: "ГИГАБИТНЫЙ CORE SWITCH (802.1Q)",

      // Stats
      stat_years_num: "4+",
      stat_years_lbl: "Года опыта в IT и инфраструктуре",
      stat_projects_num: "99.9%",
      stat_projects_lbl: "Надёжность систем (Uptime)",
      stat_tech_num: "25+",
      stat_tech_lbl: "DevOps & серверных технологий",
      stat_code_num: "100%",
      stat_code_lbl: "Стандарт информационной безопасности",

      // About
      about_tag: "Обо мне",
      about_title: "Создаю безопасную, стабильную и автоматизированную IT-инфраструктуру",
      about_subtitle: "Синтез информационной безопасности, сетевого администрирования и современных DevOps-решений.",
      about_p1: "Я — <strong>Зафар Гулямов</strong>, родился 30 августа 2001 года в Яккабагском районе Кашкадарьинской области. В 2007–2016 годах учился в общеобразовательной школе № 50 Яккабагского района, в 2016–2019 годах окончил Яккабагский профессиональный колледж по направлению «Автотранспорт». В 2020–2024 годах успешно получил степень бакалавра по направлению <strong>«Информационная безопасность»</strong> в <strong>Национальном университете Узбекистана им. Мирзо Улугбека (НУУз)</strong>.",
      about_p2: "С 2024 года работаю на должности <strong>Сетевого администратора в Банковско-финансовой академии (БМА)</strong>. В настоящее время проживаю в <strong>Яшнабадском районе Ташкента</strong>. Моя специализация — администрирование корпоративных сетей, межсетевые экраны (Firewall), серверы Linux, автоматизация Ansible, кластеры Docker и Kubernetes, GitLab CI/CD, системы мониторинга (Prometheus, Grafana, Loki), а также разработка веб-сайтов и установка систем видеонаблюдения под ключ.",
      feat_performance: "Высокая производительность & High Availability",
      feat_responsive: "Контейнеризация & Кластеры Kubernetes",
      feat_security: "Информационная безопасность & Защита сетей",
      feat_clean_code: "Инфраструктура как код (Ansible & IaC)",

      // Info Rows
      info_birthday_lbl: "Дата рождения",
      info_birthday_val: "30 августа 2001 г.",
      info_birthplace_lbl: "Место рождения",
      info_birthplace_val: "Кашкадарьинская область, Яккабагский район",
      info_workplace_lbl: "Место работы",
      info_workplace_val: "Банковско-финансовая академия (Сетевой админ)",
      info_degree_lbl: "Высшее образование",
      info_degree_val: "НУУз (Информационная безопасность, 2020-2024)",
      info_location_lbl: "Место проживания",
      info_location_val: "г. Ташкент, Яшнабадский район",
      info_freelance_lbl: "Статус занятости",
      info_freelance_val: "Открыт к проектам по DevOps и веб-разработке",
      info_languages_lbl: "Языки",
      info_languages_val: "Узбекский (родной), Русский, Английский",

      // Skills
      skills_tag: "Технологический стек",
      skills_title: "DevOps, Сети и Системное администрирование",
      skills_subtitle: "Инструменты и технологии для проектирования, автоматизации и защиты серверной инфраструктуры",
      skills_cat_linux: "Linux & Скрипты (Scripting)",
      skills_cat_containers: "Контейнеризация & Оркестрация (Docker & K8s)",
      skills_cat_cicd: "CI/CD & Инфраструктура как код (IaC)",
      skills_cat_monitoring: "Мониторинг и Виртуализация (Observability & HA)",
      skills_cat_network: "Корпоративные сети и оборудование (Network Administration)",

      // Services
      services_tag: "Услуги",
      services_title: "Профессиональные IT, Веб и Инфраструктурные Услуги",
      services_subtitle: "Запуск веб-сайтов под ключ от 0 до 100%, настройка серверов и доменов, системы учёта и установка камер видеонаблюдения",

      srv_1_title: "Разработка веб-сайтов (Web Development)",
      srv_1_desc: "Создание современных, адаптивных и быстрых веб-сайтов для учебных центров, частных клиник, магазинов и любых предприятий.",
      srv_1_b1: "Сайты для учебных центров, клиник и бизнеса",
      srv_1_b2: "100% адаптивный дизайн для смартфонов и планшетов",
      srv_1_b3: "Быстрая загрузка и удобная панель управления",

      srv_2_title: "Сервер & Домен (Под ключ от 0 до 100%)",
      srv_2_desc: "Покупка домена (.uz, .com), подбор надежного сервера/хостинга, установка защиты (SSL) и запуск сайта под ключ.",
      srv_2_b1: "Выбор, регистрация домена и настройка DNS",
      srv_2_b2: "Настройка серверов Linux VPS / VDS с нуля",
      srv_2_b3: "Бесплатный SSL-сертификат и стабильность 99.9%",

      srv_3_title: "Системы учёта & CRM платформы",
      srv_3_desc: "Автоматизация учёта платежей, клиентской базы, доходов, расходов и задолженностей для бизнеса, клиник и учебных центров.",
      srv_3_b1: "База клиентов, учеников и пациентов",
      srv_3_b2: "Касса, платежи и финансовая отчётность",
      srv_3_b3: "Мгновенные отчёты и уведомления через Telegram-бота",

      srv_4_title: "Электронные пригласительные (Свадьбы & События)",
      srv_4_desc: "Современные интерактивные сайты-пригласительные для свадеб и торжеств: фоновая музыка, фотогалерея и локация банкетного зала.",
      srv_4_b1: "Премиум анимации и музыкальное сопровождение",
      srv_4_b2: "Локация зала на картах (Google / Яндекс Карты)",
      srv_4_b3: "Онлайн подтверждение присутствия гостей (RSVP)",

      srv_5_title: "Камеры видеонаблюдения (CCTV)",
      srv_5_desc: "Профессиональная установка и настройка качественных IP и HD камер видеонаблюдения для домов, магазинов, офисов, клиник и центров.",
      srv_5_b1: "Качественный монтаж и настройка IP и HD камер",
      srv_5_b2: "Круглосуточный 24/7 онлайн просмотр через смартфон",
      srv_5_b3: "Запись звука, ночное видение и надежный архив",

      srv_6_title: "Локальная сеть (LAN) & Настройка Wi-Fi",
      srv_6_desc: "Прокладка скоростной кабельной сети (LAN) в офисах и предприятиях, создание мощного бесшовного Wi-Fi покрытия и безопасность сети.",
      srv_6_b1: "Монтаж кабельной сети LAN для офисов",
      srv_6_b2: "Широкое бесшовное покрытие Wi-Fi высокой скорости",
      srv_6_b3: "Настройка роутеров, коммутаторов и сетевой защиты",

      // Timeline / Experience & Education
      exp_tag: "Карьера & Образование",
      exp_title: "Образование и профессиональный опыт",
      exp_subtitle: "Путь развития от школы до Банковско-финансовой академии",
      exp_col_edu: "Образование",
      exp_col_work: "Опыт работы",

      edu_1_date: "2020 — 2024",
      edu_1_title: "НУУз им. Мирзо Улугбека",
      edu_1_place: "Факультет прикладной математики — Информационная безопасность",
      edu_1_text: "Окончил бакалавриат по направлению «Информационная безопасность». Освоил криптографию, сетевые протоколы, архитектуру ОС и алгоритмы защиты информации.",

      edu_2_date: "2016 — 2019",
      edu_2_title: "Яккабагский профессиональный колледж",
      edu_2_place: "Направление «Автотранспорт»",
      edu_2_text: "Получил средне-специальное профессиональное образование по техническому автотранспортному направлению.",

      edu_3_date: "2007 — 2016",
      edu_3_title: "Общеобразовательная школа № 50",
      edu_3_place: "Кашкадарьинская область, Яккабагский район",
      edu_3_text: "Успешно окончил 9 классов средней общеобразовательной школы № 50 с отличными оценками.",

      work_1_date: "2024 — по наст. время",
      work_1_title: "Сетевой администратор (Network Administrator)",
      work_1_place: "Банковско-финансовая академия (БМА)",
      work_1_text: "Управление корпоративной и локальной сетью академии, сетевая безопасность (Firewall, VLAN, VPN), бесперебойность серверов, резервное копирование (Backup) и отказоустойчивость IT-систем.",

      work_2_date: "2023 — 2024",
      work_2_title: "DevOps & специалист по веб-инфраструктуре",
      work_2_place: "Фриланс & Контрактные проекты",
      work_2_text: "Настройка серверов (Linux, Nginx, SSL), контейнеризация приложений, настройка CI/CD конвейеров и запуск коммерческих веб-ресурсов.",

      work_3_date: "2022 — 2023",
      work_3_title: "Преподаватель информатики и математики",
      work_3_place: "Академический лицей при Ташкентском архитектурно-строительном университете",
      work_3_text: "Обучал студентов компьютерным сетям, основам алгоритмизации и прикладной математике. Развил навыки наставничества и технической коммуникации.",

      // Contact
      contact_tag: "Контакты",
      contact_title: "Есть проект по веб-сайту, серверам или видеонаблюдению?",
      contact_subtitle: "Свяжитесь со мной для создания сайта под ключ, настройки серверов, автоматизации или установки видеонаблюдения!",
      contact_phone_lbl: "Телефон",
      contact_telegram_lbl: "Telegram",
      contact_insta_lbl: "Instagram",
      contact_email_lbl: "Электронная почта",
      contact_email_desc: "Предложения и сотрудничество",
      contact_loc_lbl: "Текущий адрес",
      contact_location_lbl: "Адрес & Место работы",
      contact_location_val: "г. Ташкент (Банковско-финансовая академия) / Кашкадарья (Яккабаг)",
      contact_loc_val: "г. Ташкент, Яшнабадский район (Место работы: Банковско-финансовая академия)",
      btn_copy: "Скопировать",
      btn_copied: "Скопировано!",
      btn_send_tg: "Написать в Telegram",
      btn_open_profile: "Открыть профиль",
      btn_call: "Позвонить",
      reveal_show: "Показать",
      reveal_hide: "Скрыть",
      contact_form_title: "Отправить сообщение",
      form_name_lbl: "Ваше имя",
      form_name_ph: "Например: Жасур Алиев",
      form_email_lbl: "Ваш Email",
      form_email_ph: "jasur@example.com",
      form_subj_lbl: "Тема",
      form_subj_ph: "Сайт / Сервер / Видеонаблюдение / Проект",
      form_msg_lbl: "Ваше сообщение",
      form_msg_ph: "Кратко расскажите о вашей задаче или проекте...",
      btn_submit: "Отправить через Telegram",
      btn_sending: "Открывается Telegram...",
      toast_tg_sent: "Ваше сообщение успешно отправлено в Telegram!",
      toast_tg_error: "Произошла ошибка при отправке сообщения.",

      // NetLab & Mini-Games
      netlab_title: "Лаборатория Сетевого Админа & Игры",
      netlab_subtitle: "Отражайте DDoS-атаки, обожмите витую пару по T568B или протестируйте консоль Linux/Cisco",
      netlab_tab_fw: "Игра Firewall",
      netlab_tab_cable: "Обжим RJ-45",
      netlab_tab_quiz: "Сетевой Квест",
      netlab_tab_term: "SSH Терминал",
      fw_score_lbl: "Счёт:",
      fw_best_lbl: "Рекорд:",
      fw_wave_lbl: "Волна:",
      fw_uptime_lbl: "Аптайм Сервера",
      fw_skill_emp: "Fail2Ban EMP",
      fw_skill_slow: "Rate Limit (5s)",
      fw_ready_title: "Защита от Кибератак",
      fw_ready_desc: "Нажимайте на красные атаки (DDoS, SQLi, BruteForce), чтобы заблокировать! Зелёные пакеты (HTTPS, DNS) пропускайте.",
      fw_leg_bad: "Красный = Блокируй",
      fw_leg_good: "Зелёный = Пропускай",
      fw_leg_patch: "Золотой = +15% Uptime",
      fw_leg_boss: "Boss = 3x удара",
      fw_start_btn: "Начать Игру",
      fw_over_title: "Сервер Упал!",
      fw_over_desc: "Счёт: {score} | Заблокировано атак: {blocked}",
      fw_restart_btn: "Играть Снова",
      cable_hint_action: "Нажмите на 2 провода по очереди, чтобы поменять местами и собрать стандарт!",
      cable_btn_hint: "Схема",
      cable_btn_test: "Проверить Тестером",
      cable_btn_shuffle: "Перемешать",
      cable_ok: "🎉 LINK UP — 1000 Mbps Full-Duplex! Кабель {std} обжат за {time}s!",
      cable_err: "❌ Совпало {matched}/8 пинов. Исправьте красные контакты!",
      quiz_next_btn: "Следующий сбой",
      quiz_new5_btn: "Новые 5",
      quiz_pool_lbl: "База: 100",
      quiz_restart_btn: "Пройти снова",
      quiz_done_title: "Диагностика завершена!",
      quiz_done_desc: "Вы правильно устранили {score}/5 сетевых инцидентов и стабилизировали инфраструктуру.",
      netlab_tab_fiber: "Оптоволокно",
      netlab_tab_blitz: "Port Blitz",
      fiber_lvl_lbl: "Уровень:",
      fiber_moves_lbl: "Ходы:",
      fiber_hint_txt: "Соедините оптоволоконный путь от ISP к Server (нажимайте клетки)",
      fiber_new_btn: "Новая карта",
      fiber_next_btn: "Следующий уровень",
      fiber_win_txt: "⚡ LINK ESTABLISHED! Ping: 0.4ms ({moves} ходов)",
      blitz_time_lbl: "Осталось",
      blitz_ready_title: "Блиц по Портам и Подсетям (45s)",
      blitz_ready_desc: "Угадайте максимум портов TCP/UDP и масок подсетей IPv4 за 45 секунд!",
      blitz_start_btn: "Старт (45s)",
      blitz_over_title: "Время вышло!",
      blitz_over_desc: "Счёт: {score} | Верных ответов: {hits}",
      blitz_restart_btn: "Играть снова",

      // CV Modal
      cv_modal_title: "Зафар Гулямов — Резюме / CV",
      cv_modal_subtitle: "DevOps Engineer & Network Administrator",
      cv_print_btn: "Печать / Сохранить в PDF",

      // Footer
      footer_copy: "© 2026 Все права защищены. Зафар Гулямов — DevOps Engineer & Network Administrator.",
      toast_copied: "Email скопирован в буфер обмена!",
      toast_form_sent: "Открывается Telegram... Отправьте сообщение @zafar0830!"
    },

    en: {
      // Nav
      nav_home: "Home",
      nav_about: "About",
      nav_skills: "Skills",
      nav_services: "Services",
      nav_experience: "Experience",
      nav_netlab: "NetLab",
      nav_tutorials: "<i class='fa-solid fa-book-open'></i> Darsliklar",
      nav_contact: "Contact",
      nav_cta: "Contact",

      // Hero
      hero_status: "Network Administrator at Banking and Finance Academy | Open to projects",
      hero_greeting: "Hello, my name is",
      hero_name: "Zafar Gulomov",
      hero_prefix: "I am a ",
      hero_desc: "Information Security graduate from the National University of Uzbekistan (NUU). Currently serving as Network Administrator at the Banking and Finance Academy. Specialized in DevOps automation (IaC), CI/CD pipelines, container orchestration (Docker, Kubernetes), 24/7 observability, and enterprise network security.",
      hero_btn_skills: "Tech Stack & Skills",
      hero_btn_contact: "Contact Me",
      hero_btn_cv: "Resume / CV",
      hero_follow: "Connect with me:",
      hero_scroll_hint: "Scroll down to plug in cable",
      nav_status_offline: "OFFLINE",
      nav_status_online: "ONLINE (1 Gbps)",
      noc_status: "BMA CORE NOC &bull; <strong>ONLINE</strong>",
      noc_switch_lbl: "GIGABIT CORE SWITCH (802.1Q)",

      // Stats
      stat_years_num: "4+",
      stat_years_lbl: "Years of IT & DevOps Experience",
      stat_projects_num: "99.9%",
      stat_projects_lbl: "System Reliability (Uptime)",
      stat_tech_num: "25+",
      stat_tech_lbl: "DevOps & Server Technologies",
      stat_code_num: "100%",
      stat_code_lbl: "Cybersecurity Compliance",

      // About
      about_tag: "About Me",
      about_title: "Building secure, resilient, and automated cloud & network infrastructure",
      about_subtitle: "Bridging the gap between Information Security, Network Administration, and modern DevOps methodologies.",
      about_p1: "I am <strong>Zafar Gulomov</strong> — born on August 30, 2001 in the Yakkabog district of Kashkadarya region. In 2007 — 2016, I attended Secondary School No. 50 in Yakkabog, and in 2016 — 2019 studied Autotransport engineering at the Yakkabog Vocational College. In 2020 — 2024, I graduated with a Bachelor's degree in <strong>Information Security</strong> from the prestigious <strong>National University of Uzbekistan (NUU)</strong>.",
      about_p2: "Since 2024, I have been serving as the <strong>Network Administrator at the Banking and Finance Academy</strong>, currently residing in the <strong>Yashnobod district of Tashkent</strong>. My primary focus includes enterprise network administration, perimeter firewalls, Linux servers, Ansible automation, Docker and Kubernetes clusters, GitLab CI/CD, ArgoCD GitOps, and 24/7 observability (Prometheus, Grafana, Loki).",
      feat_performance: "High Availability & Peak Performance",
      feat_responsive: "Containerization & Kubernetes Clusters",
      feat_security: "Information Security & Firewall Hardening",
      feat_clean_code: "Infrastructure as Code (Ansible & IaC)",

      // Info Rows
      info_birthday_lbl: "Birthday",
      info_birthday_val: "August 30, 2001",
      info_birthplace_lbl: "Birthplace",
      info_birthplace_val: "Kashkadarya, Yakkabog district",
      info_workplace_lbl: "Current Workplace",
      info_workplace_val: "Banking and Finance Academy (Net Admin)",
      info_degree_lbl: "Higher Education",
      info_degree_val: "NUU (B.S. in Information Security, 2020-2024)",
      info_location_lbl: "Current Residence",
      info_location_val: "Tashkent city, Yashnobod district",
      info_freelance_lbl: "Availability",
      info_freelance_val: "Open to DevOps & Infrastructure roles",
      info_languages_lbl: "Languages",
      info_languages_val: "Uzbek (Native), Russian, English",

      // Skills
      skills_tag: "Core Technologies",
      skills_title: "DevOps, Network & System Administration",
      skills_subtitle: "Enterprise-grade tooling and frameworks I use to engineer, automate, and safeguard infrastructure",
      skills_cat_linux: "Linux & Scripting",
      skills_cat_containers: "Containerization & Orchestration",
      skills_cat_cicd: "CI/CD & Infrastructure as Code (IaC)",
      skills_cat_monitoring: "Monitoring & Virtualization (Observability & HA)",
      skills_cat_network: "Enterprise Networking & Hardware (Network Administration)",

      // Services
      services_tag: "Services",
      services_title: "Professional IT, Web & Infrastructure Services",
      services_subtitle: "Turnkey website development (0 to 100%), cloud servers, business management systems, and CCTV security camera installation.",

      srv_1_title: "Custom Web Development",
      srv_1_desc: "Modern, responsive, and high-performance websites for educational centers, private medical clinics, and commercial enterprises.",
      srv_1_b1: "Websites for learning centers, clinics & corporate",
      srv_1_b2: "100% mobile-friendly responsive design",
      srv_1_b3: "Fast load times & intuitive admin panel",

      srv_2_title: "Server, Domain & Hosting (Turnkey)",
      srv_2_desc: "Complete turnkey deployment: domain registration, optimal VPS/cloud server provisioning, SSL security hardening, and zero-downtime launch.",
      srv_2_b1: "Domain (.uz/.com) registration & DNS setup",
      srv_2_b2: "Linux VPS/VDS server setup from scratch",
      srv_2_b3: "Free SSL certificate & 99.9% uptime guarantee",

      srv_3_title: "Billing & CRM Business Systems",
      srv_3_desc: "Tailored management platforms for tracking student/patient records, client invoicing, cash flow, debt management, and financial reporting.",
      srv_3_b1: "Client, student, and patient database",
      srv_3_b2: "Cash flow, invoices & financial tracking",
      srv_3_b3: "Instant Telegram bot alerts & analytics",

      srv_4_title: "Digital Wedding & Event Invitations",
      srv_4_desc: "Interactive, animated digital wedding and event invitation websites featuring custom music, photo galleries, and GPS venue navigation.",
      srv_4_b1: "Interactive animations with background music",
      srv_4_b2: "Interactive map location (Google/Yandex Maps)",
      srv_4_b3: "Guest RSVP & online attendance confirmation",

      srv_5_title: "CCTV & Video Surveillance Systems",
      srv_5_desc: "Professional installation and configuration of IP & HD security cameras for homes, offices, retail stores, clinics, and learning centers.",
      srv_5_b1: "Professional IP & HD camera installation",
      srv_5_b2: "24/7 real-time remote smartphone monitoring",
      srv_5_b3: "Night vision, audio recording & video archive",

      srv_6_title: "Local Network (LAN) & Wi-Fi Setup",
      srv_6_desc: "Structured cabling, high-speed enterprise Wi-Fi mesh deployment, router/firewall configuration, and ongoing IT systems maintenance.",
      srv_6_b1: "Structured network cabling (LAN) for offices",
      srv_6_b2: "High-speed seamless Wi-Fi coverage",
      srv_6_b3: "Router, switch & firewall network security",

      // Timeline / Experience & Education
      exp_tag: "Career & Education",
      exp_title: "Education & Career Milestones",
      exp_subtitle: "Educational foundation from school to the Banking and Finance Academy",
      exp_col_edu: "Education",
      exp_col_work: "Professional Experience",

      edu_1_date: "2020 — 2024",
      edu_1_title: "National University of Uzbekistan (NUU)",
      edu_1_place: "Faculty of Applied Mathematics — Information Security",
      edu_1_text: "Graduated with a Bachelor's degree in Information Security. Mastered advanced cryptography, network security protocols, system architecture, and defensive computing.",

      edu_2_date: "2016 — 2019",
      edu_2_title: "Yakkabog Vocational College",
      edu_2_place: "Autotransport Engineering",
      edu_2_text: "Completed technical specialized secondary education in autotransport and mechanical systems in Yakkabog district.",

      edu_3_date: "2007 — 2016",
      edu_3_title: "Secondary School No. 50",
      edu_3_place: "Kashkadarya, Yakkabog district",
      edu_3_text: "Successfully completed 9 years of primary and secondary education at School No. 50 in Yakkabog district with high marks.",

      work_1_date: "2024 — Present",
      work_1_title: "Network Administrator (Tarmoq Administratori)",
      work_1_place: "Banking and Finance Academy (BMA)",
      work_1_text: "Managing corporate enterprise networks, firewall configurations (pfSense, OPNsense), server uptime, data redundancy (Backups), system access controls, and overall IT infrastructure resilience.",

      work_2_date: "2023 — 2024",
      work_2_title: "DevOps & Web Infrastructure Specialist",
      work_2_place: "Freelance & Commercial Contracts",
      work_2_text: "Server setup (Linux, Nginx, SSL), containerizing web applications, automating deployment pipelines (CI/CD), and infrastructure troubleshooting.",

      work_3_date: "2022 — 2023",
      work_3_title: "Computer Science & Mathematics Instructor",
      work_3_place: "Academic Lyceum of Tashkent Architecture University",
      work_3_text: "Taught algorithmic thinking, computer networks, and practical mathematics to students. Developed strong leadership and communication skills.",

      // Contact
      contact_tag: "Get In Touch",
      contact_title: "Have an Infrastructure or DevOps Challenge?",
      contact_subtitle: "Available for enterprise inquiries, DevOps consulting, and technical collaboration. Feel free to reach out!",
      contact_phone_lbl: "Phone",
      contact_telegram_lbl: "Telegram",
      contact_insta_lbl: "Instagram",
      contact_email_lbl: "Email Address",
      contact_email_desc: "Project inquiries & collaboration",
      contact_loc_lbl: "Current Location",
      contact_location_lbl: "Location & Workplace",
      contact_location_val: "Tashkent city (Banking and Finance Academy) / Kashkadarya (Yakkabog)",
      contact_loc_val: "Tashkent city, Yashnobod district (Workplace: Banking & Finance Academy)",
      btn_copy: "Copy",
      btn_copied: "Copied!",
      btn_send_tg: "Chat on Telegram",
      btn_open_profile: "Open Profile",
      btn_call: "Call Now",
      reveal_show: "Show",
      reveal_hide: "Hide",
      contact_form_title: "Send a Message",
      form_name_lbl: "Your Name",
      form_name_ph: "e.g. John Doe",
      form_email_lbl: "Your Email",
      form_email_ph: "john@example.com",
      form_subj_lbl: "Subject",
      form_subj_ph: "DevOps / Infrastructure Inquiry",
      form_msg_lbl: "Message",
      form_msg_ph: "Tell me about your server or infrastructure requirements...",
      btn_submit: "Send via Telegram",
      btn_sending: "Opening Telegram...",
      toast_tg_sent: "Your message was automatically sent to Telegram!",
      toast_tg_error: "Error sending message. Opening direct chat...",

      // NetLab & Mini-Games
      netlab_title: "NetAdmin Interactive Lab & Mini-Games",
      netlab_subtitle: "Deflect DDoS attacks, crimp an RJ-45 Ethernet cable (T568B), or test the simulated Linux/Cisco CLI",
      netlab_tab_fw: "Firewall Game",
      netlab_tab_cable: "RJ-45 Crimper",
      netlab_tab_quiz: "Net Rescue",
      netlab_tab_term: "SSH Terminal",
      fw_score_lbl: "Score:",
      fw_best_lbl: "Best:",
      fw_wave_lbl: "Wave:",
      fw_uptime_lbl: "Server Uptime",
      fw_skill_emp: "Fail2Ban EMP",
      fw_skill_slow: "Rate Limit (5s)",
      fw_ready_title: "Firewall Defense Arcade",
      fw_ready_desc: "Tap red threats (DDoS, SQLi, BruteForce) to block them! Let green legitimate packets (HTTPS, DNS) reach the server.",
      fw_leg_bad: "Red = Tap to Block",
      fw_leg_good: "Green = Let Pass",
      fw_leg_patch: "Gold = +15% Uptime",
      fw_leg_boss: "Boss = 3x hits",
      fw_start_btn: "Start Defense",
      fw_over_title: "Server Down!",
      fw_over_desc: "Final Score: {score} | Threats Blocked: {blocked}",
      fw_restart_btn: "Play Again",
      cable_hint_action: "Tap any 2 wires in sequence to swap positions and match the standard!",
      cable_btn_hint: "Pinout",
      cable_btn_test: "Crimp & Test",
      cable_btn_shuffle: "Shuffle",
      cable_ok: "🎉 LINK UP — 1000 Mbps Full-Duplex! {std} crimped cleanly in {time}s!",
      cable_err: "❌ {matched}/8 pins matched. Swap the wires under red LEDs!",
      quiz_next_btn: "Next Incident",
      quiz_new5_btn: "New 5",
      quiz_pool_lbl: "100 Q Pool",
      quiz_restart_btn: "Restart Quest",
      quiz_done_title: "Network Stabilized!",
      quiz_done_desc: "You correctly diagnosed {score}/5 real-world network incidents.",
      netlab_tab_fiber: "Fiber Route",
      netlab_tab_blitz: "Port Blitz",
      fiber_lvl_lbl: "Level:",
      fiber_moves_lbl: "Moves:",
      fiber_hint_txt: "Tap tiles to route the optical fiber link from ISP Router to Core Server",
      fiber_new_btn: "New Map",
      fiber_next_btn: "Next Level",
      fiber_win_txt: "⚡ LINK ESTABLISHED! Ping: 0.4ms ({moves} moves)",
      blitz_time_lbl: "Time Left",
      blitz_ready_title: "Port & Subnet Speed Blitz (45s)",
      blitz_ready_desc: "Match as many TCP/UDP ports and IPv4 CIDR subnet masks as fast as you can in 45 seconds!",
      blitz_start_btn: "Start Blitz (45s)",
      blitz_over_title: "Time's Up!",
      blitz_over_desc: "Final Score: {score} | Correct Answers: {hits}",
      blitz_restart_btn: "Play Again",

      // CV Modal
      cv_modal_title: "Zafar Gulomov — Resume / CV",
      cv_modal_subtitle: "DevOps Engineer & Network Administrator",
      cv_print_btn: "Print / Save PDF",

      // Footer
      footer_copy: "© 2026 All Rights Reserved. Zafar Gulomov — DevOps Engineer & Network Administrator.",
      toast_copied: "Email copied to clipboard!",
      toast_form_sent: "Opening Telegram... Send your message to @zafar0830!"
    }
  };

  // --------------------------------------------------------------------------
  // 2. STATE & PERMANENT DARK THEME
  // --------------------------------------------------------------------------
  let currentLang = localStorage.getItem('zg_lang') || 'uz';
  localStorage.removeItem('zg_theme');
  document.body.classList.remove('light-theme');

  const langToggleBtn = document.getElementById('lang-toggle-btn');

  // --------------------------------------------------------------------------
  // 3. MULTI-LANGUAGE DROPDOWN CONTROLLER (UZ, CR, RU, EN)
  // --------------------------------------------------------------------------
  const langDropdown = document.getElementById('lang-dropdown');
  const currentLangText = document.getElementById('current-lang-text');
  const langItems = document.querySelectorAll('.lang-item');

  const langBadgeMap = {
    uz: 'UZ',
    cr: 'КР',
    ru: 'RU',
    en: 'EN'
  };

  function applyLanguage(lang) {
    if (!translations[lang]) lang = 'uz';
    currentLang = lang;
    localStorage.setItem('zg_lang', lang);

    if (currentLangText) {
      currentLangText.textContent = langBadgeMap[lang] || lang.toUpperCase();
    }

    langItems.forEach(item => {
      if (item.getAttribute('data-lang') === lang) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key] !== undefined) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.setAttribute('placeholder', translations[lang][key]);
        } else {
          el.innerHTML = translations[lang][key];
        }
      }
    });

    document.documentElement.setAttribute('lang', lang === 'cr' ? 'uz' : lang);
    startTypingEffect();
    window.dispatchEvent(new CustomEvent('zg-lang-changed', { detail: lang }));
  }

  if (langToggleBtn && langDropdown) {
    langToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langDropdown.classList.toggle('open');
      const isOpen = langDropdown.classList.contains('open');
      langToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    langItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const selected = item.getAttribute('data-lang');
        applyLanguage(selected);
        langDropdown.classList.remove('open');
        langToggleBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!langDropdown.contains(e.target)) {
        langDropdown.classList.remove('open');
        langToggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // --------------------------------------------------------------------------
  // 4. DYNAMIC TYPING EFFECT
  // --------------------------------------------------------------------------
  const typedTarget = document.getElementById('typed-text');
  let typeTimer = null;
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const typingWords = {
    uz: [
      "Tarmoq Administratori (BMA)",
      "Cisco & MikroTik Tarmoq Muhandisi",
      "DevOps & Server Infratuzilmasi",
      "Axborot Xavfsizligi & Kiberhimoya",
      "Veb-saytlar Muhandisi (Full-Stack)",
      "IP Videokuzatuv & CCTV Tizimlari"
    ],
    cr: [
      "Тармоқ Администратори (БМА)",
      "Cisco & MikroTik Тармоқ Муҳандиси",
      "DevOps & Сервер Инфратузилмаси",
      "Ахборот Хавфсизлиги & Киберҳимоя",
      "Веб-сайтлар Муҳандиси (Full-Stack)",
      "IP Видеокузатув & CCTV Тизимлари"
    ],
    ru: [
      "Сетевой администратор (БМА)",
      "Инженер сетей Cisco & MikroTik",
      "DevOps & Инфраструктура серверов",
      "Информационная безопасность & Защита",
      "Веб-разработчик (Full-Stack)",
      "IP Видеонаблюдение & Системы CCTV"
    ],
    en: [
      "Network Administrator (BMA)",
      "Cisco & MikroTik Network Engineer",
      "DevOps & Cloud Infrastructure",
      "Cybersecurity & Threat Defense",
      "Full-Stack Web Developer",
      "IP Video Surveillance & CCTV"
    ]
  };

  function startTypingEffect() {
    if (!typedTarget) return;
    clearTimeout(typeTimer);
    wordIndex = 0;
    charIndex = 0;
    isDeleting = false;
    typeLoop();
  }

  function typeLoop() {
    const list = typingWords[currentLang] || typingWords.uz;
    const currentWord = list[wordIndex % list.length];

    if (isDeleting) {
      typedTarget.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedTarget.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 35 : 90;

    if (!isDeleting && charIndex === currentWord.length) {
      speed = 1900;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex++;
      speed = 350;
    }

    typeTimer = setTimeout(typeLoop, speed);
  }

  // --------------------------------------------------------------------------
  // 5. NAVBAR SCROLL EFFECT & MOBILE MENU
  // --------------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const navToggler = document.getElementById('nav-toggler');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    updateActiveNavLink();

    const scrollTopBtn = document.getElementById('scroll-top-btn');
    if (scrollTopBtn) {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }
  });

  if (navToggler && navMenu) {
    navToggler.addEventListener('click', () => {
      navToggler.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggler.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });

    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        navToggler.classList.remove('open');
        navMenu.classList.remove('open');
      }
    });
  }

  const sections = document.querySelectorAll('section[id]');
  function updateActiveNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(sec => {
      const secHeight = sec.offsetHeight;
      const secTop = sec.offsetTop - 120;
      const secId = sec.getAttribute('id');

      if (scrollY >= secTop && scrollY < secTop + secHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${secId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // --------------------------------------------------------------------------
  // 6. COPY EMAIL TO CLIPBOARD WITH TOAST
  // --------------------------------------------------------------------------
  const copyEmailBtns = document.querySelectorAll('.copy-email-btn');
  const toastContainer = document.getElementById('toast-container');
  const toastMsg = document.getElementById('toast-message');

  function showToast(text) {
    if (!toastContainer) return;
    toastMsg.textContent = text;
    toastContainer.classList.add('show');
    setTimeout(() => {
      toastContainer.classList.remove('show');
    }, 3500);
  }

  copyEmailBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const email = "zgulomov763@gmail.com";
      navigator.clipboard.writeText(email).then(() => {
        showToast(translations[currentLang].toast_copied);
      }).catch(() => {
        showToast(translations[currentLang].toast_copied);
      });
    });
  });



  // --------------------------------------------------------------------------
  // 7. INTERACTIVE CONTACT FORM (TELEGRAM BOT ORQALI AVTOMATIK YUBORISH)
  // --------------------------------------------------------------------------
  // Telegram Bot sozlamalari:
  // Bot yaratish: Telegramda @BotFather -> /newbot -> Bot Token olinadi.
  // Chat ID bilish: Telegramda @userinfobot -> shaxsiy Id raqami olinadi.
  const TELEGRAM_CONFIG = {
    botToken: "", // Masalan: "7123456789:AAH..."
    chatId: "",   // Masalan: "123456789"
  };

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  const contactForm = document.getElementById('contact-form');
  const contactSubmitBtn = document.getElementById('contact-submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const subjectInput = document.getElementById('contact-subject');
      const messageInput = document.getElementById('contact-message');

      const name = nameInput ? nameInput.value.trim() : '';
      const subject = subjectInput ? subjectInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      if (!name || !message) {
        alert(currentLang === 'uz' ? "Iltimos, ismingiz va xabaringizni kiriting." : "Please enter your name and message.");
        return;
      }

      // Format Telegram message for direct chat with @zafar0830
      const directText = encodeURIComponent(
        `Salom Zafar!\n\n👤 Ismim: ${name}\n📌 Mavzu: ${subject || "Loyiha / Hamkorlik taklifi"}\n\n💬 Xabar:\n${message}`
      );

      // Check if botToken is configured
      const isBotConfigured = TELEGRAM_CONFIG.botToken && 
                              TELEGRAM_CONFIG.chatId && 
                              !TELEGRAM_CONFIG.botToken.includes('...') &&
                              !TELEGRAM_CONFIG.chatId.includes('...');

      // Loading state
      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.innerHTML = `<i class="fa-brands fa-telegram fa-bounce"></i> <span>${translations[currentLang].btn_sending || 'Yuborilmoqda...'}</span>`;
      }

      const localeMap = { uz: 'uz-UZ', cr: 'uz-Cyrl-UZ', ru: 'ru-RU', en: 'en-US' };
      const formattedDate = new Date().toLocaleString(localeMap[currentLang] || 'uz-UZ', {
        dateStyle: 'medium',
        timeStyle: 'short'
      });

      if (isBotConfigured) {
        const textPayload = 
`🚀 <b>Yangi xabar keldi (Portfolio saytidan)</b>
━━━━━━━━━━━━━━━━━━━━
👤 <b>Ismi:</b> ${escapeHtml(name)}
📌 <b>Mavzu:</b> ${escapeHtml(subject || "Ko'rsatilmadi")}

💬 <b>Xabar:</b>
${escapeHtml(message)}
━━━━━━━━━━━━━━━━━━━━
📅 <b>Vaqti:</b> ${formattedDate}
🌐 <b>Sayt:</b> Zafar Gulomov Portfolio`;

        try {
          const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_CONFIG.botToken}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: TELEGRAM_CONFIG.chatId,
              text: textPayload,
              parse_mode: 'HTML'
            })
          });

          const data = await response.json();

          if (data.ok) {
            showToast(translations[currentLang].toast_tg_sent || "Xabaringiz Telegramga muvaffaqiyatli yetkazildi!");
            contactForm.reset();
          } else {
            console.error("Telegram API Error:", data);
            window.open(`https://t.me/zafar0830?text=${directText}`, '_blank');
          }
        } catch (error) {
          console.error("Network Error:", error);
          window.open(`https://t.me/zafar0830?text=${directText}`, '_blank');
        } finally {
          if (contactSubmitBtn) {
            contactSubmitBtn.disabled = false;
            contactSubmitBtn.innerHTML = `<i class="fa-brands fa-telegram"></i> <span data-i18n="btn_submit">${translations[currentLang].btn_submit}</span>`;
          }
        }
      } else {
        // Automatically open Telegram chat with @zafar0830 with filled message
        window.open(`https://t.me/zafar0830?text=${directText}`, '_blank');
        showToast(translations[currentLang].toast_form_sent);
        contactForm.reset();

        if (contactSubmitBtn) {
          contactSubmitBtn.disabled = false;
          contactSubmitBtn.innerHTML = `<i class="fa-brands fa-telegram"></i> <span data-i18n="btn_submit">${translations[currentLang].btn_submit}</span>`;
        }
      }
    });
  }

  // --------------------------------------------------------------------------
  // 8. SCROLL TO TOP BUTTON
  // --------------------------------------------------------------------------
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --------------------------------------------------------------------------
  // 9. INTERACTIVE CV MODAL CONTROLS
  // --------------------------------------------------------------------------
  const cvModal = document.getElementById('cv-modal');
  const openCvBtns = document.querySelectorAll('.open-cv-modal-btn');
  const closeCvBtn = document.getElementById('close-cv-btn');

  function openCV() {
    if (cvModal) {
      cvModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeCV() {
    if (cvModal) {
      cvModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  openCvBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCV();
    });
  });

  if (closeCvBtn) {
    closeCvBtn.addEventListener('click', closeCV);
  }

  if (cvModal) {
    cvModal.addEventListener('click', (e) => {
      if (e.target === cvModal) {
        closeCV();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && cvModal.classList.contains('active')) {
        closeCV();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 10. SCROLL REVEAL & STATS COUNTER ANIMATIONS
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateStatsCounters() {
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    statNumbers.forEach(stat => {
      const target = parseFloat(stat.getAttribute('data-target'));
      const suffix = stat.getAttribute('data-suffix') || '';
      const decimals = parseInt(stat.getAttribute('data-decimals') || '0', 10);
      const duration = 1800; // ms
      const startTime = performance.now();

      function step(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutQuart
        const ease = 1 - Math.pow(1 - progress, 4);
        const currentVal = (ease * target).toFixed(decimals);
        stat.textContent = currentVal + suffix;

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          stat.textContent = (decimals > 0 ? target.toFixed(decimals) : target) + suffix;
        }
      }

      requestAnimationFrame(step);
    });
  }

  function revealVisibleInViewport() {
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    revealElements.forEach(el => {
      if (!el.classList.contains('revealed')) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 120) {
          el.classList.add('revealed');
        }
      }
    });
  }

  if (!prefersReducedMotion && 'IntersectionObserver' in window && window.innerWidth > 768) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.01,
      rootMargin: '80px 0px 80px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
    window.addEventListener('scroll', revealVisibleInViewport, { passive: true });
    setTimeout(revealVisibleInViewport, 250);
  } else {
    // Immediate reveal on mobile or reduced-motion so nothing is ever hidden
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // Animated Numbers for Stats Strip (all viewports)
  const statsStrip = document.querySelector('.stats-strip');
  let countersAnimated = false;
  if (statsStrip && 'IntersectionObserver' in window && !prefersReducedMotion) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          animateStatsCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    statsObserver.observe(statsStrip);
  } else if (statsStrip) {
    animateStatsCounters();
  }

  // ==========================================================================
  // 12. INTERACTIVE NETWORK TOPOLOGY CANVAS (Network Administrator Core Engine)
  // ==========================================================================
  function initNetworkTopology() {
    const canvas = document.getElementById('network-topology-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let packets = [];
    const maxDistance = 145;
    const mouse = { x: -9999, y: -9999, active: false };

    // Core network labels
    const nodeLabels = ['CORE-SW-01', 'GW-10.1', 'VLAN-10', 'VLAN-20', 'FIREWALL', 'BGP-PEER', 'NOC-SRV', 'DNS-CORE'];

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createTopology();
    }

    function createTopology() {
      nodes = [];
      packets = [];
      const isMobile = width < 768;
      const nodeCount = isMobile ? 22 : 44;

      const colors = [
        '#06b6d4', // Cyan
        '#0ea5e9', // Sky blue
        '#10b981', // Emerald
        '#6366f1', // Indigo
        '#8b5cf6'  // Violet
      ];

      for (let i = 0; i < nodeCount; i++) {
        const hasLabel = i < nodeLabels.length && !isMobile;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: hasLabel ? 3.5 : (Math.random() * 1.5 + 2),
          color: colors[i % colors.length],
          label: hasLabel ? nodeLabels[i] : null,
          pulseRadius: 0,
          pulseAlpha: 0,
          id: i
        });
      }

      const packetCount = isMobile ? 8 : 16;
      for (let p = 0; p < packetCount; p++) {
        spawnPacket();
      }
    }

    function spawnPacket() {
      if (nodes.length < 2) return;
      const srcIdx = Math.floor(Math.random() * nodes.length);
      const srcNode = nodes[srcIdx];

      const neighbors = [];
      for (let j = 0; j < nodes.length; j++) {
        if (j === srcIdx) continue;
        const dx = nodes[j].x - srcNode.x;
        const dy = nodes[j].y - srcNode.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDistance) {
          neighbors.push(nodes[j]);
        }
      }

      if (neighbors.length > 0) {
        const tgt = neighbors[Math.floor(Math.random() * neighbors.length)];
        packets.push({
          src: srcNode,
          tgt: tgt,
          progress: Math.random() * 0.5,
          speed: Math.random() * 0.008 + 0.005,
          color: srcNode.color
        });
      }
    }

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      mouse.active = false;
    });

    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resizeCanvas, 150);
    }, { passive: true });

    function renderTopology() {
      if (document.hidden) {
        requestAnimationFrame(renderTopology);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const isLight = document.body.classList.contains('light-theme');
      const baseLineAlpha = isLight ? 0.12 : 0.22;

      // 1. Move nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (n.pulseAlpha > 0) {
          n.pulseRadius += 0.5;
          n.pulseAlpha -= 0.025;
        }
      }

      // 2. Draw connections (fiber optic links)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * baseLineAlpha;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = isLight
              ? `rgba(99, 102, 241, ${alpha * 0.8})`
              : `rgba(6, 182, 212, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Mouse cursor link (Terminal Client)
        if (mouse.active) {
          const mdx = mouse.x - a.x;
          const mdy = mouse.y - a.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < 160) {
            const mAlpha = (1 - mdist / 160) * 0.45;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = isLight
              ? `rgba(99, 102, 241, ${mAlpha})`
              : `rgba(0, 240, 255, ${mAlpha})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }

      // 3. Update & Draw Packets
      for (let p = packets.length - 1; p >= 0; p--) {
        const pkt = packets[p];
        pkt.progress += pkt.speed;

        if (pkt.progress >= 1) {
          pkt.tgt.pulseRadius = pkt.tgt.radius;
          pkt.tgt.pulseAlpha = 0.85;

          const neighbors = [];
          for (let j = 0; j < nodes.length; j++) {
            if (nodes[j] === pkt.tgt) continue;
            const dist = Math.hypot(nodes[j].x - pkt.tgt.x, nodes[j].y - pkt.tgt.y);
            if (dist < maxDistance) neighbors.push(nodes[j]);
          }

          if (neighbors.length > 0) {
            pkt.src = pkt.tgt;
            pkt.tgt = neighbors[Math.floor(Math.random() * neighbors.length)];
            pkt.progress = 0;
            pkt.color = pkt.src.color;
          } else {
            packets.splice(p, 1);
            spawnPacket();
            continue;
          }
        }

        const px = pkt.src.x + (pkt.tgt.x - pkt.src.x) * pkt.progress;
        const py = pkt.src.y + (pkt.tgt.y - pkt.src.y) * pkt.progress;

        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? '#4f46e5' : '#00f0ff';
        ctx.shadowColor = isLight ? '#4f46e5' : '#00f0ff';
        ctx.shadowBlur = isLight ? 4 : 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      while (packets.length < (width < 768 ? 8 : 16)) {
        spawnPacket();
      }

      // 4. Draw Nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (n.pulseAlpha > 0) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.pulseRadius + 4, 0, Math.PI * 2);
          ctx.strokeStyle = isLight
            ? `rgba(99, 102, 241, ${n.pulseAlpha * 0.6})`
            : `rgba(6, 182, 212, ${n.pulseAlpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? '#4338ca' : n.color;
        ctx.shadowColor = n.color;
        ctx.shadowBlur = isLight ? 3 : 6;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (n.label) {
          ctx.font = '9px "Fira Code", monospace';
          ctx.fillStyle = isLight ? 'rgba(30, 41, 59, 0.75)' : 'rgba(148, 163, 184, 0.75)';
          ctx.fillText(n.label, n.x + 8, n.y + 3);
        }
      }

      if (mouse.active) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#10b981';
        ctx.shadowColor = '#10b981';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      requestAnimationFrame(renderTopology);
    }

    resizeCanvas();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      renderTopology();
    }
  }

  // --------------------------------------------------------------------------
  // 10. NETADMIN INTERACTIVE LAB & MINI-GAMES (UPGRADED PRO EDITION)
  // --------------------------------------------------------------------------
  function initNetLab() {
    const netlabSection = document.getElementById('netlab');
    if (!netlabSection) return;

    function t(key, vars = {}) {
      const dict = translations[currentLang] || translations.uz;
      let str = dict[key] !== undefined ? dict[key] : (translations.uz[key] || key);
      Object.keys(vars).forEach(k => {
        str = str.replace(`{${k}}`, vars[k]);
      });
      return str;
    }

    // --- Synthesized Web Audio FX (Zero external files needed) ---
    let soundEnabled = true;
    let audioCtx = null;

    function playSound(kind) {
      if (!soundEnabled) return;
      try {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        if (!audioCtx) audioCtx = new AudioCtor();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        if (kind === 'zap') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(660, now);
          osc.frequency.exponentialRampToValueAtTime(220, now + 0.09);
          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
          osc.start(now);
          osc.stop(now + 0.1);
        } else if (kind === 'good') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
          osc.start(now);
          osc.stop(now + 0.14);
        } else if (kind === 'hit') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(150, now);
          osc.frequency.exponentialRampToValueAtTime(55, now + 0.18);
          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
          osc.start(now);
          osc.stop(now + 0.2);
        } else if (kind === 'emp') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(920, now);
          osc.frequency.exponentialRampToValueAtTime(90, now + 0.32);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
          osc.start(now);
          osc.stop(now + 0.35);
        } else if (kind === 'tick') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(780, now);
          gain.gain.setValueAtTime(0.05, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
          osc.start(now);
          osc.stop(now + 0.055);
        } else if (kind === 'win') {
          [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.type = 'triangle';
            o.frequency.setValueAtTime(freq, now + i * 0.07);
            g.gain.setValueAtTime(0.08, now + i * 0.07);
            g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.22);
            o.connect(g);
            g.connect(audioCtx.destination);
            o.start(now + i * 0.07);
            o.stop(now + i * 0.07 + 0.23);
          });
        }
      } catch (e) {}
    }

    // --- Tab Switching ---
    const tabs = document.querySelectorAll('.netlab-tab');
    const panels = document.querySelectorAll('.netlab-panel');
    let activeTab = 'fiber';

    // ========================================================================
    // 10.1 FIREWALL DEFENDER ARCADE (Lasers, Combo, Boss Wave, EMP & Slow-Mo)
    // ========================================================================
    const canvas = document.getElementById('fw-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const arenaWrap = document.getElementById('fw-arena-wrap');
    const overlay = document.getElementById('fw-overlay');
    const overlayTitle = document.getElementById('fw-overlay-title');
    const overlayDesc = document.getElementById('fw-overlay-desc');
    const startBtn = document.getElementById('fw-start-btn');
    const scoreEl = document.getElementById('fw-score');
    const comboEl = document.getElementById('fw-combo');
    const bestEl = document.getElementById('fw-best');
    const waveEl = document.getElementById('fw-wave');
    const uptimeValEl = document.getElementById('fw-uptime-val');
    const uptimeFillEl = document.getElementById('fw-uptime-fill');
    const soundBtn = document.getElementById('fw-sound-btn');
    const empBtn = document.getElementById('fw-emp-btn');
    const empStatusEl = document.getElementById('fw-emp-status');
    const slowBtn = document.getElementById('fw-slow-btn');
    const slowStatusEl = document.getElementById('fw-slow-status');

    let fwState = {
      running: false,
      score: 0,
      combo: 1,
      streak: 0,
      best: parseInt(localStorage.getItem('zg_fw_best') || '0', 10) || 0,
      uptime: 100,
      wave: 1,
      lastBossWave: 0,
      blocked: 0,
      empCharge: 0,
      slowRemain: 0,
      slowCooldown: 0,
      packets: [],
      fx: [],
      lasers: [],
      particles: [],
      lastTime: 0,
      spawnAcc: 0,
      flashAlpha: 0,
      empRing: 0,
      width: 600,
      height: 360,
      rafId: null
    };

    if (bestEl) bestEl.textContent = String(fwState.best);

    const BAD_LABELS = ['DDoS', 'SYN Flood', 'SQLi', 'BruteForce', 'PortScan', 'ARP Spoof', 'Ransom'];
    const GOOD_LABELS = ['HTTPS :443', 'DNS :53', 'SSH Auth', 'Grafana', 'Ping OK'];
    const BOSS_LABELS = ['ZERO-DAY BOSS', 'MIRAI BOTNET', 'RANSOM KING'];

    function drawRoundRect(c, x, y, w, h, r) {
      const radius = Math.min(r, w / 2, h / 2);
      c.beginPath();
      c.moveTo(x + radius, y);
      c.arcTo(x + w, y, x + w, y + h, radius);
      c.arcTo(x + w, y + h, x, y + h, radius);
      c.arcTo(x, y + h, x, y, radius);
      c.arcTo(x, y, x + w, y, radius);
      c.closePath();
    }

    function triggerScreenShake() {
      if (!arenaWrap) return;
      arenaWrap.classList.remove('shake');
      void arenaWrap.offsetWidth;
      arenaWrap.classList.add('shake');
    }

    function resizeFwCanvas() {
      if (!canvas) return;
      const wrap = canvas.parentElement;
      if (!wrap) return;
      const w = wrap.clientWidth || 320;
      const h = wrap.clientHeight || 340;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      fwState.width = w;
      fwState.height = h;
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function updateFwHud() {
      if (scoreEl) scoreEl.textContent = String(fwState.score);
      if (comboEl) comboEl.textContent = `x${fwState.combo}`;
      if (bestEl) bestEl.textContent = String(fwState.best);
      if (waveEl) waveEl.textContent = String(fwState.wave);
      if (uptimeValEl) uptimeValEl.textContent = `${fwState.uptime}%`;
      if (uptimeFillEl) {
        uptimeFillEl.style.width = `${fwState.uptime}%`;
        if (fwState.uptime > 60) {
          uptimeFillEl.style.background = 'linear-gradient(90deg, #10b981, #06b6d4)';
        } else if (fwState.uptime > 30) {
          uptimeFillEl.style.background = 'linear-gradient(90deg, #f59e0b, #fbbf24)';
        } else {
          uptimeFillEl.style.background = 'linear-gradient(90deg, #ef4444, #f43f5e)';
        }
      }

      if (empBtn && empStatusEl) {
        const ready = fwState.running && fwState.empCharge >= 8;
        empBtn.disabled = !ready;
        empStatusEl.textContent = ready ? 'READY!' : `${Math.min(8, fwState.empCharge)}/8`;
      }
      if (slowBtn && slowStatusEl) {
        const ready = fwState.running && fwState.slowRemain <= 0 && fwState.slowCooldown <= 0;
        slowBtn.disabled = !ready;
        if (fwState.slowRemain > 0) {
          slowStatusEl.textContent = `${Math.ceil(fwState.slowRemain)}s`;
        } else if (fwState.slowCooldown > 0) {
          slowStatusEl.textContent = `${Math.ceil(fwState.slowCooldown)}s`;
        } else {
          slowStatusEl.textContent = 'Ready';
        }
      }
      if (arenaWrap) {
        arenaWrap.classList.toggle('slow-active', fwState.slowRemain > 0);
      }
    }

    function spawnFwPacket(forceBoss = false) {
      const w = fwState.width;
      let kind = 'bad';
      if (forceBoss) {
        kind = 'boss';
      } else {
        const roll = Math.random();
        if (roll > 0.92 && fwState.uptime < 95) {
          kind = 'patch';
        } else if (roll > 0.62) {
          kind = 'good';
        }
      }

      const label = kind === 'boss'
        ? BOSS_LABELS[Math.floor(Math.random() * BOSS_LABELS.length)]
        : kind === 'bad'
          ? BAD_LABELS[Math.floor(Math.random() * BAD_LABELS.length)]
          : kind === 'good'
            ? GOOD_LABELS[Math.floor(Math.random() * GOOD_LABELS.length)]
            : 'PATCH +15%';

      const pillW = kind === 'boss' ? Math.min(165, w - 32) : Math.min(118, Math.max(84, label.length * 8.5 + 24));
      const pillH = kind === 'boss' ? 40 : 32;
      const margin = 12;
      const maxX = Math.max(margin, w - pillW - margin);
      const x = margin + Math.random() * (maxX - margin);
      const baseSpeed = 68 + (fwState.wave - 1) * 14 + Math.random() * 26;
      const vy = kind === 'boss' ? baseSpeed * 0.58 : kind === 'patch' ? baseSpeed * 0.92 : baseSpeed;

      fwState.packets.push({
        kind,
        label,
        x,
        y: -pillH,
        w: pillW,
        h: pillH,
        vy,
        hp: kind === 'boss' ? 3 : 1,
        maxHp: kind === 'boss' ? 3 : 1
      });
    }

    function addFwBurst(cx, cy, color, count = 12) {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.35;
        const spd = 45 + Math.random() * 110;
        fwState.particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          life: 0.48,
          color
        });
      }
    }

    function endFwGame() {
      fwState.running = false;
      fwState.slowRemain = 0;
      if (fwState.rafId) {
        cancelAnimationFrame(fwState.rafId);
        fwState.rafId = null;
      }
      if (fwState.score > fwState.best) {
        fwState.best = fwState.score;
        localStorage.setItem('zg_fw_best', String(fwState.best));
      }
      updateFwHud();
      playSound('hit');
      if (overlay && overlayTitle && overlayDesc && startBtn) {
        overlayTitle.textContent = t('fw_over_title');
        overlayDesc.textContent = t('fw_over_desc', { score: fwState.score, blocked: fwState.blocked });
        const btnSpan = startBtn.querySelector('span');
        if (btnSpan) btnSpan.textContent = t('fw_restart_btn');
        overlay.hidden = false;
      }
    }

    function startFwGame() {
      resizeFwCanvas();
      fwState.running = true;
      fwState.score = 0;
      fwState.combo = 1;
      fwState.streak = 0;
      fwState.uptime = 100;
      fwState.wave = 1;
      fwState.lastBossWave = 0;
      fwState.blocked = 0;
      fwState.empCharge = 0;
      fwState.slowRemain = 0;
      fwState.slowCooldown = 0;
      fwState.packets = [];
      fwState.fx = [];
      fwState.lasers = [];
      fwState.particles = [];
      fwState.spawnAcc = 0.6;
      fwState.flashAlpha = 0;
      fwState.empRing = 0;
      fwState.lastTime = performance.now();
      updateFwHud();
      playSound('good');
      if (overlay) overlay.hidden = true;
      if (fwState.rafId) cancelAnimationFrame(fwState.rafId);
      fwState.rafId = requestAnimationFrame(loopFwGame);
    }

    function loopFwGame(now) {
      if (!fwState.running || activeTab !== 'firewall') return;
      const dt = Math.min(0.05, Math.max(0.001, (now - fwState.lastTime) / 1000));
      fwState.lastTime = now;

      const w = fwState.width;
      const h = fwState.height;
      const shieldY = h - 38;

      if (fwState.slowRemain > 0) fwState.slowRemain = Math.max(0, fwState.slowRemain - dt);
      if (fwState.slowCooldown > 0) fwState.slowCooldown = Math.max(0, fwState.slowCooldown - dt);

      const speedScale = fwState.slowRemain > 0 ? 0.45 : 1;
      const spawnInterval = Math.max(0.42, 1.15 - (fwState.wave - 1) * 0.08);
      fwState.spawnAcc += dt * (fwState.slowRemain > 0 ? 0.7 : 1);
      if (fwState.spawnAcc >= spawnInterval) {
        fwState.spawnAcc = 0;
        spawnFwPacket(false);
      }

      if (fwState.wave > 1 && fwState.wave % 3 === 0 && fwState.lastBossWave !== fwState.wave) {
        fwState.lastBossWave = fwState.wave;
        spawnFwPacket(true);
        fwState.fx.push({ x: w / 2, y: 26, text: '⚠ BOSS INCOMING!', color: '#e879f9', life: 1.4 });
      }

      for (let i = fwState.packets.length - 1; i >= 0; i--) {
        const p = fwState.packets[i];
        p.y += p.vy * speedScale * dt;
        if (p.y + p.h >= shieldY) {
          fwState.packets.splice(i, 1);
          if (p.kind === 'bad' || p.kind === 'boss') {
            const dmg = p.kind === 'boss' ? 30 : 15;
            fwState.uptime = Math.max(0, fwState.uptime - dmg);
            fwState.streak = 0;
            fwState.combo = 1;
            fwState.flashAlpha = 0.5;
            triggerScreenShake();
            playSound('hit');
            fwState.fx.push({ x: p.x + p.w / 2, y: shieldY - 12, text: `BREACH -${dmg}%`, color: '#f87171', life: 0.9 });
            addFwBurst(p.x + p.w / 2, shieldY, '#ef4444', 14);
            if (fwState.uptime <= 0) {
              updateFwHud();
              endFwGame();
              return;
            }
          } else if (p.kind === 'good') {
            fwState.score += 5;
            fwState.fx.push({ x: p.x + p.w / 2, y: shieldY - 10, text: '+5 OK', color: '#34d399', life: 0.65 });
          }
          fwState.wave = 1 + Math.floor(fwState.score / 100);
          if (fwState.score > fwState.best) {
            fwState.best = fwState.score;
            localStorage.setItem('zg_fw_best', String(fwState.best));
          }
        }
      }

      updateFwHud();

      for (let i = fwState.lasers.length - 1; i >= 0; i--) {
        fwState.lasers[i].life -= dt;
        if (fwState.lasers[i].life <= 0) fwState.lasers.splice(i, 1);
      }
      for (let i = fwState.particles.length - 1; i >= 0; i--) {
        const pt = fwState.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life -= dt;
        if (pt.life <= 0) fwState.particles.splice(i, 1);
      }
      for (let i = fwState.fx.length - 1; i >= 0; i--) {
        const f = fwState.fx[i];
        f.y -= 30 * dt;
        f.life -= dt;
        if (f.life <= 0) fwState.fx.splice(i, 1);
      }
      if (fwState.flashAlpha > 0) fwState.flashAlpha = Math.max(0, fwState.flashAlpha - dt * 1.4);
      if (fwState.empRing > 0) fwState.empRing = Math.min(w * 1.1, fwState.empRing + dt * 900);

      // Draw
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = fwState.slowRemain > 0 ? 'rgba(56, 189, 248, 0.14)' : 'rgba(56, 189, 248, 0.06)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 40) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, shieldY); ctx.stroke();
      }
      for (let gy = 0; gy < shieldY; gy += 40) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }

      // Draw Shield Lasers
      fwState.lasers.forEach(ls => {
        ctx.save();
        ctx.globalAlpha = Math.min(1, ls.life * 6);
        ctx.strokeStyle = ls.color;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(ls.x1, ls.y1);
        ctx.lineTo(ls.x2, ls.y2);
        ctx.stroke();
        ctx.restore();
      });

      // EMP Shockwave Ring
      if (fwState.empRing > 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w / 2, shieldY, fwState.empRing, Math.PI, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        if (fwState.empRing >= w) fwState.empRing = 0;
      }

      // Shield & Server floor
      ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
      ctx.fillRect(0, shieldY, w, h - shieldY);
      ctx.strokeStyle = fwState.flashAlpha > 0 ? '#ef4444' : '#06b6d4';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, shieldY); ctx.lineTo(w, shieldY); ctx.stroke();

      ctx.font = '700 11px "Fira Code", monospace';
      ctx.fillStyle = '#38bdf8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('CORE SERVER : zgulomov.uz [FIREWALL SHIELD]', w / 2, shieldY + (h - shieldY) / 2);

      // Draw packets
      fwState.packets.forEach(p => {
        const isBoss = p.kind === 'boss';
        const isBad = p.kind === 'bad';
        const isPatch = p.kind === 'patch';
        const bg = isBoss
          ? 'rgba(147, 51, 234, 0.35)'
          : isBad
            ? 'rgba(220, 38, 38, 0.28)'
            : isPatch
              ? 'rgba(245, 158, 11, 0.28)'
              : 'rgba(16, 185, 129, 0.22)';
        const brd = isBoss ? '#c084fc' : isBad ? '#ef4444' : isPatch ? '#fbbf24' : '#10b981';
        const txtCol = isBoss ? '#f3e8ff' : isBad ? '#fecaca' : isPatch ? '#fef08a' : '#a7f3d0';

        drawRoundRect(ctx, p.x, p.y, p.w, p.h, 9);
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.lineWidth = isBoss ? 2.2 : 1.6;
        ctx.strokeStyle = brd;
        ctx.stroke();

        if (isBoss) {
          const hpW = p.w - 16;
          ctx.fillStyle = 'rgba(0,0,0,0.5)';
          ctx.fillRect(p.x + 8, p.y - 7, hpW, 4);
          ctx.fillStyle = '#e879f9';
          ctx.fillRect(p.x + 8, p.y - 7, (hpW * p.hp) / p.maxHp, 4);
        }

        ctx.font = isBoss ? '800 11px "Fira Code", monospace' : '700 11px "Fira Code", monospace';
        ctx.fillStyle = txtCol;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.label, p.x + p.w / 2, p.y + p.h / 2);
      });

      // Draw particles
      fwState.particles.forEach(pt => {
        ctx.globalAlpha = Math.max(0, pt.life * 2);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Draw floating fx
      fwState.fx.forEach(f => {
        ctx.globalAlpha = Math.min(1, f.life * 1.4);
        ctx.font = '800 12px "Fira Code", monospace';
        ctx.fillStyle = f.color;
        ctx.textAlign = 'center';
        ctx.fillText(f.text, f.x, f.y);
      });
      ctx.globalAlpha = 1;

      if (fwState.flashAlpha > 0) {
        ctx.fillStyle = `rgba(239, 68, 68, ${fwState.flashAlpha * 0.42})`;
        ctx.fillRect(0, 0, w, h);
      }

      fwState.rafId = requestAnimationFrame(loopFwGame);
    }

    if (canvas) {
      canvas.addEventListener('pointerdown', (e) => {
        if (!fwState.running) return;
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const shieldY = fwState.height - 38;
        const pad = 16;

        for (let i = fwState.packets.length - 1; i >= 0; i--) {
          const p = fwState.packets[i];
          if (px >= p.x - pad && px <= p.x + p.w + pad && py >= p.y - pad && py <= p.y + p.h + pad) {
            const cx = p.x + p.w / 2;
            const cy = p.y + p.h / 2;
            fwState.lasers.push({ x1: fwState.width / 2, y1: shieldY, x2: cx, y2: cy, color: p.kind === 'good' ? '#ef4444' : '#38bdf8', life: 0.16 });

            if (p.kind === 'boss') {
              p.hp -= 1;
              playSound('zap');
              addFwBurst(cx, cy, '#c084fc', 8);
              if (p.hp > 0) {
                fwState.fx.push({ x: cx, y: cy - 10, text: `HIT (${p.hp}/${p.maxHp})`, color: '#e879f9', life: 0.55 });
                break;
              }
              fwState.packets.splice(i, 1);
              fwState.streak += 1;
              fwState.combo = Math.min(5, 1 + Math.floor(fwState.streak / 4));
              const pts = 50 * fwState.combo;
              fwState.score += pts;
              fwState.blocked += 1;
              fwState.empCharge = Math.min(8, fwState.empCharge + 2);
              addFwBurst(cx, cy, '#e879f9', 20);
              fwState.fx.push({ x: cx, y: cy, text: `BOSS DOWN +${pts}!`, color: '#f0abfc', life: 0.95 });
            } else if (p.kind === 'bad') {
              fwState.packets.splice(i, 1);
              fwState.streak += 1;
              fwState.combo = Math.min(5, 1 + Math.floor(fwState.streak / 4));
              const pts = 10 * fwState.combo;
              fwState.score += pts;
              fwState.blocked += 1;
              fwState.empCharge = Math.min(8, fwState.empCharge + 1);
              playSound('zap');
              addFwBurst(cx, cy, '#38bdf8', 12);
              fwState.fx.push({ x: cx, y: cy, text: fwState.combo > 1 ? `+${pts} x${fwState.combo}!` : `+${pts} BLOCKED`, color: '#38bdf8', life: 0.75 });
            } else if (p.kind === 'patch') {
              fwState.packets.splice(i, 1);
              fwState.uptime = Math.min(100, fwState.uptime + 15);
              fwState.score += 15;
              playSound('good');
              addFwBurst(cx, cy, '#fbbf24', 14);
              fwState.fx.push({ x: cx, y: cy, text: '+15% PATCHED!', color: '#fbbf24', life: 0.85 });
            } else {
              fwState.packets.splice(i, 1);
              fwState.streak = 0;
              fwState.combo = 1;
              fwState.score = Math.max(0, fwState.score - 5);
              fwState.uptime = Math.max(0, fwState.uptime - 5);
              playSound('hit');
              addFwBurst(cx, cy, '#f87171', 10);
              fwState.fx.push({ x: cx, y: cy, text: '-5 SAFE TRAFFIC!', color: '#fca5a5', life: 0.85 });
              if (fwState.uptime <= 0) {
                updateFwHud();
                endFwGame();
                return;
              }
            }
            fwState.wave = 1 + Math.floor(fwState.score / 100);
            if (fwState.score > fwState.best) {
              fwState.best = fwState.score;
              localStorage.setItem('zg_fw_best', String(fwState.best));
            }
            updateFwHud();
            break;
          }
        }
      });
    }

    if (empBtn) {
      empBtn.addEventListener('click', () => {
        if (!fwState.running || fwState.empCharge < 8) return;
        fwState.empCharge = 0;
        fwState.empRing = 10;
        playSound('emp');
        let cleared = 0;
        for (let i = fwState.packets.length - 1; i >= 0; i--) {
          const p = fwState.packets[i];
          if (p.kind === 'bad' || p.kind === 'boss') {
            fwState.packets.splice(i, 1);
            cleared++;
            fwState.blocked++;
            addFwBurst(p.x + p.w / 2, p.y + p.h / 2, '#38bdf8', 12);
          }
        }
        const bonus = Math.max(20, cleared * 15);
        fwState.score += bonus;
        fwState.fx.push({ x: fwState.width / 2, y: fwState.height / 2, text: `FAIL2BAN EMP +${bonus}!`, color: '#38bdf8', life: 1.0 });
        updateFwHud();
      });
    }

    if (slowBtn) {
      slowBtn.addEventListener('click', () => {
        if (!fwState.running || fwState.slowRemain > 0 || fwState.slowCooldown > 0) return;
        fwState.slowRemain = 5;
        fwState.slowCooldown = 14;
        playSound('good');
        fwState.fx.push({ x: fwState.width / 2, y: fwState.height / 2, text: 'RATE LIMIT ACTIVE (5s)', color: '#7dd3fc', life: 1.0 });
        updateFwHud();
      });
    }

    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        soundBtn.classList.toggle('muted', !soundEnabled);
        soundBtn.innerHTML = soundEnabled
          ? '<i class="fa-solid fa-volume-high"></i>'
          : '<i class="fa-solid fa-volume-xmark"></i>';
      });
    }

    if (startBtn) startBtn.addEventListener('click', startFwGame);
    window.addEventListener('resize', () => {
      if (activeTab === 'firewall') resizeFwCanvas();
    });
    resizeFwCanvas();

    // ========================================================================
    // 10.2 RJ-45 CABLE CRIMPER PRO (T568B & T568A + Best Record)
    // ========================================================================
    const WIRE_POOL = {
      OW:  { code: 'OW',  name: 'Oq-Zarg\'aldoq (White-Orange)', bg: 'repeating-linear-gradient(45deg, #f8fafc 0 6px, #f97316 6px 12px)' },
      O:   { code: 'O',   name: 'Zarg\'aldoq (Orange)',          bg: '#f97316' },
      GW:  { code: 'GW',  name: 'Oq-Yashil (White-Green)',       bg: 'repeating-linear-gradient(45deg, #f8fafc 0 6px, #22c55e 6px 12px)' },
      B:   { code: 'B',   name: 'Ko\'k (Blue)',                  bg: '#2563eb' },
      BW:  { code: 'BW',  name: 'Oq-Ko\'k (White-Blue)',         bg: 'repeating-linear-gradient(45deg, #f8fafc 0 6px, #2563eb 6px 12px)' },
      G:   { code: 'G',   name: 'Yashil (Green)',                bg: '#16a34a' },
      BrW: { code: 'BrW', name: 'Oq-Jigarrang (White-Brown)',    bg: 'repeating-linear-gradient(45deg, #f8fafc 0 6px, #92400e 6px 12px)' },
      Br:  { code: 'Br',  name: 'Jigarrang (Brown)',             bg: '#78350f' }
    };
    const STANDARDS = {
      T568B: ['OW', 'O', 'GW', 'B', 'BW', 'G', 'BrW', 'Br'],
      T568A: ['GW', 'G', 'OW', 'B', 'BW', 'O', 'BrW', 'Br']
    };

    let cableStd = 'T568B';
    const rj45Board = document.getElementById('rj45-board');
    const plugLabelEl = document.getElementById('rj45-plug-label');
    const wiresGrid = document.getElementById('wires-grid');
    const cableLeds = document.querySelectorAll('#cable-leds .tester-led');
    const cableTimerEl = document.getElementById('cable-timer');
    const cableBestEl = document.getElementById('cable-best');
    const cableStatusEl = document.getElementById('cable-status-msg');
    const cableSelectedEl = document.getElementById('cable-selected-info');
    const cableTestBtn = document.getElementById('cable-test-btn');
    const cableShuffleBtn = document.getElementById('cable-shuffle-btn');
    const cableHintBtn = document.getElementById('cable-hint-toggle');
    const cableCheatEl = document.getElementById('cable-cheatsheet');
    const stdBtns = document.querySelectorAll('.std-btn');

    let currentWires = [];
    let selectedWireIdx = null;
    let cableSeconds = 0;
    let cableTimerId = null;
    let isTestingCable = false;

    function updateCableBest() {
      if (!cableBestEl) return;
      const saved = localStorage.getItem(`zg_cable_best_${cableStd}`);
      cableBestEl.textContent = saved ? `${saved}s` : '--';
    }

    function renderCheatSheet() {
      if (!cableCheatEl) return;
      const order = STANDARDS[cableStd];
      cableCheatEl.innerHTML = '';
      const titleSpan = document.createElement('span');
      titleSpan.className = 'cheat-title';
      titleSpan.textContent = `EIA/TIA-${cableStd.replace('T', '')}:`;
      cableCheatEl.appendChild(titleSpan);

      order.forEach((code, idx) => {
        const chip = document.createElement('span');
        chip.className = 'cheat-chip';
        chip.textContent = `${idx + 1}: ${WIRE_POOL[code].name.split(' (')[0]}`;
        cableCheatEl.appendChild(chip);
      });
    }

    function formatTime(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${m}:${s}`;
    }

    function startCableTimer() {
      if (cableTimerId) clearInterval(cableTimerId);
      cableSeconds = 0;
      if (cableTimerEl) cableTimerEl.textContent = '00:00';
      cableTimerId = setInterval(() => {
        if (activeTab === 'cable') {
          cableSeconds++;
          if (cableTimerEl) cableTimerEl.textContent = formatTime(cableSeconds);
        }
      }, 1000);
    }

    function resetLeds() {
      cableLeds.forEach(led => led.classList.remove('led-ok', 'led-err'));
    }

    function renderWires() {
      if (!wiresGrid) return;
      wiresGrid.innerHTML = '';
      currentWires.forEach((code, idx) => {
        const wire = WIRE_POOL[code];
        const slot = document.createElement('button');
        slot.type = 'button';
        slot.className = 'wire-slot' + (selectedWireIdx === idx ? ' selected' : '');
        slot.setAttribute('aria-label', `${idx + 1}. ${wire.name}`);

        const pin = document.createElement('span');
        pin.className = 'wire-pin-num';
        pin.textContent = String(idx + 1);

        const contact = document.createElement('span');
        contact.className = 'wire-copper-contact';

        const body = document.createElement('span');
        body.className = 'wire-body';
        body.style.background = wire.bg;

        const codeSpan = document.createElement('span');
        codeSpan.className = 'wire-code';
        codeSpan.textContent = wire.code;

        slot.appendChild(pin);
        slot.appendChild(contact);
        slot.appendChild(body);
        slot.appendChild(codeSpan);

        slot.addEventListener('click', () => {
          if (isTestingCable) return;
          resetLeds();
          playSound('tick');
          if (cableStatusEl) {
            cableStatusEl.textContent = '';
            cableStatusEl.className = 'cable-status-msg';
          }
          if (selectedWireIdx === null) {
            selectedWireIdx = idx;
            if (cableSelectedEl) cableSelectedEl.textContent = wire.name;
          } else if (selectedWireIdx === idx) {
            selectedWireIdx = null;
            if (cableSelectedEl) cableSelectedEl.textContent = '';
          } else {
            const temp = currentWires[selectedWireIdx];
            currentWires[selectedWireIdx] = currentWires[idx];
            currentWires[idx] = temp;
            selectedWireIdx = null;
            if (cableSelectedEl) cableSelectedEl.textContent = '';
          }
          renderWires();
        });

        wiresGrid.appendChild(slot);
      });
    }

    function shuffleWires() {
      if (isTestingCable) return;
      const targetOrder = STANDARDS[cableStd];
      currentWires = [...targetOrder];
      for (let i = currentWires.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [currentWires[i], currentWires[j]] = [currentWires[j], currentWires[i]];
      }
      if (currentWires.every((c, idx) => c === targetOrder[idx])) {
        [currentWires[0], currentWires[1]] = [currentWires[1], currentWires[0]];
      }
      selectedWireIdx = null;
      if (plugLabelEl) plugLabelEl.textContent = `RJ-45 CAT6 (${cableStd})`;
      if (cableSelectedEl) cableSelectedEl.textContent = '';
      if (cableStatusEl) {
        cableStatusEl.textContent = '';
        cableStatusEl.className = 'cable-status-msg';
      }
      renderCheatSheet();
      updateCableBest();
      resetLeds();
      renderWires();
      startCableTimer();
    }

    stdBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = btn.getAttribute('data-std');
        if (!chosen || chosen === cableStd || isTestingCable) return;
        cableStd = chosen;
        stdBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-std') === chosen));
        shuffleWires();
      });
    });

    if (cableTestBtn) {
      cableTestBtn.addEventListener('click', () => {
        if (isTestingCable) return;
        isTestingCable = true;
        resetLeds();
        if (rj45Board) {
          rj45Board.classList.remove('crimping');
          void rj45Board.offsetWidth;
          rj45Board.classList.add('crimping');
        }
        const targetOrder = STANDARDS[cableStd];
        let matched = 0;

        currentWires.forEach((code, idx) => {
          setTimeout(() => {
            const led = cableLeds[idx];
            const isOk = code === targetOrder[idx];
            if (isOk) matched++;
            if (led) led.classList.add(isOk ? 'led-ok' : 'led-err');
            playSound(isOk ? 'tick' : 'hit');

            if (idx === 7) {
              isTestingCable = false;
              if (cableStatusEl) {
                if (matched === 8) {
                  if (cableTimerId) clearInterval(cableTimerId);
                  playSound('win');
                  const key = `zg_cable_best_${cableStd}`;
                  const prev = parseInt(localStorage.getItem(key) || '9999', 10);
                  if (cableSeconds < prev) {
                    localStorage.setItem(key, String(cableSeconds));
                    updateCableBest();
                  }
                  cableStatusEl.className = 'cable-status-msg ok';
                  cableStatusEl.textContent = t('cable_ok', { std: cableStd, time: cableSeconds });
                } else {
                  cableStatusEl.className = 'cable-status-msg err';
                  cableStatusEl.textContent = t('cable_err', { matched });
                }
              }
            }
          }, idx * 105);
        });
      });
    }

    if (cableShuffleBtn) cableShuffleBtn.addEventListener('click', shuffleWires);
    if (cableHintBtn && cableCheatEl) {
      cableHintBtn.addEventListener('click', () => {
        cableCheatEl.hidden = !cableCheatEl.hidden;
      });
    }

    shuffleWires();

    // ========================================================================
    // 10.3 INCIDENT TROUBLESHOOTING QUIZ (100-Question Pool -> Random 5)
    // ========================================================================
    const quizProgEl = document.getElementById('quiz-progress');
    const quizPoolBadgeEl = document.getElementById('quiz-pool-badge');
    const quizScoreEl = document.getElementById('quiz-score');
    const quizQEl = document.getElementById('quiz-question');
    const quizOptsEl = document.getElementById('quiz-options');
    const quizFbEl = document.getElementById('quiz-feedback');
    const quizNextBtn = document.getElementById('quiz-next-btn');
    const quizShuffleBtn = document.getElementById('quiz-shuffle-btn');
    const topoNodes = document.querySelectorAll('#quiz-topo .topo-node');

    const QUIZ_SESSION_SIZE = 5;
    let quizSession = [];
    let quizIdx = 0;
    let quizScore = 0;
    let quizAnswered = false;
    let quizFinished = false;

    function toUzCyrillic(input) {
      if (!input) return '';
      const TECH_TOKEN_RE = /((?:\/[A-Za-z0-9._/-]+)|(?:--?[A-Za-z0-9-]+)|(?:\b(?:[A-Z]{2,}[0-9A-Za-z/-]*|[a-z]+_[a-z0-9_]+|[A-Za-z0-9-]+\.[A-Za-z0-9.-]+)\b)|(?:\b(?:Cisco|MikroTik|Linux|Docker|Kubernetes|Grafana|Prometheus|Loki|Ansible|GitLab|WireGuard|Kerio|pfSense|Proxmox|VMware|Nginx|Certbot|Fail2Ban|Switch|Router|Firewall|Server|Gateway|Trunk|VLAN|Snapshot|Backup|Playbook|Runner|Container|Pod|Ingress|Cluster|Loopback|Hairpin|Ping|Traceroute|Netcat|Syslog|Mixed|Content|Broadcast|Storm|Duplex|Latency|Flood|Poisoning|Spoofing|Resolving|Throughput)\b))/g;
      const parts = input.split(TECH_TOKEN_RE);
      for (let i = 0; i < parts.length; i += 2) {
        let s = parts[i];
        s = s
          .replace(/O['’`]/g, 'Ў').replace(/o['’`]/g, 'ў')
          .replace(/G['’`]/g, 'Ғ').replace(/g['’`]/g, 'ғ')
          .replace(/Sh/g, 'Ш').replace(/SH/g, 'Ш').replace(/sh/g, 'ш')
          .replace(/Ch/g, 'Ч').replace(/CH/g, 'Ч').replace(/ch/g, 'ч')
          .replace(/Ng/g, 'Нг').replace(/ng/g, 'нг')
          .replace(/Ya/g, 'Я').replace(/ya/g, 'я')
          .replace(/Yo/g, 'Ё').replace(/yo/g, 'ё')
          .replace(/Yu/g, 'Ю').replace(/yu/g, 'ю')
          .replace(/Ye/g, 'Е').replace(/(^|\s)ye/g, '$1е').replace(/ye/g, 'е');
        const map = {
          A:'А', a:'а', B:'Б', b:'б', D:'Д', d:'д', E:'Э', e:'е', F:'Ф', f:'ф',
          G:'Г', g:'г', H:'Ҳ', h:'ҳ', I:'И', i:'и', J:'Ж', j:'ж', K:'К', k:'к',
          L:'Л', l:'л', M:'М', m:'м', N:'Н', n:'н', O:'О', o:'о', P:'П', p:'п',
          Q:'Қ', q:'қ', R:'Р', r:'р', S:'С', s:'с', T:'Т', t:'т', U:'У', u:'у',
          V:'В', v:'в', X:'Х', x:'х', Y:'Й', y:'й', Z:'З', z:'з', C:'С', c:'с',
          W:'В', w:'в', "'":'ъ', '’':'ъ'
        };
        s = s.replace(/(^|\s)Э/g, '$1Э').replace(/(^|\s)е/g, '$1е');
        parts[i] = s.replace(/[A-Za-z'’]/g, ch => (map[ch] !== undefined ? map[ch] : ch));
      }
      return parts.join('');
    }

    function updateTopoNodes(faultNode, state) {
      topoNodes.forEach(node => {
        node.classList.remove('fault', 'fixed');
        if (node.getAttribute('data-node') === faultNode) {
          if (state === 'fault') node.classList.add('fault');
          if (state === 'fixed') node.classList.add('fixed');
        }
      });
    }

    function buildRandomQuizSession() {
      const pool = Array.isArray(window.NETLAB_QUIZ_POOL) ? window.NETLAB_QUIZ_POOL : [];
      if (quizPoolBadgeEl) {
        quizPoolBadgeEl.textContent = t('quiz_pool_lbl');
      }
      if (pool.length === 0) {
        quizSession = [];
        return;
      }

      // Fisher-Yates shuffle on index pool, pick 5 unique questions
      const indices = pool.map((_, idx) => idx);
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }

      const chosen = indices.slice(0, Math.min(QUIZ_SESSION_SIZE, indices.length));
      // Guarantee balanced spread across A/B/C/D positions in every 5-question round
      const targetSlots = [0, 1, 2, 3, 1 + Math.floor(Math.random() * 3)];
      for (let i = targetSlots.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [targetSlots[i], targetSlots[j]] = [targetSlots[j], targetSlots[i]];
      }

      quizSession = chosen.map((poolIdx, qPos) => {
        const wrong = [1, 2, 3];
        for (let i = wrong.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [wrong[i], wrong[j]] = [wrong[j], wrong[i]];
        }
        const correctSlot = targetSlots[qPos % targetSlots.length];
        const optOrder = [];
        let wIdx = 0;
        for (let slot = 0; slot < 4; slot++) {
          optOrder.push(slot === correctSlot ? 0 : wrong[wIdx++]);
        }
        return {
          item: pool[poolIdx],
          optOrder,
          correctBtnIdx: correctSlot
        };
      });

      quizIdx = 0;
      quizScore = 0;
      quizAnswered = false;
      quizFinished = false;
    }

    function getLocalizedQuizContent(rawItem) {
      if (currentLang === 'ru' && rawItem.ru) return rawItem.ru;
      if (currentLang === 'en' && rawItem.en) return rawItem.en;
      if (currentLang === 'cr') {
        const base = rawItem.uz;
        return {
          q: toUzCyrillic(base.q),
          opts: base.opts.map(o => toUzCyrillic(o)),
          exp: toUzCyrillic(base.exp)
        };
      }
      return rawItem.uz;
    }

    function renderQuizQuestion() {
      if (!quizQEl || !quizOptsEl) return;
      if (quizPoolBadgeEl) quizPoolBadgeEl.textContent = t('quiz_pool_lbl');
      if (quizSession.length === 0) buildRandomQuizSession();
      if (quizSession.length === 0) return;

      if (quizFinished) {
        if (quizProgEl) quizProgEl.textContent = `${quizSession.length} / ${quizSession.length}`;
        if (quizScoreEl) quizScoreEl.textContent = `${quizScore} / ${quizSession.length}`;
        updateTopoNodes('', 'none');
        topoNodes.forEach(n => n.classList.add('fixed'));
        quizQEl.textContent = t('quiz_done_title');
        quizOptsEl.innerHTML = '';
        if (quizFbEl) {
          quizFbEl.hidden = false;
          quizFbEl.textContent = t('quiz_done_desc', { score: quizScore });
        }
        if (quizNextBtn) {
          quizNextBtn.hidden = false;
          const sp = quizNextBtn.querySelector('span');
          if (sp) sp.textContent = t('quiz_restart_btn');
        }
        return;
      }

      const entry = quizSession[quizIdx];
      const localized = getLocalizedQuizContent(entry.item);
      quizAnswered = false;
      if (quizProgEl) quizProgEl.textContent = `${quizIdx + 1} / ${quizSession.length}`;
      if (quizScoreEl) quizScoreEl.textContent = `${quizScore}`;
      updateTopoNodes(entry.item.fault, 'fault');

      quizQEl.textContent = localized.q;
      quizOptsEl.innerHTML = '';
      if (quizFbEl) {
        quizFbEl.hidden = true;
        quizFbEl.textContent = '';
      }
      if (quizNextBtn) {
        quizNextBtn.hidden = true;
        const sp = quizNextBtn.querySelector('span');
        if (sp) sp.textContent = t('quiz_next_btn');
      }

      const OPT_LETTERS = ['A', 'B', 'C', 'D'];
      entry.optOrder.forEach((origOptIdx, btnIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-opt-btn';
        btn.textContent = `${OPT_LETTERS[btnIdx] || ''}) ${localized.opts[origOptIdx]}`;
        btn.addEventListener('click', () => {
          if (quizAnswered) return;
          quizAnswered = true;
          const buttons = quizOptsEl.querySelectorAll('.quiz-opt-btn');
          buttons.forEach(b => (b.disabled = true));
          if (btnIdx === entry.correctBtnIdx) {
            btn.classList.add('correct');
            quizScore++;
            updateTopoNodes(entry.item.fault, 'fixed');
            playSound('good');
          } else {
            btn.classList.add('wrong');
            if (buttons[entry.correctBtnIdx]) {
              buttons[entry.correctBtnIdx].classList.add('correct');
            }
            playSound('hit');
          }
          if (quizScoreEl) quizScoreEl.textContent = `${quizScore}`;
          if (quizFbEl) {
            quizFbEl.hidden = false;
            quizFbEl.textContent = localized.exp;
          }
          if (quizNextBtn) quizNextBtn.hidden = false;
        });
        quizOptsEl.appendChild(btn);
      });
    }

    if (quizNextBtn) {
      quizNextBtn.addEventListener('click', () => {
        if (quizFinished) {
          buildRandomQuizSession();
          renderQuizQuestion();
          return;
        }
        quizIdx++;
        if (quizIdx >= quizSession.length) {
          quizFinished = true;
          playSound('win');
        }
        renderQuizQuestion();
      });
    }

    if (quizShuffleBtn) {
      quizShuffleBtn.addEventListener('click', () => {
        playSound('tick');
        buildRandomQuizSession();
        renderQuizQuestion();
      });
    }

    buildRandomQuizSession();
    renderQuizQuestion();

    // ========================================================================
    // 10.4 INTERACTIVE SSH / CISCO / LINUX TERMINAL (History, Tab & Streamed Ping)
    // ========================================================================
    const termOutput = document.getElementById('term-output');
    const termForm = document.getElementById('term-form');
    const termInput = document.getElementById('term-input');
    const termClearBtn = document.getElementById('term-clear-btn');
    const termChips = document.querySelectorAll('.term-chip');
    const cmdHistory = [];
    let historyPos = -1;
    const KNOWN_CMDS = ['help', 'whoami', 'ping zgulomov.uz', 'traceroute zgulomov.uz', 'show ip int brief', 'docker ps', 'kubectl get pods', 'ansible deploy', 'htop', 'nginx -t', 'uptime', 'neofetch', 'nmap', 'clear'];

    function appendTermLine(text, cls = '') {
      if (!termOutput) return;
      const div = document.createElement('div');
      div.className = 'term-line' + (cls ? ' ' + cls : '');
      div.textContent = text;
      termOutput.appendChild(div);
      termOutput.scrollTop = termOutput.scrollHeight;
    }

    function streamTermLines(lines, delayMs = 200) {
      lines.forEach((item, idx) => {
        setTimeout(() => {
          appendTermLine(item.text, item.cls || '');
        }, idx * delayMs);
      });
    }

    function printTermBanner() {
      appendTermLine('Zafar.DevOps Core Router & Linux Shell [Debian 13 Trixie]', 'ok');
      appendTermLine("Type 'help', use Tab/Up-Down arrows, or tap quick chips below.", 'warn');
    }

    function runTermCommand(raw) {
      const cmd = raw.trim();
      if (!cmd) return;
      cmdHistory.unshift(cmd);
      historyPos = -1;
      appendTermLine(`zafar@bma:~$ ${cmd}`, 'cmd');
      const lower = cmd.toLowerCase();

      if (lower === 'clear' || lower === 'cls') {
        if (termOutput) termOutput.innerHTML = '';
        return;
      }
      if (lower === 'help') {
        appendTermLine('Available commands:', 'ok');
        appendTermLine('  whoami                  - Admin profile & role');
        appendTermLine('  ping <host>             - Live ICMP ping test');
        appendTermLine('  traceroute zgulomov.uz  - Trace network path');
        appendTermLine('  show ip int brief       - Cisco IOS interface table');
        appendTermLine('  docker ps               - Active containers');
        appendTermLine('  kubectl get pods        - Kubernetes pods');
        appendTermLine('  ansible deploy          - Run deployment playbook');
        appendTermLine('  htop / nginx -t         - Load & Nginx syntax');
        appendTermLine('  neofetch / nmap / clear - System info & scan');
        return;
      }
      if (lower === 'whoami' || lower === 'id') {
        appendTermLine("Zafar G'ulomov | Network Administrator (BMA) & DevOps Engineer", 'ok');
        appendTermLine('Stack: Cisco, MikroTik, Linux, Docker, Kubernetes, Ansible, Grafana');
        return;
      }
      if (lower.startsWith('ping')) {
        const host = cmd.split(/\s+/)[1] || 'zgulomov.uz';
        streamTermLines([
          { text: `PING ${host} (192.168.1.39): 56 data bytes` },
          { text: `64 bytes from 192.168.1.39: icmp_seq=1 ttl=64 time=0.38 ms`, cls: 'ok' },
          { text: `64 bytes from 192.168.1.39: icmp_seq=2 ttl=64 time=0.41 ms`, cls: 'ok' },
          { text: `64 bytes from 192.168.1.39: icmp_seq=3 ttl=64 time=0.35 ms`, cls: 'ok' },
          { text: `--- ${host} ping statistics --- 3 transmitted, 3 received, 0% packet loss`, cls: 'warn' }
        ], 220);
        return;
      }
      if (lower.startsWith('traceroute') || lower.startsWith('tracert')) {
        const host = cmd.split(/\s+/)[1] || 'zgulomov.uz';
        streamTermLines([
          { text: `traceroute to ${host} (192.168.1.39), 30 hops max` },
          { text: ` 1  mikrotik-gw.lan (192.168.1.1)     0.42 ms  0.39 ms`, cls: 'ok' },
          { text: ` 2  cisco-core-sw (10.10.0.2)        0.81 ms  0.76 ms`, cls: 'ok' },
          { text: ` 3  kerio-fw-proxy (192.168.1.10)    1.15 ms  1.09 ms`, cls: 'warn' },
          { text: ` 4  zgulomov.uz (192.168.1.39)       1.48 ms  1.42 ms [REACHED]`, cls: 'ok' }
        ], 240);
        return;
      }
      if (lower.startsWith('ansible')) {
        streamTermLines([
          { text: `PLAY [production_webservers] ************************************`, cls: 'warn' },
          { text: `TASK [Sync static portfolio bundle to /var/www/portfolio] *******`, cls: 'ok' },
          { text: `changed: [192.168.1.39]`, cls: 'ok' },
          { text: `TASK [Validate & Reload Nginx] **********************************`, cls: 'ok' },
          { text: `ok=2  changed=1  unreachable=0  failed=0`, cls: 'warn' }
        ], 230);
        return;
      }
      if (lower === 'nginx -t') {
        appendTermLine('nginx: the configuration file /etc/nginx/nginx.conf syntax is ok', 'ok');
        appendTermLine('nginx: configuration file /etc/nginx/sites-available/portfolio test is successful', 'ok');
        return;
      }
      if (lower === 'htop' || lower === 'top') {
        appendTermLine('CPU [||||||||||       18.4%]   Mem [|||||||||||     1.2G/4.0G]', 'ok');
        appendTermLine('Tasks: 42 total, 1 running | Load average: 0.11, 0.08, 0.05', 'warn');
        return;
      }
      if (lower === 'show ip int brief' || lower === 'ip a' || lower === 'ifconfig') {
        appendTermLine('Interface              IP-Address      OK? Method Status                Protocol', 'warn');
        appendTermLine('GigabitEthernet0/0     192.168.1.39    YES NVRAM  up                    up', 'ok');
        appendTermLine('Vlan10-Mgmt            10.10.10.1      YES manual up                    up', 'ok');
        appendTermLine('WireGuard0             10.8.0.1        YES VPN    up                    up', 'ok');
        appendTermLine('docker0                172.17.0.1      YES bridge up                    up', 'ok');
        return;
      }
      if (lower === 'docker ps') {
        appendTermLine('CONTAINER ID   IMAGE                    STATUS          PORTS', 'warn');
        appendTermLine('8f3a1c2d9b     nginx:1.26-alpine        Up 45 days      80/tcp, 443/tcp', 'ok');
        appendTermLine('4c9e2a1f7d     grafana/grafana:latest   Up 45 days      3000/tcp', 'ok');
        appendTermLine('1b7d8e4a3c     prom/prometheus:latest   Up 45 days      9090/tcp', 'ok');
        appendTermLine('9a2b6c4d5e     zgulomov-portfolio:v3    Up 1 min        0.0.0.0:443->443', 'ok');
        return;
      }
      if (lower === 'kubectl get pods' || lower === 'k get pods') {
        appendTermLine('NAME                              READY   STATUS    RESTARTS   AGE', 'warn');
        appendTermLine('ingress-nginx-controller-7c9d     1/1     Running   0          38d', 'ok');
        appendTermLine('portfolio-web-6d8f9c4b2-x9k2      1/1     Running   0          1m', 'ok');
        appendTermLine('prometheus-k8s-0                  2/2     Running   0          38d', 'ok');
        return;
      }
      if (lower === 'uptime') {
        appendTermLine(' up 365 days, 1 user, load average: 0.11, 0.08, 0.05 (99.9% SLA)', 'ok');
        return;
      }
      if (lower === 'neofetch') {
        appendTermLine('  _____       __            OS: Debian 13 (Trixie) x86_64', 'ok');
        appendTermLine(' /__  /____ _/ /___ ______  Host: Zafar.DevOps Core Node');
        appendTermLine('   / / __ `/ __/ __ `/ ___/ Kernel: 6.12 LTS');
        appendTermLine('  / / /_/ / /_/ /_/ / /     Role: NetAdmin & DevOps');
        appendTermLine(' /____\\__,_/\\__/\\__,_/_/  Uptime: 99.9% High Availability', 'warn');
        return;
      }
      if (lower.startsWith('nmap')) {
        appendTermLine('Starting Nmap scan on zgulomov.uz (192.168.1.39)...');
        appendTermLine('80/tcp   open     http      nginx 1.26.3', 'ok');
        appendTermLine('443/tcp  open     https     TLS 1.3', 'ok');
        appendTermLine('22/tcp   filtered ssh       Firewall Protected', 'warn');
        return;
      }
      if (lower.includes('rm -rf')) {
        appendTermLine("⛔ Permission denied! Firewall & sudoers himoyalangan 😉", 'err');
        return;
      }
      appendTermLine(`bash: ${cmd.split(/\s+/)[0]}: command not found (try 'help')`, 'err');
    }

    if (termForm && termInput) {
      termForm.addEventListener('submit', (e) => {
        e.preventDefault();
        runTermCommand(termInput.value);
        termInput.value = '';
      });
      termInput.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (cmdHistory.length > 0 && historyPos < cmdHistory.length - 1) {
            historyPos++;
            termInput.value = cmdHistory[historyPos];
          }
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (historyPos > 0) {
            historyPos--;
            termInput.value = cmdHistory[historyPos];
          } else {
            historyPos = -1;
            termInput.value = '';
          }
        } else if (e.key === 'Tab') {
          e.preventDefault();
          const val = termInput.value.trim().toLowerCase();
          if (val) {
            const match = KNOWN_CMDS.find(c => c.startsWith(val));
            if (match) termInput.value = match;
          }
        }
      });
    }
    if (termClearBtn && termOutput) {
      termClearBtn.addEventListener('click', () => {
        termOutput.innerHTML = '';
        printTermBanner();
      });
    }
    termChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const cmd = chip.getAttribute('data-cmd');
        if (cmd) runTermCommand(cmd);
      });
    });

    printTermBanner();

    // ========================================================================
    // 10.5 FIBER ROUTE PUZZLE (5x5 Optical Path Connector)
    // ========================================================================
    const fiberGridEl = document.getElementById('fiber-grid');
    const fiberLvlEl = document.getElementById('fiber-level');
    const fiberMovesEl = document.getElementById('fiber-moves');
    const fiberStatusEl = document.getElementById('fiber-status-txt');
    const fiberNewBtn = document.getElementById('fiber-new-btn');
    const fiberNextBtn = document.getElementById('fiber-next-btn');
    const fiberEndBadge = document.querySelector('.fiber-end');

    const FIBER_N = 5;
    let fiberBoard = [];
    let fiberLevel = 1;
    let fiberMoves = 0;
    let fiberSolved = false;

    function dirBit(dr, dc) {
      if (dr === -1 && dc === 0) return 1; // N
      if (dr === 0 && dc === 1) return 2;  // E
      if (dr === 1 && dc === 0) return 4;  // S
      if (dr === 0 && dc === -1) return 8; // W
      return 0;
    }

    function rotateMask(mask, times = 1) {
      let m = mask;
      for (let i = 0; i < times; i++) {
        m = ((m << 1) | (m >> 3)) & 15;
      }
      return m;
    }

    function buildRandomPath() {
      for (let attempt = 0; attempt < 30; attempt++) {
        const visited = Array.from({ length: FIBER_N }, () => Array(FIBER_N).fill(false));
        const path = [];
        function dfs(r, c) {
          visited[r][c] = true;
          path.push([r, c]);
          if (r === FIBER_N - 1 && c === FIBER_N - 1) return true;
          const dirs = [[-1, 0], [0, 1], [1, 0], [0, -1]];
          for (let i = dirs.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [dirs[i], dirs[j]] = [dirs[j], dirs[i]];
          }
          for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < FIBER_N && nc >= 0 && nc < FIBER_N && !visited[nr][nc]) {
              if (dfs(nr, nc)) return true;
            }
          }
          path.pop();
          return false;
        }
        if (dfs(0, 0) && path.length >= 9) return path;
      }
      // Deterministic fallback L-path
      return [[0,0],[0,1],[0,2],[1,2],[2,2],[2,3],[2,4],[3,4],[4,4]];
    }

    function traceFiberNetwork() {
      const energized = Array.from({ length: FIBER_N }, () => Array(FIBER_N).fill(false));
      const queue = [];
      if (fiberBoard[0][0].mask & 8) {
        energized[0][0] = true;
        queue.push([0, 0]);
      }
      const neighbors = [
        { dr: -1, dc: 0, outBit: 1, inBit: 4 },
        { dr: 0, dc: 1, outBit: 2, inBit: 8 },
        { dr: 1, dc: 0, outBit: 4, inBit: 1 },
        { dr: 0, dc: -1, outBit: 8, inBit: 2 }
      ];
      while (queue.length > 0) {
        const [r, c] = queue.shift();
        const curMask = fiberBoard[r][c].mask;
        for (const nb of neighbors) {
          if (!(curMask & nb.outBit)) continue;
          const nr = r + nb.dr;
          const nc = c + nb.dc;
          if (nr < 0 || nr >= FIBER_N || nc < 0 || nc >= FIBER_N) continue;
          if (!energized[nr][nc] && (fiberBoard[nr][nc].mask & nb.inBit)) {
            energized[nr][nc] = true;
            queue.push([nr, nc]);
          }
        }
      }
      const linked = energized[FIBER_N - 1][FIBER_N - 1] && !!(fiberBoard[FIBER_N - 1][FIBER_N - 1].mask & 2);
      return { energized, linked };
    }

    function makeFiberSvg(mask, isLit, isLinked, isEndpoint) {
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 100 100');
      svg.setAttribute('class', 'fiber-svg');

      const strokeCol = isLinked ? '#10b981' : isLit ? '#38bdf8' : '#475569';
      const segments = [
        [1, 50, 0],
        [2, 100, 50],
        [4, 50, 100],
        [8, 0, 50]
      ];
      segments.forEach(([bit, x2, y2]) => {
        if (mask & bit) {
          const line = document.createElementNS(ns, 'line');
          line.setAttribute('x1', '50');
          line.setAttribute('y1', '50');
          line.setAttribute('x2', String(x2));
          line.setAttribute('y2', String(y2));
          line.setAttribute('stroke', strokeCol);
          line.setAttribute('stroke-width', '14');
          line.setAttribute('stroke-linecap', 'round');
          svg.appendChild(line);
        }
      });

      const dot = document.createElementNS(ns, 'circle');
      dot.setAttribute('cx', '50');
      dot.setAttribute('cy', '50');
      dot.setAttribute('r', isEndpoint ? '15' : '9');
      dot.setAttribute('fill', isEndpoint ? '#fbbf24' : strokeCol);
      svg.appendChild(dot);
      return svg;
    }

    function renderFiberBoard() {
      if (!fiberGridEl) return;
      const { energized, linked } = traceFiberNetwork();
      fiberGridEl.innerHTML = '';

      for (let r = 0; r < FIBER_N; r++) {
        for (let c = 0; c < FIBER_N; c++) {
          const cell = fiberBoard[r][c];
          const isLit = energized[r][c];
          const isEnd = (r === 0 && c === 0) || (r === FIBER_N - 1 && c === FIBER_N - 1);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'fiber-tile' +
            (isLit ? ' energized' : '') +
            (linked && isLit ? ' linked' : '') +
            (cell.locked ? ' locked' : '');
          btn.setAttribute('aria-label', `Fiber tile ${r + 1}-${c + 1}`);
          btn.appendChild(makeFiberSvg(cell.mask, isLit, linked && isLit, isEnd));

          btn.addEventListener('click', () => {
            if (fiberSolved || cell.locked) return;
            cell.mask = rotateMask(cell.mask, 1);
            fiberMoves++;
            if (fiberMovesEl) fiberMovesEl.textContent = String(fiberMoves);
            playSound('tick');
            renderFiberBoard();
          });

          fiberGridEl.appendChild(btn);
        }
      }

      if (fiberEndBadge) fiberEndBadge.classList.toggle('linked', linked);

      if (linked && !fiberSolved) {
        fiberSolved = true;
        playSound('win');
        if (fiberStatusEl) {
          fiberStatusEl.className = 'fiber-hint-txt win';
          fiberStatusEl.textContent = t('fiber_win_txt', { moves: fiberMoves });
        }
        if (fiberNextBtn) fiberNextBtn.hidden = false;
      }
    }

    function generateFiberLevel() {
      const path = buildRandomPath();
      const fillerMasks = [5, 10, 3, 6, 12, 9, 7, 11];
      fiberBoard = Array.from({ length: FIBER_N }, () =>
        Array.from({ length: FIBER_N }, () => ({
          mask: fillerMasks[Math.floor(Math.random() * fillerMasks.length)],
          locked: false
        }))
      );

      for (let i = 0; i < path.length; i++) {
        const [r, c] = path[i];
        let mask = 0;
        if (i === 0) {
          mask |= 8; // ISP entry from West
        } else {
          const [pr, pc] = path[i - 1];
          mask |= dirBit(pr - r, pc - c);
        }
        if (i === path.length - 1) {
          mask |= 2; // SRV exit to East
        } else {
          const [nr, nc] = path[i + 1];
          mask |= dirBit(nr - r, nc - c);
        }
        fiberBoard[r][c].mask = mask;
        if (i === 0 || i === path.length - 1) {
          fiberBoard[r][c].locked = true;
        }
      }

      // Scramble all unlocked tiles
      for (let r = 0; r < FIBER_N; r++) {
        for (let c = 0; c < FIBER_N; c++) {
          if (!fiberBoard[r][c].locked) {
            const rots = 1 + Math.floor(Math.random() * 3);
            fiberBoard[r][c].mask = rotateMask(fiberBoard[r][c].mask, rots);
          }
        }
      }

      // Ensure it is not accidentally already solved
      if (traceFiberNetwork().linked && path.length > 2) {
        const [mr, mc] = path[1];
        fiberBoard[mr][mc].mask = rotateMask(fiberBoard[mr][mc].mask, 1);
      }

      fiberMoves = 0;
      fiberSolved = false;
      if (fiberLvlEl) fiberLvlEl.textContent = String(fiberLevel);
      if (fiberMovesEl) fiberMovesEl.textContent = '0';
      if (fiberStatusEl) {
        fiberStatusEl.className = 'fiber-hint-txt';
        fiberStatusEl.textContent = t('fiber_hint_txt');
      }
      if (fiberNextBtn) fiberNextBtn.hidden = true;
      renderFiberBoard();
    }

    if (fiberNewBtn) {
      fiberNewBtn.addEventListener('click', () => {
        playSound('tick');
        generateFiberLevel();
      });
    }
    if (fiberNextBtn) {
      fiberNextBtn.addEventListener('click', () => {
        fiberLevel++;
        generateFiberLevel();
      });
    }

    generateFiberLevel();

    // ========================================================================
    // 10.6 PORT & SUBNET BLITZ (45-Second Speed Challenge)
    // ========================================================================
    const BLITZ_POOL = [
      { cat: 'TCP PORT', prompt: 'HTTPS', ans: '443', d: ['80', '8080', '22'] },
      { cat: 'TCP PORT', prompt: 'SSH', ans: '22', d: ['23', '21', '3389'] },
      { cat: 'UDP / TCP', prompt: 'DNS', ans: '53', d: ['67', '123', '443'] },
      { cat: 'TCP PORT', prompt: 'HTTP', ans: '80', d: ['443', '25', '8443'] },
      { cat: 'TCP PORT', prompt: 'RDP (Windows)', ans: '3389', d: ['5900', '22', '445'] },
      { cat: 'TCP PORT', prompt: 'MySQL / MariaDB', ans: '3306', d: ['5432', '6379', '27017'] },
      { cat: 'TCP PORT', prompt: 'PostgreSQL', ans: '5432', d: ['3306', '1433', '1521'] },
      { cat: 'TCP PORT', prompt: 'Redis Cache', ans: '6379', d: ['11211', '9090', '3306'] },
      { cat: 'TCP PORT', prompt: 'Grafana UI', ans: '3000', d: ['9090', '3100', '8080'] },
      { cat: 'TCP PORT', prompt: 'Prometheus', ans: '9090', d: ['3000', '9100', '9200'] },
      { cat: 'UDP PORT', prompt: 'WireGuard VPN', ans: '51820', d: ['1194', '500', '1701'] },
      { cat: 'UDP PORT', prompt: 'OpenVPN (Default)', ans: '1194', d: ['51820', '4500', '443'] },
      { cat: 'UDP PORT', prompt: 'NTP (Time Sync)', ans: '123', d: ['161', '53', '514'] },
      { cat: 'UDP PORT', prompt: 'SNMP Polling', ans: '161', d: ['123', '389', '636'] },
      { cat: 'TCP PORT', prompt: 'BGP Routing', ans: '179', d: ['89', '520', '22'] },
      { cat: 'TCP PORT', prompt: 'SMTP (TLS Auth)', ans: '587', d: ['110', '143', '993'] },
      { cat: 'TCP PORT', prompt: 'LDAP', ans: '389', d: ['636', '88', '445'] },
      { cat: 'TCP PORT', prompt: 'SMB / Samba', ans: '445', d: ['139', '3389', '2049'] },
      { cat: 'UDP PORT', prompt: 'DHCP Server', ans: '67', d: ['53', '69', '161'] },
      { cat: 'TCP PORT', prompt: 'Zabbix Server', ans: '10051', d: ['10050', '9090', '3000'] },
      { cat: 'TCP PORT', prompt: 'node_exporter', ans: '9100', d: ['9090', '3100', '8080'] },
      { cat: 'TCP PORT', prompt: 'Grafana Loki', ans: '3100', d: ['3000', '9090', '5601'] },
      { cat: 'TCP PORT', prompt: 'FTP Control', ans: '21', d: ['22', '23', '69'] },
      { cat: 'TCP PORT', prompt: 'Telnet (Unencrypted)', ans: '23', d: ['22', '21', '25'] },
      { cat: 'SUBNET CIDR', prompt: '/24 Subnet Mask', ans: '255.255.255.0', d: ['255.255.255.128', '255.255.0.0', '255.255.255.192'] },
      { cat: 'SUBNET CIDR', prompt: '/25 Subnet Mask', ans: '255.255.255.128', d: ['255.255.255.0', '255.255.255.192', '255.255.255.252'] },
      { cat: 'SUBNET CIDR', prompt: '/30 Usable Hosts', ans: '2 hosts', d: ['4 hosts', '6 hosts', '14 hosts'] },
      { cat: 'SUBNET CIDR', prompt: '/26 Usable Hosts', ans: '62 hosts', d: ['64 hosts', '30 hosts', '126 hosts'] },
      { cat: 'SUBNET CIDR', prompt: '/28 Subnet Mask', ans: '255.255.255.240', d: ['255.255.255.224', '255.255.255.248', '255.255.255.192'] },
      { cat: 'PROTOCOL', prompt: 'Ping & Traceroute', ans: 'ICMP', d: ['ARP', 'SNMP', 'SMTP'] },
      { cat: 'PROTOCOL', prompt: 'IP -> MAC Lookup', ans: 'ARP', d: ['DNS', 'BGP', 'STP'] },
      { cat: 'PROTOCOL', prompt: 'VLAN Tagging IEEE', ans: '802.1Q', d: ['802.3ad', '802.11r', '802.1X'] }
    ];

    const blitzScoreEl = document.getElementById('blitz-score');
    const blitzComboEl = document.getElementById('blitz-combo');
    const blitzBestEl = document.getElementById('blitz-best');
    const blitzTimeValEl = document.getElementById('blitz-time-val');
    const blitzTimeFillEl = document.getElementById('blitz-time-fill');
    const blitzReadyBox = document.getElementById('blitz-ready-box');
    const blitzPlayBox = document.getElementById('blitz-play-box');
    const blitzReadyTitle = document.getElementById('blitz-ready-title');
    const blitzReadyDesc = document.getElementById('blitz-ready-desc');
    const blitzStartBtn = document.getElementById('blitz-start-btn');
    const blitzCatEl = document.getElementById('blitz-category');
    const blitzPromptEl = document.getElementById('blitz-prompt');
    const blitzOptsEl = document.getElementById('blitz-options');

    let blitzState = {
      running: false,
      score: 0,
      hits: 0,
      combo: 1,
      streak: 0,
      best: parseInt(localStorage.getItem('zg_blitz_best') || '0', 10) || 0,
      remain: 45,
      timerId: null,
      locked: false,
      lastIdx: -1
    };

    if (blitzBestEl) blitzBestEl.textContent = String(blitzState.best);

    function updateBlitzHud() {
      if (blitzScoreEl) blitzScoreEl.textContent = String(blitzState.score);
      if (blitzComboEl) blitzComboEl.textContent = `x${blitzState.combo}`;
      if (blitzBestEl) blitzBestEl.textContent = String(blitzState.best);
      if (blitzTimeValEl) blitzTimeValEl.textContent = `${Math.ceil(blitzState.remain)}s`;
      if (blitzTimeFillEl) {
        const pct = Math.max(0, Math.min(100, (blitzState.remain / 45) * 100));
        blitzTimeFillEl.style.width = `${pct}%`;
        blitzTimeFillEl.style.background = pct > 35
          ? 'linear-gradient(90deg, #10b981, #06b6d4)'
          : 'linear-gradient(90deg, #ef4444, #f59e0b)';
      }
    }

    function nextBlitzQuestion() {
      if (!blitzOptsEl || !blitzPromptEl || !blitzCatEl) return;
      blitzState.locked = false;
      let idx = Math.floor(Math.random() * BLITZ_POOL.length);
      if (idx === blitzState.lastIdx) idx = (idx + 1) % BLITZ_POOL.length;
      blitzState.lastIdx = idx;

      const item = BLITZ_POOL[idx];
      blitzCatEl.textContent = item.cat;
      blitzPromptEl.textContent = item.prompt;

      const choices = [item.ans, ...item.d];
      for (let i = choices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [choices[i], choices[j]] = [choices[j], choices[i]];
      }

      blitzOptsEl.innerHTML = '';
      choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'blitz-opt-btn';
        btn.textContent = choice;
        btn.addEventListener('click', () => {
          if (!blitzState.running || blitzState.locked) return;
          blitzState.locked = true;
          const all = blitzOptsEl.querySelectorAll('.blitz-opt-btn');
          all.forEach(b => (b.disabled = true));
          if (choice === item.ans) {
            btn.classList.add('ok');
            blitzState.hits++;
            blitzState.streak++;
            blitzState.combo = Math.min(5, 1 + Math.floor(blitzState.streak / 3));
            blitzState.score += 10 * blitzState.combo;
            if (blitzState.score > blitzState.best) {
              blitzState.best = blitzState.score;
              localStorage.setItem('zg_blitz_best', String(blitzState.best));
            }
            playSound('zap');
          } else {
            btn.classList.add('bad');
            blitzState.streak = 0;
            blitzState.combo = 1;
            all.forEach(b => {
              if (b.textContent === item.ans) b.classList.add('ok');
            });
            playSound('hit');
          }
          updateBlitzHud();
          setTimeout(() => {
            if (blitzState.running) nextBlitzQuestion();
          }, 220);
        });
        blitzOptsEl.appendChild(btn);
      });
    }

    function endBlitzGame() {
      blitzState.running = false;
      if (blitzState.timerId) {
        clearInterval(blitzState.timerId);
        blitzState.timerId = null;
      }
      playSound('win');
      if (blitzPlayBox) blitzPlayBox.hidden = true;
      if (blitzReadyBox) blitzReadyBox.hidden = false;
      if (blitzReadyTitle) blitzReadyTitle.textContent = t('blitz_over_title');
      if (blitzReadyDesc) blitzReadyDesc.textContent = t('blitz_over_desc', { score: blitzState.score, hits: blitzState.hits });
      if (blitzStartBtn) {
        const sp = blitzStartBtn.querySelector('span');
        if (sp) sp.textContent = t('blitz_restart_btn');
      }
    }

    function startBlitzGame() {
      if (blitzState.timerId) clearInterval(blitzState.timerId);
      blitzState.running = true;
      blitzState.score = 0;
      blitzState.hits = 0;
      blitzState.combo = 1;
      blitzState.streak = 0;
      blitzState.remain = 45;
      if (blitzReadyBox) blitzReadyBox.hidden = true;
      if (blitzPlayBox) blitzPlayBox.hidden = false;
      updateBlitzHud();
      playSound('good');
      nextBlitzQuestion();

      blitzState.timerId = setInterval(() => {
        if (!blitzState.running) return;
        blitzState.remain = Math.max(0, +(blitzState.remain - 0.1).toFixed(1));
        updateBlitzHud();
        if (blitzState.remain <= 0) {
          endBlitzGame();
        }
      }, 100);
    }

    if (blitzStartBtn) {
      blitzStartBtn.addEventListener('click', startBlitzGame);
    }

    // Language switch sync
    window.addEventListener('zg-lang-changed', () => {
      renderQuizQuestion();
      renderCheatSheet();
      if (!fiberSolved && fiberStatusEl) {
        fiberStatusEl.textContent = t('fiber_hint_txt');
      }
    });

    // Tab change listeners
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-netlab-tab');
        if (!target || target === activeTab) return;
        activeTab = target;
        tabs.forEach(btn => {
          const isSel = btn.getAttribute('data-netlab-tab') === target;
          btn.classList.toggle('active', isSel);
          btn.setAttribute('aria-selected', isSel ? 'true' : 'false');
        });
        panels.forEach(p => {
          p.classList.toggle('active', p.id === `panel-${target}`);
        });
        if (target === 'firewall') {
          resizeFwCanvas();
          if (fwState.running) {
            fwState.lastTime = performance.now();
            fwState.rafId = requestAnimationFrame(loopFwGame);
          }
        }
      });
    });
  }

  // Initialize Language
  applyLanguage(currentLang);

  // Initialize NetAdmin Lab & Mini-Games
  initNetLab();

  // Initialize Interactive Network Topology Background
  initNetworkTopology();

});
