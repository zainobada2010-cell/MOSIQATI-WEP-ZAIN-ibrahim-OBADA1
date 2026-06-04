// ── الترجمات ──────────────────────────────────────────
const translations = {
  ar: {
    navHome: 'الرئيسية', navStore: 'المتجر', navGifts: 'الهدايا', navServices: 'الخدمات', navOffers: 'العروض', navAbout: 'من نحن', navContact: 'تواصل معنا',
    heroBadge: '🎵 متجرك الموسيقي المتخصص',
    heroTitle: 'اكتشف عالم الموسيقى معنا',
    heroDesc: 'آلات موسيقية عالية الجودة للمبتدئين والمحترفين. اعزف، تعلم، وعبّر عن نفسك.',
    heroShop: 'تسوق الآن', heroServices: 'خدماتنا',
    stat1: 'منتج متاح', stat2: 'عميل سعيد', stat3: 'سنوات خبرة',
    storeTitle: '🎸 المتجر', storeDesc: 'مجموعة متنوعة من أفضل الآلات الموسيقية بأسعار منافسة', addCart: '+ أضف للسلة',
    cat1: 'آلات وترية',   p1name: 'جيتار كلاسيكي احترافي',  p1desc: 'خشب طبيعي فاخر، صوت دافئ، مناسب للمبتدئين والمحترفين',
    cat2: 'إيقاع',        p2name: 'طقم طبول كامل',           p2desc: '5 قطع احترافية، صوت قوي وواضح، خشب بتش عالي الجودة',
    cat3: 'لوحة مفاتيح',  p3name: 'بيانو رقمي 61 مفتاح',    p3desc: '200 صوت مدمج، وظيفة التسجيل، مثالي للتعلم',
    cat4: 'نفخية',        p4name: 'ترومبيت نحاسي',           p4desc: 'نحاس عالي الجودة، مع حقيبة حمل مجانية',
    cat5: 'كمان',         p5name: 'كمان مبتدئين 4/4',        p5desc: 'مثالي للطلاب، يشمل القوس والحقيبة',
    cat6: 'تسجيل',        p6name: 'ميكروفون استوديو USB',    p6desc: 'جودة استوديو احترافية، توصيل مباشر، plug & play',
    servicesTitle: '⚙️ خدماتنا', servicesDesc: 'نقدم مجموعة متكاملة من الخدمات الموسيقية',
    s1title: 'دروس خاصة',       s1desc: 'دروس مع معلمين محترفين للمبتدئين والمتقدمين، أونلاين وحضوري',
    s2title: 'صيانة وإصلاح',    s2desc: 'خدمة صيانة متخصصة لجميع أنواع الآلات الموسيقية بأيدي خبراء',
    s3title: 'توصيل مجاني',     s3desc: 'توصيل سريع ومجاني للطلبات فوق 50 دينار لجميع أنحاء الأردن',
    s4title: 'تأجير الآلات',    s4desc: 'تأجير يومي وأسبوعي وشهري لأجهزة الصوت والآلات للفعاليات',
    offersTitle: '🎁 العروض',
    o1badge: 'خصم 30%',      o1title: 'عروض الصيف',              o1desc: 'خصم 30% على جميع الجيتارات والأوتار حتى نهاية الشهر', o1btn: 'تسوق الآن',
    o2badge: 'باقة تعليمية', o2title: 'ابدأ رحلتك الموسيقية',   o2desc: 'جيتار مبتدئين + 4 دروس مجانية + كتاب تعليمي بسعر واحد', o2btn: 'اطلب الآن',
    o3badge: 'باقة تعليمية', o3title: 'دورات للمحترفين والمبتدئين', o3desc: 'جيتار + دروس مجانية + كتاب تعليمي', o3btn: 'اطلب الآن',
    aboutTitle: '🎵 من نحن',
    aboutP1: 'موسيقاتي هو متجر موسيقي متخصص تأسس عام 2014 في عمّان، الأردن. نحن شغوفون بالموسيقى ونؤمن أن الموسيقى حق للجميع، سواء كنت مبتدئاً تمسك آلتك لأول مرة، أو محترفاً يبحث عن جودة لا تتنازل عنها.',
    aboutP2: 'نوفر أكثر من 500 منتج موسيقي من أشهر الماركات العالمية، مع خدمة عملاء على مدار الساعة وضمان استرجاع خلال 14 يوماً. فريقنا مكوّن من موسيقيين محترفين يفهمون احتياجاتك حقاً.',
    v1: '✔ جودة مضمونة', v2: '✔ أسعار منافسة', v3: '✔ دعم فني متخصص', v4: '✔ إمكانية وصول للجميع',
    contactTitle: '📞 تواصل معنا', contactSub: 'نسعد بخدمتك دائماً', contactSubDesc: 'فريقنا جاهز للإجابة على جميع استفساراتك',
    contactAddr: 'اربد، الأردن - شارع الشهيد وصفي التل', contactHours: 'الأحد - الخميس: 9ص - 8م',
    labelName: 'الاسم الكامل', placeholderName: 'أدخل اسمك الكامل', labelEmail: 'البريد الإلكتروني',
    labelSubject: 'الموضوع', subjectDefault: 'اختر موضوعاً',
    sub1: 'استفسار عن منتج', sub2: 'طلب صيانة', sub3: 'الدروس الموسيقية', sub4: 'شكوى أو اقتراح',
    labelMsg: 'رسالتك', placeholderMsg: 'اكتب رسالتك هنا...', sendBtn: 'إرسال الرسالة',
    cartTitle: '🛒 سلة التسوق', cartEmpty: '🎸 السلة فارغة', cartTotal: 'الإجمالي:', checkoutBtn: 'إتمام الطلب', qtyLabel: 'الكمية',
    footerRights: 'جميع الحقوق محفوظة', footerMade: 'صُنع بـحب للموسيقيين في كل مكان', footerDev: 'تصميم وتطوير زين العابدين ابراهيم عبادة',
    toastLang: '🌐 تم التبديل للعربية', toastDark: '🌙 الوضع الليلي', toastLight: '☀️ الوضع النهاري',
    toastReading: '🔊 جاري القراءة... اضغط مرة أخرى للإيقاف', toastStop: '⏹ تم إيقاف القراءة',
    toastFormErr: '⚠️ يرجى ملء جميع الحقول المطلوبة', toastFormOk: '✅ تم إرسال رسالتك بنجاح، سنرد عليك قريباً!',
    toastCheckout: '🎉 تم تقديم طلبك بنجاح! سنتواصل معك قريباً',
    giftsTitle: '🎁 صفحة الهدايا', giftsDesc: 'أهدِ شخصاً تحبه تجربة موسيقية لا تُنسى — اختر الهدية، وأرسلها باسمه', giftNowBtn: 'اهدِ الآن',
    giftModalTitle: 'إرسال هدية', giftModalSubtitle: 'أنت تُهدي:',
    giftLabelRecipient: 'اسم المُهدى إليه *', giftLabelContact: 'رقم هاتف / بريد المُهدى إليه *',
    giftLabelSender: 'اسمك (المُهدي)', giftLabelMsg: 'رسالة شخصية 💬',
    giftPlaceholderRecipient: 'مثال: أحمد محمد', giftPlaceholderContact: 'مثال: 079xxxxxxx أو email@example.com',
    giftPlaceholderSender: 'اسمك الكريم', giftPlaceholderMsg: 'اكتب رسالة تهنئة أو عبارة محبة للشخص...',
    giftSendBtn: '💌 أرسل الهدية الآن', toastGiftErr: '⚠️ يرجى إدخال اسم ورقم / بريد المُهدى إليه',
    toastGiftOk: 'تم إرسال هدية "{item}" إلى {name} بنجاح! 🎁',
  },
  en: {
    navHome: 'Home', navStore: 'Store', navGifts: 'Gifts', navServices: 'Services', navOffers: 'Offers', navAbout: 'About Us', navContact: 'Contact',
    heroBadge: '🎵 Your Specialized Music Store',
    heroTitle: 'Discover the World of Music With Us',
    heroDesc: 'High-quality musical instruments for beginners and professionals. Play, learn, and express yourself.',
    heroShop: 'Shop Now', heroServices: 'Our Services',
    stat1: 'Products Available', stat2: 'Happy Customers', stat3: 'Years of Experience',
    storeTitle: '🎸 Store', storeDesc: 'A wide variety of the best musical instruments at competitive prices', addCart: '+ Add to Cart',
    cat1: 'String Instruments', p1name: 'Professional Classic Guitar', p1desc: 'Premium natural wood, warm sound, perfect for beginners and pros',
    cat2: 'Percussion',         p2name: 'Full Drum Kit',               p2desc: '5 professional pieces, powerful clear sound, high-quality beech wood',
    cat3: 'Keyboard',           p3name: 'Digital Piano 61 Keys',       p3desc: '200 built-in sounds, recording function, ideal for learning',
    cat4: 'Wind',               p4name: 'Brass Trumpet',               p4desc: 'High-quality brass, comes with a free carrying case',
    cat5: 'Violin',             p5name: 'Beginner Violin 4/4',         p5desc: 'Perfect for students, includes bow and case',
    cat6: 'Recording',          p6name: 'USB Studio Microphone',       p6desc: 'Professional studio quality, direct connection, plug & play',
    servicesTitle: '⚙️ Our Services', servicesDesc: 'We offer a comprehensive range of musical services',
    s1title: 'Private Lessons',      s1desc: 'Lessons with professional teachers for beginners and advanced, online and in-person',
    s2title: 'Repair & Maintenance', s2desc: 'Specialized maintenance for all types of musical instruments by expert hands',
    s3title: 'Free Delivery',        s3desc: 'Fast and free delivery on orders over 50 JD anywhere in Jordan',
    s4title: 'Instrument Rental',    s4desc: 'Daily, weekly, and monthly rental of sound equipment and instruments for events',
    offersTitle: '🎁 Offers',
    o1badge: '30% OFF',        o1title: 'Summer Sale',              o1desc: '30% off all guitars and strings until end of month', o1btn: 'Shop Now',
    o2badge: 'Learning Bundle', o2title: 'Start Your Music Journey', o2desc: 'Beginner guitar + 4 free lessons + learning book at one price', o2btn: 'Order Now',
    o3badge: 'Learning Bundle', o3title: 'Courses for All Levels',   o3desc: 'Guitar + free lessons + learning book', o3btn: 'Order Now',
    aboutTitle: '🎵 About Us',
    aboutP1: 'MOSIQATI is a specialized music store founded in 2014 in Amman, Jordan. We are passionate about music and believe it is a right for everyone — whether you\'re a beginner picking up an instrument for the first time, or a professional seeking uncompromising quality.',
    aboutP2: 'We offer over 500 musical products from the world\'s top brands, with 24/7 customer service and a 14-day return guarantee. Our team is made up of professional musicians who truly understand your needs.',
    v1: '✔ Guaranteed Quality', v2: '✔ Competitive Prices', v3: '✔ Expert Technical Support', v4: '✔ Accessible for Everyone',
    contactTitle: '📞 Contact Us', contactSub: 'We\'re Always Happy to Help', contactSubDesc: 'Our team is ready to answer all your inquiries',
    contactAddr: 'Irbid, Jordan - Wasfi Al-Tal Street', contactHours: 'Sun - Thu: 9AM - 8PM',
    labelName: 'Full Name', placeholderName: 'Enter your full name', labelEmail: 'Email Address',
    labelSubject: 'Subject', subjectDefault: 'Choose a subject',
    sub1: 'Product Inquiry', sub2: 'Repair Request', sub3: 'Music Lessons', sub4: 'Complaint or Suggestion',
    labelMsg: 'Your Message', placeholderMsg: 'Write your message here...', sendBtn: 'Send Message',
    cartTitle: '🛒 Shopping Cart', cartEmpty: '🎸 Cart is empty', cartTotal: 'Total:', checkoutBtn: 'Complete Order', qtyLabel: 'Qty',
    footerRights: 'All Rights Reserved', footerMade: 'Made with ❤️ for musicians everywhere', footerDev: 'Designed & Developed by Zain Al-Abideen Ibrahim Abada',
    toastLang: '🌐 Switched to English', toastDark: '🌙 Dark Mode', toastLight: '☀️ Light Mode',
    toastReading: '🔊 Reading... Press again to stop', toastStop: '⏹ Reading stopped',
    toastFormErr: '⚠️ Please fill in all required fields', toastFormOk: '✅ Message sent! We\'ll reply soon.',
    toastCheckout: '🎉 Order placed successfully! We\'ll contact you soon',
    giftsTitle: '🎁 Gifts Page', giftsDesc: 'Gift someone you love an unforgettable musical experience — choose a gift and send it in their name', giftNowBtn: 'Gift Now',
    giftModalTitle: 'Send a Gift', giftModalSubtitle: 'You are gifting:',
    giftLabelRecipient: "Recipient's Name *", giftLabelContact: "Recipient's Phone / Email *",
    giftLabelSender: 'Your Name (Sender)', giftLabelMsg: 'Personal Message 💬',
    giftPlaceholderRecipient: 'e.g. John Smith', giftPlaceholderContact: 'e.g. 079xxxxxxx or email@example.com',
    giftPlaceholderSender: 'Your name', giftPlaceholderMsg: 'Write a congratulations message or loving words...',
    giftSendBtn: '💌 Send Gift Now', toastGiftErr: '⚠️ Please enter recipient name and contact info',
    toastGiftOk: 'Gift "{item}" sent to {name} successfully! 🎁',
  }
};

// ── تطبيق الترجمة على الصفحة ──────────────────────────
function applyTranslations() {
  const t = translations[currentLang];
  const isAr = currentLang === 'ar';

  document.documentElement.lang = currentLang;
  document.documentElement.dir = isAr ? 'rtl' : 'ltr';

  // Navbar
  const navAs = document.querySelectorAll('.nav-links a');
  ['navHome','navAbout','navStore','navGifts','navServices','navOffers','navContact'].forEach((k,i)=>{ if(navAs[i]) navAs[i].textContent = t[k]; });

  // Hero
  const badge = document.querySelector('.hero-badge');
  if (badge) badge.textContent = t.heroBadge;
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) heroTitle.innerHTML = `<span class="brand">MOSIQATI</span> ${t.heroTitle}`;
  const heroDesc = document.querySelector('.hero-desc');
  if (heroDesc) heroDesc.textContent = t.heroDesc;
  const heroBtns = document.querySelectorAll('.hero-actions a');
  if (heroBtns[0]) heroBtns[0].textContent = t.heroShop;
  if (heroBtns[1]) heroBtns[1].textContent = t.heroServices;
  document.querySelectorAll('.stat-label').forEach((el,i)=>{ const k=['stat1','stat2','stat3'][i]; if(k) el.textContent=t[k]; });

  // Store
  const storeH = document.getElementById('store-heading');
  if (storeH) storeH.textContent = t.storeTitle;
  const storeDesc = document.querySelector('#store .section-desc');
  if (storeDesc) storeDesc.textContent = t.storeDesc;
  const cardData = [
    ['cat1','p1name','p1desc'],['cat2','p2name','p2desc'],['cat3','p3name','p3desc'],
    ['cat4','p4name','p4desc'],['cat5','p5name','p5desc'],['cat6','p6name','p6desc'],
  ];
  document.querySelectorAll('#page-store .product-card').forEach((card,i)=>{
    const d = cardData[i]; if(!d) return;
    const cat = card.querySelector('.product-cat');
    const h3  = card.querySelector('h3');
    const desc = card.querySelectorAll('p')[1];
    const btn  = card.querySelector('.add-cart');
    if(cat) cat.textContent = t[d[0]];
    if(h3)  h3.textContent  = t[d[1]];
    if(desc) desc.textContent = t[d[2]];
    if(btn) btn.textContent = t.addCart;
  });

  // Services
  const servH = document.getElementById('services-heading');
  if (servH) servH.textContent = t.servicesTitle;
  const servDesc = document.querySelector('#services .section-desc');
  if (servDesc) servDesc.textContent = t.servicesDesc;
  const sData = [['s1title','s1desc'],['s2title','s2desc'],['s3title','s3desc'],['s4title','s4desc']];
  document.querySelectorAll('#page-services .service-card').forEach((card,i)=>{
    const d = sData[i]; if(!d) return;
    const h3 = card.querySelector('h3'); const p = card.querySelector('p');
    if(h3) h3.textContent = t[d[0]]; if(p) p.textContent = t[d[1]];
  });

  // Offers
  const offH = document.getElementById('offers-heading');
  if (offH) offH.textContent = t.offersTitle;
  const oData = [['o1badge','o1title','o1desc','o1btn'],['o2badge','o2title','o2desc','o2btn'],['o3badge','o3title','o3desc','o3btn']];
  document.querySelectorAll('.offer-card').forEach((card,i)=>{
    const d = oData[i]; if(!d) return;
    const badge = card.querySelector('.offer-badge');
    const h3 = card.querySelector('h3');
    const p  = card.querySelector('p');
    const btn = card.querySelector('a');
    if(badge) badge.textContent = t[d[0]];
    if(h3)    h3.textContent    = t[d[1]];
    if(p)     p.textContent     = t[d[2]];
    if(btn)   btn.textContent   = t[d[3]];
  });

  // About
  const aboutH = document.getElementById('about-heading');
  if (aboutH) aboutH.innerHTML = `🎵 <span style="color:var(--neon)">${isAr ? 'من نحن' : 'About Us'}</span>`;
  const aboutPs = document.querySelectorAll('#about > section > p, #page-about p');
  if(aboutPs[0]) aboutPs[0].textContent = t.aboutP1;
  if(aboutPs[1]) aboutPs[1].textContent = t.aboutP2;
  const vTags = document.querySelectorAll('.value-tag');
  ['v1','v2','v3','v4'].forEach((k,i)=>{ if(vTags[i]) vTags[i].textContent = t[k]; });

  // Contact
  const contH = document.getElementById('contact-heading');
  if (contH) contH.innerHTML = `📞 <span style="color:var(--neon)">${isAr ? 'تواصل معنا' : 'Contact Us'}</span>`;
  const cInfo = document.querySelector('.contact-info');
  if (cInfo) {
    const h3 = cInfo.querySelector('h3'); const p = cInfo.querySelector('p');
    if(h3) h3.textContent = t.contactSub; if(p) p.textContent = t.contactSubDesc;
    const details = cInfo.querySelectorAll('.contact-detail');
    if(details[0]) details[0].querySelector('span:last-child').textContent = t.contactAddr;
    if(details[3]) details[3].querySelector('span:last-child').textContent = t.contactHours;
  }
  const labels = document.querySelectorAll('form label');
  if(labels[0]) labels[0].innerHTML = `${t.labelName} <span style="color:#ef4444">*</span>`;
  if(labels[1]) labels[1].innerHTML = `${t.labelEmail} <span style="color:#ef4444">*</span>`;
  if(labels[2]) labels[2].textContent = t.labelSubject;
  if(labels[3]) labels[3].innerHTML = `${t.labelMsg} <span style="color:#ef4444">*</span>`;
  const ni = document.getElementById('name'); if(ni) ni.placeholder = t.placeholderName;
  const mi = document.getElementById('message'); if(mi) mi.placeholder = t.placeholderMsg;
  const opts = document.querySelectorAll('#subject option');
  ['subjectDefault','sub1','sub2','sub3','sub4'].forEach((k,i)=>{ if(opts[i]) opts[i].textContent = t[k]; });
  const sendBtn = document.querySelector('form .btn-primary');
  if(sendBtn) sendBtn.textContent = t.sendBtn;

  // Cart modal texts
  const cartTitleEl = document.getElementById('cart-title');
  if(cartTitleEl) cartTitleEl.textContent = t.cartTitle;
  const checkoutBtnEl = document.getElementById('checkoutBtn');
  if(checkoutBtnEl) checkoutBtnEl.textContent = t.checkoutBtn;
  const totalLabel = document.querySelector('#cartTotalRow span:first-child');
  if(totalLabel) totalLabel.textContent = t.cartTotal;

  // Gifts page
  const giftsH = document.getElementById('gifts-heading');
  if(giftsH) giftsH.innerHTML = `🎁 <span>${isAr ? 'صفحة الهدايا' : 'Gifts Page'}</span>`;
  const giftsDesc = document.querySelector('#gifts .section-desc');
  if(giftsDesc) giftsDesc.textContent = t.giftsDesc;
  document.querySelectorAll('#page-gifts .add-cart').forEach(btn => { btn.textContent = t.giftNowBtn; });

  // Gift modal
  const giftModalTitleEl = document.getElementById('gift-modal-title');
  if(giftModalTitleEl) giftModalTitleEl.textContent = ' ' + t.giftModalTitle;
  const giftSubtitleEl = document.querySelector('.gift-modal-subtitle');
  if(giftSubtitleEl) {
    const strongName = document.getElementById('giftItemName').textContent;
    const spanPrice  = document.getElementById('giftItemPrice').textContent;
    giftSubtitleEl.innerHTML = `${t.giftModalSubtitle} <strong id="giftItemName">${strongName}</strong> — <span id="giftItemPrice">${spanPrice}</span> ${isAr ? 'د.أ' : 'JD'}`;
  }
  const giftLabels = document.querySelectorAll('.gift-form label');
  if(giftLabels[0]) giftLabels[0].textContent = t.giftLabelRecipient;
  if(giftLabels[1]) giftLabels[1].textContent = t.giftLabelContact;
  if(giftLabels[2]) giftLabels[2].textContent = t.giftLabelSender;
  if(giftLabels[3]) giftLabels[3].textContent = t.giftLabelMsg;
  const giftInputs = document.querySelectorAll('.gift-form input, .gift-form textarea');
  if(giftInputs[0]) giftInputs[0].placeholder = t.giftPlaceholderRecipient;
  if(giftInputs[1]) giftInputs[1].placeholder = t.giftPlaceholderContact;
  if(giftInputs[2]) giftInputs[2].placeholder = t.giftPlaceholderSender;
  if(giftInputs[3]) giftInputs[3].placeholder = t.giftPlaceholderMsg;
  const giftSendBtnEl = document.querySelector('#giftModal .btn-primary');
  if(giftSendBtnEl) giftSendBtnEl.textContent = t.giftSendBtn;

  // Footer
  const fps = document.querySelectorAll('footer p');
  if(fps[0]) fps[0].innerHTML = `<strong>MOSIQATI</strong> موسيقاتي &copy; 2026 | ${t.footerRights}`;
  if(fps[1]) fps[1].innerHTML = `${t.footerMade}<br>${t.footerDev}<br>zainoobada@hotmail.com`;
}

// ── Multi-page navigation ──────────────────────────────
const pages = ['home','store','services','service-lessons','service-repair','service-delivery','service-rental','offers','offer-summer','offer-beginner','offer-pro','about','contact','gifts'];

function showPage(id) {
  pages.forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.classList.remove('active', 'fade-in');
  });
  const target = document.getElementById('page-' + id);
  if (target) { target.classList.add('active', 'fade-in'); window.scrollTo(0, 0); }
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.remove('nav-active');
    if (a.getAttribute('onclick') && a.getAttribute('onclick').includes("'" + id + "'")) {
      a.classList.add('nav-active');
    }
  });
  document.getElementById('navLinks').classList.remove('open');
  const hb = document.getElementById('hamburger');
  if (hb) { hb.setAttribute('aria-expanded', false); hb.textContent = '☰'; }
}

// ── Cart ──────────────────────────────────────────────
let cart = [];

function addToCart(name, price) {
  const existing = cart.find(i => i.name === name);
  if (existing) { existing.qty++; } else { cart.push({ name, price, qty: 1 }); }
  updateCartCount();
  showToast(`✅ ${currentLang === 'ar' ? 'تمت إضافة' : 'Added'} "${name}" ${currentLang === 'ar' ? 'إلى السلة' : 'to cart'}`);
}

function updateCartCount() {
  document.getElementById('cartCount').textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function renderCart() {
  const t = translations[currentLang];
  const el = document.getElementById('cartItems');
  const totalRow = document.getElementById('cartTotalRow');
  const checkoutBtn = document.getElementById('checkoutBtn');
  if (!cart.length) {
    el.innerHTML = `<p class="cart-empty">${t.cartEmpty}</p>`;
    totalRow.style.display = 'none'; checkoutBtn.style.display = 'none'; return;
  }
  el.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div style="color:var(--text-muted);font-size:.85rem;">${t.qtyLabel}: ${item.qty}</div>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <span class="cart-item-price">${item.price * item.qty} JD</span>
        <button class="remove-item" onclick="removeItem(${i})">🗑</button>
      </div>
    </div>
  `).join('');
  document.getElementById('cartTotal').textContent = `${cart.reduce((s,i)=>s+i.price*i.qty,0)} JD`;
  totalRow.style.display = 'flex'; checkoutBtn.style.display = 'block';
}

function removeItem(idx) {
  cart.splice(idx, 1); updateCartCount(); renderCart();
}

function toggleCart() {
  const modal = document.getElementById('cartModal');
  if (!modal.classList.contains('active')) { renderCart(); }
  modal.classList.toggle('active');
}

function closeCartOutside(e) {
  if (e.target === document.getElementById('cartModal')) toggleCart();
}

function checkout() {
  cart = []; updateCartCount(); toggleCart();
  showToast(translations[currentLang].toastCheckout);
}

// ── Toast ──────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ── Form ──────────────────────────────────────────────
function submitForm(e) {
  e.preventDefault();
  const form = e.target;
  const t = translations[currentLang];

  // Clear previous email error
  const emailInput = document.getElementById('email');
  const existingErr = document.getElementById('email-error');
  if (existingErr) existingErr.remove();
  emailInput.style.borderColor = '';

  if (!form.name.value.trim() || !form.email.value.trim() || !form.message.value.trim()) {
    showToast(t.toastFormErr); return;
  }

  // التحقق من وجود @ في الإيميل
  if (!form.email.value.includes('@')) {
    const errMsg = document.createElement('p');
    errMsg.id = 'email-error';
    errMsg.textContent = currentLang === 'ar'
      ? '⚠️ البريد الإلكتروني يجب أن يحتوي على @'
      : '⚠️ Email must contain @';
    errMsg.style.cssText = 'color:#ef4444;font-size:.85rem;margin-top:6px;';
    emailInput.style.borderColor = '#ef4444';
    emailInput.parentNode.appendChild(errMsg);
    emailInput.focus();
    return;
  }

  form.reset(); showToast(t.toastFormOk);
}

// ── Mobile menu ────────────────────────────────────────
function toggleMenu() {
  const links = document.getElementById('navLinks');
  const btn = document.getElementById('hamburger');
  const open = links.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
  btn.textContent = open ? '✕' : '☰';
}

// ── Loading Screen ─────────────────────────────────────
setTimeout(() => {
  document.getElementById('loadingScreen').classList.add('hide');
}, 3000);

// ── Dropdown ───────────────────────────────────────────
function toggleDropdown() {
  document.getElementById('dropdown').classList.toggle('active');
}
document.addEventListener('click', function(e) {
  const dropdown = document.getElementById('dropdown');
  if (!dropdown.contains(e.target)) dropdown.classList.remove('active');
});

// ── 🌐 تغيير اللغة ────────────────────────────────────
let currentLang = 'ar';
function toggleLanguage() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  applyTranslations();
  const icon = document.querySelector('.dropdown-item:nth-child(1) .dropdown-item-icon');
  if (icon) icon.textContent = currentLang === 'ar' ? '🌐' : '🌍';
  showToast(translations[currentLang].toastLang);
}

// ── 🌙 الثيم ──────────────────────────────────────────
let isDark = true;
function toggleTheme() {
  isDark = !isDark;
  document.body.classList.toggle('light-mode');
  const icon = document.querySelector('.dropdown-item:nth-child(2) .dropdown-item-icon');
  if (icon) icon.textContent = isDark ? '🌙' : '☀️';
  showToast(translations[currentLang][isDark ? 'toastDark' : 'toastLight']);
}

// ── 🔊 القارئ الصوتي ──────────────────────────────────
let isReading = false;
let currentUtterance = null;
function toggleReader() {
  const t = translations[currentLang];
  const icon = document.querySelector('.dropdown-item:nth-child(3) .dropdown-item-icon');
  if (isReading) {
    speechSynthesis.cancel(); isReading = false;
    if (icon) icon.textContent = '🔊';
    showToast(t.toastStop);
  } else {
    const pageEl = document.querySelector('.page.active');
    currentUtterance = new SpeechSynthesisUtterance(pageEl ? pageEl.innerText : '');
    currentUtterance.lang = currentLang === 'ar' ? 'ar-SA' : 'en-US';
    currentUtterance.rate = 0.9;
    currentUtterance.onend = () => {
      isReading = false;
      if (icon) icon.textContent = '🔊';
    };
    speechSynthesis.speak(currentUtterance);
    isReading = true;
    if (icon) icon.textContent = '⏹';
    showToast(t.toastReading);
  }
}

// ── 🔡 تكبير/تصغير الخط ────────────────────────────────
let currentFontSize = 16;
const minFont = 12, maxFont = 22;
function changeFontSize(direction) {
  currentFontSize = Math.min(maxFont, Math.max(minFont, currentFontSize + direction));
  document.documentElement.style.fontSize = currentFontSize + 'px';
  const msg = direction > 0
    ? (currentLang === 'ar' ? '🔡 تم تكبير الخط' : '🔡 Font size increased')
    : (currentLang === 'ar' ? '🔡 تم تصغير الخط' : '🔡 Font size decreased');
  showToast(msg);
}

// ── Keyboard ───────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.getElementById('cartModal').classList.contains('active')) toggleCart();
});

// ── 🎁 Gift Modal ──────────────────────────────────────
let currentGiftItem = { name: '', price: 0 };

function openGiftModal(itemName, itemPrice) {
  currentGiftItem = { name: itemName, price: itemPrice };
  document.getElementById('giftItemName').textContent = itemName;
  document.getElementById('giftItemPrice').textContent = itemPrice;
  document.getElementById('giftRecipientName').value = '';
  document.getElementById('giftRecipientContact').value = '';
  document.getElementById('giftSenderName').value = '';
  document.getElementById('giftMessage').value = '';
  document.getElementById('giftModal').classList.add('active');
}

function closeGiftModal() {
  document.getElementById('giftModal').classList.remove('active');
}

function closeGiftOutside(e) {
  if (e.target === document.getElementById('giftModal')) closeGiftModal();
}

function sendGift() {
  const t = translations[currentLang];
  const recipient = document.getElementById('giftRecipientName').value.trim();
  const contact   = document.getElementById('giftRecipientContact').value.trim();
  if (!recipient || !contact) {
    showToast(t.toastGiftErr);
    return;
  }
  closeGiftModal();
  showToast(t.toastGiftOk.replace('{item}', currentGiftItem.name).replace('{name}', recipient));
}
