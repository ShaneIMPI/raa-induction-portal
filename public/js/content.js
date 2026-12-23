/* ==========================================================================
   RA&A Site Induction Portal — CONTENT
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
export const VIDEO = { en: "/induction.mp4", ar: null, hi: null, minutes: "8½" };

/* Voice-over per induction page: /audio/{lang}/{common|eventId}/{file}.mp3
   Event pages (welcome, permits, evacuation) only play for the events listed here. */
export const VOICE = {
  langs: ["en", "ar", "hi"],
  events: ["iktva27-forum", "iktva27-gala"],
  pages: {
    m_welcome: "event/03-welcome-scope", m_site: "common/04-site-rules", m_ppe: "common/05-ppe-heat-welfare",
    m_permits: "event/06-permits-workstreams", m_report: "common/07-reporting-stop-work", m_alerts: "common/08-alert-levels",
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
        ["Follow the Buddy and event instructions. Be ready to evacuate.", "اتبع تعليمات مسؤول السلامة (Buddy) وتعليمات الفعالية. كن مستعداً للإخلاء.", "Buddy और इवेंट के निर्देशों का पालन करें। निकासी के लिए तैयार रहें।"]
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
    [["Report", "أبلغ", "रिपोर्ट करें"], ["Tell your Area Supervisor or the Buddy: exact location, what happened, who is affected, what you did, your callback number.", "أبلغ مشرف المنطقة أو مسؤول السلامة (Buddy): الموقع الدقيق، ماذا حدث، من المتأثر، ماذا فعلت، ورقمك للتواصل.", "अपने एरिया सुपरवाइज़र या Buddy को बताएं: सही जगह, क्या हुआ, कौन प्रभावित है, आपने क्या किया, आपका कॉल-बैक नंबर।"]],
    [["Verify & classify", "تحقّق وصنّف", "पुष्टि और वर्गीकरण"], ["The Buddy checks with the authorised event source, sets L1–L4 and logs the time.", "يتحقق مسؤول السلامة من المصدر المعتمد للفعالية، ويحدد المستوى L1–L4 ويسجّل الوقت.", "Buddy अधिकृत इवेंट स्रोत से पुष्टि करता है, L1–L4 तय करता है और समय दर्ज करता है।"]],
    [["Escalate", "صعّد", "ऊपर पहुंचाएं"], ["Operations Lead and Project Director are told by severity. Site-wide matters go straight to Aramco Event Control.", "يُبلَّغ قائد العمليات ومدير المشروع حسب الخطورة. الأمور التي تخص الموقع كله تذهب مباشرة إلى غرفة تحكم أرامكو.", "गंभीरता के अनुसार ऑपरेशंस लीड और प्रोजेक्ट डायरेक्टर को बताया जाता है। पूरे साइट के मामले सीधे Aramco इवेंट कंट्रोल को जाते हैं।"]],
    [["Communicate", "تواصل", "सूचना दें"], ["Workstream Leads send short, clear instructions to workers and contractor supervisors.", "يرسل قادة مسارات العمل تعليمات قصيرة وواضحة للعمال ومشرفي المقاولين.", "वर्कस्ट्रीम लीड कर्मचारियों और ठेकेदार सुपरवाइज़रों को छोटे, साफ़ निर्देश भेजते हैं।"]],
    [["Acknowledge & account", "أكّد واحصِ", "पुष्टि और गिनती"], ["Every supervisor confirms receipt and reports anyone not reached or missing.", "يؤكد كل مشرف الاستلام ويبلّغ عن أي شخص لم يتم الوصول إليه أو مفقود.", "हर सुपरवाइज़र संदेश मिलने की पुष्टि करता है और जिन तक नहीं पहुंचा जा सका या जो लापता हैं, उनकी रिपोर्ट करता है।"]],
    [["Update & close", "حدّث وأغلق", "अपडेट और बंद"], ["Closed only when local controls are confirmed and any all-clear or re-entry permission is received.", "لا يُغلق البلاغ إلا بعد تأكيد الإجراءات المحلية واستلام إذن انتهاء الخطر أو العودة.", "तभी बंद होता है जब स्थानीय नियंत्रण पक्के हों और ऑल-क्लियर या वापसी की अनुमति मिल जाए।"]]
  ],

  ladder: [
    ["Level 1", ["Area Supervisor / Team Lead", "مشرف المنطقة / قائد الفريق", "एरिया सुपरवाइज़र / टीम लीड"], ["Initial response, local control", "الاستجابة الأولية، السيطرة المحلية", "पहली प्रतिक्रिया, स्थानीय नियंत्रण"]],
    ["Level 2", ["RA&A Safety & Security Officer (Buddy)", "مسؤول السلامة والأمن في RA&A (Buddy)", "RA&A सेफ्टी और सिक्योरिटी ऑफ़िसर (Buddy)"], ["Risk assessment, coordination, escalation", "تقييم المخاطر، التنسيق، التصعيد", "जोखिम आकलन, तालमेल, आगे बढ़ाना"]],
    ["Level 3", ["RA&A Operations Lead", "قائد العمليات في RA&A", "RA&A ऑपरेशंस लीड"], ["Operational decisions, resourcing, liaison", "القرارات التشغيلية، الموارد، التنسيق", "ऑपरेशनल फ़ैसले, संसाधन, संपर्क"]],
    ["Level 4", ["RA&A Project Director", "مدير المشروع في RA&A", "RA&A प्रोजेक्ट डायरेक्टर"], ["Business impact, client engagement", "الأثر على الأعمال، التواصل مع العميل", "व्यवसाय पर असर, क्लाइंट से बातचीत"]],
    ["Level 5", ["Aramco Event Control / Venue Incident Command", "غرفة تحكم أرامكو / قيادة الحوادث في المكان", "Aramco इवेंट कंट्रोल / वेन्यू इंसिडेंट कमांड"], ["Event-wide response and authority", "الاستجابة والصلاحية على مستوى الفعالية", "पूरे इवेंट की प्रतिक्रिया और अधिकार"]]
  ],

  report: [
    ["Call the RA&A Safety & Security Officer (Buddy) — your primary contact.", "اتصل بمسؤول السلامة والأمن في RA&A (Buddy) — جهة اتصالك الأساسية.", "RA&A सेफ्टी और सिक्योरिटी ऑफ़िसर (Buddy) को कॉल करें — आपका मुख्य संपर्क।"],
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
    ["Report every hazard, injury, near miss and security concern to your supervisor and the Buddy.", "أبلغ مشرفك ومسؤول السلامة (Buddy) عن كل خطر أو إصابة أو حادث وشيك أو مخاوف أمنية.", "हर खतरे, चोट, बाल-बाल बचने की घटना और सुरक्षा चिंता की रिपोर्ट अपने सुपरवाइज़र और Buddy को करें।"],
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
      ["Don't re-enter until officially authorised.", "لا تعد إلى الداخل حتى يُسمح بذلك رسمياً.", "आधिकारिक अनुमति तक वापस अंदर न जाएं।"]] },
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
      ["Don't touch it. Keep people away.", "لا تلمسه. أبعد الناس عنه.", "उसे न छुएं। लोगों को दूर रखें।"],
      ["Don't use radios or phones near it.", "لا تستخدم أجهزة اللاسلكي أو الهواتف بالقرب منه.", "उसके पास रेडियो या फ़ोन का उपयोग न करें।"],
      ["Report the exact location to event control and the Buddy.", "أبلغ غرفة التحكم ومسؤول السلامة بالموقع الدقيق.", "सही जगह की जानकारी इवेंट कंट्रोल और Buddy को दें।"]] },
    { t: ["Active attacker", "مهاجم نشط", "सक्रिय हमलावर"], items: [
      ["Get away if there is a safe route.", "ابتعد إذا كان هناك طريق آمن.", "सुरक्षित रास्ता हो तो वहाँ से निकल जाएं।"],
      ["Otherwise lock or block the door, silence your phone and stay out of sight.", "وإلا فأغلق الباب أو اسدّه، واجعل هاتفك صامتاً، وابقَ بعيداً عن الأنظار.", "नहीं तो दरवाज़ा बंद करें या रोकें, फ़ोन साइलेंट करें और नज़र से छिपे रहें।"],
      ["Follow police and security instructions.", "اتبع تعليمات الشرطة والأمن.", "पुलिस और सिक्योरिटी के निर्देश मानें।"]] },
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
    ["wear the PPE my work requires;", "ارتداء معدات الحماية الشخصية التي يتطلبها عملي؛", "अपने काम के लिए ज़रूरी PPE पहनूंगा/पहनूंगी;"],
    ["report hazards, incidents and near misses straight away;", "الإبلاغ فوراً عن المخاطر والحوادث والحوادث الوشيكة؛", "खतरों, घटनाओं और बाल-बाल बचने की घटनाओं की तुरंत रिपोर्ट करूंगा/करूंगी;"],
    ["respond to L1–L4 alerts as instructed;", "الاستجابة لتنبيهات المستويات L1–L4 كما هو مطلوب؛", "L1–L4 अलर्ट पर निर्देश के अनुसार कार्रवाई करूंगा/करूंगी;"],
    ["follow event command in any emergency and never re-enter an area until authorised.", "اتباع قيادة الفعالية في أي حالة طوارئ وعدم العودة إلى أي منطقة حتى يُسمح بذلك.", "किसी भी आपातकाल में इवेंट कमांड का पालन करूंगा/करूंगी और अनुमति के बिना किसी क्षेत्र में वापस नहीं जाऊंगा/जाऊंगी।"]
  ]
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
   [["The RA&A Buddy", "مسؤول السلامة في RA&A (Buddy)", "RA&A Buddy"],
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
   [["The RA&A Safety & Security Officer (Buddy) or your supervisor", "مسؤول السلامة والأمن في RA&A (Buddy) أو مشرفك", "RA&A सेफ्टी और सिक्योरिटी ऑफ़िसर (Buddy) या आपका सुपरवाइज़र"],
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
   [["911", "911", "911"], ["112", "112", "112"], ["999", "999", "999"], ["10111", "10111", "10111"]], 0]
];

/* ------------------------------- EVENTS ---------------------------------- */
const RAA_CONTACTS = [
  [["RA&A Safety & Security Officer (Buddy)", "مسؤول السلامة والأمن في RA&A (Buddy)", "RA&A सेफ्टी और सिक्योरिटी ऑफ़िसर (Buddy)"], "[Name]", "[Mobile]"],
  [["Buddy deputy", "نائب مسؤول السلامة", "Buddy के डिप्टी"], "[Name]", "[Mobile]"],
  [["RA&A Operations Lead", "قائد العمليات في RA&A", "RA&A ऑपरेशंस लीड"], "[Name]", "[Mobile]"],
  [["RA&A Project Director", "مدير المشروع في RA&A", "RA&A प्रोजेक्ट डायरेक्टर"], "[Name]", "[Mobile]"],
  [["RA&A alert channel", "قناة تنبيهات RA&A", "RA&A अलर्ट चैनल"], "[Platform / group]", "[Radio channel]"],
  [["Aramco Event Control / ECC", "غرفة تحكم أرامكو / مركز التحكم", "Aramco इवेंट कंट्रोल / ECC"], "[Number]", "[Talk group]"],
  [["Medical Control", "التحكم الطبي", "मेडिकल कंट्रोल"], "[Number]", "[Talk group]"],
  [["Saudi emergency number (police, ambulance, civil defence)", "رقم الطوارئ الموحد في السعودية (الشرطة، الإسعاف، الدفاع المدني)", "सऊदी आपातकालीन नंबर (पुलिस, एम्बुलेंस, सिविल डिफ़ेंस)"], "911", "[Verify locally]"],
  [["Saudi Red Crescent (ambulance)", "الهلال الأحمر السعودي (إسعاف)", "सऊदी रेड क्रेसेंट (एम्बुलेंस)"], "997", "[Verify locally]"],
  [["Civil Defence (fire)", "الدفاع المدني (حريق)", "सिविल डिफ़ेंस (आग)"], "998", "[Verify locally]"]
];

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
      [["Other / support", "أخرى / دعم", "अन्य / सहायता"], ["General site support.", "دعم عام في الموقع.", "सामान्य साइट सहायता।"], ["Follow your supervisor's task briefing and the site rules in this induction.", "اتبع إحاطة المهمة من مشرفك وقواعد الموقع في هذا التعريف.", "अपने सुपरवाइज़र की टास्क ब्रीफ़िंग और इस इंडक्शन के साइट नियमों का पालन करें।"]]
    ],
    /* area, primary AP, alternate AP, aerial-threat shelter */
    areas: [
      [["H6 Plenary", "H6 القاعة العامة (Plenary)", "H6 प्लेनरी"], "AP1", "AP3", ["Stay in the hall interior, away from the glazed lobby.", "ابقَ داخل القاعة بعيداً عن الردهة الزجاجية.", "हॉल के अंदर रहें, कांच वाली लॉबी से दूर।"]],
      [["H5 Applied Innovation", "H5 الابتكار التطبيقي", "H5 एप्लाइड इनोवेशन"], "AP2", "AP1", ["Hall interior.", "داخل القاعة.", "हॉल के अंदर।"]],
      [["Northern Lobby", "الردهة الشمالية", "नॉर्दर्न लॉबी"], "AP3", "AP1", ["Glazed area — move into H4 or H6.", "منطقة زجاجية — انتقل إلى H4 أو H6.", "कांच वाला क्षेत्र — H4 या H6 में जाएं।"]],
      [["H4 Aramco Hall", "H4 قاعة أرامكو", "H4 Aramco हॉल"], "AP3", "AP4", ["Hall interior.", "داخل القاعة.", "हॉल के अंदर।"]],
      [["H3 Energy Hub", "H3 مركز الطاقة", "H3 एनर्जी हब"], "AP5", "AP2", ["Hall interior.", "داخل القاعة.", "हॉल के अंदर।"]],
      [["H2 Material Edge", "H2 ماتيريال إيدج", "H2 मटीरियल एज"], "AP4", "AP3", ["Hall interior.", "داخل القاعة.", "हॉल के अंदर।"]],
      [["H1 Energy Hub", "H1 مركز الطاقة", "H1 एनर्जी हब"], "AP5", "AP4", ["Hall interior.", "داخل القاعة.", "हॉल के अंदर।"]],
      [["Industrial Core tent — north half", "خيمة المنطقة الصناعية — النصف الشمالي", "इंडस्ट्रियल कोर टेंट — उत्तरी आधा"], "AP2", "AP5", ["The tent is NOT a shelter — go into H5 through the tunnel, or the nearest solid hall.", "الخيمة ليست ملجأ — ادخل إلى H5 عبر النفق، أو أقرب قاعة صلبة.", "टेंट आश्रय नहीं है — सुरंग से H5 में या सबसे नज़दीकी पक्के हॉल में जाएं।"]],
      [["Industrial Core tent — south half", "خيمة المنطقة الصناعية — النصف الجنوبي", "इंडस्ट्रियल कोर टेंट — दक्षिणी आधा"], "AP5", "AP2", ["The tent is NOT a shelter — go into H3 through the tunnel, or the nearest solid hall.", "الخيمة ليست ملجأ — ادخل إلى H3 عبر النفق، أو أقرب قاعة صلبة.", "टेंट आश्रय नहीं है — सुरंग से H3 में या सबसे नज़दीकी पक्के हॉल में जाएं।"]],
      [["Outdoor F&B and VIP parking", "منطقة الأطعمة والمشروبات الخارجية ومواقف كبار الشخصيات", "आउटडोर F&B और VIP पार्किंग"], "AP3", "AP4", ["Move into H4 or H6 through the west lobby.", "ادخل إلى H4 أو H6 عبر الردهة الغربية.", "वेस्ट लॉबी से H4 या H6 में जाएं।"]],
      [["West plaza and mosque", "الساحة الغربية والمسجد", "वेस्ट प्लाज़ा और मस्जिद"], "AP4", "AP3", ["Move into H2 or H4.", "انتقل إلى H2 أو H4.", "H2 या H4 में जाएं।"]],
      [["Warehouses, workshop, workers accommodation, Emerald Hall", "المستودعات، الورشة، سكن العمال، قاعة إميرالد", "गोदाम, वर्कशॉप, कर्मचारी आवास, एमराल्ड हॉल"], "AP5", "AP4", ["Lightweight structures — move into the nearest solid building (to be confirmed).", "منشآت خفيفة — انتقل إلى أقرب مبنى صلب (سيتم التأكيد).", "हल्के ढांचे — सबसे नज़दीकी पक्की इमारत में जाएं (पुष्टि होनी है)।"]],
      [["Tech compound (authorised only)", "المجمع الفني (للمصرّح لهم فقط)", "टेक कंपाउंड (केवल अधिकृत)"], "AP2 / AP5", "–", ["Leave the compound; shelter in the nearest solid hall.", "غادر المجمع؛ احتمِ في أقرب قاعة صلبة.", "कंपाउंड छोड़ें; सबसे नज़दीकी पक्के हॉल में आश्रय लें।"]]
    ],
    assembly: [
      ["AP1", ["North parking, east of the roundabout (≈85 m north of the halls)", "المواقف الشمالية، شرق الدوّار (≈85 م شمال القاعات)", "उत्तरी पार्किंग, गोलचक्कर के पूर्व में (हॉल से ≈85 मी उत्तर)"], ["H6 Plenary", "H6 القاعة العامة", "H6 प्लेनरी"]],
      ["AP2", ["North-east parking, south of the bus parking (≈60 m north of the tent)", "المواقف الشمالية الشرقية، جنوب مواقف الحافلات (≈60 م شمال الخيمة)", "उत्तर-पूर्व पार्किंग, बस पार्किंग के दक्षिण में (टेंट से ≈60 मी उत्तर)"], ["H5; Industrial Core tent (north half)", "H5؛ خيمة المنطقة الصناعية (النصف الشمالي)", "H5; इंडस्ट्रियल कोर टेंट (उत्तरी आधा)"]],
      ["AP3", ["Parking Area #4, west (≈100 m west of the halls)", "موقف السيارات رقم 4، الغرب (≈100 م غرب القاعات)", "पार्किंग एरिया #4, पश्चिम (हॉल से ≈100 मी पश्चिम)"], ["H4; Northern Lobby; Outdoor F&B; VIP parking", "H4؛ الردهة الشمالية؛ الأطعمة الخارجية؛ مواقف كبار الشخصيات", "H4; नॉर्दर्न लॉबी; आउटडोर F&B; VIP पार्किंग"]],
      ["AP4", ["Parking Area #2, south-west (≈60 m south of the halls)", "موقف السيارات رقم 2، الجنوب الغربي (≈60 م جنوب القاعات)", "पार्किंग एरिया #2, दक्षिण-पश्चिम (हॉल से ≈60 मी दक्षिण)"], ["H2; west plaza and mosque; southern entrance (west)", "H2؛ الساحة الغربية والمسجد؛ المدخل الجنوبي (الغرب)", "H2; वेस्ट प्लाज़ा और मस्जिद; दक्षिणी प्रवेश (पश्चिम)"]],
      ["AP5", ["Parking Area #1, south-east (≈60 m south-east of Emerald Hall)", "موقف السيارات رقم 1، الجنوب الشرقي (≈60 م جنوب شرق قاعة إميرالد)", "पार्किंग एरिया #1, दक्षिण-पूर्व (एमराल्ड हॉल से ≈60 मी दक्षिण-पूर्व)"], ["H1; H3; tent (south half); warehouses, workshop, workers accommodation, Emerald Hall", "H1؛ H3؛ الخيمة (النصف الجنوبي)؛ المستودعات، الورشة، سكن العمال، قاعة إميرالد", "H1; H3; टेंट (दक्षिणी आधा); गोदाम, वर्कशॉप, कर्मचारी आवास, एमराल्ड हॉल"]],
      ["RAP", ["Far north parking (≈190 m north of the halls)", "أقصى المواقف الشمالية (≈190 م شمال القاعات)", "सबसे उत्तरी पार्किंग (हॉल से ≈190 मी उत्तर)"], ["Reserve — only when event command orders a wider cordon (bomb threat, gas, wide-area hazard)", "احتياطي — فقط عندما تأمر قيادة الفعالية بطوق أوسع (تهديد بقنبلة، غاز، خطر واسع)", "रिज़र्व — केवल जब इवेंट कमांड बड़ा घेरा लगाने का आदेश दे (बम धमकी, गैस, बड़े क्षेत्र का खतरा)"]],
      ["CCP", ["Casualty clearing point, near AP5 (proposed)", "نقطة فرز المصابين، قرب AP5 (مقترحة)", "घायलों का क्लियरिंग पॉइंट, AP5 के पास (प्रस्तावित)"], ["Medical — ambulance access", "طبي — وصول سيارات الإسعاف", "मेडिकल — एम्बुलेंस पहुंच"]]
    ],
    hazards: [
      ["The Industrial Core is a tent. It is NOT a shelter from aerial threats. Its four east exits open into the tech compound — do not use them.", "المنطقة الصناعية خيمة وليست ملجأً من التهديدات الجوية. مخارجها الشرقية الأربعة تفتح على المجمع الفني — لا تستخدمها.", "इंडस्ट्रियल कोर एक टेंट है। यह हवाई खतरों से आश्रय नहीं है। इसके चार पूर्वी निकास टेक कंपाउंड में खुलते हैं — उनका उपयोग न करें।"],
      ["Tech compound: generators and three 9,000 L fuel tanks east of the tent. Fire and explosion hazard — never assemble in it or walk through it.", "المجمع الفني: مولدات وثلاثة خزانات وقود سعة 9,000 لتر شرق الخيمة. خطر حريق وانفجار — لا تتجمع فيه ولا تمر عبره أبداً.", "टेक कंपाउंड: टेंट के पूर्व में जनरेटर और 9,000 लीटर के तीन ईंधन टैंक। आग और विस्फोट का खतरा — वहाँ कभी इकट्ठा न हों और न उससे गुज़रें।"],
      ["The technical / emergency road between the halls and the tent is also an escape route. Keep it clear and follow marshals — vehicles are stopped during an evacuation.", "الطريق الفني / طريق الطوارئ بين القاعات والخيمة هو أيضاً طريق إخلاء. أبقِه خالياً واتبع المنظّمين — تتوقف المركبات أثناء الإخلاء.", "हॉल और टेंट के बीच की तकनीकी / आपातकालीन सड़क निकासी का रास्ता भी है। इसे खाली रखें और मार्शलों के निर्देश मानें — निकासी के दौरान वाहन रोके जाते हैं।"],
      ["H6 Plenary holds the biggest crowd. Keep stage ramps, steps, aisles and exits clear — never park equipment or boxes in them.", "القاعة H6 تضم أكبر حشد. أبقِ منحدرات المسرح والدرج والممرات والمخارج خالية — لا تضع معدات أو صناديق فيها أبداً.", "H6 प्लेनरी में सबसे ज़्यादा भीड़ होती है। स्टेज रैंप, सीढ़ियां, गलियारे और निकास खाली रखें — वहाँ कभी उपकरण या डिब्बे न रखें।"],
      ["Branding, arches, LED screens and pylons must not block exits or exit signs.", "يجب ألا تحجب اللوحات الإعلانية والأقواس وشاشات LED والأعمدة المخارج أو لوحاتها.", "ब्रांडिंग, आर्च, LED स्क्रीन और पायलन निकास या निकास के साइन को न रोकें।"],
      ["Avoid the Northern Lobby, west lobbies and glass branding during an aerial threat.", "تجنّب الردهة الشمالية والردهات الغربية والواجهات الزجاجية أثناء التهديد الجوي.", "हवाई खतरे के दौरान नॉर्दर्न लॉबी, वेस्ट लॉबी और कांच की ब्रांडिंग से दूर रहें।"],
      ["Workers accommodation, warehouses and the workshop are part of the headcount — especially during overnight build and dismantling.", "سكن العمال والمستودعات والورشة مشمولة في إحصاء الأفراد — خصوصاً أثناء التجهيز والتفكيك الليلي.", "कर्मचारी आवास, गोदाम और वर्कशॉप भी गिनती में शामिल हैं — खासकर रात के सेट-अप और डिस्मेंटलिंग के दौरान।"]
    ],
    shelterNote: ["Solid halls H1–H6 are the internal shelter areas for aerial threats (exact protected zones to be confirmed by the venue).", "القاعات الصلبة H1–H6 هي مناطق الاحتماء الداخلية من التهديدات الجوية (المناطق المحمية الدقيقة سيؤكدها المكان).", "पक्के हॉल H1–H6 हवाई खतरों के लिए अंदरूनी आश्रय क्षेत्र हैं (सटीक सुरक्षित ज़ोन की पुष्टि वेन्यू करेगा)।"],
    maps: [
      ["img/dhahran-expo-site-evacuation-plan.jpg", ["Draft site evacuation plan — assembly points AP1–AP5", "مسودة خطة إخلاء الموقع — نقاط التجمع AP1–AP5", "साइट निकासी योजना (ड्राफ़्ट) — असेंबली पॉइंट AP1–AP5"]],
      ["img/dhahran-expo-halls-exits.jpg", ["Halls and Industrial Core — exits and evacuation routes", "القاعات والمنطقة الصناعية — المخارج وطرق الإخلاء", "हॉल और इंडस्ट्रियल कोर — निकास और निकासी के रास्ते"]]
    ],
    mapNote: ["Draft for approval (23 Dec 2026), based on RA&A floor plan Rev I. Assembly points are proposals until approved by Aramco event command, the venue and Saudi Civil Defence.", "مسودة للاعتماد (23 ديسمبر 2026)، مبنية على مخطط RA&A المراجعة I. نقاط التجمع مقترحة حتى تعتمدها قيادة فعالية أرامكو والمكان والدفاع المدني السعودي.", "मंज़ूरी के लिए ड्राफ़्ट (23 दिसंबर 2026), RA&A फ़्लोर प्लान Rev I पर आधारित। Aramco इवेंट कमांड, वेन्यू और सऊदी सिविल डिफ़ेंस की मंज़ूरी तक असेंबली पॉइंट प्रस्तावित हैं।"],
    contacts: [...RAA_CONTACTS,
      [["Dhahran Expo Venue Operations", "عمليات معرض الظهران", "धहरान एक्सपो वेन्यू ऑपरेशंस"], "[Name / number]", ""],
      [["IMPI Disaster Management — Jaco van Dyk", "IMPI إدارة الكوارث — جاكو فان دايك", "IMPI आपदा प्रबंधन — जाको वैन डाइक"], "[Mobile]", ["Emergency response coordination only", "تنسيق الاستجابة للطوارئ فقط", "केवल आपातकालीन प्रतिक्रिया समन्वय"]]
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
    dates: "11 January 2027",
    periods: [
      [["On-site service", "فترة العمل في الموقع", "साइट पर सेवा अवधि"], "2 Jan 2027 (from 18:00) – 11 Jan 2027"],
      [["Set-up", "التجهيز", "सेट-अप"], "3–8 Jan 2027"],
      [["Rehearsal", "البروفة", "रिहर्सल"], "9 Jan 2027"],
      [["Event and dismantling", "الفعالية والتفكيك", "इवेंट और डिस्मेंटलिंग"], "11 Jan 2027"]
    ],
    workstreams: [
      [["Gala dinner", "حفل العشاء", "गाला डिनर"], ["Catering interfaces, fire loads, crowd flow and late-night fatigue.", "التنسيق مع التموين، الأحمال الحرارية، تدفق الحشود والإرهاق الليلي.", "केटरिंग तालमेल, आग का भार, भीड़ का प्रवाह और देर रात की थकान।"], ["Catering RAMS, kitchen and hot surfaces, electrical and fire precautions, loading routes, late shifts, crowd flow and exits agreed with Ithra and the organiser.", "تقييم مخاطر التموين، المطبخ والأسطح الساخنة، احتياطات الكهرباء والحريق، طرق التحميل، المناوبات المتأخرة، تدفق الحشود والمخارج بالاتفاق مع إثراء والمنظِّم.", "केटरिंग RAMS, किचन और गर्म सतहें, बिजली और आग से बचाव, लोडिंग रास्ते, देर की शिफ़्ट, भीड़ का प्रवाह और निकास — इथरा और आयोजक के साथ तय।"]],
      [["Staging and AV", "المسرح والصوت والصورة", "स्टेज और AV"], ["Stage, rigging, AV power and cabling.", "المسرح، التعليق، كهرباء الصوت والصورة والكابلات.", "स्टेज, रिगिंग, AV बिजली और केबलिंग।"], ["Approved rigging plan, electrical sign-off, taped and covered cables, clear exits. No overhead work without an Ithra permit.", "مخطط تعليق معتمد، اعتماد كهربائي، كابلات مثبتة ومغطاة، مخارج خالية. لا أعمال علوية بدون تصريح من إثراء.", "मंज़ूर रिगिंग प्लान, बिजली की मंज़ूरी, टेप और ढके केबल, खाली निकास। इथरा परमिट के बिना ऊपर का काम नहीं।"]],
      [["Other / support", "أخرى / دعم", "अन्य / सहायता"], ["General support.", "دعم عام.", "सामान्य सहायता।"], ["Follow your supervisor's task briefing and the site rules in this induction.", "اتبع إحاطة المهمة من مشرفك وقواعد الموقع في هذا التعريف.", "अपने सुपरवाइज़र की टास्क ब्रीफ़िंग और इस इंडक्शन के साइट नियमों का पालन करें।"]]
    ],
    areas: [],
    assembly: [
      ["AP-A", ["[Ithra assembly point — awaiting venue layouts]", "[نقطة تجمع إثراء — بانتظار مخططات المكان]", "[इथरा असेंबली पॉइंट — वेन्यू लेआउट का इंतज़ार]"], ["Staff / contractors", "الموظفون / المقاولون", "स्टाफ़ / ठेकेदार"]],
      ["AP-B", ["[Ithra assembly point — awaiting venue layouts]", "[نقطة تجمع إثراء — بانتظار مخططات المكان]", "[इथरा असेंबली पॉइंट — वेन्यू लेआउट का इंतज़ार]"], ["Guests", "الضيوف", "मेहमान"]]
    ],
    hazards: [
      ["Ithra is a separate venue with its own operator, alarm signals, exits, assembly points and emergency procedures. Follow Ithra venue staff and Aramco event command.", "إثراء مكان مستقل له مشغّله وإشارات إنذاره ومخارجه ونقاط تجمعه وإجراءات طوارئه الخاصة. اتبع موظفي إثراء وقيادة فعالية أرامكو.", "इथरा एक अलग वेन्यू है जिसका अपना ऑपरेटर, अलार्म सिग्नल, निकास, असेंबली पॉइंट और आपातकालीन प्रक्रियाएं हैं। इथरा स्टाफ़ और Aramco इवेंट कमांड के निर्देश मानें।"],
      ["Kitchens and hot surfaces: keep fire exits, extinguishers and gas shut-offs clear.", "المطابخ والأسطح الساخنة: أبقِ مخارج الحريق والطفايات وصمامات الغاز خالية.", "किचन और गर्म सतहें: फ़ायर एग्ज़िट, बुझाने वाले यंत्र और गैस शट-ऑफ़ खाली रखें।"],
      ["Late-night shifts: watch for fatigue, especially when driving or working at height.", "المناوبات الليلية: انتبه للإرهاق، خاصة عند القيادة أو العمل على ارتفاع.", "देर रात की शिफ़्ट: थकान पर ध्यान दें, खासकर गाड़ी चलाते या ऊंचाई पर काम करते समय।"],
      ["Guest arrival and departure: keep loading routes separate from guest walkways.", "وصول الضيوف ومغادرتهم: افصل طرق التحميل عن ممرات الضيوف.", "मेहमानों के आने-जाने के समय: लोडिंग रास्तों को मेहमानों के रास्तों से अलग रखें।"]
    ],
    shelterNote: ["Ithra shelter areas for aerial threats: [to be confirmed by Ithra venue operations].", "مناطق الاحتماء في إثراء من التهديدات الجوية: [سيؤكدها مشغّل إثراء].", "हवाई खतरों के लिए इथरा के आश्रय क्षेत्र: [इथरा वेन्यू ऑपरेशंस द्वारा पुष्टि होनी है]।"],
    maps: [],
    mapNote: ["The Ithra evacuation plan, assembly points and shelter areas will be added once the venue layouts are received.", "ستُضاف خطة إخلاء إثراء ونقاط التجمع ومناطق الاحتماء عند استلام مخططات المكان.", "वेन्यू लेआउट मिलने पर इथरा की निकासी योजना, असेंबली पॉइंट और आश्रय क्षेत्र जोड़े जाएंगे।"],
    contacts: [...RAA_CONTACTS,
      [["Ithra Venue Operations", "عمليات مكان إثراء", "इथरा वेन्यू ऑपरेशंस"], "[Name / number]", ""],
      [["IMPI Disaster Management — Steven Bruce", "IMPI إدارة الكوارث — ستيفن بروس", "IMPI आपदा प्रबंधन — स्टीवन ब्रूस"], "[Mobile]", ["Emergency response coordination only", "تنسيق الاستجابة للطوارئ فقط", "केवल आपातकालीन प्रतिक्रिया समन्वय"]]
    ],
    quizExtra: [
      [["At Ithra, whose emergency directions do you follow?", "في إثراء، تعليمات الطوارئ الخاصة بمن تتبع؟", "इथरा में आप किसके आपातकालीन निर्देश मानेंगे?"],
       [["The Ithra venue operator and Aramco event command", "مشغّل مكان إثراء وقيادة فعالية أرامكو", "इथरा वेन्यू ऑपरेटर और Aramco इवेंट कमांड"],
        ["Whatever the guests decide", "ما يقرره الضيوف", "जो मेहमान तय करें"],
        ["The catering manager only", "مدير التموين فقط", "केवल केटरिंग मैनेजर"],
        ["The Dhahran Expo plan", "خطة معرض الظهران", "धहरान एक्सपो की योजना"]], 0]
    ]
  }
];
