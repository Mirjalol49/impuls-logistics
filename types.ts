export type Language = 'EN' | 'UZ' | 'RU';

export interface Translation {
  // Nav
  nav_home: string;
  nav_services: string;
  nav_process: string;
  nav_about: string;
  nav_contact: string;

  // Hero
  hero_title: string;
  hero_subtitle: string;
  hero_cta: string;
  hero_track_placeholder: string;
  hero_track_btn: string;

  // Partners
  partners_text: string;

  // Stats
  stats_trucks: string;
  stats_clients: string;
  stats_miles: string;
  stats_team: string;

  // Features
  features_title: string;
  features_subtitle: string;
  feature_1_title: string;
  feature_1_desc: string;
  feature_2_title: string;
  feature_2_desc: string;
  feature_3_title: string;
  feature_3_desc: string;
  feature_4_title: string;
  feature_4_desc: string;

  // Services
  services_title: string;
  services_subtitle: string;
  service_1_title: string;
  service_1_desc: string;
  service_2_title: string;
  service_2_desc: string;
  service_3_title: string;
  service_3_desc: string;
  service_4_title: string;
  service_4_desc: string;

  // Process
  process_title: string;
  process_subtitle: string;
  step_1_title: string;
  step_1_desc: string;
  step_2_title: string;
  step_2_desc: string;
  step_3_title: string;
  step_3_desc: string;
  step_4_title: string;
  step_4_desc: string;

  // Testimonials
  testimonials_title: string;
  review_1_text: string;
  review_1_author: string;
  review_1_role: string;
  review_2_text: string;
  review_2_author: string;
  review_2_role: string;
  review_3_text: string;
  review_3_author: string;
  review_3_role: string;

  // FAQ
  faq_title: string;
  faq_1_q: string;
  faq_1_a: string;
  faq_2_q: string;
  faq_2_a: string;
  faq_3_q: string;
  faq_3_a: string;

  // Contact
  contact_title: string;
  contact_subtitle: string;
  form_name: string;
  form_phone: string;
  form_message: string;
  form_submit: string;
  footer_rights: string;
  footer_desc: string;

  // New Global Keys
  hero_tagline: string;
  hero_watch_video: string;
  trust_global: string;
  trust_secure: string;
  trust_support: string;
  card_tracking_title: string;
  card_tracking_desc: string;
  footer_about: string;
  contact_hq: string;
  contact_phone_label: string;
  success_title: string;
  success_desc: string;
  success_btn: string;

  // New Sections
  showcase_title: string;
  showcase_desc: string;
  partner_placeholder: string;
}

export const translations: Record<Language, Translation> = {
  EN: {
    nav_home: "Home",
    nav_services: "Solutions",
    nav_process: "How it Works",
    nav_about: "Company",
    nav_contact: "Contact",
    hero_title: "Precision in Every Mile.",
    hero_subtitle: "Global logistics redefined for the modern economy. We bridge distances with speed, transparency, and unshakeable reliability.",
    hero_cta: "Get a Quote",
    hero_track_placeholder: "Enter tracking number (e.g., IMP-8923)",
    hero_track_btn: "Track",
    partners_text: "Trusted by industry leaders",
    stats_trucks: "Modern Fleet",
    stats_clients: "Global Clients",
    stats_miles: "Miles/Year",
    stats_team: "Experts",
    features_title: "Why Choose Impuls",
    features_subtitle: "We don't just move cargo; we optimize your entire supply chain with cutting-edge technology.",
    feature_1_title: "Satellite Tracking",
    feature_1_desc: "Real-time visibility of your assets anywhere on the globe with 99.9% uptime.",
    feature_2_title: "Eco-Friendly Fleet",
    feature_2_desc: "Euro-6 standard trucks reducing carbon footprint without compromising power.",
    feature_3_title: "Insured Security",
    feature_3_desc: "Comprehensive cargo insurance coverage for total peace of mind.",
    feature_4_title: "24/7 Dispatch",
    feature_4_desc: "Round-the-clock support ensuring your operations never stop.",
    services_title: "Logistics Solutions",
    services_subtitle: "Tailored services for complex challenges.",
    service_1_title: "FTL & LTL Transport",
    service_1_desc: "Flexible full truckload and less-than-truckload options across Eurasia.",
    service_2_title: "Cold Chain",
    service_2_desc: "Temperature-controlled units for pharmaceuticals and perishables.",
    service_3_title: "Project Cargo",
    service_3_desc: "Specialized handling for oversized and heavy machinery.",
    service_4_title: "Customs Brokerage",
    service_4_desc: "Seamless navigation of international borders and documentation.",
    process_title: "Streamlined Workflow",
    process_subtitle: "From your warehouse to the final destination in four simple steps.",
    step_1_title: "Request",
    step_1_desc: "Submit your cargo details via our digital portal.",
    step_2_title: "Planning",
    step_2_desc: "We optimize the route and assign the perfect vehicle.",
    step_3_title: "Transit",
    step_3_desc: "Live tracking as your goods move efficiently.",
    step_4_title: "Delivery",
    step_4_desc: "Safe arrival with digital proof of delivery.",
    testimonials_title: "What Our Partners Say",
    review_1_text: "Impuls Logistics transformed our supply chain. Their reliability is unmatched in the region.",
    review_1_author: "Alexei Volkov",
    review_1_role: "Supply Chain Director, TechCorp",
    review_2_text: "The best partner for cold chain logistics. Our products always arrive in perfect condition.",
    review_2_author: "Sarah Jenkins",
    review_2_role: "Operations Manager, FreshFoods",
    review_3_text: "Professional, timely, and transparent. The tracking system is a game-changer.",
    review_3_author: "Jahongir Aliev",
    review_3_role: "CEO, SilkRoad Trading",
    faq_title: "Common Questions",
    faq_1_q: "What regions do you cover?",
    faq_1_a: "We operate primarily across Central Asia, CIS countries, Europe, and China.",
    faq_2_q: "How can I track my shipment?",
    faq_2_a: "Use the tracking widget on our homepage with your unique consignment ID.",
    faq_3_q: "Do you offer insurance?",
    faq_3_a: "Yes, all shipments are covered by CMR insurance, with additional options available.",
    contact_title: "Let's Move Business",
    contact_subtitle: "Ready to optimize your logistics? Our team is standing by.",
    form_name: "Full Name",
    form_phone: "Phone Number",
    form_message: "Shipment Details",
    form_submit: "Request Quote",
    footer_rights: "All rights reserved.",
    footer_desc: "Connecting businesses through superior logistics solutions.",

    // New Keys
    hero_tagline: "Global Logistics Partner",
    hero_watch_video: "Watch Showreel",
    trust_global: "Global Coverage",
    trust_secure: "Secure Cargo",
    trust_support: "24/7 Support",
    card_tracking_title: "Real-time Tracking",
    card_tracking_desc: "Monitor your shipment status instantly.",
    footer_about: "Professional global logistics solutions. Connect with us for reliable transport services.",
    contact_hq: "HQ",
    contact_phone_label: "Phone",
    success_title: "Request Received",
    success_desc: "Our logistics team will contact you shortly.",
    success_btn: "Send Another Request",

    // New Sections
    showcase_title: "Secure Container Logistics",
    showcase_desc: "Advanced containerization solutions ensuring safe and efficient transport for goods of all types.",
    partner_placeholder: "PARTNER"
  },
  UZ: {
    nav_home: "Bosh Sahifa",
    nav_services: "Xizmatlar",
    nav_process: "Jarayon",
    nav_about: "Biz Haqimizda",
    nav_contact: "Bog'lanish",
    hero_title: "Har Bir Milda Aniqlik.",
    hero_subtitle: "Zamonaviy iqtisodiyot uchun global logistika. Biz masofalarni tezlik, shaffoflik va ishonch bilan bog'laymiz.",
    hero_cta: "Hisoblash",
    hero_track_placeholder: "Kuzatuv kodini kiriting (m-n, IMP-8923)",
    hero_track_btn: "Kuzatish",
    partners_text: "Sanoat yetakchilari bizni tanlaydi",
    stats_trucks: "Zamonaviy Park",
    stats_clients: "Mijozlar",
    stats_miles: "Yillik Masofa",
    stats_team: "Ekspertlar",
    features_title: "Nega Aynan Impuls?",
    features_subtitle: "Biz shunchaki yuk tashimaymiz; biz sizning ta'minot zanjiringizni optimallashtiramiz.",
    feature_1_title: "Sun'iy Yo'ldosh Kuzatuvi",
    feature_1_desc: "Yukingizni dunyoning istalgan nuqtasidan 24/7 kuzatib boring.",
    feature_2_title: "Ekologik Park",
    feature_2_desc: "Tabiatga zarar yetkazmaydigan kuchli Euro-6 standartidagi mashinalar.",
    feature_3_title: "Sug'urtalangan Xavfsizlik",
    feature_3_desc: "Yukingiz to'liq sug'urta qoplamasi ostida himoyalangan.",
    feature_4_title: "24/7 Dispetcherlik",
    feature_4_desc: "Operatsiyalaringiz to'xtab qolmasligi uchun tun-u kun yordam.",
    services_title: "Logistika Yechimlari",
    services_subtitle: "Murakkab vazifalar uchun maxsus yechimlar.",
    service_1_title: "FTL va LTL Tashuvlar",
    service_1_desc: "Yevroosiyo bo'ylab to'liq va qisman yuk tashish xizmatlari.",
    service_2_title: "Sovutgichli Tizim",
    service_2_desc: "Dori vositalari va oziq-ovqat uchun harorat nazorati.",
    service_3_title: "Katta Loyihalar",
    service_3_desc: "Katta hajmli va og'ir texnikalar uchun maxsus yondashuv.",
    service_4_title: "Bojxona Rasmiylashtiruvi",
    service_4_desc: "Xalqaro chegaralar va hujjatlar bilan muammosiz ishlash.",
    process_title: "Ishlash Jarayoni",
    process_subtitle: "Omboringizdan manzilgacha 4 oddiy qadamda.",
    step_1_title: "So'rov",
    step_1_desc: "Yuk ma'lumotlarini portal orqali yuboring.",
    step_2_title: "Rejalashtirish",
    step_2_desc: "Biz optimal yo'nalish va transportni tanlaymiz.",
    step_3_title: "Tashish",
    step_3_desc: "Yuk harakatini jonli kuzatib boring.",
    step_4_title: "Yetkazish",
    step_4_desc: "Xavfsiz yetib borish va elektron tasdiqlash.",
    testimonials_title: "Hamkorlarimiz Fikri",
    review_1_text: "Impuls Logistics bizning ta'minot tizimimizni o'zgartirdi. Mintaqadagi eng ishonchli hamkor.",
    review_1_author: "Alexei Volkov",
    review_1_role: "Direktor, TechCorp",
    review_2_text: "Sovutgichli tashuvlar uchun eng yaxshi tanlov. Mahsulotlarimiz doim sifatli yetib boradi.",
    review_2_author: "Sarah Jenkins",
    review_2_role: "Menejer, FreshFoods",
    review_3_text: "Professional va shaffof. Kuzatuv tizimi ishimizni osonlashtirdi.",
    review_3_author: "Jahongir Aliev",
    review_3_role: "CEO, SilkRoad Trading",
    faq_title: "Ko'p So'raladigan Savollar",
    faq_1_q: "Qaysi hududlarda ishlaysiz?",
    faq_1_a: "Asosan Markaziy Osiyo, MDH, Yevropa va Xitoy bo'ylab.",
    faq_2_q: "Yukimni qanday kuzataman?",
    faq_2_a: "Bosh sahifadagi vidjetga ID raqamingizni kiritish orqali.",
    faq_3_q: "Sug'urta bormi?",
    faq_3_a: "Ha, barcha yuklar CMR sug'urtasi bilan qoplangan.",
    contact_title: "Biznesni Harakatlantiramiz",
    contact_subtitle: "Logistikangizni optimallashtirishga tayyormisiz?",
    form_name: "To'liq Ism",
    form_phone: "Telefon Raqami",
    form_message: "Yuk Tafsilotlari",
    form_submit: "So'rov Yuborish",
    footer_rights: "Barcha huquqlar himoyalangan.",
    footer_desc: "Yuqori darajadagi logistika yechimlari orqali bizneslarni bog'laymiz.",

    // New Keys UZ
    hero_tagline: "Global Logistika Hamkori",
    hero_watch_video: "Videoni Ko'rish",
    trust_global: "Global Qamrov",
    trust_secure: "Ishonchli Yuk",
    trust_support: "24/7 Yordam",
    card_tracking_title: "Jonli Kuzatuv",
    card_tracking_desc: "Yukingiz holatini onlayn kuzating.",
    footer_about: "Professional global logistika yechimlari. Ishonchli transport xizmatlari uchun biz bilan bog'laning.",
    contact_hq: "Bosh Ofis",
    contact_phone_label: "Telefon",
    success_title: "So'rov Qabul Qilindi",
    success_desc: "Bizning jamoamiz tez orada siz bilan bog'lanadi.",
    success_btn: "Yangi So'rov Yuborish",

    fleet_title: "Avtopark",
    fleet_desc: "Yuqori hajmli yuklar uchun maxsus premium tirkama, jonli kuzatuv va Euro-6 standartiga mos.",
    showcase_title: "Konteyner Logistikasi",
    showcase_desc: "Barcha turdagi yuklar uchun xavfsiz va samarali tashuvni ta'minlaydigan ilg'or konteyner yechimlari.",
    partner_placeholder: "HAMKOR"
  },
  RU: {
    nav_home: "Главная",
    nav_services: "Решения",
    nav_process: "Процесс",
    nav_about: "Компания",
    nav_contact: "Контакты",
    hero_title: "Точность в Каждой Миле.",
    hero_subtitle: "Глобальная логистика для современной экономики. Мы соединяем расстояния со скоростью и надежностью.",
    hero_cta: "Рассчитать",
    hero_track_placeholder: "Введите трек-код (например, IMP-8923)",
    hero_track_btn: "Отследить",
    partners_text: "Нам доверяют лидеры индустрии",
    stats_trucks: "Современный Парк",
    stats_clients: "Клиенты",
    stats_miles: "Миль в Год",
    stats_team: "Эксперты",
    features_title: "Почему Impuls?",
    features_subtitle: "Мы не просто перевозим грузы; мы оптимизируем всю вашу цепочку поставок.",
    feature_1_title: "Спутниковое Слежение",
    feature_1_desc: "Отслеживание груза в реальном времени в любой точке мира 24/7.",
    feature_2_title: "Эко-Парк",
    feature_2_desc: "Грузовики стандарта Евро-6, снижающие выбросы без потери мощности.",
    feature_3_title: "Страховая Защита",
    feature_3_desc: "Полное страховое покрытие груза для вашего спокойствия.",
    feature_4_title: "Диспетчерская 24/7",
    feature_4_desc: "Круглосуточная поддержка для бесперебойной работы.",
    services_title: "Логистические Решения",
    services_subtitle: "Индивидуальные решения для сложных задач.",
    service_1_title: "FTL и LTL Перевозки",
    service_1_desc: "Полная и частичная загрузка по всей Евразии.",
    service_2_title: "Холодовая Цепь",
    service_2_desc: "Температурный режим для фармацевтики и продуктов.",
    service_3_title: "Проектные Грузы",
    service_3_desc: "Специальная обработка негабаритных и тяжелых грузов.",
    service_4_title: "Таможенное Оформление",
    service_4_desc: "Бесшовное прохождение границ и документация.",
    process_title: "Как Мы Работаем",
    process_subtitle: "От вашего склада до назначения за 4 простых шага.",
    step_1_title: "Заявка",
    step_1_desc: "Отправьте детали груза через наш портал.",
    step_2_title: "Планирование",
    step_2_desc: "Мы подбираем оптимальный маршрут и транспорт.",
    step_3_title: "Перевозка",
    step_3_desc: "Отслеживайте движение груза в реальном времени.",
    step_4_title: "Доставка",
    step_4_desc: "Безопасное прибытие с цифровым подтверждением.",
    testimonials_title: "Отзывы Партнеров",
    review_1_text: "Impuls Logistics трансформировали нашу цепочку поставок. Надежность на высшем уровне.",
    review_1_author: "Алексей Волков",
    review_1_role: "Директор, TechCorp",
    review_2_text: "Лучший партнер для рефрижераторных перевозок. Продукты всегда свежие.",
    review_2_author: "Сара Дженкинс",
    review_2_role: "Менеджер, FreshFoods",
    review_3_text: "Профессионально и прозрачно. Система трекинга очень удобная.",
    review_3_author: "Джахонгир Алиев",
    review_3_role: "CEO, SilkRoad Trading",
    faq_title: "Частые Вопросы",
    faq_1_q: "В каких регионах вы работаете?",
    faq_1_a: "В основном Центральная Азия, СНГ, Европа и Китай.",
    faq_2_q: "Как отследить груз?",
    faq_2_a: "Используйте виджет на главной странице с вашим ID.",
    faq_3_q: "Есть ли страховка?",
    faq_3_a: "Да, все грузы застрахованы по CMR, доступны доп. опции.",
    contact_title: "Начнем Сотрудничество",
    contact_subtitle: "Готовы оптимизировать логистику? Наша команда на связи.",
    form_name: "Полное Имя",
    form_phone: "Номер Телефона",
    form_message: "Детали Груза",
    form_submit: "Запросить Расчет",
    footer_rights: "Все права защищены.",
    footer_desc: "Соединяем бизнес через превосходные логистические решения.",

    // New Keys RU
    hero_tagline: "Глобальный Логистический Партнер",
    hero_watch_video: "Смотреть Видео",
    trust_global: "Глобальное Покрытие",
    trust_secure: "Надежный Груз",
    trust_support: "Поддержка 24/7",
    card_tracking_title: "Трекинг Онлайн",
    card_tracking_desc: "Отслеживайте статус груза мгновенно.",
    footer_about: "Профессиональные глобальные логистические решения. Свяжитесь для надежных перевозок.",
    contact_hq: "Главный Офис",
    contact_phone_label: "Телефон",
    success_title: "Заявка Принята",
    success_desc: "Наша команда свяжется с вами в ближайшее время.",
    success_btn: "Отправить Новую Заявку",

    showcase_title: "Контейнерная Логистика",
    showcase_desc: "Передовые решения по контейнеризации, обеспечивающие безопасную и эффективную транспортировку грузов всех типов.",
    partner_placeholder: "ПАРТНЕР"
  }
};
