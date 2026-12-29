const extraQuizzes = [
  {
    topicId: 'dark-patterns-misleading-ads',
    title: { en: 'Dark Patterns Quiz', ta: 'இருண்ட வடிவமைப்புகள் வினாடி வினா' },
    questions: [
      { q: { en: 'A pre-ticked insurance box at checkout is an example of:', ta: 'கட்டணத்தின் போது முன்-தேர்ந்தெடுக்கப்பட்ட காப்பீடு பெட்டி எதற்கு எடுத்துக்காட்டு?' }, options: [{en:'Forced add-on / dark pattern',ta:'கட்டாய சேர்க்கை / இருண்ட வடிவமைப்பு'},{en:'Good UX',ta:'நல்ல பயனர் அனுபவம்'},{en:'Legal requirement',ta:'சட்டத் தேவை'},{en:'Free gift',ta:'இலவச பரிசு'}], answerIndex: 0 },
      { q: { en: 'What should you do before paying when fees appear only at the last step?', ta: 'கடைசி படியில் மட்டும் கட்டணங்கள் தெரிந்தால் என்ன செய்ய வேண்டும்?' }, options: [{en:'Check total and screenshot/report if misleading',ta:'மொத்த தொகையைச் சரிபார்த்து ஏமாற்றமாக இருந்தால் புகாரளிக்கவும்'},{en:'Pay immediately',ta:'உடனே பணம் செலுத்தவும்'},{en:'Ignore it',ta:'புறக்கணிக்கவும்'},{en:'Share OTP',ta:'OTP பகிரவும்'}], answerIndex: 0 },
      { q: { en: 'Resetting countdown timers are used to create:', ta: 'மீண்டும் தொடங்கும் கவுண்டவுன் எதை உருவாக்க பயன்படுகிறது?' }, options: [{en:'False urgency',ta:'பொய் அவசரம்'},{en:'Better discounts',ta:'சிறந்த தள்ளுபடி'},{en:'Free shipping',ta:'இலவச ஷிப்பிங்'},{en:'Warranty',ta:'உத்தரவாதம்'}], answerIndex: 0 }
    ]
  },
  {
    topicId: 'grievance-escalation',
    title: { en: 'Grievance Escalation Quiz', ta: 'புகார் படிநிலை வினாடி வினா' },
    questions: [
      { q: { en: 'After customer care fails, who should you contact next?', ta: 'கஸ்டமர் கேர் தீர்க்கவில்லை என்றால் அடுத்ததாக யாரை அணுக வேண்டும்?' }, options: [{en:'Grievance Officer of the platform',ta:'தளத்தின் குறைதீர்ப்பு அதிகாரி'},{en:'No one',ta:'யாரையுமில்லை'},{en:'A random influencer',ta:'சீரற்ற இன்ஃப்ளூயன்சர்'},{en:'Delivery agent',ta:'டெலிவரி ஏஜெண்ட்'}], answerIndex: 0 },
      { q: { en: 'Which helpline offers free consumer conciliation?', ta: 'இலவச நுகர்வோர் சமரசம் வழங்கும் உதவி எண் எது?' }, options: [{en:'1915 (NCH)',ta:'1915 (NCH)'},{en:'1930 (Cyber)',ta:'1930 (சைபர்)'},{en:'112 only',ta:'112 மட்டும்'},{en:'100',ta:'100'}], answerIndex: 0 },
      { q: { en: 'Why send complaints in writing?', ta: 'புகார்களை எழுத்துப்பூர்வமாக அனுப்புவது ஏன்?' }, options: [{en:'To keep a timestamped record',ta:'நேரப் பதிவு ஆதாரம் வைத்திருக்க'},{en:'To lose evidence',ta:'ஆதாரத்தை இழக்க'},{en:'To delay',ta:'தாமதப்படுத்த'},{en:'No reason',ta:'காரணம் இல்லை'}], answerIndex: 0 }
    ]
  },
  {
    topicId: 'digital-invoices-evidence',
    title: { en: 'Digital Evidence Quiz', ta: 'டிஜிட்டல் ஆதார வினாடி வினா' },
    questions: [
      { q: { en: 'Which document proves the seller, price and date of purchase?', ta: 'விற்பனையாளர், விலை மற்றும் தேதியை நிரூபிக்கும் ஆவணம் எது?' }, options: [{en:'Tax/GST invoice',ta:'வரி/GST ரசீது'},{en:'Chat emoji',ta:'உரையாடல் எமோஜி'},{en:'Phone wallpaper',ta:'ஃபோன் வால்பேப்பர்'},{en:'None',ta:'எதுவுமில்லை'}], answerIndex: 0 },
      { q: { en: 'For fragile or expensive items, what is strongly recommended while opening?', ta: 'உடையக்கூடிய அல்லது விலை உயர்ந்த பொருளைத் திறக்கும்போது என்ன பரிந்துரைக்கப்படுகிறது?' }, options: [{en:'Continuous unboxing video',ta:'தொடர்ச்சியான அன்பாக்சிங் வீடியோ'},{en:'No recording',ta:'பதிவு செய்ய வேண்டாம்'},{en:'Delete package',ta:'பேக்கேஜை அழிக்கவும்'},{en:'Share OTP',ta:'OTP பகிரவும்'}], answerIndex: 0 },
      { q: { en: 'Screenshot the product listing mainly to preserve:', ta: 'பொருள் பட்டியலை ஸ்கிரீன்ஷாட் செய்வதன் நோக்கம்:' }, options: [{en:'Promises made at purchase time',ta:'வாங்கும் போது அளித்த வாக்குறுதிகள்'},{en:'Just fonts',ta:'எழுத்துருக்கள் மட்டும்'},{en:'Nothing',ta:'எதுவுமில்லை'},{en:'Battery level',ta:'பேட்டரி அளவு'}], answerIndex: 0 }
    ]
  }
];

module.exports = extraQuizzes;
