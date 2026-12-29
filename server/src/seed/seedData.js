const Topic = require('../models/Topic');
const Quiz = require('../models/Quiz');
const User = require('../models/User');
const extraTopics = require('./extraTopics');
const extraQuizzes = require('./extraQuizzes');

const topics = [
  {
    id: 'consumer-rights-basics',
    category: 'Consumer Rights',
    icon: '⚖️',
    order: 1,
    title: { en: 'Consumer Rights Basics', ta: 'நுகர்வோர் உரிமைகள் அடிப்படைகள்' },
    summary: {
      en: 'Know your fundamental rights as an online shopper in India.',
      ta: 'இந்தியாவில் ஆன்லைன் வாங்குபவராக உங்கள் அடிப்படை உரிமைகளை அறியுங்கள்.'
    },
    content: {
      en: `As an online shopper, you are protected by the Consumer Protection Act, 2019. Key rights include:\n\n1. Right to Safety: Products and services must not be hazardous to life or property.\n2. Right to Information: You must receive clear details about price, quality, quantity, warranty, and seller.\n3. Right to Choose: You should have access to a variety of goods at competitive prices without unfair pressure.\n4. Right to be Heard: Your complaints must be acknowledged and addressed.\n5. Right to Redressal: You can claim refund, replacement, or compensation for defective goods or deficient services.\n6. Right to Consumer Education: You are entitled to awareness about your rights and responsibilities.\n\nAlways keep invoices, order confirmations, and screenshots as evidence.`,
      ta: `ஆன்லைன் வாங்குபவராக, நீங்கள் 2019 நுகர்வோர் பாதுகாப்பு சட்டத்தால் பாதுகாக்கப்படுகிறீர்கள். முக்கிய உரிமைகள்:\n\n1. பாதுகாப்பு உரிமை: பொருட்கள் மற்றும் சேவைகள் உயிர் அல்லது சொத்துக்கு ஆபத்தாக இருக்கக்கூடாது.\n2. தகவல் உரிமை: விலை, தரம், அளவு, உத்தரவாதம், விற்பனையாளர் பற்றிய தெளிவான தகவல்கள் கிடைக்க வேண்டும்.\n3. தேர்வு உரிமை: நியாயமற்ற அழுத்தமின்றி பல்வேறு பொருட்களை தேர்வு செய்யும் உரிமை.\n4. கேட்கப்படும் உரிமை: உங்கள் புகார்கள் ஏற்கப்பட்டு தீர்க்கப்பட வேண்டும்.\n5. நிவாரணம் பெறும் உரிமை: குறைபாடுள்ள பொருட்கள்/சேவைகளுக்கு பணத்திரும்பல், மாற்று அல்லது இழப்பீடு கோரலாம்.\n6. நுகர்வோர் கல்வி உரிமை: உங்கள் உரிமைகள் மற்றும் பொறுப்புகள் பற்றிய விழிப்புணர்வு பெறும் உரிமை.\n\nஎப்போதும் ரசீதுகள், ஆர்டர் உறுதிப்படுத்தல்கள், ஸ்கிரீன்ஷாட்களை ஆதாரமாக வைத்திருங்கள்.`
    }
  },
  {
    id: 'online-shopping-fraud',
    category: 'Online Fraud',
    icon: '🛡️',
    order: 2,
    title: { en: 'Online Shopping Fraud Awareness', ta: 'ஆன்லைன் ஷாப்பிங் மோசடி விழிப்புணர்வு' },
    summary: {
      en: 'Identify common scams and protect yourself while shopping online.',
      ta: 'பொதுவான மோசடிகளை அடையாளம் கண்டு ஆன்லைனில் பாதுகாப்பாக வாங்குங்கள்.'
    },
    content: {
      en: `Common online shopping frauds:\n\n• Fake websites/apps: Look-alike sites that steal money or data. Check the URL, HTTPS lock, and reviews.\n• Phishing links: SMS/WhatsApp/email links offering unbelievable deals. Never share OTP, PIN, CVV, or passwords.\n• Cash-on-delivery scams: Tampered packages or wrong items. Record unboxing video.\n• Fake seller listings: Extremely low prices, no verified reviews. Prefer trusted sellers.\n• UPI/payment request scams: Fraudsters send "collect" requests. Only approve payments you initiated.\n\nSafety tips:\n- Shop on trusted platforms.\n- Use secure payment methods (credit card/UPI with care).\n- Enable two-factor authentication.\n- Report fraud immediately to your bank and cybercrime.gov.in (1930 helpline).`,
      ta: `பொதுவான ஆன்லைன் மோசடிகள்:\n\n• போலி இணையதளங்கள்/ஆப்புகள்: பணம் அல்லது தரவை திருடும் நகல் தளங்கள். URL, HTTPS, விமர்சனங்களை சரிபார்க்கவும்.\n• ஃபிஷிங் இணைப்புகள்: நம்பமுடியாத சலுகைகள் கூறும் SMS/WhatsApp/மின்ன஝்சல் இணைப்புகள். OTP, PIN, CVV, கடவுச்சொல்லை பகிர வேண்டாம்.\n• COD மோசடிகள்: மாற்றப்பட்ட பார்சல்கள் அல்லது தவறான பொருட்கள். அன்பாக்சிங் வீடியோ பதிவு செய்யுங்கள்.\n• போலி விற்பனையாளர் பட்டியல்கள்: மிக குறைந்த விலை, சரிபார்க்கப்பட்ட விமர்சனங்கள் இல்லாமை.\n• UPI/கட்டண கோரிக்கை மோசடிகள்: மோசடியாளர்கள் "collect" கோரிக்கை அனுப்புவார்கள். நீங்கள் தொடங்கிய கட்டணங்களை மட்டுமே அனுமதிக்கவும்.\n\nபாதுகாப்பு குறிப்புகள்:\n- நம்பகமான தளங்களில் வாங்குங்கள்.\n- பாதுகாப்பான கட்டண முறைகளை பயன்படுத்துங்கள்.\n- இரண்டு-கட்ட அங்கீகாரத்தை இயக்குங்கள்.\n- மோசடியை உடனே வங்கியிலும் cybercrime.gov.in (1930) இலும் புகாரளிக்கவும்.`
    }
  },
  {
    id: 'return-refund-cancellation',
    category: 'Returns & Refunds',
    icon: '📦',
    order: 3,
    title: { en: 'Return, Refund & Cancellation', ta: 'திரும்பப் பெறுதல், பணத்திரும்பல் & ரத்து' },
    summary: {
      en: 'Understand your rights for returns, refunds, and order cancellations.',
      ta: 'திரும்பப் பெறுதல், பணத்திரும்பல், ஆர்டர் ரத்து தொடர்பான உங்கள் உரிமைகளை புரிந்துகொள்ளுங்கள்.'
    },
    content: {
      en: `When shopping online, you have the right to fair return and refund policies under the Consumer Protection (E-Commerce) Rules, 2020.\n\nKey points:\n• Cancellation: You can cancel before shipment as per platform policy. If the seller cancels after payment, you must receive a full refund.\n• Return: Check the return window (usually 7-10 days). Keep the product unused with original packaging/tags when required.\n• Refund: Refunds must be processed within a reasonable time to the original payment method.\n• Damaged/Defective/Wrong item: You are entitled to free replacement or full refund.\n• No-refund clauses: Unfair "no refund" terms for defective goods are not valid.\n\nWhat to do:\n1. Raise a return/refund request in the app/website.\n2. Keep evidence (photos, videos, order ID).\n3. Escalate to customer care, then grievance officer if unresolved.`,
      ta: `ஆன்லைன் வாங்கும்போது, 2020 நுகர்வோர் பாதுகாப்பு (மின்-வணிகம்) விதிகளின் கீழ் நியாயமான திரும்பப் பெறுதல் மற்றும் பணத்திரும்பல் உரிமை உங்களுக்கு உள்ளது.\n\nமுக்கிய குறிப்புகள்:\n• ரத்து: அனுப்புவதற்கு முன் தள கொள்கையின்படி ரத்து செய்யலாம். பணம் செலுத்திய பின் விற்பனையாளர் ரத்து செய்தால் முழு பணத்திரும்பல் கிடைக்க வேண்டும்.\n• திரும்பப் பெறுதல்: திரும்பப் பெறும் காலத்தை (பொதுவாக 7-10 நாட்கள்) சரிபார்க்கவும்.\n• பணத்திரும்பல்: நியாயமான காலத்தில் அசல் கட்டண முறைக்கு பணம் திரும்ப வேண்டும்.\n• சேதமடைந்த/குறைபாடுள்ள/தவறான பொருள்: இலவச மாற்று அல்லது முழு பணத்திரும்பல் பெற உரிமை உண்டு.\n\nஎன்ன செய்ய வேண்டும்:\n1. ஆப்/இணையதளத்தில் கோரிக்கை எழுப்புங்கள்.\n2. ஆதாரங்களை வைத்திருங்கள் (புகைப்படங்கள், வீடியோ, ஆர்டர் ஐடி).\n3. தீர்வு கிடைக்காவிட்டால் கஸ்டமர் கேர், பின்னர் குறைதீர்ப்பு அதிகாரியிடம் escalate செய்யுங்கள்.`
    }
  },
  {
    id: 'legal-awareness-complaints',
    category: 'Legal Awareness',
    icon: '🏛️',
    order: 4,
    title: { en: 'Legal Awareness & Filing Complaints', ta: 'சட்ட விழிப்புணர்வு & புகார் அளித்தல்' },
    summary: {
      en: 'Learn how to file consumer complaints and use legal remedies.',
      ta: 'நுகர்வோர் புகார் அளிப்பது மற்றும் சட்ட தீர்வுகளை பயன்படுத்துவது எப்படி என்று அறியுங்கள்.'
    },
    content: {
      en: `If your issue is not resolved by the seller/platform, you can take legal action.\n\nWhere to complain:\n• National Consumer Helpline (NCH): 1915 or consumerhelpline.gov.in\n• E-Daakhil portal: edaakhil.nic.in (file consumer case online)\n• Consumer Disputes Redressal Commission:\n  - District Commission: claims up to ₹1 crore\n  - State Commission: ₹1 crore to ₹10 crore\n  - National Commission: above ₹10 crore\n\nWhat to include in a complaint:\n- Your name and contact details\n- Seller/platform details\n- Order/invoice number and dates\n- Description of the problem\n- Relief sought (refund/replacement/compensation)\n- Supporting documents\n\nTime limit: Generally within 2 years from the date of cause of action.\n\nFor cyber fraud, also report at cybercrime.gov.in or call 1930.`,
      ta: `விற்பனையாளர்/தளம் உங்கள் பிரச்சனையை தீர்க்கவில்லை என்றால், சட்ட நடவடிக்கை எடுக்கலாம்.\n\nபுகார் அளிக்க வேண்டிய இடங்கள்:\n• தேசிய நுகர்வோர் உதவி மையம் (NCH): 1915 அல்லது consumerhelpline.gov.in\n• ஈ-தாக்கல் தளம்: edaakhil.nic.in (ஆன்லைனில் புகார் பதிவு)\n• நுகர்வோர் dispute தீர்வு ஆணையம்:\n  - மாவட்ட ஆணையம்: ₹1 கோடி வரை\n  - மாநில ஆணையம்: ₹1 கோடி முதல் ₹10 கோடி\n  - தேசிய ஆணையம்: ₹10 கோடிக்கு மேல்\n\nபுகாரில் சேர்க்க வேண்டியவை:\n- உங்கள் பெயர் மற்றும் தொடர்பு விவரங்கள்\n- விற்பனையாளர்/தள விவரங்கள்\n- ஆர்டர்/ரசீது எண் மற்றும் தேதிகள்\n- பிரச்சனையின் விவரம்\n- கோரும் நிவாரணம் (பணத்திரும்பல்/மாற்று/இழப்பீடு)\n- ஆதார ஆவணங்கள்\n\nகால அவகாசம்: பொதுவாக காரணம் ஏற்பட்ட நாளிலிருந்து 2 ஆண்டுகளுக்குள்.\n\nசைபர் மோசடிக்கு cybercrime.gov.in அல்லது 1930-ல் புகாரளிக்கவும்.`
    }
  },
  {
    id: 'safe-online-payments',
    category: 'Online Fraud',
    icon: '💳',
    order: 5,
    title: { en: 'Safe Online Payments', ta: 'பாதுகாப்பான ஆன்லைன் கட்டணங்கள்' },
    summary: {
      en: 'Best practices to keep your money and data safe during online payments.',
      ta: 'ஆன்லைன் கட்டணத்தின் போது உங்கள் பணம் மற்றும் தரவை பாதுகாக்க சிறந்த முறைகள்.'
    },
    content: {
      en: `Safe payment practices for online shopping:\n\n• Use trusted payment gateways and check for HTTPS.\n• Prefer credit cards or trusted UPI apps for better dispute handling.\n• Never share OTP, CVV, PIN, or UPI PIN with anyone.\n• Avoid paying via unknown links or QR codes sent by strangers.\n• Verify the receiver name before approving UPI collect requests.\n• Set transaction limits and enable SMS/app alerts.\n• Do not save card details on shared devices.\n• Review bank statements regularly.\n\nIf an unauthorized transaction happens:\n1. Block your card/UPI immediately.\n2. Call your bank's fraud helpline.\n3. Report at cybercrime.gov.in or 1930 within 24 hours for better recovery chances.`,
      ta: `ஆன்லைன் வாங்குதலுக்கான பாதுகாப்பான கட்டண முறைகள்:\n\n• நம்பகமான payment gateway-களை பயன்படுத்துங்கள், HTTPS உள்ளதா சரிபார்க்கவும்.\n• சிறந்த dispute handling க்கு கிரெடிட் கார்டு அல்லது நம்பகமான UPI ஆப்களை பயன்படுத்துங்கள்.\n• OTP, CVV, PIN, UPI PIN யாருடனும் பகிர வேண்டாம்.\n• அறியாத இணைப்புகள் அல்லது QR குறியீடுகள் மூலம் பணம் செலுத்த வேண்டாம்.\n• UPI collect கோரிக்கைகளை அனுமதிக்கும் முன் பெறுநர் பெயரை சரிபார்க்கவும்.\n• பரிவர்த்தனை வரம்புகளை அமைத்து எச்சரிக்கைகளை இயக்குங்கள்.\n• பகிரப்படும் சாதனங்களில் கார்டு விவரங்களை சேமிக்க வேண்டாம்.\n\nஅங்கீகரிக்கப்படாத பரிவர்த்தனை நடந்தால்:\n1. உடனே கார்டு/UPI-ஐ block செய்யுங்கள்.\n2. வங்கியின் fraud helpline-ஐ அழைக்குங்கள்.\n3. 24 மணி நேரத்திற்குள் cybercrime.gov.in அல்லது 1930-ல் புகாரளிக்கவும்.`
    }
  },
  {
    id: 'warranty-guarantee',
    category: 'Consumer Rights',
    icon: '🧾',
    order: 6,
    title: { en: 'Warranty, Guarantee & Product Liability', ta: 'உத்தரவாதம், கேரண்டி & பொருள் பொறுப்பு' },
    summary: {
      en: 'Know the difference between warranty and guarantee and claim your rights.',
      ta: 'உத்தரவாதம் மற்றும் கேரண்டி இடையேயான வேறுபாட்டை அறிந்து உங்கள் உரிமையை பெறுங்கள்.'
    },
    content: {
      en: `Understanding warranty and guarantee helps you avoid losses.\n\n• Warranty: The seller/manufacturer promises to repair or replace defective parts for a specific period. Conditions may apply.\n• Guarantee: A broader promise that the product will meet certain quality/performance standards; often offers replacement or refund.\n\nTips:\n- Read warranty terms before buying (coverage, duration, exclusions).\n- Keep the invoice and warranty card.\n- Do not use unauthorized service centers during warranty period.\n- For defective products, you can claim repair, replacement, refund, or compensation under the Consumer Protection Act.\n\nProduct liability: Manufacturers, sellers, and service providers can be held liable for harm caused by defective products or deficient services.`,
      ta: `உத்தரவாதம் மற்றும் கேரண்டி பற்றிய புரிதல் உங்களை இழப்பிலிருந்து காக்கும்.\n\n• Warranty (உத்தரவாதம்): குறிப்பிட்ட காலத்திற்கு குறைபாடுள்ள பாகங்களை சரிசெய்வோம்/மாற்றுவோம் என்ற வாக்குறுதி. நிபந்தனைகள் இருக்கலாம்.\n• Guarantee (கேரண்டி): பொருள் குறிப்பிட்ட தரம்/செயல்திறனை பூர்த்தி செய்யும் என்ற பரந்த வாக்குறுதி; மாற்று அல்லது பணத்திரும்பல் கிடைக்கலாம்.\n\nகுறிப்புகள்:\n- வாங்குவதற்கு முன் உத்தரவாத விதிமுறைகளை படிக்கவும்.\n- ரசீது மற்றும் உத்தரவாத அட்டையை வைத்திருங்கள்.\n- உத்தரவாத காலத்தில் அங்கீகரிக்கப்படாத சேவை மையங்களை பயன்படுத்த வேண்டாம்.\n- குறைபாடுள்ள பொருட்களுக்கு நுகர்வோர் பாதுகாப்பு சட்டத்தின் கீழ் சரிசெய்தல், மாற்று, பணத்திரும்பல் அல்லது இழப்பீடு கோரலாம்.`
    }
  }
];

const quizzes = [
  {
    topicId: 'consumer-rights-basics',
    title: { en: 'Consumer Rights Basics Quiz', ta: 'நுகர்வோர் உரிமைகள் வினாடி வினா' },
    questions: [
      { q: { en: 'Which law primarily protects consumers in India?', ta: 'இந்தியாவில் நுகர்வோரை முதன்மையாக பாதுகாக்கும் சட்டம் எது?' }, options: [{en:'Consumer Protection Act, 2019',ta:'நுகர்வோர் பாதுகாப்பு சட்டம், 2019'},{en:'Income Tax Act',ta:'வருமான வரி சட்டம்'},{en:'Traffic Rules Act',ta:'போக்குவரத்து விதிகள் சட்டம்'},{en:'None',ta:'எதுவுமில்லை'}], answerIndex: 0 },
      { q: { en: 'Which right ensures you get clear product information?', ta: 'தெளிவான பொருள் தகவல் கிடைக்க உறுதி செய்யும் உரிமை எது?' }, options: [{en:'Right to Information',ta:'தகவல் உரிமை'},{en:'Right to Vote',ta:'வாக்குரிமை'},{en:'Right to Travel',ta:'பயண உரிமை'},{en:'Right to Silence',ta:'மௌன உரிமை'}], answerIndex: 0 },
      { q: { en: 'What should you keep as proof of purchase?', ta: 'வாங்கியதற்கான ஆதாரமாக என்ன வைத்திருக்க வேண்டும்?' }, options: [{en:'Invoice/Order confirmation',ta:'ரசீது/ஆர்டர் உறுதிப்படுத்தல்'},{en:'Nothing',ta:'எதுவுமில்லை'},{en:'Only memory',ta:'நினைவிடம் மட்டும்'},{en:'Random photo',ta:'சீரற்ற புகைப்படம்'}], answerIndex: 0 }
    ]
  },
  {
    topicId: 'online-shopping-fraud',
    title: { en: 'Online Fraud Awareness Quiz', ta: 'ஆன்லைன் மோசடி விழிப்புணர்வு வினாடி வினா' },
    questions: [
      { q: { en: 'What should you NEVER share with anyone?', ta: 'யாருடனும் பகிரக்கூடாதது எது?' }, options: [{en:'OTP/PIN/CVV',ta:'OTP/PIN/CVV'},{en:'Product name',ta:'பொருள் பெயர்'},{en:'Delivery city',ta:'டெலிவரி நகரம்'},{en:'Shopping list',ta:'வாங்கும் பட்டியல்'}], answerIndex: 0 },
      { q: { en: 'Where can you report cyber fraud in India?', ta: 'இந்தியாவில் சைபர் மோசடியை எங்கே புகாரளிக்கலாம்?' }, options: [{en:'cybercrime.gov.in / 1930',ta:'cybercrime.gov.in / 1930'},{en:'Local cinema',ta:'உள்ளூர் சினிமா'},{en:'Weather office',ta:'வானிலை அலுவலகம்'},{en:'None',ta:'எதுவுமில்லை'}], answerIndex: 0 },
      { q: { en: 'A safe sign of a genuine website is:', ta: 'உண்மையான இணையதளத்தின் பாதுகாப்பான அடையாளம்:' }, options: [{en:'HTTPS and correct URL',ta:'HTTPS மற்றும் சரியான URL'},{en:'No address bar',ta:'முகவரி பட்டை இல்லை'},{en:'Unbelievable discounts only',ta:'நம்பமுடியாத தள்ளுபடிகள் மட்டும்'},{en:'Asks for OTP',ta:'OTP கேட்கிறது'}], answerIndex: 0 }
    ]
  },
  {
    topicId: 'return-refund-cancellation',
    title: { en: 'Return, Refund & Cancellation Quiz', ta: 'திரும்பப் பெறுதல்/பணத்திரும்பல் வினாடி வினா' },
    questions: [
      { q: { en: 'If a seller cancels after payment, you should get:', ta: 'பணம் செலுத்திய பின் விற்பனையாளர் ரத்து செய்தால், நீங்கள் பெற வேண்டும்:' }, options: [{en:'Full refund',ta:'முழு பணத்திரும்பல்'},{en:'No response',ta:'பதில் இல்லை'},{en:'Extra charges',ta:'கூடுதல் கட்டணம்'},{en:'Only a coupon always',ta:'எப்போதும் கூப்பன் மட்டும்'}], answerIndex: 0 },
      { q: { en: 'What helps when raising a refund claim?', ta: 'பணத்திரும்பல் கோரிக்கையில் என்ன உதவும்?' }, options: [{en:'Photos/videos and order ID',ta:'புகைப்படங்கள்/வீடியோ மற்றும் ஆர்டர் ஐடி'},{en:'Deleting evidence',ta:'ஆதாரத்தை நீக்குவது'},{en:'Ignoring the issue',ta:'பிரச்சனையை புறக்கணிப்பது'},{en:'Sharing OTP',ta:'OTP பகிர்வது'}], answerIndex: 0 },
      { q: { en: 'For a damaged product received online, you can ask for:', ta: 'ஆன்லைனில் கிடைத்த சேதமடைந்த பொருளுக்கு நீங்கள் கேட்கலாம்:' }, options: [{en:'Replacement or refund',ta:'மாற்று அல்லது பணத்திரும்பல்'},{en:'Nothing',ta:'எதுவுமில்லை'},{en:'A penalty',ta:'அபராதம்'},{en:'To pay again',ta:'மீண்டும் பணம் செலுத்த'}], answerIndex: 0 }
    ]
  },
  {
    topicId: 'legal-awareness-complaints',
    title: { en: 'Legal Awareness Quiz', ta: 'சட்ட விழிப்புணர்வு வினாடி வினா' },
    questions: [
      { q: { en: 'Which portal can be used to file consumer complaints online?', ta: 'நுகர்வோர் புகார்களை ஆன்லைனில் பதிவு செய்ய எந்த தளம் பயன்படும்?' }, options: [{en:'E-Daakhil (edaakhil.nic.in)',ta:'ஈ-தாக்கல் (edaakhil.nic.in)'},{en:'Random blog',ta:'சீரற்ற வலைப்பதிவு'},{en:'Gaming site',ta:'கேமிங் தளம்'},{en:'None',ta:'எதுவுமில்லை'}], answerIndex: 0 },
      { q: { en: 'National Consumer Helpline number is:', ta: 'தேசிய நுகர்வோர் உதவி மைய எண்:' }, options: [{en:'1915',ta:'1915'},{en:'9999',ta:'9999'},{en:'1000',ta:'1000'},{en:'5555'}], answerIndex: 0 },
      { q: { en: 'Consumer complaint should generally be filed within:', ta: 'நுகர்வோர் புகார் பொதுவாக எவ்வளவு காலத்திற்குள் அளிக்க வேண்டும்?' }, options: [{en:'2 years from cause of action',ta:'காரணம் ஏற்பட்ட 2 ஆண்டுகளுக்குள்'},{en:'20 years',ta:'20 ஆண்டுகள்'},{en:'1 day only',ta:'1 நாள் மட்டும்'},{en:'No time limit ever',ta:'கால வரம்பு இல்லை'}], answerIndex: 0 }
    ]
  },
  {
    topicId: 'safe-online-payments',
    title: { en: 'Safe Payments Quiz', ta: 'பாதுகாப்பான கட்டண வினாடி வினா' },
    questions: [
      { q: { en: 'Before approving a UPI collect request you should:', ta: 'UPI collect கோரிக்கையை அனுமதிக்கும் முன் நீங்கள்:' }, options: [{en:'Verify receiver and reason',ta:'பெறுநர் மற்றும் காரணத்தை சரிபார்க்க வேண்டும்'},{en:'Approve blindly',ta:'பார்க்காமல் அனுமதிக்க வேண்டும்'},{en:'Share PIN',ta:'PIN பகிர வேண்டும்'},{en:'Ignore bank alerts',ta:'வங்கி எச்சரிக்கைகளை புறக்கணிக்க வேண்டும்'}], answerIndex: 0 },
      { q: { en: 'If unauthorized transaction happens, first step is:', ta: 'அங்கீகரிக்கப்படாத பரிவர்த்தனை நடந்தால் முதல் படி:' }, options: [{en:'Block card/UPI and inform bank',ta:'கார்டு/UPI-ஐ block செய்து வங்கிக்கு தெரிவிக்கவும்'},{en:'Wait a month',ta:'ஒரு மாதம் காத்திருக்கவும்'},{en:'Post OTP online',ta:'OTP-ஐ ஆன்லைனில் பதிவிடவும்'},{en:'Do nothing',ta:'எதுவும் செய்ய வேண்டாம்'}], answerIndex: 0 },
      { q: { en: 'A safe payment page usually has:', ta: 'பாதுகாப்பான கட்டண பக்கத்தில் பொதுவாக இருக்கும்:' }, options: [{en:'HTTPS lock',ta:'HTTPS lock'},{en:'No URL',ta:'URL இல்லை'},{en:'Spelling mistakes only',ta:'எழுத்து பிழைகள் மட்டும்'},{en:'Requests for OTP by stranger',ta:'அந்நியரால் OTP கோரிக்கை'}], answerIndex: 0 }
    ]
  },
  {
    topicId: 'warranty-guarantee',
    title: { en: 'Warranty & Guarantee Quiz', ta: 'உத்தரவாதம் & கேரண்டி வினாடி வினா' },
    questions: [
      { q: { en: 'Which document is important for warranty claims?', ta: 'உத்தரவாத கோரிக்கைக்கு முக்கிய ஆவணம் எது?' }, options: [{en:'Invoice/warranty card',ta:'ரசீது/உத்தரவாத அட்டை'},{en:'Old newspaper',ta:'பழைய செய்தித்தாள்'},{en:'Game score',ta:'விளையாட்டு மதிப்பெண்'},{en:'None',ta:'எதுவுமில்லை'}], answerIndex: 0 },
      { q: { en: 'A guarantee is generally:', ta: 'கேரண்டி பொதுவாக:' }, options: [{en:'A promise of quality/performance',ta:'தரம்/செயல்திறன் பற்றிய வாக்குறுதி'},{en:'A tax',ta:'ஒரு வரி'},{en:'A shipping fee',ta:'ஷிப்பிங் கட்டணம்'},{en:'A scam always',ta:'எப்போதும் மோசடி'}], answerIndex: 0 },
      { q: { en: 'For defective product you may claim:', ta: 'குறைபாடுள்ள பொருளுக்கு நீங்கள் கோரலாம்:' }, options: [{en:'Repair/replacement/refund/compensation',ta:'சரிசெய்தல்/மாற்று/பணத்திரும்பல்/இழப்பீடு'},{en:'Nothing at all',ta:'எதுவுமில்லை'},{en:'Extra payment',ta:'கூடுதல் கட்டணம்'},{en:'Punishment for yourself',ta:'உங்களுக்கே தண்டனை'}], answerIndex: 0 }
    ]
  }
];

async function seedData() {
  let addedTopics = 0;
  let updatedTopics = 0;
  for (const t of [...topics, ...extraTopics]) {
    const existing = await Topic.findOne({ id: t.id });
    if (!existing) { await Topic.create(t); addedTopics++; }
    else if (existing.title?.ta !== t.title?.ta || existing.icon !== t.icon) {
      await Topic.findByIdAndUpdate(existing._id, t);
      updatedTopics++;
    }
  }
  if (addedTopics || updatedTopics) console.log(`Seeded ${addedTopics} topics, refreshed ${updatedTopics}`);
  let addedQuizzes = 0;
  let updatedQuizzes = 0;
  for (const q of [...quizzes, ...extraQuizzes]) {
    const existing = await Quiz.findOne({ topicId: q.topicId });
    if (!existing) { await Quiz.create(q); addedQuizzes++; }
    else if (existing.title?.ta !== q.title?.ta) {
      await Quiz.findByIdAndUpdate(existing._id, q);
      updatedQuizzes++;
    }
  }
  if (addedQuizzes || updatedQuizzes) console.log(`Seeded ${addedQuizzes} quizzes, refreshed ${updatedQuizzes}`);
  const adminEmail = 'admin@buywise.com';
  const adminExists = await User.findOne({ email: adminEmail });
  if (!adminExists) {
    await User.create({ name: 'BUYWISE Admin', email: adminEmail, password: 'Admin@123', role: 'admin', language: 'en' });
    console.log('Seeded admin user (admin@buywise.com / Admin@123)');
  }
}

module.exports = seedData;

