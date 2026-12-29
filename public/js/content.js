/* ==========================================================================
   RA&A Emergency Protocol Induction — CONTENT
   Every text is either a plain string or an array [English, Arabic, Hindi].
   Arabic and Hindi are working translations: have them checked by a
   certified translator before go-live.
   Source: IKTVA Emergency Response Plan Rev 5 (23 Dec 2026) and
           Dhahran Expo Draft Site Evacuation Plan A3 (23 Dec 2026).
   ========================================================================== */

export const LANGS = [
  { code: "en", label: "English", dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
  { code: "hi", label: "हिन्दी", dir: "ltr" }
];

/* Site mode. live: true hides the TEST BUILD banner. Set to false to show it again. */
export const SITE = { live: true };

/* Induction video. Add a file per language when available (e.g. ar: "/induction-ar.mp4");
   languages without their own file fall back to English. */
export const VIDEO = { en: "/induction.mp4", ar: null, hi: null, minutes: "10", seconds: 605 };

/* Voice-over per induction page: /audio/{lang}/{common|eventId}/{file}.mp3
   Event pages (welcome, permits, evacuation) only play for the events listed here. */
export const VOICE = {
  langs: ["en", "ar", "hi"],
  events: ["iktva27-forum", "iktva27-gala"],
  // Pages whose text changed (ERP Rev 6 / HIRA Rev 0, 28 Dec 2026): the player stays hidden until the new recordings are uploaded.
  // Remove a page from this list once its new MP3s are in public/audio.
  waiting: ["iktva27-forum/m_evac", "iktva27-gala/m_evac", "m_buddy"],  // "<page>" for all events, or "<event id>/<page>" for one event
  pages: {
    m_welcome: "event/03-welcome-scope", m_site: "common/04-site-rules", m_ppe: "common/05-ppe-heat-welfare",
    m_permits: "event/06-permits-workstreams", m_report: "common/07-reporting-stop-work", m_buddy: "common/15-buddy-system", m_alerts: "common/08-alert-levels",
    m_escal: "common/09-escalation", m_emerg: "common/10-emergency-response", m_evac: "event/11-evacuation-plan",
    m_contacts: "common/12-contacts-legal", m_quiz: "common/13-knowledge-check", m_sign: "common/14-declaration-sign"
  }
};

export const VIDEO_CREDITS = "Photo in the video (Wikimedia Commons): Ithra exterior by Ali Lajami (CC BY 2.0), cropped and captioned.";

export const COMPANY = {
  name: "RA&A",
  legal: "Richard Attias and Associates Saudi Arabia for Organisation of Exhibitions and Conferences Co. Ltd",
  passMark: 80,

  alertLevels: [
    { k: "L1",
      name: ["Information", "معلومات", "सूचना"],
      sub: ["Normal", "الوضع العادي", "सामान्य"],
      trig: ["Planned works, schedule changes, mild weather advisories, general updates.",
             "أعمال مخطط لها، تغييرات في الجدول، تنبيهات طقس خفيفة، تحديثات عامة.",
             "योजनाबद्ध काम, समय-सारिणी में बदलाव, हल्की मौसम चेतावनी, सामान्य अपडेट।"],
      act: [
        ["Read the message and note any changes.", "اقرأ الرسالة ولاحظ أي تغييرات.", "संदेश पढ़ें और किसी भी बदलाव पर ध्यान दें।"],
        ["Continue normal work and attend briefings as planned.", "تابع عملك المعتاد واحضر الإحاطات كما هو مخطط.", "सामान्य काम जारी रखें और तय ब्रीफ़िंग में शामिल हों।"]
      ] },
    { k: "L2",
      name: ["Caution", "تنبيه", "सावधानी"],
      sub: ["Heightened risk", "خطر مرتفع", "बढ़ा हुआ जोखिम"],
      trig: ["Increased security alert, crowd build-up, heat warning, minor incident, partial area disruption.",
             "رفع مستوى التنبيه الأمني، تكدّس الحشود، تحذير من الحرارة، حادث بسيط، تعطّل جزئي في منطقة.",
             "बढ़ा सुरक्षा अलर्ट, भीड़ जमा होना, गर्मी की चेतावनी, छोटी घटना, किसी क्षेत्र में आंशिक रुकावट।"],
      act: [
        ["Stay alert and follow precautionary instructions (avoid specific areas, drink water in the heat).", "ابقَ يقظاً واتبع التعليمات الاحترازية (تجنّب مناطق معينة، واشرب الماء في الحر).", "सतर्क रहें और एहतियाती निर्देशों का पालन करें (कुछ क्षेत्रों से बचें, गर्मी में पानी पीते रहें)।"],
        ["Check in with your team lead and confirm your location.", "تواصل مع قائد فريقك وأكّد موقعك.", "अपने टीम लीड से संपर्क करें और अपनी लोकेशन बताएं।"]
      ] },
    { k: "L3",
      name: ["Action", "إجراء", "कार्रवाई"],
      sub: ["Operational impact", "تأثير على العمل", "काम पर असर"],
      trig: ["Confirmed security concern, fire alarm (non-evacuation), significant utility failure, injury needing medical care.",
             "مخاوف أمنية مؤكدة، إنذار حريق (بدون إخلاء)، انقطاع كبير في الخدمات، إصابة تحتاج رعاية طبية.",
             "पुष्टि हुई सुरक्षा चिंता, फ़ायर अलार्म (बिना निकासी), बिजली/पानी जैसी सेवा में बड़ी खराबी, ऐसी चोट जिसे इलाज चाहिए।"],
      act: [
        ["Stop non-essential activity in the affected area.", "أوقف الأنشطة غير الضرورية في المنطقة المتأثرة.", "प्रभावित क्षेत्र में गैर-ज़रूरी काम रोक दें।"],
        ["Move to a safe location if directed and account for your team.", "انتقل إلى مكان آمن إذا طُلب منك ذلك وتأكّد من وجود جميع أفراد فريقك.", "कहा जाए तो सुरक्षित जगह पर जाएं और अपनी टीम की गिनती करें।"],
        ["Follow your supervisor and event instructions. Be ready to evacuate.", "اتبع تعليمات مشرفك وتعليمات الفعالية. كن مستعداً للإخلاء.", "अपने सुपरवाइज़र और इवेंट के निर्देशों का पालन करें। निकासी के लिए तैयार रहें।"]
      ] },
    { k: "L4",
      name: ["Emergency", "طوارئ", "आपातकाल"],
      sub: ["Critical", "حرج", "गंभीर"],
      trig: ["Fire, immediate threat to life, major injury, structural danger, evacuation or shelter direction.",
             "حريق، تهديد مباشر للحياة، إصابة خطيرة، خطر إنشائي، أمر بالإخلاء أو الاحتماء.",
             "आग, जान को तुरंत खतरा, गंभीर चोट, ढांचे का खतरा, निकासी या आश्रय का आदेश।"],
      act: [
        ["Follow event control / venue instructions immediately (evacuate, shelter in place, go to your assembly point).", "اتبع تعليمات غرفة التحكم بالفعالية / المكان فوراً (الإخلاء، الاحتماء في المكان، التوجه إلى نقطة التجمع).", "इवेंट कंट्रोल / वेन्यू के निर्देश तुरंत मानें (निकासी, जहाँ हैं वहीं आश्रय, अपने असेंबली पॉइंट पर जाएं)।"],
        ["Report to your supervisor at the assembly point for the headcount.", "سجّل حضورك لدى مشرفك عند نقطة التجمع لإحصاء الأفراد.", "गिनती के लिए असेंबली पॉइंट पर अपने सुपरवाइज़र को रिपोर्ट करें।"],
        ["Do not re-enter until officially authorised.", "لا تعد إلى الداخل حتى يُسمح بذلك رسمياً.", "आधिकारिक अनुमति मिलने तक वापस अंदर न जाएं।"]
      ] }
  ],

  alertRule: ["When event command declares 4 ORANGE with protective action, or 5 RED, RA&A issues L4 at once. GREY (status unknown) is treated as L2 until verified. The event-wide colour level always takes precedence.",
              "عندما تعلن قيادة الفعالية المستوى 4 البرتقالي مع إجراء وقائي، أو المستوى 5 الأحمر، تُصدر RA&A المستوى L4 فوراً. المستوى الرمادي (الوضع غير معروف) يُعامل كمستوى L2 حتى يتم التحقق. مستوى الألوان العام للفعالية له الأولوية دائماً.",
              "जब इवेंट कमांड सुरक्षात्मक कार्रवाई के साथ 4 ORANGE या 5 RED घोषित करे, तो RA&A तुरंत L4 जारी करता है। GREY (स्थिति अज्ञात) को पुष्टि होने तक L2 माना जाता है। पूरे इवेंट का रंग-स्तर हमेशा ऊपर रहता है।"],

  escalation: [
    [["Detect & protect", "اكتشف واحمِ", "पहचानें और बचाएं"], ["Warn people nearby, stop your unsafe activity and call the emergency contact. Don't wait for the chain.", "حذّر من حولك، أوقف نشاطك غير الآمن واتصل برقم الطوارئ. لا تنتظر التسلسل الإداري.", "आसपास के लोगों को चेताएं, अपना असुरक्षित काम रोकें और आपातकालीन संपर्क को कॉल करें। चेन का इंतज़ार न करें।"]],
    [["Report", "أبلغ", "रिपोर्ट करें"], ["Tell your Area Supervisor or the RA&A Emergency Management Services (EMS) Coordinator: exact location, what happened, who is affected, what you did, your callback number.", "أبلغ مشرف المنطقة أو منسّق خدمات إدارة الطوارئ (EMS) في RA&A: الموقع الدقيق، ماذا حدث، من المتأثر، ماذا فعلت، ورقمك للتواصل.", "अपने एरिया सुपरवाइज़र या RA&A इमरजेंसी मैनेजमेंट सर्विसेज़ (EMS) कोऑर्डिनेटर को बताएं: सही जगह, क्या हुआ, कौन प्रभावित है, आपने क्या किया, आपका कॉल-बैक नंबर।"]],
    [["Verify & classify", "تحقّق وصنّف", "पुष्टि और वर्गीकरण"], ["The RA&A Emergency Management Services (EMS) Coordinator checks with the authorised event source, sets L1–L4 and logs the time.", "يتحقق منسّق خدمات إدارة الطوارئ (EMS) في RA&A من المصدر المعتمد للفعالية، ويحدد المستوى L1–L4 ويسجّل الوقت.", "RA&A इमरजेंसी मैनेजमेंट सर्विसेज़ (EMS) कोऑर्डिनेटर अधिकृत इवेंट स्रोत से पुष्टि करता है, L1–L4 तय करता है और समय दर्ज करता है।"]],
    [["Escalate", "صعّد", "ऊपर पहुंचाएं"], ["Operations Lead and Project Director are told by severity. Site-wide matters go straight to Aramco Event Control.", "يُبلَّغ قائد العمليات ومدير المشروع حسب الخطورة. الأمور التي تخص الموقع كله تذهب مباشرة إلى غرفة تحكم أرامكو.", "गंभीरता के अनुसार ऑपरेशंस लीड और प्रोजेक्ट डायरेक्टर को बताया जाता है। पूरे साइट के मामले सीधे Aramco इवेंट कंट्रोल को जाते हैं।"]],
    [["Communicate", "تواصل", "सूचना दें"], ["Workstream Leads send short, clear instructions to workers and contractor supervisors.", "يرسل قادة مسارات العمل تعليمات قصيرة وواضحة للعمال ومشرفي المقاولين.", "वर्कस्ट्रीम लीड कर्मचारियों और ठेकेदार सुपरवाइज़रों को छोटे, साफ़ निर्देश भेजते हैं।"]],
    [["Acknowledge & account", "أكّد واحصِ", "पुष्टि और गिनती"], ["Every supervisor confirms receipt and reports anyone not reached or missing.", "يؤكد كل مشرف الاستلام ويبلّغ عن أي شخص لم يتم الوصول إليه أو مفقود.", "हर सुपरवाइज़र संदेश मिलने की पुष्टि करता है और जिन तक नहीं पहुंचा जा सका या जो लापता हैं, उनकी रिपोर्ट करता है।"]],
    [["Update & close", "حدّث وأغلق", "अपडेट और बंद"], ["Closed only when local controls are confirmed and any all-clear or re-entry permission is received.", "لا يُغلق البلاغ إلا بعد تأكيد الإجراءات المحلية واستلام إذن انتهاء الخطر أو العودة.", "तभी बंद होता है जब स्थानीय नियंत्रण पक्के हों और ऑल-क्लियर या वापसी की अनुमति मिल जाए।"]]
  ],

  ladder: [
    ["Level 1", ["Area Supervisor / Team Lead", "مشرف المنطقة / قائد الفريق", "एरिया सुपरवाइज़र / टीम लीड"], ["Initial response, local control", "الاستجابة الأولية، السيطرة المحلية", "पहली प्रतिक्रिया, स्थानीय नियंत्रण"]],
    ["Level 2", ["RA&A Emergency Management Services (EMS) Coordinator", "منسّق خدمات إدارة الطوارئ (EMS) في RA&A", "RA&A इमरजेंसी मैनेजमेंट सर्विसेज़ (EMS) कोऑर्डिनेटर"], ["Risk assessment, coordination, escalation", "تقييم المخاطر، التنسيق، التصعيد", "जोखिम आकलन, तालमेल, आगे बढ़ाना"]],
    ["Level 3", ["RA&A Operations Lead", "قائد العمليات في RA&A", "RA&A ऑपरेशंस लीड"], ["Operational decisions, resourcing, liaison", "القرارات التشغيلية، الموارد، التنسيق", "ऑपरेशनल फ़ैसले, संसाधन, संपर्क"]],
    ["Level 4", ["RA&A Project Director", "مدير المشروع في RA&A", "RA&A प्रोजेक्ट डायरेक्टर"], ["Business impact, client engagement", "الأثر على الأعمال، التواصل مع العميل", "व्यवसाय पर असर, क्लाइंट से बातचीत"]],
    ["Level 5", ["Aramco Event Control / Venue Incident Command", "غرفة تحكم أرامكو / قيادة الحوادث في المكان", "Aramco इवेंट कंट्रोल / वेन्यू इंसिडेंट कमांड"], ["Event-wide response and authority", "الاستجابة والصلاحية على مستوى الفعالية", "पूरे इवेंट की प्रतिक्रिया और अधिकार"]]
  ],

  report: [
    ["Call the RA&A Emergency Management Services (EMS) Coordinator — your primary contact.", "اتصل بمنسّق خدمات إدارة الطوارئ (EMS) في RA&A — جهة اتصالك الأساسية.", "RA&A इमरजेंसी मैनेजमेंट सर्विसेज़ (EMS) कोऑर्डिनेटर को कॉल करें — आपका मुख्य संपर्क।"],
    ["Use the event radio if issued, on the RA&A Ops channel.", "استخدم جهاز اللاسلكي إن وُجد، على قناة عمليات RA&A.", "रेडियो मिला हो तो RA&A Ops चैनल पर इस्तेमाल करें।"],
    ["Message the RA&A Operations group on the approved platform.", "أرسل رسالة إلى مجموعة عمليات RA&A على المنصة المعتمدة.", "मंज़ूर प्लेटफ़ॉर्म पर RA&A ऑपरेशंस ग्रुप में संदेश भेजें।"],
    ["Tell your line manager or area supervisor straight away.", "أبلغ مديرك المباشر أو مشرف المنطقة فوراً.", "तुरंत अपने लाइन मैनेजर या एरिया सुपरवाइज़र को बताएं।"],
    ["Life-threatening emergency: call the site emergency number first, then inform RA&A.", "حالة طوارئ تهدد الحياة: اتصل أولاً برقم طوارئ الموقع، ثم أبلغ RA&A.", "जानलेवा आपातकाल: पहले साइट का आपातकालीन नंबर कॉल करें, फिर RA&A को बताएं।"]
  ],

  site: [
    ["No induction, no access. People who have not been inducted are refused entry.", "لا دخول بدون التعريف بالسلامة. يُمنع دخول من لم يُكمل التعريف.", "इंडक्शन नहीं, तो प्रवेश नहीं। जिनका इंडक्शन नहीं हुआ, उन्हें अंदर नहीं जाने दिया जाएगा।"],
    ["Wear your accreditation at all times. Stay out of restricted areas unless authorised.", "ارتدِ بطاقة الاعتماد في جميع الأوقات. ابتعد عن المناطق المحظورة ما لم يُصرّح لك.", "अपना एक्रिडिटेशन कार्ड हर समय पहनें। बिना अनुमति प्रतिबंधित क्षेत्रों में न जाएं।"],
    ["Use approved walking routes. Keep pedestrians and vehicles apart in loading areas.", "استخدم ممرات المشاة المعتمدة. افصل بين المشاة والمركبات في مناطق التحميل.", "मंज़ूर रास्तों से ही चलें। लोडिंग क्षेत्रों में पैदल लोगों और वाहनों को अलग रखें।"],
    ["Keep exits, aisles, fire equipment and signs clear and visible at all times.", "حافظ على المخارج والممرات ومعدات الإطفاء واللوحات خالية وظاهرة دائماً.", "निकास, गलियारे, आग बुझाने के उपकरण और साइन हमेशा खाली और दिखाई देने वाले रखें।"],
    ["Smoking only in designated areas. No open flames without a hot-work permit.", "التدخين فقط في الأماكن المخصصة. لا لهب مكشوف بدون تصريح أعمال ساخنة.", "धूम्रपान केवल तय जगहों पर। हॉट-वर्क परमिट के बिना खुली आग नहीं।"]
  ],

  securityUpdate: {
    title: ["Security update — 28 December 2026", "تحديث أمني — 28 ديسمبر 2026", "सुरक्षा अपडेट — 28 दिसंबर 2026"],
    items: [
      ["Falling debris from intercepted missiles and drones is now the main danger in the Eastern Province. People outdoors are most at risk.", "أصبح الحطام المتساقط من الصواريخ والطائرات المسيّرة التي يتم اعتراضها الخطر الرئيسي في المنطقة الشرقية، والأشخاص في الأماكن المفتوحة هم الأكثر عرضة له.", "रोकी गई मिसाइलों और ड्रोन का गिरता मलबा अब पूर्वी प्रांत में मुख्य खतरा है। बाहर मौजूद लोग सबसे ज़्यादा जोखिम में हैं।"],
      ["On any aerial warning, go inside a solid hall straight away. Never go to an outdoor assembly point or into the tent.", "عند أي تحذير جوي، ادخل فوراً إلى قاعة صلبة. لا تذهب أبداً إلى نقطة تجمع خارجية أو إلى الخيمة.", "किसी भी हवाई चेतावनी पर तुरंत किसी पक्के हॉल के अंदर जाएं। कभी भी बाहरी असेंबली पॉइंट या टेंट में न जाएं।"],
      ["Keep your phone on, with Saudi Civil Defence early-warning alerts switched on.", "أبقِ هاتفك قيد التشغيل مع تفعيل تنبيهات الإنذار المبكر من الدفاع المدني السعودي.", "अपना फ़ोन चालू रखें और सऊदी सिविल डिफ़ेंस की अर्ली-वॉर्निंग अलर्ट चालू रखें।"],
      ["On a warning, stop outdoor work and loading. Keep time in outdoor queues, smoking areas and catering areas short.", "عند صدور تحذير، أوقف الأعمال الخارجية والتحميل. واجعل وقتك في الطوابير ومناطق التدخين والتموين الخارجية قصيراً.", "चेतावनी मिलने पर बाहर का काम और लोडिंग रोक दें। बाहरी कतारों, धूम्रपान क्षेत्रों और खान-पान वाली जगहों पर कम समय बिताएं।"],
      ["Use only these emergency numbers: 911 for any emergency, 997 ambulance, 998 Civil Defence, 999 police. Some stickers on site show the wrong numbers.", "استخدم أرقام الطوارئ هذه فقط: 911 لأي حالة طارئة، 997 الإسعاف، 998 الدفاع المدني، 999 الشرطة. بعض الملصقات في الموقع تحمل أرقاماً خاطئة.", "केवल ये आपातकालीन नंबर इस्तेमाल करें: किसी भी आपातकाल के लिए 911, एम्बुलेंस 997, सिविल डिफ़ेंस 998, पुलिस 999। साइट पर कुछ स्टिकरों पर गलत नंबर हैं।"],
      ["The last shuttle back to the hotel leaves at 22:00. If you will work later, tell your supervisor before then so transport can be arranged.", "تغادر آخر حافلة إلى الفندق الساعة 22:00. إذا كنت ستعمل لوقت أطول، فأخبر مشرفك قبل ذلك لترتيب وسيلة نقل.", "होटल वापस जाने वाली आखिरी शटल 22:00 बजे निकलती है। अगर आपको देर तक काम करना है, तो उससे पहले अपने सुपरवाइज़र को बताएं ताकि परिवहन की व्यवस्था हो सके।"]
    ]
  },
  security: [
    ["Your accreditation is your access pass. Wear it where it can be seen, with your photo ID and the colour band for the day. Never lend it to anyone.", "اعتمادك هو تصريح دخولك. ارتدِه بشكل ظاهر مع هويتك المصوّرة وسوار لون اليوم، ولا تُعِره لأحد.", "आपका एक्रेडिटेशन आपका एक्सेस पास है। इसे अपनी फ़ोटो ID और उस दिन के कलर बैंड के साथ दिखाई देने वाली जगह पहनें। इसे कभी किसी को न दें।"],
    ["If you see someone without accreditation in a work or restricted area, do not confront them. Tell your supervisor or security.", "إذا رأيت شخصاً بلا اعتماد في منطقة عمل أو منطقة محظورة فلا تواجهه، وأبلغ مشرفك أو الأمن.", "अगर किसी कार्य या प्रतिबंधित क्षेत्र में कोई बिना एक्रेडिटेशन के दिखे, तो उससे न उलझें। अपने सुपरवाइज़र या सिक्योरिटी को बताएं।"],
    ["Do not share floor plans, security details, or photos and videos of the site in WhatsApp groups or on social media.", "لا تشارك مخططات الموقع أو التفاصيل الأمنية أو صور الموقع ومقاطع الفيديو في مجموعات واتساب أو على وسائل التواصل الاجتماعي.", "फ़्लोर प्लान, सुरक्षा विवरण, या साइट की फ़ोटो और वीडियो WhatsApp ग्रुप या सोशल मीडिया पर साझा न करें।"],
    ["Never leave bags, tools or equipment unattended. Lock materials and tools away at the end of each shift.", "لا تترك الحقائب أو الأدوات أو المعدات دون مراقبة، واحفظ المواد والأدوات في مكان مغلق في نهاية كل وردية.", "बैग, औज़ार या उपकरण कभी लावारिस न छोड़ें। हर शिफ्ट के अंत में सामग्री और औज़ार ताले में रखें।"],
    ["Report any damage, tampering or interference with work, equipment or power supplies straight away.", "أبلغ فوراً عن أي تلف أو عبث أو تدخّل في الأعمال أو المعدات أو مصادر الكهرباء.", "काम, उपकरण या बिजली आपूर्ति में किसी भी नुकसान, छेड़छाड़ या दख़ल की सूचना तुरंत दें।"],
    ["Keep away from generators, fuel tanks and air-conditioning plant unless you are authorised. No smoking or flames anywhere near them.", "ابتعد عن المولدات وخزانات الوقود ووحدات التكييف ما لم تكن مخوّلاً، ويُمنع التدخين أو أي لهب بالقرب منها.", "जब तक आप अधिकृत न हों, जनरेटर, ईंधन टैंक और एयर-कंडीशनिंग प्लांट से दूर रहें। उनके आसपास कहीं भी धूम्रपान या आग नहीं।"]
  ],
  ppe: [
    ["Wear the PPE your task needs: safety boots, hi-vis, hard hat in build zones, gloves, eye protection.", "ارتدِ معدات الحماية الشخصية المطلوبة لعملك: حذاء السلامة، السترة العاكسة، الخوذة في مناطق البناء، القفازات، واقي العينين.", "अपने काम के लिए ज़रूरी PPE पहनें: सेफ्टी जूते, हाई-विज़ जैकेट, निर्माण क्षेत्र में हेलमेट, दस्ताने, आंखों की सुरक्षा।"],
    ["Drink water often, rest in the shade and tell your supervisor if you feel dizzy, sick or too hot.", "اشرب الماء باستمرار، واسترح في الظل، وأخبر مشرفك إذا شعرت بدوار أو تعب أو حرارة زائدة.", "बार-बार पानी पिएं, छांव में आराम करें और चक्कर, बीमारी या ज़्यादा गर्मी लगे तो सुपरवाइज़र को बताएं।"],
    ["Report fatigue on long or late shifts. Fair shift planning is your employer's duty.", "أبلغ عن الإرهاق في المناوبات الطويلة أو المتأخرة. تنظيم المناوبات بشكل معقول مسؤولية صاحب العمل.", "लंबी या देर रात की शिफ़्ट में थकान की रिपोर्ट करें। उचित शिफ़्ट योजना आपके नियोक्ता की ज़िम्मेदारी है।"],
    ["Lift correctly. Get help or equipment for heavy or awkward loads.", "ارفع الأحمال بالطريقة الصحيحة. اطلب المساعدة أو استخدم المعدات للأحمال الثقيلة أو غير المريحة.", "सही तरीके से उठाएं। भारी या अटपटे सामान के लिए मदद या उपकरण लें।"],
    ["You can raise a safety concern without fear of being punished.", "يمكنك الإبلاغ عن أي مخاوف تتعلق بالسلامة دون خوف من العقاب.", "आप बिना सज़ा के डर के सुरक्षा से जुड़ी चिंता उठा सकते हैं।"]
  ],

  permits: [
    ["No permit means no permit-controlled work.", "لا تصريح يعني لا عمل يتطلب تصريحاً.", "परमिट नहीं, तो परमिट वाला काम नहीं।"],
    ["Hot work, electrical isolation, lifting, rigging and work at height need a permit from the organiser or venue.", "الأعمال الساخنة، وعزل الكهرباء، والرفع، والتعليق، والعمل على ارتفاع تحتاج تصريحاً من المنظِّم أو إدارة المكان.", "हॉट वर्क, बिजली आइसोलेशन, उठाना, रिगिंग और ऊंचाई पर काम के लिए आयोजक या वेन्यू से परमिट चाहिए।"],
    ["Contractors work to an accepted RAMS (risk assessment and method statement) and attend the pre-start briefing.", "يعمل المقاولون وفق تقييم مخاطر وبيان طريقة عمل (RAMS) معتمد، ويحضرون إحاطة ما قبل البدء.", "ठेकेदार मंज़ूर RAMS (जोखिम आकलन और कार्य-विधि) के अनुसार काम करते हैं और काम शुरू होने से पहले की ब्रीफ़िंग में आते हैं।"],
    ["Fence off your work area, check equipment before use and fix defects before restarting.", "اعزل منطقة عملك، وافحص المعدات قبل الاستخدام، وأصلح العيوب قبل استئناف العمل.", "अपने काम की जगह को घेरें, इस्तेमाल से पहले उपकरण जांचें और दोबारा शुरू करने से पहले खराबी ठीक करें।"],
    ["Workstream Leads give a toolbox talk at the start of each shift. Attendance is recorded.", "يقدّم قادة مسارات العمل حديث سلامة قصير في بداية كل مناوبة، ويُسجَّل الحضور.", "वर्कस्ट्रीम लीड हर शिफ़्ट की शुरुआत में टूलबॉक्स टॉक देते हैं। उपस्थिति दर्ज होती है।"]
  ],

  stopwork: [
    ["Report every hazard, injury, near miss and security concern to your supervisor and the RA&A Emergency Management Services (EMS) Coordinator.", "أبلغ مشرفك ومنسّق خدمات إدارة الطوارئ (EMS) في RA&A عن كل خطر أو إصابة أو حادث وشيك أو مخاوف أمنية.", "हर खतरे, चोट, बाल-बाल बचने की घटना और सुरक्षा चिंता की रिपोर्ट अपने सुपरवाइज़र और RA&A इमरजेंसी मैनेजमेंट सर्विसेज़ (EMS) कोऑर्डिनेटर को करें।"],
    ["You may stop your own work if there is immediate danger. Then report it.", "يحق لك إيقاف عملك إذا كان هناك خطر مباشر، ثم أبلغ عنه.", "तुरंत खतरा हो तो आप अपना काम रोक सकते हैं। फिर उसकी रिपोर्ट करें।"],
    ["Protect people first. Keep evidence when it is safe and note witness details.", "احمِ الأشخاص أولاً. احفظ الأدلة عندما يكون ذلك آمناً، وسجّل بيانات الشهود.", "पहले लोगों को बचाएं। सुरक्षित हो तो सबूत बचाएं और गवाहों का विवरण लिखें।"],
    ["Medical details are confidential and never shared in group messages.", "التفاصيل الطبية سرية ولا تُشارك أبداً في الرسائل الجماعية.", "मेडिकल जानकारी गोपनीय है और ग्रुप संदेशों में कभी साझा नहीं की जाती।"]
  ],

  emergency: [
    { t: ["Evacuation", "الإخلاء", "निकासी"], items: [
      ["Stop work. Make equipment safe only if it doesn't slow your escape.", "أوقف العمل. أمّن المعدات فقط إذا لم يؤخر ذلك خروجك.", "काम रोकें। उपकरण तभी सुरक्षित करें जब इससे निकलने में देर न हो।"],
      ["Use the nearest safe marked exit and follow ushers and security.", "استخدم أقرب مخرج آمن ومُعلَّم واتبع المرشدين وأفراد الأمن.", "सबसे नज़दीकी सुरक्षित, चिह्नित निकास का उपयोग करें और अशर्स व सिक्योरिटी के पीछे चलें।"],
      ["No lifts. Don't collect belongings.", "لا تستخدم المصاعد. لا تجمع أغراضك.", "लिफ़्ट नहीं। सामान लेने न रुकें।"],
      ["Go to your assembly point and report to your supervisor.", "توجّه إلى نقطة التجمع وسجّل حضورك لدى مشرفك.", "अपने असेंबली पॉइंट पर जाएं और सुपरवाइज़र को रिपोर्ट करें।"],
      ["Stay at the assembly point until your supervisor has counted you.", "ابقَ في نقطة التجمع حتى يحصيك مشرفك.", "जब तक आपका सुपरवाइज़र आपकी गिनती न कर ले, असेंबली पॉइंट पर रहें।"],
      ["Don't re-enter until officially authorised.", "لا تعد إلى الداخل حتى يُسمح بذلك رسمياً.", "आधिकारिक अनुमति तक वापस अंदर न जाएं।"],
      ["Take part in every evacuation and shelter drill.", "شارك في كل تمرين للإخلاء والاحتماء.", "हर निकासी और आश्रय अभ्यास में भाग लें।"]] },
    { t: ["Shelter in place", "الاحتماء في المكان", "जहाँ हैं वहीं आश्रय"], items: [
      ["Move to the nearest solid building, inside, away from glass.", "انتقل إلى أقرب مبنى صلب، إلى الداخل، بعيداً عن الزجاج.", "सबसे नज़दीकी पक्की इमारत के अंदर, कांच से दूर जाएं।"],
      ["Stay away from windows, atria, courtyards, roofs and external doors.", "ابتعد عن النوافذ والردهات المفتوحة والساحات والأسطح والأبواب الخارجية.", "खिड़कियों, खुले हॉल, आंगन, छत और बाहरी दरवाज़ों से दूर रहें।"],
      ["Close doors and help anyone who needs it.", "أغلق الأبواب وساعد من يحتاج المساعدة.", "दरवाज़े बंद करें और ज़रूरतमंद की मदद करें।"],
      ["Stay quiet and wait for official instructions.", "ابقَ هادئاً وانتظر التعليمات الرسمية.", "शांत रहें और आधिकारिक निर्देशों का इंतज़ार करें।"]] },
    { t: ["Fire or smoke", "حريق أو دخان", "आग या धुआं"], items: [
      ["Raise the alarm and report to event control.", "أطلق الإنذار وأبلغ غرفة التحكم بالفعالية.", "अलार्म बजाएं और इवेंट कंट्रोल को सूचना दें।"],
      ["Leave the danger area. Close doors behind you if safe.", "غادر منطقة الخطر. أغلق الأبواب خلفك إذا كان ذلك آمناً.", "खतरे वाली जगह छोड़ें। सुरक्षित हो तो पीछे दरवाज़े बंद करें।"],
      ["Only use an extinguisher if trained and the fire is small.", "لا تستخدم طفاية الحريق إلا إذا كنت مدرباً وكان الحريق صغيراً.", "बुझाने वाला यंत्र तभी चलाएं जब आप प्रशिक्षित हों और आग छोटी हो।"]] },
    { t: ["Suspicious item or bomb threat", "جسم مشبوه أو تهديد بقنبلة", "संदिग्ध वस्तु या बम की धमकी"], items: [
      ["Treat any unattended bag, box or package as suspicious until security says otherwise.", "تعامل مع أي حقيبة أو صندوق أو طرد متروك على أنه مشبوه حتى يقرر الأمن غير ذلك.", "किसी भी लावारिस बैग, डिब्बे या पैकेट को तब तक संदिग्ध मानें जब तक सिक्योरिटी कुछ और न कहे।"],
      ["Don't touch it. Keep people away.", "لا تلمسه. أبعد الناس عنه.", "उसे न छुएं। लोगों को दूर रखें।"],
      ["Don't use radios or phones near it.", "لا تستخدم أجهزة اللاسلكي أو الهواتف بالقرب منه.", "उसके पास रेडियो या फ़ोन का उपयोग न करें।"],
      ["Report the exact location to event control and the RA&A Emergency Management Services (EMS) Coordinator.", "أبلغ غرفة التحكم ومنسّق خدمات إدارة الطوارئ (EMS) في RA&A بالموقع الدقيق.", "सही जगह की जानकारी इवेंट कंट्रोल और RA&A इमरजेंसी मैनेजमेंट सर्विसेज़ (EMS) कोऑर्डिनेटर को दें।"]] },
    { t: ["Active attacker — Run, Hide, Tell", "مهاجم نشط — اهرب، اختبئ، أبلغ", "सक्रिय हमलावर — भागें, छिपें, बताएं"], items: [
      ["RUN: get away if there is a safe route. Leave your belongings.", "اهرب: ابتعد إذا كان هناك طريق آمن، واترك أغراضك.", "भागें: सुरक्षित रास्ता हो तो निकल जाएं। अपना सामान छोड़ दें।"],
      ["HIDE: if you cannot get away, lock or block the door, silence your phone and stay out of sight, away from doors and windows.", "اختبئ: إذا لم تستطع الابتعاد، فأغلق الباب أو اسدّه، واجعل هاتفك صامتاً، وابقَ بعيداً عن الأنظار وعن الأبواب والنوافذ.", "छिपें: अगर निकल न सकें, तो दरवाज़ा बंद करें या रोकें, फ़ोन साइलेंट करें और दरवाज़ों व खिड़कियों से दूर, नज़र से छिपे रहें।"],
      ["TELL: when it is safe, call 911 or event control. Give the location, how many attackers and what they look like.", "أبلغ: عندما يكون ذلك آمناً، اتصل بـ 911 أو بغرفة التحكم، وأعطِ الموقع وعدد المهاجمين وأوصافهم.", "बताएं: सुरक्षित होने पर 911 या इवेंट कंट्रोल को कॉल करें। जगह, हमलावरों की संख्या और वे कैसे दिखते हैं, बताएं।"],
      ["Follow police and security instructions and keep your hands visible.", "اتبع تعليمات الشرطة والأمن وأبقِ يديك ظاهرتين.", "पुलिस और सिक्योरिटी के निर्देश मानें और अपने हाथ दिखाई देने दें।"]] },
    { t: ["Strong wind or sandstorm", "رياح قوية أو عاصفة رملية", "तेज़ हवा या रेतीला तूफ़ान"], items: [
      ["Stop lifting, work at height and outdoor rigging when told.", "أوقف أعمال الرفع والعمل على ارتفاع والتركيب الخارجي عند الطلب.", "कहे जाने पर लिफ़्टिंग, ऊंचाई पर काम और बाहरी रिगिंग रोक दें।"],
      ["Secure or bring in loose materials, banners and signs.", "ثبّت المواد واللافتات والإشارات غير المثبتة أو أدخلها إلى الداخل.", "ढीली सामग्री, बैनर और साइन बांधें या अंदर ले आएं।"],
      ["Leave the tent and outdoor areas when told, and move into a solid hall.", "غادر الخيمة والمناطق الخارجية عند الطلب وانتقل إلى قاعة صلبة.", "कहे जाने पर टेंट और बाहरी जगहें छोड़ें और किसी पक्के हॉल में जाएं।"],
      ["Cover your nose and mouth, protect your eyes, and keep away from temporary structures and fences.", "غطِّ أنفك وفمك واحمِ عينيك، وابتعد عن المنشآت المؤقتة والأسوار.", "नाक और मुंह ढकें, आंखें बचाएं, और अस्थायी ढांचों और बाड़ से दूर रहें।"]] },
    { t: ["Medical emergency", "حالة طبية طارئة", "मेडिकल आपातकाल"], items: [
      ["Call medical control / the emergency number with the exact location.", "اتصل بالتحكم الطبي / رقم الطوارئ مع الموقع الدقيق.", "सही जगह बताते हुए मेडिकल कंट्रोल / आपातकालीन नंबर पर कॉल करें।"],
      ["Give first aid only within your training.", "قدّم الإسعافات الأولية في حدود تدريبك فقط.", "केवल अपने प्रशिक्षण के अनुसार प्राथमिक उपचार दें।"],
      ["Keep the area clear for responders.", "أبقِ المنطقة خالية للمسعفين.", "बचाव दल के लिए जगह खाली रखें।"]] }
  ],

  goldenRule: ["Golden rule: for a missile, drone, air attack or external threat, the default is SHELTER IN PLACE inside a solid building — not outdoor evacuation — unless event command or the Saudi authorities say otherwise.",
               "القاعدة الذهبية: عند وجود صاروخ أو طائرة مسيّرة أو هجوم جوي أو تهديد خارجي، الإجراء الافتراضي هو الاحتماء في المكان داخل مبنى صلب — وليس الإخلاء إلى الخارج — ما لم تُصدر قيادة الفعالية أو السلطات السعودية تعليمات أخرى.",
               "सुनहरा नियम: मिसाइल, ड्रोन, हवाई हमले या बाहरी खतरे में, डिफ़ॉल्ट रूप से किसी पक्की इमारत के अंदर जहाँ हैं वहीं आश्रय लें — बाहर न निकलें — जब तक इवेंट कमांड या सऊदी अधिकारी कुछ और न कहें।"],

  legal: [
    ["Saudi Labour Law (Articles 121–126): a safe and healthy workplace, with precautions against hazards.", "نظام العمل السعودي (المواد 121–126): بيئة عمل آمنة وصحية مع اتخاذ الاحتياطات ضد المخاطر.", "सऊदी श्रम कानून (अनुच्छेद 121–126): सुरक्षित और स्वस्थ कार्यस्थल, खतरों से बचाव के साथ।"],
    ["Workers are told about job hazards and the protection they need.", "يتم إبلاغ العمال بمخاطر العمل ووسائل الحماية اللازمة.", "कर्मचारियों को काम के खतरों और ज़रूरी सुरक्षा के बारे में बताया जाता है।"],
    ["The right PPE and training are provided and must be used.", "تُوفَّر معدات الحماية والتدريب المناسبان ويجب استخدامها.", "सही PPE और प्रशिक्षण दिया जाता है और उसका उपयोग ज़रूरी है।"],
    ["Fire must be prevented and escape routes kept clear.", "يجب منع الحرائق والحفاظ على طرق الهروب خالية.", "आग रोकी जानी चाहिए और बचाव के रास्ते खाली रखने चाहिए।"],
    ["Saudi Civil Defence, MoMAH and Aramco contract rules apply. Directions from Saudi authorities always come first.", "تُطبَّق أنظمة الدفاع المدني السعودي ووزارة البلديات والإسكان وقواعد عقد أرامكو. تعليمات السلطات السعودية لها الأولوية دائماً.", "सऊदी सिविल डिफ़ेंस, MoMAH और Aramco अनुबंध के नियम लागू हैं। सऊदी अधिकारियों के निर्देश हमेशा सबसे पहले हैं।"]
  ],

  declaration: [
    ["follow site rules, my task RAMS and permit conditions;", "الالتزام بقواعد الموقع وتقييم المخاطر لمهمتي (RAMS) وشروط التصاريح؛", "साइट के नियमों, अपने काम के RAMS और परमिट की शर्तों का पालन करूंगा/करूंगी;"],
    ["wear my accreditation and follow the site security rules;", "ارتداء اعتمادي واتباع قواعد أمن الموقع؛", "अपना एक्रेडिटेशन पहनूंगा/पहनूंगी और साइट सुरक्षा नियमों का पालन करूंगा/करूंगी;"],
    ["wear the PPE my work requires;", "ارتداء معدات الحماية الشخصية التي يتطلبها عملي؛", "अपने काम के लिए ज़रूरी PPE पहनूंगा/पहनूंगी;"],
    ["report hazards, incidents and near misses straight away;", "الإبلاغ فوراً عن المخاطر والحوادث والحوادث الوشيكة؛", "खतरों, घटनाओं और बाल-बाल बचने की घटनाओं की तुरंत रिपोर्ट करूंगा/करूंगी;"],
    ["respond to L1–L4 alerts as instructed;", "الاستجابة لتنبيهات المستويات L1–L4 كما هو مطلوب؛", "L1–L4 अलर्ट पर निर्देश के अनुसार कार्रवाई करूंगा/करूंगी;"],
    ["follow event command in any emergency and never re-enter an area until authorised.", "اتباع قيادة الفعالية في أي حالة طوارئ وعدم العودة إلى أي منطقة حتى يُسمح بذلك.", "किसी भी आपातकाल में इवेंट कमांड का पालन करूंगा/करूंगी और अनुमति के बिना किसी क्षेत्र में वापस नहीं जाऊंगा/जाऊंगी।"]
  ],
  /* Buddy System: IMPI-IKTVA27-SOP-02 (Rev 0, 29 Dec 2026). Buddies are the numbers directly above and below yours. */
  buddy: {
    stop: ["Stop. Breathe. Think. When the alarm sounds, take one breath before you move. Recall the plan: nearest safe exit, nearest assembly point, stay with your group, look out for your buddies. Walk, do not run.",
      "توقّف. تنفّس. فكّر. عندما ينطلق الإنذار، خذ نفساً واحداً قبل أن تتحرك. تذكّر الخطة: أقرب مخرج آمن، أقرب نقطة تجمع، ابقَ مع مجموعتك، وانتبه لرفاقك. امشِ ولا تركض.",
      "रुकें। सांस लें। सोचें। अलार्म बजे तो चलने से पहले एक सांस लें। योजना याद करें: सबसे नज़दीकी सुरक्षित निकास, सबसे नज़दीकी असेंबली पॉइंट, अपने समूह के साथ रहें, अपने बडी पर नज़र रखें। चलें, दौड़ें नहीं।"],
    why: ["In an emergency, people in shock may not hear their own number. They may freeze, wander off or go the wrong way. A buddy who knows their name and face can spot them, calm them and point them out. Every person has two others who notice if they are missing.",
      "في حالات الطوارئ قد لا يسمع الشخص المصدوم رقمه. قد يتجمّد أو يبتعد أو يسلك الطريق الخطأ. الرفيق الذي يعرف اسمه ووجهه يستطيع أن يلاحظه ويهدّئه ويشير إليه. لكل شخص اثنان يلاحظان غيابه.",
      "आपात स्थिति में सदमे में आया व्यक्ति अपना नंबर नहीं सुन पाता। वह जम सकता है, भटक सकता है या गलत दिशा में जा सकता है। जो बडी उसका नाम और चेहरा जानता है, वह उसे पहचान कर शांत कर सकता है और उसकी ओर इशारा कर सकता है। हर व्यक्ति के दो लोग होते हैं जो उसकी गैरमौजूदगी पर ध्यान देते हैं।"],
    priorities: [
      ["Your own life. You cannot help anyone if you become a casualty.", "حياتك أنت. لا يمكنك مساعدة أحد إذا أصبحت مصاباً.", "आपकी अपनी जान। अगर आप खुद घायल हो गए तो किसी की मदद नहीं कर सकते।"],
      ["Our RA&A team, if it is possible and safe.", "فريق RA&A، إذا كان ذلك ممكناً وآمناً.", "हमारी RA&A टीम, अगर यह संभव और सुरक्षित हो।"],
      ["Others, if it is safe: alert the responders and help under their direction.", "الآخرون، إذا كان ذلك آمناً: نبّه المستجيبين وساعد تحت إشرافهم.", "दूसरे लोग, अगर सुरक्षित हो: रिस्पॉन्डर्स को सूचित करें और उनके निर्देश में मदद करें।"]
    ],
    find: ["Your number is your emergency check number. Your buddies are the number directly above yours and the number directly below yours on the RA&A register: buddy up and buddy down. Number 1 has one buddy (2). The last number has one buddy (the number above).",
      "رقمك هو رقم التحقق في الطوارئ. رفاقك هما الرقم الذي فوق رقمك مباشرة والرقم الذي تحته مباشرة في سجل RA&A: الرفيق الأعلى والرفيق الأدنى. الرقم 1 له رفيق واحد (2)، وآخر رقم له رفيق واحد (الرقم الذي فوقه).",
      "आपका नंबर ही आपका इमरजेंसी चेक नंबर है। RA&A रजिस्टर पर आपके नंबर के ठीक ऊपर और ठीक नीचे वाले नंबर आपके बडी हैं: बडी अप और बडी डाउन। नंबर 1 का एक बडी है (2)। आखिरी नंबर का एक बडी है (उसके ऊपर वाला नंबर)।"],
    example: ["“My number is 7. My buddies are 6 and 8.”", "«رقمي 7. رفاقي هم 6 و8.»", "“मेरा नंबर 7 है। मेरे बडी 6 और 8 हैं।”"],
    before: [
      ["When the register is issued on the RA&A WhatsApp groups (number and name only), find your number and your buddies' names. Introduce yourself, learn their faces and save their phone numbers.", "عند نشر السجل في مجموعات واتساب الخاصة بـ RA&A (الرقم والاسم فقط)، ابحث عن رقمك وأسماء رفاقك. عرّف بنفسك، وتعرّف على وجوههم واحفظ أرقام هواتفهم.", "जब RA&A WhatsApp ग्रुप में रजिस्टर (केवल नंबर और नाम) भेजा जाए, अपना नंबर और अपने बडी के नाम ढूंढें। उनसे मिलें, उनके चेहरे पहचानें और उनके फ़ोन नंबर सेव करें।"],
      ["Check on each other every shift, at breaks and in the heat. Travel on the shuttle together where possible.", "اطمئنوا على بعضكم في كل وردية وفي الاستراحات وفي الحر. تنقّلوا معاً في الحافلة كلما أمكن.", "हर शिफ़्ट में, ब्रेक में और गर्मी में एक-दूसरे का हाल लें। जहाँ हो सके, शटल में साथ यात्रा करें।"],
      ["Going off site, leaving the project or changing shift? Tell your buddies and your supervisor.", "هل ستغادر الموقع أو المشروع أو تغيّر ورديتك؟ أخبر رفاقك ومشرفك.", "साइट छोड़ रहे हैं, प्रोजेक्ट छोड़ रहे हैं या शिफ़्ट बदल रही है? अपने बडी और सुपरवाइज़र को बताएं।"],
      ["New people get the next number at the bottom of the list, so only the last buddy pair changes. The list is re-issued when numbers are added.", "يحصل الأشخاص الجدد على الرقم التالي في أسفل القائمة، لذا يتغيّر آخر زوج من الرفاق فقط. ويُعاد نشر القائمة عند إضافة أرقام.", "नए लोगों को सूची के नीचे अगला नंबर मिलता है, इसलिए केवल आखिरी बडी जोड़ी बदलती है। नंबर जुड़ने पर सूची दोबारा भेजी जाती है।"]
    ],
    during: [
      ["Follow the alarm, the PAVA messages and the instructions of event command and venue staff. Do not stop to look for anyone.", "اتبع الإنذار ورسائل PAVA وتعليمات قيادة الفعالية وموظفي المكان. لا تتوقف للبحث عن أحد.", "अलार्म, PAVA संदेशों और इवेंट कमांड व वेन्यू स्टाफ़ के निर्देशों का पालन करें। किसी को ढूंढने के लिए न रुकें।"],
      ["Buddy near you? Take them with you. Frozen or confused? Say their name calmly and guide them to the exit.", "رفيقك بالقرب منك؟ خذه معك. متجمّد أو مرتبك؟ نادِه باسمه بهدوء ووجّهه إلى المخرج.", "बडी आपके पास है? उसे साथ ले चलें। जम गया है या घबराया हुआ है? शांति से उसका नाम लें और उसे निकास तक ले जाएं।"],
      ["Missile or drone alert: shelter where you are told. Nobody goes outdoors to look for a buddy.", "تحذير صاروخ أو طائرة مسيّرة: احتمِ حيث يُطلب منك. لا يخرج أحد للبحث عن رفيق.", "मिसाइल या ड्रोन अलर्ट: जहाँ कहा जाए वहीं आश्रय लें। बडी को ढूंढने के लिए कोई बाहर नहीं जाता।"]
    ],
    rollcall: [
      ["Answer “PRESENT” clearly when your number is called. Then listen for your buddies' numbers.", "أجب «حاضر» بوضوح عند مناداة رقمك. ثم استمع لأرقام رفاقك.", "अपना नंबर पुकारे जाने पर साफ़ आवाज़ में “PRESENT” (हाज़िर) कहें। फिर अपने बडी के नंबर सुनें।"],
      ["Your buddy's number gets no answer but you can see them? Raise your hand, point to them and call out their number. The controller confirms with them.", "لم يُجب رقم رفيقك لكنك تراه؟ ارفع يدك وأشر إليه ونادِ رقمه. يتأكد المراقب منه مباشرة.", "बडी का नंबर पुकारा गया पर जवाब नहीं आया, लेकिन वह आपको दिख रहा है? हाथ उठाएं, उसकी ओर इशारा करें और उसका नंबर बोलें। कंट्रोलर उससे पुष्टि करेगा।"],
      ["People in shock may not register their own number. Be patient and help them answer.", "قد لا يدرك الشخص المصدوم رقمه. كن صبوراً وساعده على الإجابة.", "सदमे में व्यक्ति अपना नंबर नहीं पहचान पाता। धैर्य रखें और जवाब देने में उसकी मदद करें।"],
      ["You know your buddy is safe elsewhere (with the medics, at another assembly point or off site)? Tell the controller.", "تعرف أن رفيقك بأمان في مكان آخر (مع المسعفين، أو في نقطة تجمع أخرى، أو خارج الموقع)؟ أخبر المراقب.", "आप जानते हैं कि आपका बडी कहीं और सुरक्षित है (मेडिक्स के साथ, दूसरे असेंबली पॉइंट पर या साइट से बाहर)? कंट्रोलर को बताएं।"]
    ],
    missing: ["Still missing after three rounds? The controller has already reported them to event command. The controller asks the buddies when and where they last saw the person, tries their phone and WhatsApp, and may form search pairs: one member of the buddy assist team with one buddy. Search only when the controller says so.",
      "لا يزال مفقوداً بعد ثلاث جولات؟ يكون المراقب قد أبلغ قيادة الفعالية. يسأل المراقب الرفاق متى وأين رأوا الشخص آخر مرة، ويحاول الاتصال به عبر الهاتف وواتساب، وقد يشكّل أزواج بحث: عضو من فريق مساعدة الرفاق مع أحد رفاقه. لا تبحث إلا إذا طلب المراقب ذلك.",
      "तीन राउंड के बाद भी लापता? कंट्रोलर पहले ही इवेंट कमांड को बता चुका है। कंट्रोलर बडी से पूछता है कि उन्होंने व्यक्ति को आखिरी बार कब और कहाँ देखा, उसका फ़ोन और WhatsApp आज़माता है, और सर्च जोड़ियाँ बना सकता है: बडी असिस्ट टीम का एक सदस्य और एक बडी। केवल तभी खोजें जब कंट्रोलर कहे।"],
    searchDo: [
      ["Search the outer perimeter only, in safe areas outside any cordon.", "ابحث في المحيط الخارجي فقط، في المناطق الآمنة خارج أي طوق.", "केवल बाहरी परिधि में, किसी भी घेराबंदी के बाहर सुरक्षित क्षेत्रों में खोजें।"],
      ["Stay together as a pair. Walk, never run. One calls the number, the other calls the name.", "ابقيا معاً كزوج. امشيا ولا تركضا. ينادي أحدكما الرقم والآخر الاسم.", "जोड़ी में साथ रहें। चलें, कभी न दौड़ें। एक नंबर पुकारे, दूसरा नाम।"],
      ["Keep your phone on and report back at your set time.", "أبقِ هاتفك قيد التشغيل وعُد في الوقت المحدد.", "फ़ोन चालू रखें और तय समय पर वापस रिपोर्ट करें।"]
    ],
    searchNever: [
      ["Never enter a building, the tent, smoke, fire or a cordon, or go near any danger you can see.", "لا تدخل أبداً مبنى أو الخيمة أو الدخان أو النار أو منطقة مطوّقة، ولا تقترب من أي خطر تراه.", "किसी इमारत, टेंट, धुएं, आग या घेराबंदी में कभी न जाएं, और किसी भी दिखते खतरे के पास न जाएं।"],
      ["Never search during a missile or drone alert.", "لا تبحث أبداً أثناء تحذير صاروخ أو طائرة مسيّرة.", "मिसाइल या ड्रोन अलर्ट के दौरान कभी न खोजें।"],
      ["Stop and return to the controller when a responder, a new alarm or the controller says stop.", "توقف وعُد إلى المراقب عندما يطلب ذلك أحد المستجيبين أو عند إنذار جديد أو بطلب من المراقب.", "जब रिस्पॉन्डर, नया अलार्म या कंट्रोलर रुकने को कहे, तो रुकें और कंट्रोलर के पास लौटें।"],
      ["Hear a call for help from inside a building or danger area? Don't go in. Note the exact spot, report it to the controller and the nearest responder, and keep talking to the person from a safe place.", "سمعت نداء استغاثة من داخل مبنى أو منطقة خطرة؟ لا تدخل. حدّد المكان بدقة وأبلغ المراقب وأقرب مستجيب، واستمر في التحدث إلى الشخص من مكان آمن.", "किसी इमारत या खतरे वाले क्षेत्र के अंदर से मदद की पुकार सुनी? अंदर न जाएं। सही जगह नोट करें, कंट्रोलर और सबसे नज़दीकी रिस्पॉन्डर को बताएं, और सुरक्षित जगह से व्यक्ति से बात करते रहें।"]
    ],
    found: [
      [["Check for danger", "تحقّق من الخطر", "खतरा जांचें"], ["Fire, smoke, falling objects, electricity, traffic.", "النار والدخان والأجسام المتساقطة والكهرباء وحركة المرور.", "आग, धुआं, गिरती चीज़ें, बिजली, ट्रैफ़िक।"]],
      [["Check injuries", "تحقّق من الإصابات", "चोटें जांचें"], ["Conscious? Breathing? Heavy bleeding?", "هل هو واعٍ؟ هل يتنفس؟ هل ينزف بشدة؟", "होश में है? सांस ले रहा है? ज़्यादा खून बह रहा है?"]],
      [["Medical help first", "المساعدة الطبية أولاً", "पहले मेडिकल मदद"], ["Call 997 or 911 and tell the nearest responder. First aid only if you are trained. Do not move them unless they are in immediate danger. Stay with them.", "اتصل بـ 997 أو 911 وأبلغ أقرب مستجيب. الإسعافات الأولية فقط إذا كنت مدرّباً. لا تحرّكه إلا إذا كان في خطر مباشر. ابقَ معه.", "997 या 911 पर कॉल करें और सबसे नज़दीकी रिस्पॉन्डर को बताएं। फ़र्स्ट एड तभी दें जब आप प्रशिक्षित हों। जब तक तुरंत खतरा न हो, उसे न हिलाएं। उसके साथ रहें।"]],
      [["Post and call", "انشر واتصل", "पोस्ट करें और कॉल करें"], ["Post on the RA&A emergency WhatsApp group and call the controller, with the exact location: hall numbers, gates, signs.", "انشر في مجموعة واتساب الطوارئ الخاصة بـ RA&A واتصل بالمراقب، مع الموقع الدقيق: أرقام القاعات والبوابات واللافتات.", "RA&A इमरजेंसी WhatsApp ग्रुप पर पोस्ट करें और कंट्रोलर को कॉल करें, सही जगह के साथ: हॉल नंबर, गेट, साइन।"]]
    ],
    whatsapp: "FOUND No. __ (name) | Location: ____ | Condition: OK / injured / unconscious | Medics called: yes / no | Reported by No. __",
    whatsappEx: "FOUND No. 7 Ahmed | Location: outside Hall 4 west door, next to the VIP road | Condition: injured leg, conscious | Medics called: yes | Reported by No. 6",
    scope: ["Buddy pairs trace RA&A colleagues only, from safe areas outside the hazard. The safety, security and evacuation of the public, delegates, exhibitors and other attendees is the responsibility of Aramco and its appointed safety and security provider. Search inside buildings is done only by the authorised responders. Jaco van Dyk, the RA&A EMS Coordinator, runs the buddy system.",
      "تتبّع أزواج الرفاق زملاء RA&A فقط، ومن مناطق آمنة خارج منطقة الخطر. سلامة الجمهور والمندوبين والعارضين وسائر الحضور وأمنهم وإخلاؤهم مسؤولية أرامكو ومزوّد السلامة والأمن الذي تعيّنه. لا يبحث داخل المباني إلا المستجيبون المخوّلون. يدير جاكو فان دايك، منسّق خدمات إدارة الطوارئ (EMS) في RA&A، نظام الرفقة.",
      "बडी जोड़ियाँ केवल RA&A सहकर्मियों को खोजती हैं, खतरे से बाहर सुरक्षित क्षेत्रों से। जनता, डेलीगेट्स, एग्ज़िबिटर्स और अन्य उपस्थित लोगों की सुरक्षा और निकासी Aramco और उसके नियुक्त सेफ़्टी व सिक्योरिटी प्रोवाइडर की ज़िम्मेदारी है। इमारतों के अंदर खोज केवल अधिकृत रिस्पॉन्डर करते हैं। RA&A EMS कोऑर्डिनेटर जाको वैन डाइक बडी सिस्टम चलाते हैं।"]
  },

  /* Emergency headcount (numbers roll call): IMPI-IKTVA27-SOP-01 (Rev 0, 29 Dec 2026). */
  headcount: {
    intro: ["Your number is your emergency check number. After an evacuation, RA&A counts every RA&A staff member and contractor by calling these numbers at the RA&A main assembly point. Remember your number and keep a screenshot of your card on your phone.",
      "رقمك هو رقم التحقق في الطوارئ. بعد الإخلاء، تُحصي RA&A جميع موظفيها ومقاوليها بمناداة هذه الأرقام في نقطة التجمع الرئيسية لـ RA&A. احفظ رقمك واحتفظ بلقطة شاشة لبطاقتك على هاتفك.",
      "आपका नंबर ही आपका इमरजेंसी चेक नंबर है। निकासी के बाद RA&A अपने हर कर्मचारी और ठेकेदार की गिनती RA&A मुख्य असेंबली पॉइंट पर ये नंबर पुकारकर करता है। अपना नंबर याद रखें और अपने कार्ड का स्क्रीनशॉट फ़ोन में रखें।"],
    steps: [
      [["Go to the nearest assembly point", "توجّه إلى أقرب نقطة تجمع", "सबसे नज़दीकी असेंबली पॉइंट पर जाएं"], ["Leave by the nearest safe exit. No lifts, no belongings. Stay with your group.", "غادر من أقرب مخرج آمن. لا مصاعد ولا أغراض. ابقَ مع مجموعتك.", "सबसे नज़दीकी सुरक्षित निकास से निकलें। लिफ़्ट नहीं, सामान नहीं। अपने समूह के साथ रहें।"]],
      [["The controller takes the register", "يتسلّم المراقب السجل", "कंट्रोलर रजिस्टर लेता है"], ["The EMS Coordinator, or the next deputy controller in line.", "منسّق خدمات إدارة الطوارئ، أو نائب المراقب التالي في الترتيب.", "EMS कोऑर्डिनेटर, या क्रम में अगला डिप्टी कंट्रोलर।"]],
      [["Walk together to the RA&A main assembly point", "امشوا معاً إلى نقطة تجمع RA&A الرئيسية", "साथ मिलकर RA&A मुख्य असेंबली पॉइंट तक चलें"], ["Only when it is safe, led by your group leader. Keep clear of roads, emergency vehicles and attendee areas.", "فقط عندما يكون ذلك آمناً، بقيادة قائد مجموعتك. ابتعدوا عن الطرق ومركبات الطوارئ ومناطق الحضور.", "केवल तब जब सुरक्षित हो, अपने ग्रुप लीडर के साथ। सड़कों, आपातकालीन वाहनों और उपस्थित लोगों के क्षेत्रों से दूर रहें।"]],
      [["Line up", "اصطفّوا", "लाइन में खड़े हों"], ["Ten people in a row, one arm's length apart. The next ten stand behind, one arm's length away.", "عشرة أشخاص في الصف، بمسافة ذراع بين كل شخص وآخر. والعشرة التالون يقفون خلفهم بمسافة ذراع.", "एक पंक्ति में दस लोग, एक हाथ की दूरी पर। अगले दस पीछे, एक हाथ की दूरी पर।"]],
      [["Numbers are called from 1 to the last", "تُنادى الأرقام من 1 إلى الأخير", "नंबर 1 से आखिरी तक पुकारे जाते हैं"], ["Answer “PRESENT” clearly when your number is called. Numbers are called in English; a team member repeats them in Arabic or Hindi where needed.", "أجب «حاضر» بوضوح عند مناداة رقمك. تُنادى الأرقام بالإنجليزية، ويكرّرها أحد أعضاء الفريق بالعربية أو الهندية عند الحاجة.", "अपना नंबर पुकारे जाने पर साफ़ आवाज़ में “PRESENT” कहें। नंबर अंग्रेज़ी में पुकारे जाते हैं; ज़रूरत हो तो टीम का कोई सदस्य अरबी या हिंदी में दोहराता है।"]],
      [["No answer? Three calls", "لا إجابة؟ ثلاث مناداة", "जवाब नहीं? तीन बार पुकार"], ["The number is called three times, one second apart, then marked ✗ and the list carries on. At the end, every ✗ is called again, three rounds through the list in total.", "يُنادى الرقم ثلاث مرات بفاصل ثانية، ثم يُعلَّم ✗ وتستمر القائمة. وفي النهاية يُنادى كل ✗ مرة أخرى، ثلاث جولات على القائمة إجمالاً.", "नंबर एक-एक सेकंड के अंतर पर तीन बार पुकारा जाता है, फिर ✗ लगता है और सूची आगे बढ़ती है। अंत में हर ✗ को फिर पुकारा जाता है, कुल तीन राउंड।"]],
      [["Still missing? Reported at once", "لا يزال مفقوداً؟ يُبلَّغ فوراً", "अब भी लापता? तुरंत रिपोर्ट"], ["Name, number and last known location go to event command and Civil Defence. Then the Buddy System starts.", "يُرسل الاسم والرقم وآخر موقع معروف إلى قيادة الفعالية والدفاع المدني. ثم يبدأ نظام الرفقة.", "नाम, नंबर और आखिरी ज्ञात जगह इवेंट कमांड और सिविल डिफ़ेंस को दी जाती है। फिर बडी सिस्टम शुरू होता है।"]],
      [["Stay in line until released", "ابقَ في الصف حتى يُسمح لك", "छोड़े जाने तक लाइन में रहें"], ["Nobody leaves the line, returns to work or re-enters until event command gives the all-clear and the controller releases the group.", "لا يغادر أحد الصف أو يعود إلى العمل أو يدخل مجدداً حتى تعلن قيادة الفعالية انتهاء الخطر ويأذن المراقب للمجموعة.", "जब तक इवेंट कमांड ऑल-क्लियर न दे और कंट्रोलर समूह को न छोड़े, कोई लाइन नहीं छोड़ता, काम पर नहीं लौटता और अंदर नहीं जाता।"]]
    ],
    marks: [["✓", ["Present", "حاضر", "हाज़िर"]], ["✗", ["No answer after three calls", "لا إجابة بعد ثلاث مناداة", "तीन बार पुकारने पर जवाब नहीं"]], ["M", ["With medical services", "مع الخدمات الطبية", "मेडिकल सेवाओं के साथ"]], ["A", ["Confirmed safe elsewhere (with who confirmed it)", "مؤكَّد أنه بأمان في مكان آخر (مع اسم من أكّد ذلك)", "कहीं और सुरक्षित होने की पुष्टि (किसने पुष्टि की, उसके साथ)"]]],
    aerial: ["Missile or drone alert: do not go outdoors. There is no outdoor headcount. Group leaders count their people where they shelter and send the numbers present to the controller by phone or WhatsApp. In the tent: follow instructions, leave calmly and enter the main halls.",
      "تحذير صاروخ أو طائرة مسيّرة: لا تخرج. لا يوجد إحصاء في الخارج. يُحصي قادة المجموعات أفرادهم حيث يحتمون ويرسلون أرقام الحاضرين إلى المراقب بالهاتف أو واتساب. في الخيمة: اتبع التعليمات، وغادر بهدوء وادخل القاعات الرئيسية.",
      "मिसाइल या ड्रोन अलर्ट: बाहर न जाएं। बाहर कोई गिनती नहीं होती। ग्रुप लीडर जहाँ आश्रय लिया है वहीं अपने लोगों को गिनते हैं और मौजूद नंबर फ़ोन या WhatsApp से कंट्रोलर को भेजते हैं। टेंट में: निर्देश मानें, शांति से निकलें और मुख्य हॉल में जाएं।"],
    before: [
      ["The roll call list (number and name only) is sent to the RA&A WhatsApp groups. Contact numbers, hotel rooms and other personal details stay with the controllers.", "تُرسل قائمة النداء (الرقم والاسم فقط) إلى مجموعات واتساب الخاصة بـ RA&A. تبقى أرقام الهواتف وغرف الفنادق والبيانات الشخصية الأخرى لدى المراقبين.", "रोल कॉल सूची (केवल नंबर और नाम) RA&A WhatsApp ग्रुप में भेजी जाती है। फ़ोन नंबर, होटल रूम और अन्य निजी जानकारी केवल कंट्रोलरों के पास रहती है।"],
      ["Each day, supervisors confirm who of their team is on site, so nobody searches for a person who is at the hotel or has left.", "يؤكد المشرفون يومياً من في الموقع من فرقهم، حتى لا يبحث أحد عن شخص موجود في الفندق أو غادر.", "सुपरवाइज़र हर दिन पुष्टि करते हैं कि उनकी टीम में कौन साइट पर है, ताकि होटल में मौजूद या जा चुके व्यक्ति को कोई न खोजे।"],
      ["Numbers are never reused or reshuffled. If someone leaves the project, their number stays on the list marked “off project”.", "لا يُعاد استخدام الأرقام ولا يُعاد ترتيبها. إذا غادر أحدهم المشروع يبقى رقمه في القائمة مع علامة «خارج المشروع».", "नंबर कभी दोबारा इस्तेमाल या फेरबदल नहीं होते। अगर कोई प्रोजेक्ट छोड़ता है, तो उसका नंबर “ऑफ़ प्रोजेक्ट” लिखकर सूची में रहता है।"]
    ]
  }

};

/* ----------------------------- QUIZ (shared) ----------------------------- */
/* [question, [options...], correctIndex] — each text is [en, ar, hi] */
export const QUIZ = [
  [["You receive a missile or drone warning. What is the default action?", "وصلك تحذير من صاروخ أو طائرة مسيّرة. ما الإجراء الافتراضي؟", "आपको मिसाइल या ड्रोन की चेतावनी मिलती है। डिफ़ॉल्ट कार्रवाई क्या है?"],
   [["Shelter inside the nearest solid building unless told otherwise", "الاحتماء داخل أقرب مبنى صلب ما لم يُطلب غير ذلك", "जब तक कुछ और न कहा जाए, सबसे नज़दीकी पक्की इमारत के अंदर आश्रय लें"],
    ["Run to the outdoor assembly point", "الركض إلى نقطة التجمع الخارجية", "बाहर के असेंबली पॉइंट की ओर भागें"],
    ["Carry on working until an impact is confirmed", "مواصلة العمل حتى يتم تأكيد السقوط", "टकराव की पुष्टि होने तक काम जारी रखें"],
    ["Go to your vehicle and leave site", "الذهاب إلى سيارتك ومغادرة الموقع", "अपनी गाड़ी में जाकर साइट छोड़ दें"]], 0],
  [["An L3 – Action alert is issued for your area. What do you do?", "صدر تنبيه L3 – إجراء لمنطقتك. ماذا تفعل؟", "आपके क्षेत्र के लिए L3 – कार्रवाई अलर्ट जारी हुआ है। आप क्या करेंगे?"],
   [["Ignore it unless you see a hazard", "تتجاهله ما لم ترَ خطراً", "जब तक खतरा न दिखे, अनदेखा करें"],
    ["Stop non-essential activity, move to safety if directed and account for your team", "توقف الأنشطة غير الضرورية، وتنتقل إلى مكان آمن إذا طُلب منك، وتتأكد من فريقك", "गैर-ज़रूरी काम रोकें, कहा जाए तो सुरक्षित जगह जाएं और टीम की गिनती करें"],
    ["Leave site immediately", "تغادر الموقع فوراً", "तुरंत साइट छोड़ दें"],
    ["Wait for the next update before doing anything", "تنتظر التحديث التالي قبل أن تفعل أي شيء", "कुछ करने से पहले अगले अपडेट का इंतज़ार करें"]], 1],
  [["Who may order a site-wide evacuation, shelter, re-entry or all-clear?", "من يحق له إصدار أمر الإخلاء أو الاحتماء أو العودة أو انتهاء الخطر على مستوى الموقع؟", "पूरे साइट की निकासी, आश्रय, वापसी या ऑल-क्लियर का आदेश कौन दे सकता है?"],
   [["The RA&A Emergency Management Services (EMS) Coordinator", "منسّق خدمات إدارة الطوارئ (EMS) في RA&A", "RA&A इमरजेंसी मैनेजमेंट सर्विसेज़ (EMS) कोऑर्डिनेटर"],
    ["Any supervisor", "أي مشرف", "कोई भी सुपरवाइज़र"],
    ["Only the authorised event command (Aramco / venue)", "قيادة الفعالية المعتمدة فقط (أرامكو / إدارة المكان)", "केवल अधिकृत इवेंट कमांड (Aramco / वेन्यू)"],
    ["The first person to see the hazard", "أول شخص يرى الخطر", "खतरा सबसे पहले देखने वाला व्यक्ति"]], 2],
  [["You see an immediate danger to life. What comes first?", "رأيت خطراً مباشراً على الحياة. ما أول ما تفعله؟", "आपको जान का तुरंत खतरा दिखता है। सबसे पहले क्या करेंगे?"],
   [["Message the RA&A group and wait", "ترسل رسالة إلى مجموعة RA&A وتنتظر", "RA&A ग्रुप में संदेश भेजकर इंतज़ार करें"],
    ["Warn people nearby, stop your unsafe activity and call the emergency contact directly", "تحذّر من حولك، وتوقف نشاطك غير الآمن، وتتصل برقم الطوارئ مباشرة", "आसपास के लोगों को चेताएं, असुरक्षित काम रोकें और सीधे आपातकालीन संपर्क को कॉल करें"],
    ["Find your manager to ask what to do", "تبحث عن مديرك لتسأله ماذا تفعل", "मैनेजर को ढूंढकर पूछें कि क्या करें"],
    ["Take photos for the report", "تلتقط صوراً للتقرير", "रिपोर्ट के लिए फ़ोटो लें"]], 1],
  [["Your task needs a hot-work permit, but it hasn't been issued yet.", "مهمتك تحتاج تصريح أعمال ساخنة، لكنه لم يصدر بعد.", "आपके काम के लिए हॉट-वर्क परमिट चाहिए, लेकिन वह अभी जारी नहीं हुआ।"],
   [["Start — the permit is on its way", "تبدأ — التصريح في الطريق", "शुरू कर दें — परमिट आ रहा है"],
    ["Ask a colleague to keep watch and start", "تطلب من زميل المراقبة وتبدأ", "किसी साथी को निगरानी के लिए कहकर शुरू करें"],
    ["No permit means no permit-controlled work", "لا تصريح يعني لا عمل يتطلب تصريحاً", "परमिट नहीं, तो परमिट वाला काम नहीं"],
    ["Do it quickly while nobody is looking", "تنجزه بسرعة دون أن يراك أحد", "जल्दी से कर लें जब कोई न देख रहा हो"]], 2],
  [["During an evacuation you should…", "أثناء الإخلاء يجب عليك…", "निकासी के दौरान आपको…"],
   [["Use the lifts to move faster", "استخدام المصاعد للتحرك بسرعة", "जल्दी जाने के लिए लिफ़्ट का उपयोग करना चाहिए"],
    ["Go back for your bag and phone charger", "العودة لأخذ حقيبتك وشاحن هاتفك", "बैग और फ़ोन चार्जर लेने वापस जाना चाहिए"],
    ["Use the nearest safe exit, skip lifts and belongings, and go to your assembly point", "استخدام أقرب مخرج آمن، دون مصاعد أو أغراض، والتوجه إلى نقطة التجمع", "सबसे नज़दीकी सुरक्षित निकास लें, लिफ़्ट और सामान छोड़ें, और असेंबली पॉइंट पर जाएं"],
    ["Wait at your work area until someone collects you", "الانتظار في مكان عملك حتى يأتي أحد ليأخذك", "अपनी जगह पर इंतज़ार करें जब तक कोई आपको लेने न आए"]], 2],
  [["You find an unattended, suspicious bag.", "وجدت حقيبة مشبوهة دون صاحب.", "आपको एक लावारिस, संदिग्ध बैग मिलता है।"],
   [["Open it to look for the owner's name", "تفتحها للبحث عن اسم صاحبها", "मालिक का नाम देखने के लिए खोलें"],
    ["Don't touch it, keep people away, don't use radios near it and report it", "لا تلمسها، أبعد الناس، لا تستخدم اللاسلكي بقربها وأبلغ عنها", "उसे न छुएं, लोगों को दूर रखें, पास में रेडियो न चलाएं और रिपोर्ट करें"],
    ["Carry it outside", "تحملها إلى الخارج", "उसे उठाकर बाहर ले जाएं"],
    ["Ignore it", "تتجاهلها", "अनदेखा करें"]], 1],
  [["Who is your primary contact to report a hazard or incident?", "من هي جهة اتصالك الأساسية للإبلاغ عن خطر أو حادث؟", "खतरे या घटना की रिपोर्ट के लिए आपका मुख्य संपर्क कौन है?"],
   [["The RA&A Emergency Management Services (EMS) Coordinator or your supervisor", "منسّق خدمات إدارة الطوارئ (EMS) في RA&A أو مشرفك", "RA&A इमरजेंसी मैनेजमेंट सर्विसेज़ (EMS) कोऑर्डिनेटर या आपका सुपरवाइज़र"],
    ["Social media", "وسائل التواصل الاجتماعي", "सोशल मीडिया"],
    ["Exhibitors nearby", "العارضون القريبون", "पास के प्रदर्शक"],
    ["Nobody, unless someone is hurt", "لا أحد، إلا إذا أُصيب شخص", "कोई नहीं, जब तक कोई घायल न हो"]], 0],
  [["When may you go back into an evacuated area?", "متى يمكنك العودة إلى منطقة تم إخلاؤها؟", "आप खाली कराए गए क्षेत्र में कब वापस जा सकते हैं?"],
   [["When the alarm stops", "عندما يتوقف الإنذار", "जब अलार्म बंद हो जाए"],
    ["When your supervisor feels it is safe", "عندما يشعر مشرفك أن الوضع آمن", "जब सुपरवाइज़र को लगे कि सुरक्षित है"],
    ["Only when re-entry has been officially authorised", "فقط عندما يُسمح بالعودة رسمياً", "केवल जब वापसी की आधिकारिक अनुमति मिल जाए"],
    ["After 15 minutes", "بعد 15 دقيقة", "15 मिनट बाद"]], 2],
  [["You start to feel dizzy and overheated on shift.", "بدأت تشعر بدوار وحرارة زائدة أثناء المناوبة.", "शिफ़्ट के दौरान आपको चक्कर और बहुत गर्मी लगने लगती है।"],
   [["Keep going until your break", "تواصل العمل حتى الاستراحة", "ब्रेक तक काम करते रहें"],
    ["Stop, get into shade, drink water and tell your supervisor", "تتوقف، وتذهب إلى الظل، وتشرب الماء، وتخبر مشرفك", "रुकें, छांव में जाएं, पानी पिएं और सुपरवाइज़र को बताएं"],
    ["Have an energy drink and carry on", "تشرب مشروب طاقة وتواصل", "एनर्जी ड्रिंक पीकर काम जारी रखें"],
    ["Leave site without telling anyone", "تغادر الموقع دون إخبار أحد", "किसी को बताए बिना साइट छोड़ दें"]], 1],
  [["After an alert you see a metal fragment on the ground. What do you do?", "بعد تنبيه، رأيت قطعة معدنية على الأرض. ماذا تفعل؟", "अलर्ट के बाद आपको ज़मीन पर धातु का टुकड़ा दिखता है। आप क्या करेंगे?"],
   [["Don't touch, move or film it. Move away and report it", "لا تلمسها ولا تحركها ولا تصوّرها. ابتعد وأبلغ عنها", "उसे न छुएं, न हिलाएं, न वीडियो बनाएं। दूर हटें और रिपोर्ट करें"],
    ["Pick it up and hand it to security", "التقطها وسلّمها للأمن", "उठाकर सिक्योरिटी को दे दें"],
    ["Take a photo and post it in the group chat", "التقط صورة وانشرها في مجموعة الدردشة", "फ़ोटो लेकर ग्रुप चैट में डालें"],
    ["Kick it out of the walkway", "أبعدها بقدمك عن الممر", "पैर से रास्ते से हटा दें"]], 0],
  [["You are sheltering after a missile or drone alert. When can you leave the shelter?", "أنت في مكان الاحتماء بعد تنبيه صاروخ أو طائرة مسيّرة. متى يمكنك مغادرة الملجأ؟", "मिसाइल या ड्रोन अलर्ट के बाद आप आश्रय में हैं। आप आश्रय कब छोड़ सकते हैं?"],
   [["When the noise stops", "عندما يتوقف الصوت", "जब आवाज़ बंद हो जाए"],
    ["Only when event command or Civil Defence says it is clear", "فقط عندما تعلن قيادة الفعالية أو الدفاع المدني أن الوضع آمن", "केवल जब इवेंट कमांड या सिविल डिफ़ेंस कहे कि खतरा टल गया है"],
    ["After 10 minutes", "بعد 10 دقائق", "10 मिनट बाद"],
    ["When colleagues start leaving", "عندما يبدأ الزملاء بالمغادرة", "जब साथी निकलने लगें"]], 1],
  [["What is the emergency number in the Eastern Province?", "ما هو رقم الطوارئ في المنطقة الشرقية؟", "पूर्वी प्रांत (Eastern Province) में आपातकालीन नंबर क्या है?"],
   [["911", "911", "911"], ["112", "112", "112"], ["10177", "10177", "10177"], ["10111", "10111", "10111"]], 0],
  [["Your emergency check number is 7. Who are your buddies?", "رقم التحقق الخاص بك في الطوارئ هو 7. من هم رفاقك؟", "आपका इमरजेंसी चेक नंबर 7 है। आपके बडी कौन हैं?"],
   [["6 and 8: buddy up and buddy down", "6 و8: الرفيق الأعلى والرفيق الأدنى", "6 और 8: बडी अप और बडी डाउन"],
    ["1 and 2", "1 و2", "1 और 2"],
    ["Only the RA&A Emergency Management Services (EMS) Coordinator", "منسّق خدمات إدارة الطوارئ (EMS) في RA&A فقط", "केवल RA&A इमरजेंसी मैनेजमेंट सर्विसेज़ (EMS) कोऑर्डिनेटर"],
    ["Whoever is working closest to you that day", "أي شخص يعمل بالقرب منك في ذلك اليوم", "उस दिन जो भी आपके सबसे पास काम कर रहा हो"]], 0],
  [["Your number is called at the RA&A roll call. What do you do?", "نودي رقمك في نداء الأسماء لدى RA&A. ماذا تفعل؟", "RA&A रोल कॉल में आपका नंबर पुकारा गया। आप क्या करेंगे?"],
   [["Raise your hand without speaking", "ترفع يدك دون أن تتكلم", "बिना बोले हाथ उठाएं"],
    ["Answer “PRESENT” clearly, then listen for your buddies' numbers", "تجيب «حاضر» بوضوح، ثم تستمع لأرقام رفاقك", "साफ़ आवाज़ में “PRESENT” कहें, फिर अपने बडी के नंबर सुनें"],
    ["Answer, then leave to collect your belongings", "تجيب ثم تغادر لجمع أغراضك", "जवाब दें, फिर अपना सामान लेने चले जाएं"],
    ["Go and find your supervisor first", "تذهب أولاً للبحث عن مشرفك", "पहले जाकर अपने सुपरवाइज़र को ढूंढें"]], 1],
  [["Your buddy's number is called and gets no answer, but you can see them in the lines. What do you do?", "نودي رقم رفيقك ولم يُجب، لكنك تراه في الصفوف. ماذا تفعل؟", "आपके बडी का नंबर पुकारा गया और जवाब नहीं आया, पर वह आपको लाइन में दिख रहा है। आप क्या करेंगे?"],
   [["Say nothing; it is their job to answer", "لا تقول شيئاً؛ الإجابة مسؤوليته", "कुछ न कहें; जवाब देना उसका काम है"],
    ["Answer “PRESENT” for them", "تجيب «حاضر» بدلاً منه", "उसकी जगह “PRESENT” कह दें"],
    ["Raise your hand, point to them and call out their number so the controller can confirm", "ترفع يدك وتشير إليه وتنادي رقمه ليتأكد المراقب", "हाथ उठाएं, उसकी ओर इशारा करें और उसका नंबर बोलें ताकि कंट्रोलर पुष्टि कर सके"],
    ["Walk over and bring them to the controller", "تمشي إليه وتحضره إلى المراقب", "उसके पास जाकर उसे कंट्रोलर के पास ले आएं"]], 2],
  [["A missile or drone alert sounds. How are RA&A people counted?", "انطلق تحذير صاروخ أو طائرة مسيّرة. كيف يُحصى أفراد RA&A؟", "मिसाइल या ड्रोन अलर्ट बजता है। RA&A के लोगों की गिनती कैसे होती है?"],
   [["Everyone goes outside to the RA&A main assembly point for the roll call", "يخرج الجميع إلى نقطة تجمع RA&A الرئيسية لنداء الأسماء", "सब बाहर RA&A मुख्य असेंबली पॉइंट पर रोल कॉल के लिए जाते हैं"],
    ["Nobody goes outdoors; group leaders count their people where they shelter and send the numbers to the controller", "لا يخرج أحد؛ يُحصي قادة المجموعات أفرادهم حيث يحتمون ويرسلون الأرقام إلى المراقب", "कोई बाहर नहीं जाता; ग्रुप लीडर आश्रय की जगह पर अपने लोगों को गिनते हैं और नंबर कंट्रोलर को भेजते हैं"],
    ["Nobody is counted until the next day", "لا يُحصى أحد حتى اليوم التالي", "अगले दिन तक किसी की गिनती नहीं होती"],
    ["Each person phones the EMS Coordinator", "يتصل كل شخص بمنسّق خدمات إدارة الطوارئ", "हर व्यक्ति EMS कोऑर्डिनेटर को फ़ोन करता है"]], 1],
  [["You find your buddy injured outside a hall during a search. What comes first?", "وجدت رفيقك مصاباً خارج إحدى القاعات أثناء البحث. ما الأولوية؟", "खोज के दौरान आपका बडी किसी हॉल के बाहर घायल मिलता है। सबसे पहले क्या?"],
   [["Post a photo of them on WhatsApp", "تنشر صورته على واتساب", "WhatsApp पर उसकी फ़ोटो पोस्ट करें"],
    ["Carry them to the assembly point straight away", "تحمله إلى نقطة التجمع فوراً", "उसे तुरंत उठाकर असेंबली पॉइंट ले जाएं"],
    ["Check it is safe, get medical help (997 or 911), then post FOUND and call the controller with the location", "تتأكد أن المكان آمن، وتطلب المساعدة الطبية (997 أو 911)، ثم تنشر رسالة FOUND وتتصل بالمراقب مع الموقع", "जांचें कि जगह सुरक्षित है, मेडिकल मदद लें (997 या 911), फिर FOUND पोस्ट करें और जगह बताते हुए कंट्रोलर को कॉल करें"],
    ["Leave them and continue searching", "تتركه وتواصل البحث", "उसे छोड़कर खोज जारी रखें"]], 2],
  [["After an evacuation, one of your buddies is not at the assembly point. What do you do?", "بعد الإخلاء، أحد رفاقك ليس في نقطة التجمع. ماذا تفعل؟", "निकासी के बाद आपका एक बडी असेंबली पॉइंट पर नहीं है। आप क्या करेंगे?"],
   [["Go back inside to look for them", "تعود إلى الداخل للبحث عنه", "उसे ढूंढने के लिए अंदर वापस जाएं"],
    ["Wait 30 minutes, then tell someone", "تنتظر 30 دقيقة ثم تخبر أحداً", "30 मिनट इंतज़ार करें, फिर किसी को बताएं"],
    ["Tell the controller when and where you last saw them. Never go back in; search only if the controller pairs you up", "تخبر المراقب متى وأين رأيته آخر مرة. لا تعد إلى الداخل أبداً؛ ولا تبحث إلا إذا شكّلك المراقب في زوج بحث", "कंट्रोलर को बताएं कि आपने उसे आखिरी बार कब और कहाँ देखा। अंदर कभी न जाएं; खोज तभी करें जब कंट्रोलर आपकी जोड़ी बनाए"],
    ["Keep phoning them until they answer", "تواصل الاتصال به حتى يرد", "जब तक वह जवाब न दे, उसे फ़ोन करते रहें"]], 2],
  [["Who runs the buddy system and the RA&A roll call?", "من يدير نظام الرفقة ونداء الأسماء لدى RA&A؟", "बडी सिस्टम और RA&A रोल कॉल कौन चलाता है?"],
   [["The hotel reception", "استقبال الفندق", "होटल रिसेप्शन"],
    ["The RA&A Emergency Management Services (EMS) Coordinator", "منسّق خدمات إدارة الطوارئ (EMS) في RA&A", "RA&A इमरजेंसी मैनेजमेंट सर्विसेज़ (EMS) कोऑर्डिनेटर"],
    ["Aramco security", "أمن أرامكو", "अरामको सिक्योरिटी"],
    ["Each worker decides for themselves", "كل عامل يقرر بنفسه", "हर कर्मचारी खुद तय करता है"]], 1],
  [["What does an L4 – Emergency alert mean?", "ماذا يعني تنبيه L4 – طوارئ؟", "L4 – आपातकाल अलर्ट का क्या मतलब है?"],
   [["Carry on working and watch for updates", "واصل العمل وتابع التحديثات", "काम जारी रखें और अपडेट देखते रहें"],
    ["Follow event command at once; supervisors account for their team; no re-entry until authorised", "اتبع قيادة الفعالية فوراً؛ يتأكد المشرفون من فرقهم؛ لا عودة حتى يُسمح بذلك", "तुरंत इवेंट कमांड का पालन करें; सुपरवाइज़र अपनी टीम की गिनती करें; अनुमति मिलने तक वापस न जाएं"],
    ["Finish your task first, then decide what to do", "أنهِ مهمتك أولاً ثم قرّر ما تفعل", "पहले अपना काम पूरा करें, फिर तय करें कि क्या करना है"],
    ["Go back for your belongings, then leave", "عُد لأخذ أغراضك ثم غادر", "अपना सामान लेने वापस जाएं, फिर निकलें"]], 1],
  [["A colleague asks you to post the site floor plan in a large WhatsApp group. What do you do?", "طلب منك زميل نشر مخطط الموقع في مجموعة واتساب كبيرة. ماذا تفعل؟", "एक साथी आपसे साइट का फ़्लोर प्लान एक बड़े WhatsApp ग्रुप में डालने को कहता है। आप क्या करेंगे?"],
   [["Post it, because it helps everyone find their way", "تنشره لأنه يساعد الجميع على معرفة الطريق", "डाल दें, इससे सबको रास्ता मिलेगा"],
    ["Don't share it. Floor plans and security details are restricted", "لا تشاركه، فالمخططات والتفاصيل الأمنية مقيّدة", "साझा न करें। फ़्लोर प्लान और सुरक्षा विवरण प्रतिबंधित हैं"],
    ["Send a photo of it instead", "ترسل صورة له بدلاً من ذلك", "इसकी बजाय उसकी फ़ोटो भेज दें"],
    ["Post it on social media instead", "تنشره على وسائل التواصل الاجتماعي بدلاً من ذلك", "इसकी बजाय सोशल मीडिया पर डाल दें"]], 1],
  [["There is an attacker and no safe way out. What do you do?", "هناك مهاجم ولا يوجد طريق آمن للخروج. ماذا تفعل؟", "एक हमलावर है और निकलने का कोई सुरक्षित रास्ता नहीं है। आप क्या करेंगे?"],
   [["Run past the attacker to the nearest exit", "اركض متجاوزاً المهاجم إلى أقرب مخرج", "हमलावर के पास से भागकर नज़दीकी निकास तक जाएं"],
    ["Film the attacker on your phone as evidence", "صوّر المهاجم بهاتفك كدليل", "सबूत के लिए फ़ोन से हमलावर का वीडियो बनाएं"],
    ["Shout to your colleagues to warn them", "نادِ زملاءك بصوت عالٍ لتحذيرهم", "साथियों को ज़ोर से आवाज़ देकर चेतावनी दें"],
    ["Lock or block the door, silence your phone, stay out of sight and call 911 when safe", "أغلق الباب أو اسدّه، واجعل هاتفك صامتاً، وابقَ بعيداً عن الأنظار، واتصل بـ 911 عندما يكون ذلك آمناً", "दरवाज़ा बंद करें या रोकें, फ़ोन साइलेंट करें, नज़र से छिपे रहें और सुरक्षित होने पर 911 पर कॉल करें"]], 3],
  [["Your area is evacuated. Where do you go?", "يتم إخلاء منطقتك. إلى أين تذهب؟", "आपके क्षेत्र को खाली कराया जाता है। आप कहां जाएंगे?"],
   [["The car park nearest your vehicle", "أقرب موقف إلى سيارتك", "अपने वाहन के सबसे पास वाली पार्किंग"],
    ["Back to the hotel on the shuttle", "العودة إلى الفندق بالحافلة", "शटल से वापस होटल"],
    ["The assembly point for your work area, shown on your evacuation sheet and induction card, or where the wardens direct you", "نقطة التجمع الخاصة بمنطقة عملك، الظاهرة في خطة الإخلاء وبطاقة التعريف، أو حيث يوجّهك المراقبون", "आपके कार्य क्षेत्र का असेंबली पॉइंट, जो आपकी निकासी शीट और इंडक्शन कार्ड पर दिखाया गया है, या जहाँ वार्डन भेजें"],
    ["Anywhere outside the fence", "أي مكان خارج السور", "बाड़ के बाहर कहीं भी"]], 2],
  [["You are driving on site when an air alert sounds. What do you do?", "تقود مركبة في الموقع عندما يصدر تنبيه جوي. ماذا تفعل؟", "आप साइट पर गाड़ी चला रहे हैं और हवाई अलर्ट बजता है। आप क्या करेंगे?"],
   [["Stay in the vehicle with the windows closed", "ابقَ في المركبة مع إغلاق النوافذ", "खिड़कियां बंद करके वाहन में ही रहें"],
    ["Stop, switch off, keep clear of the emergency road and shelter in the nearest solid hall", "توقف وأطفئ المحرك، وابتعد عن طريق الطوارئ، واحتمِ في أقرب قاعة صلبة", "रुकें, इंजन बंद करें, आपातकालीन सड़क से दूर रहें और सबसे नज़दीकी पक्के हॉल में आश्रय लें"],
    ["Drive off site as fast as you can", "اخرج بالمركبة من الموقع بأسرع ما يمكن", "जितनी जल्दी हो सके गाड़ी लेकर साइट से निकल जाएं"],
    ["Park on the emergency road and wait", "اركن على طريق الطوارئ وانتظر", "आपातकालीन सड़क पर गाड़ी खड़ी करके इंतज़ार करें"]], 1]
];

/* ------------------------------- EVENTS ---------------------------------- */
const RAA_CONTACTS = [
  [["Jaco van Dyk — IMPI RMS, RA&A Emergency Management Services (EMS) Coordinator and roll call controller", "جاكو فان دايك — IMPI RMS، منسّق خدمات إدارة الطوارئ (EMS) في RA&A ومراقب نداء الأسماء", "जाको वैन डाइक — IMPI RMS, RA&A इमरजेंसी मैनेजमेंट सर्विसेज़ (EMS) कोऑर्डिनेटर और रोल कॉल कंट्रोलर"], "+27 82 959 4444", ["Primary contact for emergencies and reporting", "جهة الاتصال الأساسية للطوارئ والإبلاغ", "आपातकाल और रिपोर्टिंग के लिए मुख्य संपर्क"], ["EMS Coordinator — Jaco van Dyk", "منسّق EMS — جاكو فان دايك", "EMS कोऑर्डिनेटर — जाको वैन डाइक"]],
  [["Deputy controllers 1–3 (appointed by RA&A)", "نواب المراقب 1–3 (تعيّنهم RA&A)", "डिप्टी कंट्रोलर 1–3 (RA&A द्वारा नियुक्त)"], "[Names]", "[Mobiles]", ["Deputy controllers", "نواب المراقب", "डिप्टी कंट्रोलर"]],
  [["Aramco Event Security / appointed safety and security provider", "أمن فعاليات أرامكو / مزوّد السلامة والأمن المعيَّن", "Aramco इवेंट सिक्योरिटी / नियुक्त सेफ़्टी और सिक्योरिटी प्रोवाइडर"], "[Name and number to be confirmed]", "", ["Aramco Event Security", "أمن فعاليات أرامكو", "Aramco इवेंट सिक्योरिटी"]],
  [["On-site medical (ambulance / medical post)", "الخدمات الطبية في الموقع (الإسعاف / النقطة الطبية)", "साइट पर मेडिकल (एम्बुलेंस / मेडिकल पोस्ट)"], "[Location and number to be confirmed]", "", ["On-site medical", "الخدمات الطبية في الموقع", "साइट पर मेडिकल"]],
  [["RA&A emergency WhatsApp group", "مجموعة واتساب الطوارئ في RA&A", "RA&A इमरजेंसी WhatsApp ग्रुप"], "[Group name]", ["Roll call list and FOUND messages", "قائمة النداء ورسائل FOUND", "रोल कॉल सूची और FOUND संदेश"], ["RA&A emergency WhatsApp", "واتساب الطوارئ RA&A", "RA&A इमरजेंसी WhatsApp"]],
  [["RA&A Operations Lead", "قائد العمليات في RA&A", "RA&A ऑपरेशंस लीड"], "[Name]", "[Mobile]"],
  [["RA&A Project Director", "مدير المشروع في RA&A", "RA&A प्रोजेक्ट डायरेक्टर"], "[Name]", "[Mobile]"],
  [["RA&A Event Director — Richard Bshara", "مدير الفعالية في RA&A — ريتشارد بشارة", "RA&A इवेंट डायरेक्टर — रिचर्ड बशारा"], "+966 53 205 5035", ""],
  [["RA&A Production Lead & Director — Sabrina Bennai", "مديرة الإنتاج في RA&A — سابرينا بناي", "RA&A प्रोडक्शन लीड और डायरेक्टर — सबरीना बेनाई"], "+971 50 501 6976", ""],
  [["RA&A CEO — Peter Hall", "الرئيس التنفيذي لـ RA&A — بيتر هول", "RA&A CEO — पीटर हॉल"], "+966 55 983 3825", ""],
  [["Aramco Event Control / ECC", "غرفة تحكم أرامكو / مركز التحكم", "Aramco इवेंट कंट्रोल / ECC"], "[Number]", "[Talk group]"],
  [["Saudi unified emergency number", "رقم الطوارئ الموحد في السعودية", "सऊदी एकीकृत आपातकालीन नंबर"], "911", ""],
  [["Saudi Red Crescent (ambulance)", "الهلال الأحمر السعودي (إسعاف)", "सऊदी रेड क्रेसेंट (एम्बुलेंस)"], "997", ""],
  [["Civil Defence (fire and rescue)", "الدفاع المدني (الإطفاء والإنقاذ)", "सिविल डिफ़ेंस (आग और बचाव)"], "998", ""],
  [["Police", "الشرطة", "पुलिस"], "999", ""]
];
const STEVEN = [["Steven Bruce — IMPI RMS (Ithra), Gala Dinner roll call", "ستيفن بروس — IMPI RMS (إثراء)، نداء الأسماء في حفل العشاء", "स्टीवन ब्रूस — IMPI RMS (इथरा), गाला डिनर रोल कॉल"], "[Mobile]", ["Holds the Gala Dinner register", "يحتفظ بسجل حفل العشاء", "गाला डिनर रजिस्टर रखते हैं"], ["Gala roll call — Steven Bruce", "نداء العشاء — ستيفن بروس", "गाला रोल कॉल — स्टीवन ब्रूस"]];

export const DEFAULT_EVENTS = [
  {
    id: "iktva27-forum",
    sort: 1,
    name: ["Forum IKTVA 2027 — Forum & Exhibition", "منتدى اكتفاء 2027 — المنتدى والمعرض", "फ़ोरम IKTVA 2027 — फ़ोरम और प्रदर्शनी"],
    short: "IKTVA27-FORUM",
    venue: ["Dhahran Expo", "معرض الظهران الدولي", "धहरान एक्सपो"],
    city: ["Dammam", "الدمام", "दम्माम"],
    client: "Aramco",
    control: ["Aramco Event Control / Dhahran Expo Venue Incident Command", "غرفة تحكم أرامكو / قيادة الحوادث في معرض الظهران", "Aramco इवेंट कंट्रोल / धहरान एक्सपो वेन्यू इंसिडेंट कमांड"],
    status: "Live",
    dates: "11–14 January 2027",
    periods: [
      [["On-site service", "فترة العمل في الموقع", "साइट पर सेवा अवधि"], "27 Dec 2026 – 20 Jan 2027"],
      [["Set-up", "التجهيز", "सेट-अप"], "From 27 Dec 2026"],
      [["Rehearsals", "البروفات", "रिहर्सल"], "6–10 Jan 2027"],
      [["Event", "الفعالية", "इवेंट"], "11–14 Jan 2027"],
      [["Dismantling", "التفكيك", "डिस्मेंटलिंग"], "15–20 Jan 2027"]
    ],
    workstreams: [
      [["Plenary", "الجلسة العامة", "प्लेनरी"], ["Staging, AV power, cabling, rigging and rehearsals.", "المسرح، كهرباء الصوت والصورة، الكابلات، التعليق والبروفات.", "स्टेज, AV बिजली, केबलिंग, रिगिंग और रिहर्सल।"], ["Approved stage and rigging plans, electrical sign-off, cable management, clear egress. No overhead or electrical work without a venue permit and competent supervision.", "مخططات مسرح وتعليق معتمدة، اعتماد كهربائي، تنظيم الكابلات، مخارج خالية. لا أعمال علوية أو كهربائية بدون تصريح من المكان وإشراف مختص.", "मंज़ूर स्टेज और रिगिंग प्लान, बिजली की मंज़ूरी, केबल प्रबंधन, खाली निकास। वेन्यू परमिट और सक्षम निगरानी के बिना ऊपर या बिजली का काम नहीं।"]],
      [["Exhibition management", "إدارة المعرض", "प्रदर्शनी प्रबंधन"], ["Stands, contractor interfaces and aisles.", "الأجنحة، التنسيق مع المقاولين والممرات.", "स्टैंड, ठेकेदारों के बीच तालमेल और गलियारे।"], ["Track stand approvals and temporary structures, keep aisles clear, control deliveries and housekeeping, report defects. Escalate venue-controlled risks to the organiser lead.", "متابعة اعتماد الأجنحة والإنشاءات المؤقتة، إبقاء الممرات خالية، ضبط التوصيلات والنظافة، الإبلاغ عن العيوب. تصعيد المخاطر الخاضعة للمكان إلى قائد المنظِّم.", "स्टैंड की मंज़ूरी और अस्थायी ढांचों पर नज़र रखें, गलियारे खाली रखें, डिलीवरी और साफ़-सफ़ाई नियंत्रित करें, खराबी की रिपोर्ट करें। वेन्यू के जोखिम आयोजक लीड तक पहुंचाएं।"]],
      [["Registration", "التسجيل", "रजिस्ट्रेशन"], ["Queues, accessibility and data equipment.", "الطوابير، سهولة الوصول ومعدات البيانات.", "कतारें, पहुंच सुविधा और डेटा उपकरण।"], ["Watch queue density, barriers, accessible routes, cables and crowd surge; rotate staff. RA&A staff do not manage public-order incidents — call event security.", "مراقبة كثافة الطوابير والحواجز والممرات الميسّرة والكابلات واندفاع الحشود؛ تبديل الموظفين. موظفو RA&A لا يتعاملون مع حوادث النظام العام — اتصل بأمن الفعالية.", "कतार की भीड़, बैरियर, सुलभ रास्ते, केबल और भीड़ के दबाव पर नज़र रखें; स्टाफ़ बदलते रहें। RA&A स्टाफ़ सार्वजनिक व्यवस्था की घटनाएं नहीं संभालता — इवेंट सिक्योरिटी को बुलाएं।"]],
      [["Features", "الأنشطة التفاعلية", "फ़ीचर्स"], ["Demonstrations and temporary installations.", "العروض والتركيبات المؤقتة.", "प्रदर्शन और अस्थायी इंस्टॉलेशन।"], ["Check each activation for moving equipment, temporary power, noise, lighting and emergency shut-off. Get change approval before any modification.", "فحص كل نشاط من حيث المعدات المتحركة والكهرباء المؤقتة والضوضاء والإضاءة وإيقاف الطوارئ. الحصول على موافقة قبل أي تعديل.", "हर एक्टिवेशन में चलने वाले उपकरण, अस्थायी बिजली, शोर, रोशनी और इमरजेंसी शट-ऑफ़ जांचें। किसी भी बदलाव से पहले मंज़ूरी लें।"]],
      [["All areas", "جميع المناطق", "सभी क्षेत्र"], ["Work that moves between halls and areas, with the hazards of each area you enter.", "عمل يتنقّل بين القاعات والمناطق، مع مخاطر كل منطقة تدخلها.", "हॉल और क्षेत्रों के बीच घूमने वाला काम, हर उस क्षेत्र के खतरों के साथ जहाँ आप जाते हैं।"], ["Follow your supervisor's task briefing and the site rules in this induction. Know the nearest exit and assembly point wherever you are working.", "اتبع إحاطة المهمة من مشرفك وقواعد الموقع في هذا التعريف. اعرف أقرب مخرج ونقطة تجمع أينما كنت تعمل.", "अपने सुपरवाइज़र की टास्क ब्रीफ़िंग और इस इंडक्शन के साइट नियमों का पालन करें। जहाँ भी काम करें, सबसे नज़दीकी निकास और असेंबली पॉइंट जानें।"]]
    ],
    /* area, primary AP, alternate AP, aerial-threat shelter */
    areas: [
      [["H6 Plenary", "H6 القاعة العامة (Plenary)", "H6 प्लेनरी"], "AP-1", "AP-2", ["Stay in the hall interior, away from the glazed lobby.", "ابقَ داخل القاعة بعيداً عن الردهة الزجاجية.", "हॉल के अंदर रहें, कांच वाली लॉबी से दूर।"], ["EP-02", "EP-03"]],
      [["H6 upper mezzanine (VIP seating)", "الميزانين العلوي في H6 (مقاعد كبار الشخصيات)", "H6 अपर मेज़ानाइन (VIP सीटिंग)"], "AP-1", "AP-2", ["Use the fire exit stairs, never the lifts. Shelter inside the hall, away from glazing.", "استخدم درج مخرج الحريق، ولا تستخدم المصاعد أبداً. احتمِ داخل القاعة بعيداً عن الزجاج.", "फ़ायर एग्ज़िट की सीढ़ियाँ इस्तेमाल करें, लिफ़्ट कभी नहीं। हॉल के अंदर, कांच से दूर आश्रय लें।"], ["EP-04"]],
      [["H5 Applied Innovation", "H5 الابتكار التطبيقي", "H5 एप्लाइड इनोवेशन"], "AP-2", "AP-3", ["Hall interior.", "داخل القاعة.", "हॉल के अंदर।"], ["EP-05"]],
      [["Northern Lobby", "الردهة الشمالية", "नॉर्दर्न लॉबी"], "AP-6", "AP-5", ["Glazed area — move into H4 or H6.", "منطقة زجاجية — انتقل إلى H4 أو H6.", "कांच वाला क्षेत्र — H4 या H6 में जाएं।"], ["EP-06"]],
      [["H4 Aramco Hall", "H4 قاعة أرامكو", "H4 Aramco हॉल"], "AP-6", "AP-5", ["Hall interior.", "داخل القاعة.", "हॉल के अंदर।"], ["EP-06"]],
      [["H3 Energy Hub", "H3 مركز الطاقة", "H3 एनर्जी हब"], "AP-9", "AP-4", ["Hall interior.", "داخل القاعة.", "हॉल के अंदर।"], ["EP-07"]],
      [["H2 Material Edge", "H2 ماتيريال إيدج", "H2 मटीरियल एज"], "AP-7", "AP-8", ["Hall interior.", "داخل القاعة.", "हॉल के अंदर।"], ["EP-08"]],
      [["H1 Energy Hub", "H1 مركز الطاقة", "H1 एनर्जी हब"], "AP-9", "AP-8", ["Hall interior.", "داخل القاعة.", "हॉल के अंदर।"], ["EP-09"]],
      [["Industrial Core tent — north half", "خيمة المنطقة الصناعية — النصف الشمالي", "इंडस्ट्रियल कोर टेंट — उत्तरी आधा"], "AP-3", "AP-4", ["The tent is NOT a shelter — go into H5 through the tunnel, or the nearest solid hall.", "الخيمة ليست ملجأ — ادخل إلى H5 عبر النفق، أو أقرب قاعة صلبة.", "टेंट आश्रय नहीं है — सुरंग से H5 में या सबसे नज़दीकी पक्के हॉल में जाएं।"], ["EP-10"]],
      [["Industrial Core tent — south half", "خيمة المنطقة الصناعية — النصف الجنوبي", "इंडस्ट्रियल कोर टेंट — दक्षिणी आधा"], "AP-4", "AP-3", ["The tent is NOT a shelter — go into H3 through the tunnel, or the nearest solid hall.", "الخيمة ليست ملجأ — ادخل إلى H3 عبر النفق، أو أقرب قاعة صلبة.", "टेंट आश्रय नहीं है — सुरंग से H3 में या सबसे नज़दीकी पक्के हॉल में जाएं।"], ["EP-10"]],
      [["Outdoor F&B and VIP parking", "منطقة الأطعمة والمشروبات الخارجية ومواقف كبار الشخصيات", "आउटडोर F&B और VIP पार्किंग"], "AP-5", "—", ["Move into H4 or H6 through the west lobby.", "ادخل إلى H4 أو H6 عبر الردهة الغربية.", "वेस्ट लॉबी से H4 या H6 में जाएं।"], ["EP-01"]],
      [["West plaza, mosque and southern entrance (west)", "الساحة الغربية والمسجد والمدخل الجنوبي (الغربي)", "वेस्ट प्लाज़ा, मस्जिद और दक्षिणी प्रवेश (पश्चिम)"], "AP-8", "—", ["Move into H2 or H4.", "انتقل إلى H2 أو H4.", "H2 या H4 में जाएं।"], ["EP-01"]],
      [["Emerald Hall", "قاعة الزمرد", "एमराल्ड हॉल"], "AP-9", "AP-4", ["Stay inside, away from glazing, and follow the wardens.", "ابقَ في الداخل بعيداً عن الزجاج واتبع المراقبين.", "अंदर रहें, कांच से दूर, और वार्डन के निर्देश मानें।"], ["EP-11"]],
      [["Warehouses, workshop and workers accommodation", "المستودعات والورشة وسكن العمال", "गोदाम, वर्कशॉप और कर्मचारी आवास"], "AP-4", "—", ["Lightweight structures — move into the nearest solid building (to be confirmed).", "منشآت خفيفة — انتقل إلى أقرب مبنى صلب (سيتم التأكيد).", "हल्के ढांचे — सबसे नज़दीकी पक्की इमारत में जाएं (पुष्टि होनी है)।"], ["EP-01"]],
      [["Tech compound (authorised only)", "المجمع الفني (للمصرّح لهم فقط)", "टेक कंपाउंड (केवल अधिकृत)"], "AP-4", "—", ["Leave the compound; shelter in the nearest solid hall.", "غادر المجمع؛ احتمِ في أقرب قاعة صلبة.", "कंपाउंड छोड़ें; सबसे नज़दीकी पक्के हॉल में आश्रय लें।"], ["EP-01"]],
      [["All areas (Halls 1–6, Tent and VIP Lobby)", "جميع المناطق (القاعات 1–6 والخيمة وردهة كبار الشخصيات)", "सभी क्षेत्र (हॉल 1–6, टेंट और VIP लॉबी)"], ["The assembly point for the area you are in (AP-1 to AP-9)", "نقطة التجمع الخاصة بالمنطقة التي تكون فيها (AP-1 إلى AP-9)", "जिस क्षेत्र में आप हैं, उसका असेंबली पॉइंट (AP-1 से AP-9)"], ["As the wardens direct", "حسب توجيه المراقبين", "वार्डन के निर्देश के अनुसार"], ["Shelter in the nearest solid hall (H1–H6), away from glazing. The tent is not a shelter.", "احتمِ في أقرب قاعة صلبة (H1–H6) بعيداً عن الزجاج. الخيمة ليست ملجأ.", "सबसे नज़दीकी पक्के हॉल (H1–H6) में, कांच से दूर आश्रय लें। टेंट आश्रय नहीं है।"], ["EP-01"]]
    ],
    assembly: [
      ["AP-1", ["North parking, by the roundabout", "المواقف الشمالية، بجانب الدوّار", "उत्तरी पार्किंग, गोलचक्कर के पास"], ["H6 Plenary and upper mezzanine", "H6 القاعة العامة والميزانين العلوي", "H6 प्लेनरी और अपर मेज़ानाइन"], ["Proposed — awaiting approval", "مقترحة — بانتظار الاعتماد", "प्रस्तावित — मंज़ूरी बाकी"]],
      ["AP-2", ["North, beyond the driveway", "الشمال، بعد الممر", "उत्तर, ड्राइववे के आगे"], ["H5 Applied Innovation", "H5 الابتكار التطبيقي", "H5 एप्लाइड इनोवेशन"], ["Proposed — awaiting approval", "مقترحة — بانتظار الاعتماد", "प्रस्तावित — मंज़ूरी बाकी"]],
      ["AP-3", ["North-east, beyond the tech compound", "الشمال الشرقي، بعد المجمع الفني", "उत्तर-पूर्व, टेक कंपाउंड के आगे"], ["Tent (north half)", "الخيمة (النصف الشمالي)", "टेंट (उत्तरी आधा)"], ["Proposed — awaiting approval", "مقترحة — بانتظار الاعتماد", "प्रस्तावित — मंज़ूरी बाकी"]],
      ["AP-4", ["East, beyond the warehouses", "الشرق، بعد المستودعات", "पूर्व, गोदामों के आगे"], ["Tent (south half); warehouses, workshop, workers accommodation; tech compound", "الخيمة (النصف الجنوبي)؛ المستودعات والورشة وسكن العمال؛ المجمع الفني", "टेंट (दक्षिणी आधा); गोदाम, वर्कशॉप, कर्मचारी आवास; टेक कंपाउंड"], ["Proposed — awaiting approval", "مقترحة — بانتظار الاعتماد", "प्रस्तावित — मंज़ूरी बाकी"]],
      ["AP-5", ["West, existing parking #4 / VIP parking", "الغرب، موقف السيارات الحالي رقم 4 / مواقف كبار الشخصيات", "पश्चिम, मौजूदा पार्किंग #4 / VIP पार्किंग"], ["Outdoor F&B; VIP parking", "منطقة الأطعمة والمشروبات الخارجية؛ مواقف كبار الشخصيات", "आउटडोर F&B; VIP पार्किंग"], ["Proposed — awaiting approval", "مقترحة — بانتظار الاعتماد", "प्रस्तावित — मंज़ूरी बाकी"]],
      ["AP-6", ["West parking", "المواقف الغربية", "पश्चिमी पार्किंग"], ["H4 Aramco Hall; Northern Lobby", "H4 قاعة أرامكو؛ الردهة الشمالية", "H4 Aramco हॉल; नॉर्दर्न लॉबी"], ["Proposed — awaiting approval", "مقترحة — بانتظار الاعتماد", "प्रस्तावित — मंज़ूरी बाकी"]],
      ["AP-7", ["West parking #3", "المواقف الغربية رقم 3", "पश्चिमी पार्किंग #3"], ["H2 Material Edge", "H2 ماتيريال إيدج", "H2 मटीरियल एज"], ["Proposed — awaiting approval", "مقترحة — بانتظار الاعتماد", "प्रस्तावित — मंज़ूरी बाकी"]],
      ["AP-8", ["South-west parking #2", "المواقف الجنوبية الغربية رقم 2", "दक्षिण-पश्चिमी पार्किंग #2"], ["West plaza, mosque, southern entrance (west)", "الساحة الغربية والمسجد والمدخل الجنوبي (الغربي)", "वेस्ट प्लाज़ा, मस्जिद, दक्षिणी प्रवेश (पश्चिम)"], ["Proposed — awaiting approval", "مقترحة — بانتظار الاعتماد", "प्रस्तावित — मंज़ूरी बाकी"]],
      ["AP-9", ["South-east parking #1", "المواقف الجنوبية الشرقية رقم 1", "दक्षिण-पूर्वी पार्किंग #1"], ["H1 and H3 Energy Hub; Emerald Hall", "H1 وH3 مركز الطاقة؛ قاعة الزمرد", "H1 और H3 एनर्जी हब; एमराल्ड हॉल"], ["Proposed — awaiting approval", "مقترحة — بانتظار الاعتماد", "प्रस्तावित — मंज़ूरी बाकी"]],
      ["Reserve", ["Far north parking", "أقصى المواقف الشمالية", "सबसे उत्तरी पार्किंग"], ["Large cordons only", "للطوق الأمني الكبير فقط", "केवल बड़े घेराबंदी की स्थिति में"], ["Only if event command directs", "فقط بتوجيه من قيادة الفعالية", "केवल इवेंट कमांड के निर्देश पर"]]
    ],
    mainAP: ["RA&A main assembly point: location to be confirmed by the EMS Coordinator. It will be sent on the RA&A WhatsApp groups and added to your card.", "نقطة تجمع RA&A الرئيسية: يؤكد منسّق خدمات إدارة الطوارئ موقعها، وستُرسل في مجموعات واتساب RA&A وتُضاف إلى بطاقتك.", "RA&A मुख्य असेंबली पॉइंट: जगह की पुष्टि EMS कोऑर्डिनेटर करेंगे। इसे RA&A WhatsApp ग्रुप में भेजा जाएगा और आपके कार्ड पर जोड़ा जाएगा।"],
    rollcall: ["Jaco van Dyk, the RA&A EMS Coordinator, runs the roll call, or the next deputy controller in line.", "يدير جاكو فان دايك، منسّق خدمات إدارة الطوارئ في RA&A، نداء الأسماء، أو نائب المراقب التالي في الترتيب.", "रोल कॉल RA&A EMS कोऑर्डिनेटर जाको वैन डाइक चलाते हैं, या क्रम में अगला डिप्टी कंट्रोलर।"],
    apNote: ["Assembly points AP-1 to AP-9 (IMPI RMS, 28 December 2026) are proposed and awaiting approval by Aramco, the venue and Saudi Civil Defence. Your hall's evacuation sheet shows your primary assembly point (solid arrow) and your alternate (dashed arrow); go to the alternate only if directed. Where no alternate is shown, follow the wardens. Wardens take the headcount at the assembly point by RA&A number. Keep assembly points free of vehicles and stored materials. Until signs are put up, wardens in high-visibility vests with flags mark the assembly points. On an aerial (missile or drone) warning, nobody goes to an assembly point: shelter inside the solid halls (H1–H6), away from glazing.",
      "نقاط التجمع من AP-1 إلى AP-9 (IMPI RMS، 28 ديسمبر 2026) مقترحة وبانتظار اعتماد أرامكو والمكان والدفاع المدني السعودي. تُظهر خطة الإخلاء الخاصة بقاعتك نقطة تجمعك الرئيسية (سهم متصل) ونقطتك البديلة (سهم متقطع)؛ لا تذهب إلى البديلة إلا بتوجيه. إذا لم تُذكر نقطة بديلة فاتبع المراقبين. يُجري المراقبون إحصاء الأفراد في نقطة التجمع حسب رقم RA&A. أبقِ نقاط التجمع خالية من المركبات والمواد المخزنة. إلى أن تُركَّب اللافتات، يحدد المراقبون الذين يرتدون سترات عاكسة ويحملون أعلاماً مواقع نقاط التجمع. عند صدور تحذير جوي (صاروخ أو طائرة مسيّرة) لا يذهب أحد إلى نقطة التجمع: احتمِ داخل القاعات الصلبة (H1–H6) بعيداً عن الزجاج.",
      "असेंबली पॉइंट AP-1 से AP-9 (IMPI RMS, 28 दिसंबर 2026) प्रस्तावित हैं और Aramco, वेन्यू और सऊदी सिविल डिफ़ेंस की मंज़ूरी बाकी है। आपके हॉल की निकासी शीट पर आपका मुख्य असेंबली पॉइंट (ठोस तीर) और वैकल्पिक पॉइंट (डैश वाला तीर) दिखाया गया है; वैकल्पिक पॉइंट पर तभी जाएं जब कहा जाए। जहाँ वैकल्पिक पॉइंट नहीं दिखाया गया है, वहाँ वार्डन के निर्देश मानें। वार्डन असेंबली पॉइंट पर RA&A नंबर से गिनती करते हैं। असेंबली पॉइंट पर वाहन और सामान न रखें। साइन लगने तक, झंडे लिए हाई-विज़िबिलिटी जैकेट पहने वार्डन असेंबली पॉइंट की पहचान कराते हैं। हवाई (मिसाइल या ड्रोन) चेतावनी पर कोई भी असेंबली पॉइंट पर नहीं जाता: पक्के हॉल (H1–H6) के अंदर, कांच से दूर आश्रय लें।"],
    hazards: [
      ["The Industrial Core is a tent. It is NOT a shelter from aerial threats. Its four east exits open into the tech compound — do not use them.", "المنطقة الصناعية خيمة وليست ملجأً من التهديدات الجوية. مخارجها الشرقية الأربعة تفتح على المجمع الفني — لا تستخدمها.", "इंडस्ट्रियल कोर एक टेंट है। यह हवाई खतरों से आश्रय नहीं है। इसके चार पूर्वी निकास टेक कंपाउंड में खुलते हैं — उनका उपयोग न करें।"],
      ["Tech compound: generators and three 9,000 L fuel tanks east of the tent. Fire and explosion hazard — never assemble in it or walk through it.", "المجمع الفني: مولدات وثلاثة خزانات وقود سعة 9,000 لتر شرق الخيمة. خطر حريق وانفجار — لا تتجمع فيه ولا تمر عبره أبداً.", "टेक कंपाउंड: टेंट के पूर्व में जनरेटर और 9,000 लीटर के तीन ईंधन टैंक। आग और विस्फोट का खतरा — वहाँ कभी इकट्ठा न हों और न उससे गुज़रें।"],
      ["The technical / emergency road between the halls and the tent is also an escape route. Keep it clear and follow marshals — vehicles are stopped during an evacuation.", "الطريق الفني / طريق الطوارئ بين القاعات والخيمة هو أيضاً طريق إخلاء. أبقِه خالياً واتبع المنظّمين — تتوقف المركبات أثناء الإخلاء.", "हॉल और टेंट के बीच की तकनीकी / आपातकालीन सड़क निकासी का रास्ता भी है। इसे खाली रखें और मार्शलों के निर्देश मानें — निकासी के दौरान वाहन रोके जाते हैं।"],
      ["H6 Plenary holds the biggest crowd. Keep stage ramps, steps, aisles and exits clear — never park equipment or boxes in them.", "القاعة H6 تضم أكبر حشد. أبقِ منحدرات المسرح والدرج والممرات والمخارج خالية — لا تضع معدات أو صناديق فيها أبداً.", "H6 प्लेनरी में सबसे ज़्यादा भीड़ होती है। स्टेज रैंप, सीढ़ियां, गलियारे और निकास खाली रखें — वहाँ कभी उपकरण या डिब्बे न रखें।"],
      ["Branding, arches, LED screens and pylons must not block exits or exit signs.", "يجب ألا تحجب اللوحات الإعلانية والأقواس وشاشات LED والأعمدة المخارج أو لوحاتها.", "ब्रांडिंग, आर्च, LED स्क्रीन और पायलन निकास या निकास के साइन को न रोकें।"],
      ["Avoid the Northern Lobby, west lobbies and glass branding during an aerial threat.", "تجنّب الردهة الشمالية والردهات الغربية والواجهات الزجاجية أثناء التهديد الجوي.", "हवाई खतरे के दौरान नॉर्दर्न लॉबी, वेस्ट लॉबी और कांच की ब्रांडिंग से दूर रहें।"],
      ["Workers accommodation, warehouses and the workshop are part of the headcount — especially during overnight build and dismantling.", "سكن العمال والمستودعات والورشة مشمولة في إحصاء الأفراد — خصوصاً أثناء التجهيز والتفكيك الليلي.", "कर्मचारी आवास, गोदाम और वर्कशॉप भी गिनती में शामिल हैं — खासकर रात के सेट-अप और डिस्मेंटलिंग के दौरान।"],
      ["Deliveries use the gate and route set for each hall group and unload only in the drop-off areas — never on an assembly point or evacuation route.", "تستخدم التوصيلات البوابة والمسار المحددين لكل مجموعة قاعات، ويتم التفريغ في مناطق الإنزال فقط — وليس أبداً في نقطة تجمع أو طريق إخلاء.", "डिलीवरी हर हॉल समूह के लिए तय गेट और रास्ते से हो, और अनलोडिंग केवल ड्रॉप-ऑफ़ क्षेत्रों में — कभी भी असेंबली पॉइंट या निकासी मार्ग पर नहीं।"]
    ],
    shelterNote: ["Solid halls H1–H6 are the internal shelter areas for aerial threats (exact protected zones to be confirmed by the venue).", "القاعات الصلبة H1–H6 هي مناطق الاحتماء الداخلية من التهديدات الجوية (المناطق المحمية الدقيقة سيؤكدها المكان).", "पक्के हॉल H1–H6 हवाई खतरों के लिए अंदरूनी आश्रय क्षेत्र हैं (सटीक सुरक्षित ज़ोन की पुष्टि वेन्यू करेगा)।"],
    planPdf: "docs/IKTVA27-Dhahran-Expo-Evacuation-Plans.pdf",
    maps: [],
    sheets: [
      ["EP-01", "img/plans/dx-ep01-site", ["Site plan and assembly points", "مخطط الموقع ونقاط التجمع", "साइट प्लान और असेंबली पॉइंट"]],
      ["EP-02", "img/plans/dx-ep02-h6-day1", ["Hall 6 Plenary — day 1", "القاعة 6 — القاعة الرئيسية — اليوم الأول", "हॉल 6 प्लेनरी — दिन 1"]],
      ["EP-03", "img/plans/dx-ep03-h6-days2-4", ["Hall 6 Plenary — days 2 to 4", "القاعة 6 — القاعة الرئيسية — الأيام 2 إلى 4", "हॉल 6 प्लेनरी — दिन 2 से 4"]],
      ["EP-04", "img/plans/dx-ep04-mezzanine", ["Hall 6 upper mezzanine", "الميزانين العلوي في القاعة 6", "हॉल 6 अपर मेज़ानाइन"]],
      ["EP-05", "img/plans/dx-ep05-h5", ["Hall 5 — Applied Innovation", "القاعة 5 — الابتكار التطبيقي", "हॉल 5 — एप्लाइड इनोवेशन"]],
      ["EP-06", "img/plans/dx-ep06-h4", ["Hall 4 — Aramco Hall and Northern Lobby", "القاعة 4 — قاعة أرامكو والردهة الشمالية", "हॉल 4 — Aramco हॉल और नॉर्दर्न लॉबी"]],
      ["EP-07", "img/plans/dx-ep07-h3", ["Hall 3 — Energy Hub", "القاعة 3 — مركز الطاقة", "हॉल 3 — एनर्जी हब"]],
      ["EP-08", "img/plans/dx-ep08-h2", ["Hall 2 — Material Edge", "القاعة 2 — ماتيريال إيدج", "हॉल 2 — मटीरियल एज"]],
      ["EP-09", "img/plans/dx-ep09-h1", ["Hall 1 — Energy Hub", "القاعة 1 — مركز الطاقة", "हॉल 1 — एनर्जी हब"]],
      ["EP-10", "img/plans/dx-ep10-tent", ["Tent — Industrial Core", "الخيمة — المنطقة الصناعية", "टेंट — इंडस्ट्रियल कोर"]],
      ["EP-11", "img/plans/dx-ep11-emerald", ["Emerald Hall", "قاعة الزمرد", "एमराल्ड हॉल"]]
    ],
    mapNote: ["Emergency evacuation plans EP-01 to EP-11 by Black Cube Engineering Consulting (December 2026), with assembly points AP-1 to AP-9 added by IMPI RMS on 28 December 2026 — for approval by Aramco, the venue and Saudi Civil Defence. Green dashed lines are the escape routes. Tap a sheet to open it full size and zoom in.", "خطط الإخلاء في حالات الطوارئ من EP-01 إلى EP-11 من إعداد شركة بلاك كيوب للاستشارات الهندسية (ديسمبر 2026)، مع نقاط التجمع من AP-1 إلى AP-9 التي أضافتها IMPI RMS في 28 ديسمبر 2026 — بانتظار اعتماد أرامكو والمكان والدفاع المدني السعودي. الخطوط الخضراء المتقطعة هي مسارات الهروب. اضغط على أي لوحة لفتحها بالحجم الكامل وتكبيرها.", "आपातकालीन निकासी योजनाएं EP-01 से EP-11, Black Cube Engineering Consulting द्वारा (दिसंबर 2026), असेंबली पॉइंट AP-1 से AP-9 के साथ जो IMPI RMS ने 28 दिसंबर 2026 को जोड़े — Aramco, वेन्यू और सऊदी सिविल डिफ़ेंस की मंज़ूरी बाकी। हरी डैश वाली लाइनें बचाव के रास्ते हैं। किसी शीट को पूरे आकार में खोलने और ज़ूम करने के लिए उस पर टैप करें।"],
    contacts: [...RAA_CONTACTS,
      [["Dhahran Expo Venue Operations", "عمليات معرض الظهران", "धहरान एक्सपो वेन्यू ऑपरेशंस"], "[Name / number]", ""],
      [["IMPI Disaster Management — Jaco van Dyk", "IMPI إدارة الكوارث — جاكو فان دايك", "IMPI आपदा प्रबंधन — जाको वैन डाइक"], "+27 82 959 4444", ["Emergency response coordination only", "تنسيق الاستجابة للطوارئ فقط", "केवल आपातकालीन प्रतिक्रिया समन्वय"]]
    ],
    quizExtra: [
      [["You work in the Industrial Core tent and an aerial (missile / drone) warning is given. Where do you go?", "تعمل في خيمة المنطقة الصناعية وصدر تحذير جوي (صاروخ / طائرة مسيّرة). إلى أين تذهب؟", "आप इंडस्ट्रियल कोर टेंट में काम करते हैं और हवाई (मिसाइल / ड्रोन) चेतावनी दी जाती है। आप कहाँ जाएंगे?"],
       [["Stay in the tent — it is covered", "البقاء في الخيمة — فهي مغطاة", "टेंट में ही रहें — वह ढका हुआ है"],
        ["Into H3 or H5 through the tunnels, or the nearest solid hall", "إلى H3 أو H5 عبر الأنفاق، أو أقرب قاعة صلبة", "सुरंगों से H3 या H5 में, या सबसे नज़दीकी पक्के हॉल में"],
        ["Out through the east exits into the tech compound", "عبر المخارج الشرقية إلى المجمع الفني", "पूर्वी निकास से टेक कंपाउंड में"],
        ["To the car park", "إلى موقف السيارات", "कार पार्क में"]], 1],
      [["Which area must you never assemble in or walk through during an emergency?", "أي منطقة يجب ألا تتجمع فيها أو تمر عبرها أبداً أثناء الطوارئ؟", "आपातकाल में किस क्षेत्र में आपको कभी इकट्ठा नहीं होना चाहिए या उससे नहीं गुज़रना चाहिए?"],
       [["The tech compound with the generators and fuel tanks", "المجمع الفني الذي يضم المولدات وخزانات الوقود", "जनरेटर और ईंधन टैंक वाला टेक कंपाउंड"],
        ["Parking Area #4", "موقف السيارات رقم 4", "पार्किंग एरिया #4"],
        ["North parking near the roundabout", "المواقف الشمالية قرب الدوّار", "गोलचक्कर के पास उत्तरी पार्किंग"],
        ["The west plaza", "الساحة الغربية", "वेस्ट प्लाज़ा"]], 0]
    ]
  },
  {
    id: "iktva27-gala",
    sort: 2,
    name: ["Gala Dinner IKTVA 2027", "حفل عشاء اكتفاء 2027", "गाला डिनर IKTVA 2027"],
    short: "IKTVA27-GALA",
    venue: ["Ithra (King Abdulaziz Center for World Culture)", "إثراء (مركز الملك عبدالعزيز الثقافي العالمي)", "इथरा (किंग अब्दुलअज़ीज़ सेंटर फ़ॉर वर्ल्ड कल्चर)"],
    city: ["Dhahran", "الظهران", "धहरान"],
    client: "Aramco",
    control: ["Ithra venue operator and Aramco event command", "مشغّل مكان إثراء وقيادة فعالية أرامكو", "इथरा वेन्यू ऑपरेटर और Aramco इवेंट कमांड"],
    status: "Live",
    dates: "10 January 2027",
    periods: [
      [["On-site service", "فترة العمل في الموقع", "साइट पर सेवा अवधि"], "2 Jan 2027 (from 18:00) – 10 Jan 2027"],
      [["Set-up", "التجهيز", "सेट-अप"], "3–8 Jan 2027"],
      [["Rehearsal", "البروفة", "रिहर्सल"], "9 Jan 2027"],
      [["Event and dismantling", "الفعالية والتفكيك", "इवेंट और डिस्मेंटलिंग"], "10 Jan 2027"]
    ],
    workstreams: [
      [["Gala dinner", "حفل العشاء", "गाला डिनर"], ["Catering interfaces, fire loads, crowd flow and late-night fatigue.", "التنسيق مع التموين، الأحمال الحرارية، تدفق الحشود والإرهاق الليلي.", "केटरिंग तालमेल, आग का भार, भीड़ का प्रवाह और देर रात की थकान।"], ["Catering RAMS, kitchen and hot surfaces, electrical and fire precautions, loading routes, late shifts, crowd flow and exits agreed with Ithra and the organiser.", "تقييم مخاطر التموين، المطبخ والأسطح الساخنة، احتياطات الكهرباء والحريق، طرق التحميل، المناوبات المتأخرة، تدفق الحشود والمخارج بالاتفاق مع إثراء والمنظِّم.", "केटरिंग RAMS, किचन और गर्म सतहें, बिजली और आग से बचाव, लोडिंग रास्ते, देर की शिफ़्ट, भीड़ का प्रवाह और निकास — इथरा और आयोजक के साथ तय।"]],
      [["Staging and AV", "المسرح والصوت والصورة", "स्टेज और AV"], ["Stage, rigging, AV power and cabling.", "المسرح، التعليق، كهرباء الصوت والصورة والكابلات.", "स्टेज, रिगिंग, AV बिजली और केबलिंग।"], ["Approved rigging plan, electrical sign-off, taped and covered cables, clear exits. No overhead work without an Ithra permit.", "مخطط تعليق معتمد، اعتماد كهربائي، كابلات مثبتة ومغطاة، مخارج خالية. لا أعمال علوية بدون تصريح من إثراء.", "मंज़ूर रिगिंग प्लान, बिजली की मंज़ूरी, टेप और ढके केबल, खाली निकास। इथरा परमिट के बिना ऊपर का काम नहीं।"]],
      [["All areas", "جميع المناطق", "सभी क्षेत्र"], ["Work that moves between halls and areas, with the hazards of each area you enter.", "عمل يتنقّل بين القاعات والمناطق، مع مخاطر كل منطقة تدخلها.", "हॉल और क्षेत्रों के बीच घूमने वाला काम, हर उस क्षेत्र के खतरों के साथ जहाँ आप जाते हैं।"], ["Follow your supervisor's task briefing and the site rules in this induction. Know the nearest exit and assembly point wherever you are working.", "اتبع إحاطة المهمة من مشرفك وقواعد الموقع في هذا التعريف. اعرف أقرب مخرج ونقطة تجمع أينما كنت تعمل.", "अपने सुपरवाइज़र की टास्क ब्रीफ़िंग और इस इंडक्शन के साइट नियमों का पालन करें। जहाँ भी काम करें, सबसे नज़दीकी निकास और असेंबली पॉइंट जानें।"]]
    ],
    areas: [],
    assembly: [
      ["Plaza", ["The Plaza — relocation area inside Ithra (cold zone)", "الساحة (Plaza) — منطقة الانتقال داخل إثراء (المنطقة الباردة)", "प्लाज़ा — इथरा के अंदर रिलोकेशन क्षेत्र (कोल्ड ज़ोन)"], ["Zoned fire evacuation of the Great Hall and its back-of-house", "الإخلاء الجزئي عند الحريق في القاعة الكبرى ومناطقها الخلفية", "ग्रेट हॉल और उसके बैक-ऑफ़-हाउस की ज़ोन वाली आग निकासी"], ["Draft for approval", "مسودة للاعتماد", "मंज़ूरी के लिए ड्राफ़्ट"]],
      ["AP", ["Ithra external assembly point — location to be confirmed by Ithra venue operations", "نقطة التجمع الخارجية في إثراء — يؤكد موقعها فريق عمليات إثراء", "इथरा का बाहरी असेंबली पॉइंट — जगह की पुष्टि इथरा वेन्यू ऑपरेशंस करेगा"], ["Full evacuation of Ithra", "الإخلاء الكامل لإثراء", "इथरा की पूरी निकासी"], ["To be confirmed by Ithra", "بانتظار تأكيد إثراء", "इथरा की पुष्टि बाकी"]]
    ],
    mainAP: ["RA&A roll call: at the place Ithra directs. Follow the Ithra Floor Directors and Safety Stewards.", "نداء أسماء RA&A: في المكان الذي تحدده إثراء. اتبع مديري الطوابق ومشرفي السلامة في إثراء.", "RA&A रोल कॉल: उस जगह जहाँ इथरा बताए। इथरा के फ़्लोर डायरेक्टर्स और सेफ़्टी स्टीवर्ड्स के निर्देश मानें।"],
    rollcall: ["Steven Bruce (IMPI RMS, Ithra) holds the Gala Dinner register and runs the RA&A roll call with the Ithra Floor Directors.", "يحتفظ ستيفن بروس (IMPI RMS، إثراء) بسجل حفل العشاء ويدير نداء أسماء RA&A مع مديري الطوابق في إثراء.", "स्टीवन ब्रूस (IMPI RMS, इथरा) गाला डिनर रजिस्टर रखते हैं और इथरा फ़्लोर डायरेक्टर्स के साथ RA&A रोल कॉल चलाते हैं।"],
    apNote: ["Fire in or near the Great Hall: the PAVA evacuation message clears the hot (red) zone. Leave by the nearest marked exit and relocate to the Plaza, guided by the Floor Directors. If the fire alarm sounds throughout the building, or on instruction, it is a full evacuation: go to the Ithra external assembly point. Floor Directors and Safety Stewards count the guests; RA&A personnel and contractors report to their supervisor by RA&A number and work buddy. Do not confuse the Plaza (fire relocation area) with LD1 (aerial shelter).", "حريق في القاعة الكبرى أو بالقرب منها: تُخلي رسالة الإخلاء الصوتية (PAVA) المنطقة الساخنة (الحمراء). غادر من أقرب مخرج معلَّم وانتقل إلى الساحة (Plaza) بتوجيه من مديري الطوابق. إذا انطلق إنذار الحريق في المبنى كله، أو صدرت تعليمات بذلك، فهو إخلاء كامل: توجّه إلى نقطة التجمع الخارجية في إثراء. يُحصي مديرو الطوابق ومشرفو السلامة الضيوف؛ ويُبلغ موظفو RA&A ومقاولوها مشرفيهم برقم RA&A ورفيق العمل. لا تخلط بين الساحة (منطقة الانتقال عند الحريق) وLD1 (ملجأ التهديد الجوي).", "ग्रेट हॉल में या उसके पास आग: PAVA निकासी संदेश हॉट (लाल) ज़ोन खाली कराता है। सबसे नज़दीकी चिह्नित निकास से बाहर निकलें और फ़्लोर डायरेक्टर्स के मार्गदर्शन में प्लाज़ा जाएं। अगर पूरी इमारत में फ़ायर अलार्म बजे, या निर्देश मिले, तो यह पूरी निकासी है: इथरा के बाहरी असेंबली पॉइंट पर जाएं। फ़्लोर डायरेक्टर्स और सेफ़्टी स्टीवर्ड्स मेहमानों की गिनती करते हैं; RA&A कर्मचारी और ठेकेदार अपने सुपरवाइज़र को RA&A नंबर और वर्क बडी के साथ रिपोर्ट करते हैं। प्लाज़ा (आग में रिलोकेशन क्षेत्र) और LD1 (हवाई खतरे का आश्रय) को एक न समझें।"],
    routes: [
      ["Exits 1–5: to the Plaza (zoned evacuation) or to the Ithra assembly point (full evacuation).", "المخارج 1–5: إلى الساحة (إخلاء جزئي) أو إلى نقطة تجمع إثراء (إخلاء كامل).", "निकास 1–5: प्लाज़ा (ज़ोन वाली निकासी) या इथरा असेंबली पॉइंट (पूरी निकासी) की ओर।"],
      ["Exits 6–7: the main doors, to the Ithra assembly point.", "المخرجان 6–7: الأبواب الرئيسية، إلى نقطة تجمع إثراء.", "निकास 6–7: मुख्य दरवाज़े, इथरा असेंबली पॉइंट की ओर।"],
      ["Exit 8: the loading dock — only if the Floor Directors tell you to use it.", "المخرج 8: رصيف التحميل — فقط إذا طلب منك مديرو الطوابق استخدامه.", "निकास 8: लोडिंग डॉक — केवल तब जब फ़्लोर डायरेक्टर्स कहें।"],
      ["Leave by the nearest marked exit. Do not use lifts.", "غادر من أقرب مخرج معلَّم. لا تستخدم المصاعد.", "सबसे नज़दीकी चिह्नित निकास से बाहर निकलें। लिफ़्ट का उपयोग न करें।"],
      ["Keep all eight exit doors, the central aisle (7.85 m) and the west route (4.39 m) clear of tables, cases, staging and cables at all times.", "أبقِ أبواب المخارج الثمانية والممر الأوسط (7.85 م) والمسار الغربي (4.39 م) خالية من الطاولات والصناديق والمسارح والكابلات في جميع الأوقات.", "आठों निकास दरवाज़े, बीच का गलियारा (7.85 मी) और पश्चिमी रास्ता (4.39 मी) हर समय मेज़ों, बक्सों, स्टेजिंग और केबलों से खाली रखें।"]
    ],
    shelters: [
      [["Great Hall", "القاعة الكبرى", "ग्रेट हॉल"], 1],
      [["LD1", "LD1", "LD1"], 1],
      [["Cinema (Tunnel 500)", "السينما (النفق 500)", "सिनेमा (टनल 500)"], 2],
      [["LD2", "LD2", "LD2"], 2],
      [["Entrance", "المدخل", "प्रवेश द्वार"], 2]
    ],
    hazards: [
      ["Ithra is a separate venue with its own operator, alarm signals, exits, assembly points and emergency procedures. Follow Ithra venue staff and Aramco event command.", "إثراء مكان مستقل له مشغّله وإشارات إنذاره ومخارجه ونقاط تجمعه وإجراءات طوارئه الخاصة. اتبع موظفي إثراء وقيادة فعالية أرامكو.", "इथरा एक अलग वेन्यू है जिसका अपना ऑपरेटर, अलार्म सिग्नल, निकास, असेंबली पॉइंट और आपातकालीन प्रक्रियाएं हैं। इथरा स्टाफ़ और Aramco इवेंट कमांड के निर्देश मानें।"],
      ["Kitchens and hot surfaces: keep fire exits, extinguishers and gas shut-offs clear.", "المطابخ والأسطح الساخنة: أبقِ مخارج الحريق والطفايات وصمامات الغاز خالية.", "किचन और गर्म सतहें: फ़ायर एग्ज़िट, बुझाने वाले यंत्र और गैस शट-ऑफ़ खाली रखें।"],
      ["Late-night shifts: watch for fatigue, especially when driving or working at height.", "المناوبات الليلية: انتبه للإرهاق، خاصة عند القيادة أو العمل على ارتفاع.", "देर रात की शिफ़्ट: थकान पर ध्यान दें, खासकर गाड़ी चलाते या ऊंचाई पर काम करते समय।"],
      ["Guest arrival and departure: keep loading routes separate from guest walkways.", "وصول الضيوف ومغادرتهم: افصل طرق التحميل عن ممرات الضيوف.", "मेहमानों के आने-जाने के समय: लोडिंग रास्तों को मेहमानों के रास्तों से अलग रखें।"],
      ["Overhead rigging: 8 trusses carry up to about 1.5 t each, including flying screens (550 kg) and an acrobat point (300 kg). Respect the exclusion zones during rigging, and no one goes under the rig until the rigging handover is signed.", "التعليق العلوي: 8 جمالونات تحمل كل منها حتى 1.5 طن تقريباً، بما في ذلك شاشات معلّقة (550 كجم) ونقطة للبهلوان (300 كجم). احترم مناطق الحظر أثناء التعليق، ولا يقف أحد تحت التعليق حتى توقيع تسليمه.", "ऊपर की रिगिंग: 8 ट्रस, हर एक पर लगभग 1.5 टन तक, जिसमें लटकी स्क्रीनें (550 किग्रा) और एक एक्रोबैट पॉइंट (300 किग्रा) शामिल हैं। रिगिंग के समय एक्सक्लूज़न ज़ोन का पालन करें, और रिगिंग हैंडओवर पर हस्ताक्षर होने तक कोई रिग के नीचे न जाए।"],
      ["Plaza truss and outdoor elements: the approved wind limits apply. Clear the area when the wind threshold is reached.", "جمالون الساحة والعناصر الخارجية: تُطبَّق حدود الرياح المعتمدة. أخلِ المنطقة عند بلوغ حد الرياح.", "प्लाज़ा ट्रस और बाहरी ढांचे: मंज़ूर हवा की सीमाएं लागू हैं। हवा की सीमा पहुँचने पर क्षेत्र खाली करें।"],
      ["Cables crossing routes must be ramped or covered and marked — no trailing cables at exits.", "يجب تغطية الكابلات العابرة للمسارات أو وضع منحدرات عليها وتعليمها — لا كابلات ممتدة عند المخارج.", "रास्तों को पार करने वाले केबल रैंप या कवर से ढके और चिह्नित हों — निकास पर कोई लटकता केबल नहीं।"]
    ],
    shelterNote: ["Aerial (missile or drone) warning: shelter in place — do not go outside. The Great Hall is itself a primary shelter: stay there unless the Incident Commander directs you to LD1. Medical triage (JHAH) is set up in the shelter areas.", "تحذير جوي (صاروخ أو طائرة مسيّرة): احتمِ في مكانك — لا تخرج. القاعة الكبرى نفسها ملجأ رئيسي: ابقَ فيها ما لم يوجّهك قائد الحادث إلى LD1. يُقام الفرز الطبي (جونز هوبكنز أرامكو) في مناطق الاحتماء.", "हवाई (मिसाइल या ड्रोन) चेतावनी: जहाँ हैं वहीं आश्रय लें — बाहर न जाएं। ग्रेट हॉल खुद एक मुख्य आश्रय है: वहीं रहें, जब तक इंसिडेंट कमांडर आपको LD1 न भेजें। मेडिकल ट्रायेज (JHAH) आश्रय क्षेत्रों में लगाया जाता है।"],
    maps: [],
    sheets: [
      ["GD-01", "img/plans/ithra-gd01-great-hall", ["Great Hall — full evacuation and exits 1–8", "القاعة الكبرى — الإخلاء الكامل والمخارج 1–8", "ग्रेट हॉल — पूरी निकासी और निकास 1–8"]],
      ["GD-02", "img/plans/ithra-gd02-shelter-zones", ["Ithra — aerial shelter and zoned fire evacuation", "إثراء — الاحتماء من التهديد الجوي والإخلاء الجزئي عند الحريق", "इथरा — हवाई खतरे में आश्रय और ज़ोन वाली आग निकासी"]]
    ],
    planPdf: "docs/IKTVA27-Gala-Dinner-Ithra-Evacuation-Plans.pdf",
    mapNote: ["Draft for approval (IMPI RMS Emergency Management, December 2026), based on the RA&A Gala Dinner HSE File (iktva/GDGH/v.1, 20 Dec 2026) and the Ithra emergency response plan. Exit numbers and routes to the Plaza and the assembly point were added by IMPI RMS. The Ithra external assembly point is still to be confirmed by Ithra. Tap a sheet to open it full size and zoom in.", "مسودة للاعتماد (IMPI RMS لإدارة الطوارئ، ديسمبر 2026)، مبنية على ملف الصحة والسلامة والبيئة لحفل عشاء RA&A (iktva/GDGH/v.1، 20 ديسمبر 2026) وخطة الاستجابة للطوارئ في إثراء. أضافت IMPI RMS أرقام المخارج والمسارات إلى الساحة ونقطة التجمع. لا تزال نقطة التجمع الخارجية في إثراء بانتظار تأكيد إثراء. اضغط على أي لوحة لفتحها بالحجم الكامل وتكبيرها.", "मंज़ूरी के लिए ड्राफ़्ट (IMPI RMS इमरजेंसी मैनेजमेंट, दिसंबर 2026), RA&A गाला डिनर HSE फ़ाइल (iktva/GDGH/v.1, 20 दिसंबर 2026) और इथरा की आपातकालीन प्रतिक्रिया योजना पर आधारित। निकास नंबर और प्लाज़ा व असेंबली पॉइंट तक के रास्ते IMPI RMS ने जोड़े। इथरा के बाहरी असेंबली पॉइंट की पुष्टि अभी इथरा को करनी है। किसी शीट को पूरे आकार में खोलने और ज़ूम करने के लिए उस पर टैप करें।"],
    contacts: [RAA_CONTACTS[0], STEVEN, ...RAA_CONTACTS.slice(1),
      [["Ithra Venue Operations", "عمليات مكان إثراء", "इथरा वेन्यू ऑपरेशंस"], "[Name / number]", ""],
      [["Ithra emergency — external line (from an Ithra phone dial 911)", "طوارئ إثراء — الخط الخارجي (من هاتف داخل إثراء اتصل بـ 911)", "इथरा इमरजेंसी — बाहरी लाइन (इथरा के फ़ोन से 911 डायल करें)"], "013 816 9110", ["Give location, incident, injuries and your name", "اذكر الموقع والحادث والإصابات واسمك", "जगह, घटना, चोटें और अपना नाम बताएं"]],
      [["IMPI Disaster Management — Steven Bruce", "IMPI إدارة الكوارث — ستيفن بروس", "IMPI आपदा प्रबंधन — स्टीवन ब्रूस"], "[Mobile]", ["Emergency response coordination only", "تنسيق الاستجابة للطوارئ فقط", "केवल आपातकालीन प्रतिक्रिया समन्वय"]]
    ],
    quizExtra: [
      [["At Ithra, whose emergency directions do you follow?", "في إثراء، تعليمات الطوارئ الخاصة بمن تتبع؟", "इथरा में आप किसके आपातकालीन निर्देश मानेंगे?"],
       [["The Ithra venue operator and Aramco event command", "مشغّل مكان إثراء وقيادة فعالية أرامكو", "इथरा वेन्यू ऑपरेटर और Aramco इवेंट कमांड"],
        ["Whatever the guests decide", "ما يقرره الضيوف", "जो मेहमान तय करें"],
        ["The catering manager only", "مدير التموين فقط", "केवल केटरिंग मैनेजर"],
        ["The Dhahran Expo plan", "خطة معرض الظهران", "धहरान एक्सपो की योजना"]], 0],
      [["There is a fire in the Great Hall and the PAVA message tells your zone to evacuate. Where do you go?", "اندلع حريق في القاعة الكبرى وطلبت رسالة PAVA إخلاء منطقتك. إلى أين تذهب؟", "ग्रेट हॉल में आग लगी है और PAVA संदेश आपके ज़ोन को खाली करने को कहता है। आप कहाँ जाएंगे?"],
       [["Back to the kitchen to collect your things", "العودة إلى المطبخ لجمع أغراضك", "अपना सामान लेने किचन वापस"],
        ["The Plaza, through the nearest marked exit, guided by the Floor Directors", "إلى الساحة عبر أقرب مخرج معلَّم، بتوجيه من مديري الطوابق", "सबसे नज़दीकी चिह्नित निकास से प्लाज़ा, फ़्लोर डायरेक्टर्स के मार्गदर्शन में"],
        ["LD1, the aerial shelter", "LD1، ملجأ التهديد الجوي", "LD1, हवाई खतरे का आश्रय"],
        ["Always out through the loading dock", "دائماً عبر رصيف التحميل", "हमेशा लोडिंग डॉक से बाहर"]], 1],
      [["An aerial (missile or drone) warning is given during the Gala Dinner. What do you do?", "صدر تحذير جوي (صاروخ أو طائرة مسيّرة) أثناء حفل العشاء. ماذا تفعل؟", "गाला डिनर के दौरान हवाई (मिसाइल या ड्रोन) चेतावनी दी जाती है। आप क्या करेंगे?"],
       [["Go outside to the Plaza", "الخروج إلى الساحة", "बाहर प्लाज़ा में जाएं"],
        ["Go to your car in the car park", "الذهاب إلى سيارتك في الموقف", "पार्किंग में अपनी गाड़ी के पास जाएं"],
        ["Stay in the Great Hall, a primary shelter, unless the Incident Commander directs you to LD1", "البقاء في القاعة الكبرى، فهي ملجأ رئيسي، ما لم يوجّهك قائد الحادث إلى LD1", "ग्रेट हॉल में ही रहें, यह मुख्य आश्रय है, जब तक इंसिडेंट कमांडर आपको LD1 न भेजें"],
        ["Leave through the loading dock", "المغادرة عبر رصيف التحميل", "लोडिंग डॉक से निकल जाएं"]], 2]
    ]
  }
];
