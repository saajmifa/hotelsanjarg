import React, { useState, useEffect, useRef } from "react";
import { HotelData, Booking } from "../types";

// Static translations dictionary as provided by the user
const i18n: Record<string, Record<string, string>> = {
  en: {
    nav_rooms: "Rooms", nav_amenities: "Amenities", nav_gallery: "Gallery", nav_contact: "Contact", nav_book: "Book Now",
    hero_eyebrow: "Tashkent · Uzbekistan · Gateway to the Silk Road",
    hero_title: "Where Ancient<br><em>Meets Timeless</em><br>Elegance",
    hero_sub: "Experience the soul of Central Asia in a sanctuary of refined comfort, where centuries of hospitality tradition meet modern luxury.",
    hero_btn1: "Reserve Your Stay", hero_btn2: "Explore Rooms", scroll: "Discover",
    stat1: "Luxury Rooms", stat2: "Guest Rating", stat3: "Concierge", stat4: "Star Hotel",
    rooms_eyebrow: "Accommodations", rooms_title: "Your Perfect Retreat",
    room1_name: "Presidential Suite", room1_price: "From $350 / night", room_tag: "Signature",
    room2_name: "Deluxe Room", room2_price: "From $120 / night",
    room3_name: "Junior Suite", room3_price: "From $190 / night",
    room4_name: "Classic Room", room4_price: "From $80 / night",
    amen_eyebrow: "Facilities & Services", amen_title: "Crafted for Your Comfort",
    a1_name: "Fine Dining", a1_desc: "Uzbek and international cuisine. Complimentary breakfast included.",
    a2_name: "Spa & Wellness", a2_desc: "Traditional hammam, massage therapy and modern fitness center.",
    a3_name: "Airport Transfer", a3_desc: "Complimentary private transfer from Islam Karimov Airport.",
    a4_name: "High-Speed Wi-Fi", a4_desc: "Fiber-optic internet throughout all rooms and common areas.",
    a5_name: "Swimming Pool", a5_desc: "Indoor heated pool and outdoor seasonal pool with sun terrace.",
    a6_name: "Conference Hall", a6_desc: "State-of-the-art venues for up to 500 guests.",
    a7_name: "Concierge", a7_desc: "Tour bookings, Silk Road excursions and cultural experiences.",
    a8_name: "Free Parking", a8_desc: "Secure underground and open-air parking for all guests.",
    gal_eyebrow: "Gallery", gal_title: "Life at Hotel Tashkent",
    test_eyebrow: "Guest Stories", test_title: "What Our Guests Say",
    t1: '"The most extraordinary hotel experience I\'ve had in Central Asia."',
    t2: '"Waking up to views of Tashkent\'s skyline — our Silk Road trip was absolutely perfect."',
    t3: '"The breakfast was a feast, the hammam divine. Will return."',
    loc_eyebrow: "Location", loc_title: "At the Heart<br>of Tashkent",
    loc_addr_label: "Address", loc_air_label: "Airport", loc_air_val: "Islam Karimov International — 25 min",
    loc_near_label: "Nearby", loc_near_val: "Chorsu Bazaar — 10 min · Amir Temur Square — 5 min", loc_phone_label: "Contact",
    cont_eyebrow: "Get in Touch", cont_title: "Contact Us Directly",
    tg_desc: "Message us on Telegram for instant replies. Available 24/7.", tg_btn: "Open Telegram",
    wa_desc: "Chat with us on WhatsApp. Quick responses guaranteed.", wa_btn: "Open WhatsApp",
    book_eyebrow: "Reservations", book_title: "Reserve Your Stay", book_sub: "Book directly and receive our best guaranteed rate.",
    f_name: "Full Name", f_email: "Email", f_checkin: "Check-in", f_checkout: "Check-out",
    f_room: "Room Type", f_room_sel: "Select a room", f_guests: "Guests", f_req: "Special Requests",
    f_submit: "Check Availability & Book",
    footer_tag: "Where the ancient Silk Road meets modern elegance.",
    footer_rooms: "Rooms", footer_services: "Services", footer_contact: "Contact",
    fs1: "Fine Dining", fs2: "Spa & Wellness", fs3: "Silk Road Tours", fs4: "Airport Transfer",
    footer_copy: "© 2025 Hotel Tashkent. All rights reserved.",
    msg_success: "✅ Request received! We will contact you within 2 hours.",
    msg_error: "❌ Error. Please contact us via WhatsApp or Telegram.",
    msg_fill: "⚠️ Please fill in all required fields."
  },
  uz: {
    nav_rooms: "Xonalar", nav_amenities: "Xizmatlar", nav_gallery: "Galereya", nav_contact: "Aloqa", nav_book: "Bron Qilish",
    hero_eyebrow: "Toshkent · O'zbekiston · Ipak Yo'li Darvozasi",
    hero_title: "Qadimiyat va<br><em>Zamonaviylik</em><br>Uyg'unligi",
    hero_sub: "Markaziy Osiyoning qalbida, asriy mehmondo'stlik an'analari va zamonaviy qulaylikning go'zal uyg'unligini his eting.",
    hero_btn1: "Xonani Bron Qilish", hero_btn2: "Xonalarni Ko'rish", scroll: "Pastga",
    stat1: "Zamonaviy Xona", stat2: "Mehmon Bahosi", stat3: "Xizmat", stat4: "Yulduzli Hotel",
    rooms_eyebrow: "Turar Joylar", rooms_title: "Sizning Ideal Xonangiz",
    room1_name: "Prezident Lyuks", room1_price: "$350 dan / kecha", room_tag: "Premium",
    room2_name: "Deluxe Xona", room2_price: "$120 dan / kecha",
    room3_name: "Junior Lyuks", room3_price: "$190 dan / kecha",
    room4_name: "Standart Xona", room4_price: "$80 dan / kecha",
    amen_eyebrow: "Imkoniyatlar", amen_title: "Har Bir Ehtiyojingiz Uchun",
    a1_name: "Restoran", a1_desc: "O'zbek va xalqaro taomlar. Ertalabki nonushta bepul.",
    a2_name: "Spa va Sog'lomlashtirish", a2_desc: "An'anaviy hammom, massaj va zamonaviy fitness markaz.",
    a3_name: "Aeroport Transferi", a3_desc: "Islam Karimov aeroportidan bepul transfer xizmati.",
    a4_name: "Tez Wi-Fi", a4_desc: "Barcha xona va umumiy joylarda tezkor internet.",
    a5_name: "Basseyn", a5_desc: "Yopiq isitilgan va ochiq mavsumiy basseynlar.",
    a6_name: "Konferens Zal", a6_desc: "500 kishigacha zamonaviy anjuman maydonlari.",
    a7_name: "Konsyerj", a7_desc: "Ekskursiya, Ipak Yo'li sayohati va madaniy tadbirlar.",
    a8_name: "Bepul Parkovka", a8_desc: "Qo'riqlanadigan yerosti va ochiq avto turargoh.",
    gal_eyebrow: "Galereya", gal_title: "Hotel Toshkent Hayoti",
    test_eyebrow: "Mehmon Fikrlari", test_title: "Mehmonlarimiz Nima Deydi",
    t1: '"Markaziy Osiyoda eng ajoyib mehmonxona tajribasi."',
    t2: '"Toshkent ko\'rinishini kuzatib uyg\'onish — Ipak Yo\'li sayohatimizni mukammal qildi."',
    t3: '"Nonushta to\'kin edi, hammom ilohiy. Albatta qaytaman."',
    loc_eyebrow: "Manzil", loc_title: "Toshkent<br>Markazida",
    loc_addr_label: "Manzil", loc_air_label: "Aeroport", loc_air_val: "Islam Karimov xalqaro aeroporti — 25 daqiqa",
    loc_near_label: "Yaqin Joylar", loc_near_val: "Chorsu bozori — 10 daqiqa · Amir Temur xiyoboni — 5 daqiqa", loc_phone_label: "Telefon",
    cont_eyebrow: "Bog'lanish", cont_title: "Biz Bilan Bog'laning",
    tg_desc: "Telegramda darhol javob oling. Biz 24/7 faolmiz.", tg_btn: "Telegramga O'tish",
    wa_desc: "WhatsApp orqali muloqot qiling. Tez javob kafolatlanadi.", wa_btn: "WhatsApp Ochish",
    book_eyebrow: "Bron Qilish", book_title: "Xonani Bron Qiling", book_sub: "Bevosita bron qiling — eng yaxshi narx kafolatlanadi.",
    f_name: "To'liq Ism", f_email: "Email", f_checkin: "Kelish Sanasi", f_checkout: "Ketish Sanasi",
    f_room: "Xona Turi", f_room_sel: "Xona tanlang", f_guests: "Mehmonlar", f_req: "Qo'shimcha So'rovlar",
    f_submit: "Mavjudligini Tekshirish va Bron Qilish",
    footer_tag: "Ipak Yo'li qadimiyati va zamonaviy nafosatning uyg'unligi.",
    footer_rooms: "Xonalar", footer_services: "Xizmatlar", footer_contact: "Aloqa",
    fs1: "Restoran", fs2: "Spa va Sog'lomlashtirish", fs3: "Ipak Yo'li Sayohati", fs4: "Aeroport Transferi",
    footer_copy: "© 2025 Hotel Toshkent. Barcha huquqlar himoyalangan.",
    msg_success: "✅ Bron so'rovingiz qabul qilindi! 2 soat ichida bog'lanamiz.",
    msg_error: "❌ Xatolik. WhatsApp yoki Telegram orqali murojaat qiling.",
    msg_fill: "⚠️ Barcha majburiy maydonlarni to'ldiring."
  },
  ru: {
    nav_rooms: "Номера", nav_amenities: "Услуги", nav_gallery: "Галерея", nav_contact: "Контакты", nav_book: "Забронировать",
    hero_eyebrow: "Ташкент · Узбекистан · Ворота Шёлкового Пути",
    hero_title: "Там, где Древность<br><em>Встречает Вечную</em><br>Элегантность",
    hero_sub: "Ощутите душу Центральной Азии в обители изысканного комфорта, где вековые традиции гостеприимства встречают современную роскошь.",
    hero_btn1: "Забронировать Номер", hero_btn2: "Смотреть Номера", scroll: "Вниз",
    stat1: "Люкс Номеров", stat2: "Рейтинг Гостей", stat3: "Консьерж", stat4: "Звёздный Отель",
    rooms_eyebrow: "Размещение", rooms_title: "Ваш Идеальный Отдых",
    room1_name: "Президентский Люкс", room1_price: "От $350 / ночь", room_tag: "Премиум",
    room2_name: "Делюкс Номер", room2_price: "От $120 / ночь",
    room3_name: "Джуниор Люкс", room3_price: "От $190 / ночь",
    room4_name: "Стандартный Номер", room4_price: "От $80 / ночь",
    amen_eyebrow: "Услуги и Удобства", amen_title: "Создано для Вашего Комфорта",
    a1_name: "Ресторан", a1_desc: "Узбекская и международная кухня. Завтрак включён.",
    a2_name: "Спа и Велнес", a2_desc: "Традиционный хаммам, массаж и фитнес-центр.",
    a3_name: "Трансфер", a3_desc: "Бесплатный трансфер из аэропорта Ислама Каримова.",
    a4_name: "Быстрый Wi-Fi", a4_desc: "Оптоволоконный интернет во всех номерах и зонах.",
    a5_name: "Бассейн", a5_desc: "Крытый бассейн с подогревом и открытый сезонный.",
    a6_name: "Конференц-Зал", a6_desc: "Современные площадки до 500 гостей.",
    a7_name: "Консьерж", a7_desc: "Экскурсии, туры по Шёлковому Пути, культурные программы.",
    a8_name: "Бесплатная Парковка", a8_desc: "Охраняемая подземная и открытая парковки.",
    gal_eyebrow: "Галерея", gal_title: "Жизнь в Hotel Tashkent",
    test_eyebrow: "Отзывы Гостей", test_title: "Что Говорят Наши Гости",
    t1: '"Самый удивительный опыт проживания в Центральной Азии."',
    t2: '"Просыпаться с видом на горизонт Ташкента — наше путешествие стало совершенным."',
    t3: '"Завтрак был роскошным, хаммам — божественным. Обязательно вернёмся."',
    loc_eyebrow: "Расположение", loc_title: "В Самом Сердце<br>Ташкента",
    loc_addr_label: "Адрес", loc_air_label: "Аэропорт", loc_air_val: "Международный аэропорт Ислама Каримова — 25 мин",
    loc_near_label: "Рядом", loc_near_val: "Базар Чорсу — 10 мин · Площадь Амира Темура — 5 мин", loc_phone_label: "Телефон",
    cont_eyebrow: "Связаться с Нами", cont_title: "Напишите Нам Напрямую",
    tg_desc: "Пишите в Telegram — отвечаем мгновенно. 24/7.", tg_btn: "Открыть Telegram",
    wa_desc: "Общайтесь через WhatsApp. Быстрые ответы гарантированы.", wa_btn: "Открыть WhatsApp",
    book_eyebrow: "Бронирование", book_title: "Забронируйте Номер", book_sub: "Бронируйте напрямую — лучшая цена гарантирована.",
    f_name: "Полное Имя", f_email: "Email", f_checkin: "Дата Заезда", f_checkout: "Дата Выезда",
    f_room: "Тип Номера", f_room_sel: "Выберите номер", f_guests: "Гости", f_req: "Особые Пожелания",
    f_submit: "Проверить Наличие и Забронировать",
    footer_tag: "Там, где древний Шёлковый Путь встречает современную элегантность.",
    footer_rooms: "Номера", footer_services: "Услуги", footer_contact: "Контакты",
    fs1: "Ресторан", fs2: "Спа и Велнес", fs3: "Туры по Шёлковому Пути", fs4: "Трансфер",
    footer_copy: "© 2025 Hotel Tashkent. Все права защищены.",
    msg_success: "✅ Заявка получена! Свяжемся в течение 2 часов.",
    msg_error: "❌ Ошибка. Напишите нам в WhatsApp или Telegram.",
    msg_fill: "⚠️ Пожалуйста, заполните все обязательные поля."
  }
};

const TG_TOKEN = "8887157796:AAFzNDoL_Bgv39SnwCG0UEMxOHH7QucXd8I";
const TG_CHAT = "5908184363";

interface ClientViewProps {
  hotelData: HotelData;
  setHotelData: React.Dispatch<React.SetStateAction<HotelData>>;
  onOpenAdmin: () => void;
  showToast: (msg: string, icon?: string) => void;
}

export default function ClientView({ hotelData, setHotelData, onOpenAdmin, showToast }: ClientViewProps) {
  const [currentLang, setCurrentLang] = useState<"en" | "uz" | "ru">("uz");

  // Booking Form State
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [roomType, setRoomType] = useState("");
  const [guests, setGuests] = useState("2");
  const [requests, setRequests] = useState("");

  const [formStatus, setFormStatus] = useState<{ text: string; isSuccess: boolean } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Birds canvas Ref
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Helper translation function
  const t = (key: string) => {
    const translation = i18n[currentLang]?.[key];
    return translation !== undefined ? translation : key;
  };

  // Visitor Tracking Effect (Runs once on mount)
  useEffect(() => {
    const today = new Date().toDateString();
    setHotelData(prev => {
      const v = { ...prev.visits };
      if (v.lastDate !== today) {
        v.yesterday = v.today || 0;
        v.today = 0;
        v.lastDate = today;
      }
      v.total = (v.total || 0) + 1;
      v.today = (v.today || 0) + 1;
      v.week = (v.week || 0) + 1;

      // Update bestDay if current today is highest
      const getCountFromBest = (bestStr: string) => {
        if (!bestStr) return 0;
        const match = bestStr.match(/\((\d+)\s*ta\)/);
        return match ? parseInt(match[1]) : 0;
      };

      const prevBestCount = getCountFromBest(v.bestDay);
      if (!v.bestDay || v.today >= prevBestCount) {
        v.bestDay = `${today} (${v.today} ta)`;
      }

      const updated = {
        ...prev,
        visits: v
      };

      // Save to localStorage immediately
      localStorage.setItem("hotelData", JSON.stringify(updated));
      return updated;
    });
  }, [setHotelData]);

  // Birds Canvas Animation Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;

    // Use IntersectionObserver to stop animating when canvas is off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const wasVisible = isVisible;
          isVisible = entry.isIntersecting;
          if (isVisible && !wasVisible) {
            // Restart loop when returning to view
            cancelAnimationFrame(animationFrameId);
            animate();
          }
        });
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    let resizeTimeout: ReturnType<typeof setTimeout> | null = null;
    const resize = () => {
      if (canvas) {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
      }
    };

    const debouncedResize = () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resize, 150);
    };

    resize();
    window.addEventListener("resize", debouncedResize, { passive: true });

    // Reduced count from 10 to 3/2 for ultra-smooth performance and better luxury aesthetic
    const GROUPS = [
      { color: "#E8D5B0", count: 3 }, // Classic — cream gold
      { color: "#C9A96E", count: 3 }, // Deluxe — gold
      { color: "#ffffff", count: 2 }, // Junior — white
      { color: "#a8c4e0", count: 2 }, // Presidential — light blue
    ];

    class Bird {
      color: string;
      x: number = 0;
      y: number = 0;
      speed: number = 0;
      scale: number = 0;
      wingPhase: number = 0;
      wingSpeed: number = 0;
      wobble: number = 0;
      wobbleAmp: number = 0;
      wobbleSpd: number = 0;
      opacity: number = 0;

      constructor(color: string) {
        this.color = color;
        this.reset(true);
      }

      reset(init: boolean) {
        if (!canvas) return;
        this.x = init ? Math.random() * (canvas.width || 2000) : -60;
        this.y = Math.random() * 450 + 50; // Bound nicely
        this.speed = 0.4 + Math.random() * 0.8; // Elegant, slow flight
        this.scale = 0.35 + Math.random() * 0.55;
        this.wingPhase = Math.random() * Math.PI * 2;
        this.wingSpeed = 0.03 + Math.random() * 0.04; // Slower wing beats
        this.wobble = Math.random() * Math.PI * 2;
        this.wobbleAmp = 0.15 + Math.random() * 0.35;
        this.wobbleSpd = 0.008 + Math.random() * 0.012;
        this.opacity = 0.35 + Math.random() * 0.35;
      }

      update() {
        if (!canvas) return;
        this.x += this.speed;
        this.wobble += this.wobbleSpd;
        this.y += Math.sin(this.wobble) * this.wobbleAmp;
        this.wingPhase += this.wingSpeed;
        if (this.x > canvas.width + 80) this.reset(false);
      }

      draw(cCtx: CanvasRenderingContext2D) {
        const s = this.scale;
        const flap = Math.sin(this.wingPhase) * 10 * s;
        cCtx.save();
        cCtx.translate(this.x, this.y);
        cCtx.globalAlpha = this.opacity;
        cCtx.strokeStyle = this.color;
        cCtx.lineWidth = 1.2 * s;
        cCtx.lineCap = "round";
        cCtx.beginPath();
        cCtx.moveTo(0, 0);
        cCtx.quadraticCurveTo(-14 * s, flap - 2 * s, -28 * s, flap + 3 * s);
        cCtx.stroke();
        cCtx.beginPath();
        cCtx.moveTo(0, 0);
        cCtx.quadraticCurveTo(14 * s, flap - 2 * s, 28 * s, flap + 3 * s);
        cCtx.stroke();
        cCtx.beginPath();
        cCtx.arc(0, 0, 1.5 * s, 0, Math.PI * 2);
        cCtx.fillStyle = this.color;
        cCtx.fill();
        cCtx.restore();
      }
    }

    const birds = GROUPS.flatMap(g => Array.from({ length: g.count }, () => new Bird(g.color)));

    const animate = () => {
      if (!ctx || !canvas || !isVisible) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      birds.forEach(b => {
        b.update();
        b.draw(ctx);
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      window.removeEventListener("resize", debouncedResize);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Handle Booking Form Submission
  const handleBooking = async () => {
    if (!guestName || !guestEmail || !checkIn || !checkOut || !roomType) {
      setFormStatus({ text: t("msg_fill"), isSuccess: false });
      return;
    }

    setIsSubmitting(true);
    setFormStatus(null);

    const msg = `🏨 NEW BOOKING REQUEST\n\n👤 Guest: ${guestName}\n📧 Email: ${guestEmail}\n📅 Check-in: ${checkIn}\n📅 Check-out: ${checkOut}\n🛏 Room: ${roomType}\n👥 Guests: ${guests}${requests ? '\n💬 Note: ' + requests : ''}\n🌐 Lang: ${currentLang.toUpperCase()}\n⏰ Time: ${new Date().toLocaleString()}`;

    try {
      const response = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: TG_CHAT, text: msg })
      });

      const data = await response.json();
      if (data.ok) {
        // Successful booking
        const newBooking: Booking = {
          name: guestName,
          email: guestEmail,
          checkin: checkIn,
          checkout: checkOut,
          room: roomType,
          guests: guests,
          note: requests,
          time: new Date().toLocaleString(),
          status: "pending"
        };

        setHotelData(prev => {
          const updatedBookings = [...prev.bookings, newBooking];
          const updated = {
            ...prev,
            bookings: updatedBookings
          };
          localStorage.setItem("hotelData", JSON.stringify(updated));
          return updated;
        });

        setFormStatus({ text: t("msg_success"), isSuccess: true });
        showToast(t("msg_success"), "✅");

        // Reset Fields
        setGuestName("");
        setGuestEmail("");
        setCheckIn("");
        setCheckOut("");
        setRoomType("");
        setRequests("");
      } else {
        throw new Error("Telegram API error");
      }
    } catch (error) {
      console.error(error);
      setFormStatus({ text: t("msg_error"), isSuccess: false });
      showToast(t("msg_error"), "❌");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper to calculate room availability text & class
  const getRoomAvailInfo = (roomKey: string) => {
    const status = hotelData.hotel_status;
    const r = hotelData.rooms?.[roomKey] || { total: 10, booked: 0 };
    const free = r.total - r.booked;

    if (status === "closed") {
      return { text: "Closed", className: "room-avail full" };
    } else if (free <= 0) {
      return { text: "Full", className: "room-avail full" };
    } else {
      return { text: `${free} left`, className: "room-avail open" };
    }
  };

  const presidentialAvail = getRoomAvailInfo("presidential");
  const deluxeAvail = getRoomAvailInfo("deluxe");
  const juniorAvail = getRoomAvailInfo("junior");
  const classicAvail = getRoomAvailInfo("classic");

  return (
    <div className="client-view-root">
      {/* LANG BAR */}
      <div className="lang-bar" id="langBar">
        <button className={`lang-btn ${currentLang === "en" ? "active" : ""}`} onClick={() => setCurrentLang("en")}>EN</button>
        <button className={`lang-btn ${currentLang === "uz" ? "active" : ""}`} onClick={() => setCurrentLang("uz")}>UZ</button>
        <button className={`lang-btn ${currentLang === "ru" ? "active" : ""}`} onClick={() => setCurrentLang("ru")}>RU</button>
        <button onClick={onOpenAdmin} className="lang-btn" style={{ color: "var(--muted)", marginLeft: "1rem" }} title="Admin Panel">⚙️</button>
      </div>

      {/* STATUS BANNER */}
      {hotelData.hotel_status === "closed" && (
        <div className="status-banner closed" style={{ display: "block" }}>
          🔴 {currentLang === "uz" ? "Mehmonxona hozirda yopiq — Bron qabul qilinmaydi" : currentLang === "ru" ? "Отель временно закрыт — Бронирование недоступно" : "Hotel is closed — Booking unavailable"}
        </div>
      )}
      {hotelData.hotel_status === "busy" && (
        <div className="status-banner busy" style={{ display: "block", background: "#e67e22" }}>
          🟡 {currentLang === "uz" ? "Barcha xonalar band — Keyingi sanalar uchun bron qiling" : currentLang === "ru" ? "Все номера заняты — Бронируйте на другие даты" : "All rooms are full — Please book for other dates"}
        </div>
      )}

      {/* NAV */}
      <nav id="navbar">
        <a href="#" className="nav-logo">HOTEL TASHKENT</a>
        <ul className="nav-links">
          <li><a href="#rooms">{t("nav_rooms")}</a></li>
          <li><a href="#amenities">{t("nav_amenities")}</a></li>
          <li><a href="#gallery">{t("nav_gallery")}</a></li>
          <li><a href="#contact">{t("nav_contact")}</a></li>
        </ul>
        <a href="#booking" className="nav-cta">{t("nav_book")}</a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-bg"></div>
        <canvas id="birds-canvas" ref={canvasRef}></canvas>
        <div className="hero-content">
          <p className="hero-eyebrow">{t("hero_eyebrow")}</p>
          <h1 className="hero-title" dangerouslySetInnerHTML={{ __html: t("hero_title") }}></h1>
          <p className="hero-sub">{t("hero_sub")}</p>
          <div className="hero-btns">
            <a href="#booking" className="btn-primary">{t("hero_btn1")}</a>
            <a href="#rooms" className="btn-outline">{t("hero_btn2")}</a>
          </div>
        </div>
        <div className="scroll-hint">
          <div className="scroll-line"></div>
          <span>{t("scroll")}</span>
        </div>
      </section>

      {/* STATS */}
      <div className="stats">
        <div className="stat">
          <div className="stat-num">120+</div>
          <div className="stat-label">{t("stat1")}</div>
        </div>
        <div className="stat">
          <div className="stat-num">4.9</div>
          <div className="stat-label">{t("stat2")}</div>
        </div>
        <div className="stat">
          <div className="stat-num">24/7</div>
          <div className="stat-label">{t("stat3")}</div>
        </div>
        <div className="stat">
          <div className="stat-num">5★</div>
          <div className="stat-label">{t("stat4")}</div>
        </div>
      </div>

      {/* ROOMS */}
      <section className="section" id="rooms">
        <div className="section-header">
          <p className="section-eyebrow">{t("rooms_eyebrow")}</p>
          <h2 className="section-title">{t("rooms_title")}</h2>
        </div>
        <div className="rooms-grid" id="roomsGrid">
          <div className="room-card" id="card_presidential">
            <img className="room-img" src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=85" alt="Presidential Suite" />
            <div className={presidentialAvail.className}>{presidentialAvail.text}</div>
            <div className="room-info">
              <div className="room-name">{t("room1_name")}</div>
              <div className="room-price">{t("room1_price")}</div>
            </div>
            <div className="room-tag">{t("room_tag")}</div>
          </div>
          <div className="room-card" id="card_deluxe">
            <img className="room-img" src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=85" alt="Deluxe Room" />
            <div className={deluxeAvail.className}>{deluxeAvail.text}</div>
            <div className="room-info">
              <div className="room-name">{t("room2_name")}</div>
              <div className="room-price">{t("room2_price")}</div>
            </div>
          </div>
          <div className="room-card" id="card_junior">
            <img className="room-img" src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=85" alt="Junior Suite" />
            <div className={juniorAvail.className}>{juniorAvail.text}</div>
            <div className="room-info">
              <div className="room-name">{t("room3_name")}</div>
              <div className="room-price">{t("room3_price")}</div>
            </div>
          </div>
          <div className="room-card" id="card_classic">
            <img className="room-img" src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=85" alt="Classic Room" />
            <div className={classicAvail.className}>{classicAvail.text}</div>
            <div className="room-info">
              <div className="room-name">{t("room4_name")}</div>
              <div className="room-price">{t("room4_price")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="section amenities" id="amenities">
        <div className="section-header">
          <p className="section-eyebrow">{t("amen_eyebrow")}</p>
          <h2 className="section-title">{t("amen_title")}</h2>
        </div>
        <div className="amenities-grid">
          <div className="amenity">
            <div className="amenity-icon">🍽️</div>
            <div className="amenity-name">{t("a1_name")}</div>
            <div className="amenity-desc">{t("a1_desc")}</div>
          </div>
          <div className="amenity">
            <div className="amenity-icon">💆</div>
            <div className="amenity-name">{t("a2_name")}</div>
            <div className="amenity-desc">{t("a2_desc")}</div>
          </div>
          <div className="amenity">
            <div className="amenity-icon">🚗</div>
            <div className="amenity-name">{t("a3_name")}</div>
            <div className="amenity-desc">{t("a3_desc")}</div>
          </div>
          <div className="amenity">
            <div className="amenity-icon">📶</div>
            <div className="amenity-name">{t("a4_name")}</div>
            <div className="amenity-desc">{t("a4_desc")}</div>
          </div>
          <div className="amenity">
            <div className="amenity-icon">🏊</div>
            <div className="amenity-name">{t("a5_name")}</div>
            <div className="amenity-desc">{t("a5_desc")}</div>
          </div>
          <div className="amenity">
            <div className="amenity-icon">🎭</div>
            <div className="amenity-name">{t("a6_name")}</div>
            <div className="amenity-desc">{t("a6_desc")}</div>
          </div>
          <div className="amenity">
            <div className="amenity-icon">🛎️</div>
            <div className="amenity-name">{t("a7_name")}</div>
            <div className="amenity-desc">{t("a7_desc")}</div>
          </div>
          <div className="amenity">
            <div className="amenity-icon">🅿️</div>
            <div className="amenity-name">{t("a8_name")}</div>
            <div className="amenity-desc">{t("a8_desc")}</div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section" id="gallery">
        <div className="section-header">
          <p className="section-eyebrow">{t("gal_eyebrow")}</p>
          <h2 className="section-title">{t("gal_title")}</h2>
        </div>
        <div className="gallery-grid">
          <div className="gallery-item"><img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900&q=85" alt="Lobby" /></div>
          <div className="gallery-item"><img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=85" alt="Pool" /></div>
          <div className="gallery-item"><img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=85" alt="Restaurant" /></div>
          <div className="gallery-item"><img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=85" alt="Spa" /></div>
          <div className="gallery-item"><img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=85" alt="Suite" /></div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials">
        <div className="section-header">
          <p className="section-eyebrow">{t("test_eyebrow")}</p>
          <h2 className="section-title">{t("test_title")}</h2>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-text">{t("t1")}</p>
            <div className="testimonial-author">— James H., London · May 2025</div>
          </div>
          <div className="testimonial">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-text">{t("t2")}</p>
            <div className="testimonial-author">— Yuki M., Tokyo · March 2025</div>
          </div>
          <div className="testimonial">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-text">{t("t3")}</p>
            <div className="testimonial-author">— Sophie L., Paris · April 2025</div>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <div className="location-section" id="location">
        <div className="location-content">
          <p className="section-eyebrow">{t("loc_eyebrow")}</p>
          <h2 className="section-title" style={{ textAlign: "left", marginBottom: "2rem" }} dangerouslySetInnerHTML={{ __html: t("loc_title") }}></h2>
          <div className="location-item">
            <div className="location-icon">📍</div>
            <div>
              <div className="location-label">{t("loc_addr_label")}</div>
              <div className="location-value">15 Amir Temur Avenue, Tashkent</div>
            </div>
          </div>
          <div className="location-item">
            <div className="location-icon">✈️</div>
            <div>
              <div className="location-label">{t("loc_air_label")}</div>
              <div className="location-value">{t("loc_air_val")}</div>
            </div>
          </div>
          <div className="location-item">
            <div className="location-icon">🏛️</div>
            <div>
              <div className="location-label">{t("loc_near_label")}</div>
              <div className="location-value">{t("loc_near_val")}</div>
            </div>
          </div>
          <div className="location-item">
            <div className="location-icon">📞</div>
            <div>
              <div className="location-label">{t("loc_phone_label")}</div>
              <div className="location-value">+998 97 925 75 72</div>
            </div>
          </div>
        </div>
        <div className="location-map">
          <div className="location-overlay">
            <div className="location-pin">📍 Hotel Tashkent</div>
          </div>
        </div>
      </div>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-wrap">
          <div className="section-header">
            <p className="section-eyebrow">{t("cont_eyebrow")}</p>
            <h2 className="section-title">{t("cont_title")}</h2>
          </div>
          <div className="contact-grid">
            <a className="contact-card" href="https://t.me/nexweb_uz" target="_blank" rel="noreferrer">
              <div className="contact-card-icon">✈️</div>
              <div className="contact-card-title">Telegram</div>
              <div className="contact-card-handle">@nexweb_uz</div>
              <div className="contact-card-desc">{t("tg_desc")}</div>
              <span className="contact-btn">{t("tg_btn")}</span>
            </a>
            <a className="contact-card" href="https://wa.me/998979257572" target="_blank" rel="noreferrer">
              <div className="contact-card-icon">💬</div>
              <div className="contact-card-title">WhatsApp</div>
              <div className="contact-card-handle">+998 97 925 75 72</div>
              <div className="contact-card-desc">{t("wa_desc")}</div>
              <span className="contact-btn whatsapp">{t("wa_btn")}</span>
            </a>
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section className="booking-section" id="booking">
        <div className="booking-wrap">
          <div className="section-header">
            <p className="section-eyebrow">{t("book_eyebrow")}</p>
            <h2 className="section-title">{t("book_title")}</h2>
            <p style={{ fontSize: ".85rem", color: "var(--muted)", marginTop: "1rem" }}>{t("book_sub")}</p>
          </div>
          <div className="booking-form-card">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">{t("f_name")}</label>
                <input className="form-input" type="text" value={guestName} onChange={e => setGuestName(e.target.value)} placeholder="John Smith" disabled={hotelData.hotel_status === "closed"} />
              </div>
              <div className="form-group">
                <label className="form-label">{t("f_email")}</label>
                <input className="form-input" type="email" value={guestEmail} onChange={e => setGuestEmail(e.target.value)} placeholder="john@email.com" disabled={hotelData.hotel_status === "closed"} />
              </div>
              <div className="form-group">
                <label className="form-label">{t("f_checkin")}</label>
                <input className="form-input" type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} disabled={hotelData.hotel_status === "closed"} />
              </div>
              <div className="form-group">
                <label className="form-label">{t("f_checkout")}</label>
                <input className="form-input" type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} disabled={hotelData.hotel_status === "closed"} />
              </div>
              <div className="form-group">
                <label className="form-label">{t("f_room")}</label>
                <select className="form-select" value={roomType} onChange={e => setRoomType(e.target.value)} disabled={hotelData.hotel_status === "closed"}>
                  <option value="">{t("f_room_sel")}</option>
                  <option value="Classic Room — $80/night">Classic Room — $80/night</option>
                  <option value="Deluxe Room — $120/night">Deluxe Room — $120/night</option>
                  <option value="Junior Suite — $190/night">Junior Suite — $190/night</option>
                  <option value="Presidential Suite — $350/night">Presidential Suite — $350/night</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">{t("f_guests")}</label>
                <select className="form-select" value={guests} onChange={e => setGuests(e.target.value)} disabled={hotelData.hotel_status === "closed"}>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5+">5+</option>
                </select>
              </div>
            </div>
            <div className="form-group" style={{ marginBottom: "1.25rem" }}>
              <label className="form-label">{t("f_req")}</label>
              <textarea className="form-textarea" value={requests} onChange={e => setRequests(e.target.value)} placeholder="Airport pickup, dietary requirements..." disabled={hotelData.hotel_status === "closed"}></textarea>
            </div>
            <button className="submit-btn" id="submitBtn" onClick={handleBooking} disabled={isSubmitting || hotelData.hotel_status === "closed"}>
              {isSubmitting ? "..." : t("f_submit")}
            </button>
            {formStatus && (
              <div className={`form-status ${formStatus.isSuccess ? "success" : "error"}`} style={{ display: "block" }}>
                {formStatus.text}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div>
          <span className="footer-logo">HOTEL TASHKENT</span>
          <p className="footer-tagline">{t("footer_tag")}</p>
        </div>
        <div className="footer-col">
          <h4>{t("footer_rooms")}</h4>
          <ul>
            <li><a href="#rooms">Classic Room</a></li>
            <li><a href="#rooms">Deluxe Room</a></li>
            <li><a href="#rooms">Junior Suite</a></li>
            <li><a href="#rooms">Presidential Suite</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>{t("footer_services")}</h4>
          <ul>
            <li><a href="#amenities">{t("fs1")}</a></li>
            <li><a href="#amenities">{t("fs2")}</a></li>
            <li><a href="#amenities">{t("fs3")}</a></li>
            <li><a href="#amenities">{t("fs4")}</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>{t("footer_contact")}</h4>
          <ul>
            <li><a href="https://wa.me/998979257572" target="_blank" rel="noreferrer">+998 97 925 75 72</a></li>
            <li><a href="https://t.me/nexweb_uz" target="_blank" rel="noreferrer">@nexweb_uz</a></li>
            <li><a href="#home">Instagram</a></li>
            <li><a href="#home">TripAdvisor</a></li>
          </ul>
        </div>
      </footer>
      <div className="footer-bottom">
        <span>{t("footer_copy")}</span>
        <span>Built by <a href="https://t.me/nexweb_uz" style={{ color: "var(--gold)", textDecoration: "none" }} target="_blank" rel="noreferrer">@nexweb_uz</a></span>
      </div>

      {/* FLOAT BTNS */}
      <div className="float-btns">
        <a className="float-btn float-tg" href="https://t.me/nexweb_uz" target="_blank" rel="noreferrer">✈️</a>
        <a className="float-btn float-wa" href="https://wa.me/998979257572" target="_blank" rel="noreferrer">💬</a>
      </div>
    </div>
  );
}
