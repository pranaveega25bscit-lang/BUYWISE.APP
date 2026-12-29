import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const faqs = [
  {
    q: { en: 'What can I do if I receive a damaged or wrong item?', ta: 'சேதமடைந்த அல்லது தவறான பொருள் கிடைத்தால் என்ன செய்யலாம்?' },
    a: { en: 'Raise a return/replacement request immediately with photos and an unboxing video. Under the Consumer Protection Act, 2019 you can claim a free replacement, full refund, or compensation.', ta: 'புகைப்படங்கள் மற்றும் அன்பாக்சிங் வீடியோவுடன் உடனே திரும்பப் பெறுதல்/மாற்று கோரிக்கை எழுப்புங்கள். 2019 சட்டத்தின்படி இலவச மாற்று, முழு பணத்திரும்பல் அல்லது இழப்பீடு கோரலாம்.' }
  },
  {
    q: { en: 'Where do I report online shopping fraud?', ta: 'ஆன்லைன் ஷாப்பிங் மோசடியை எங்கே புகாரளிப்பேன்?' },
    a: { en: 'Report to your bank immediately, then file at cybercrime.gov.in or call 1930. You can also complain to National Consumer Helpline 1915 and the e-commerce platform.', ta: 'உடனே வங்கிக்கு தெரிவித்து, cybercrime.gov.in அல்லது 1930-ல் புகாரளிக்கவும். தேசிய நுகர்வோர் உதவி மையம் 1915-ல் சேர்க்கவும்.' }
  },
  {
    q: { en: 'How long do I have to file a consumer complaint?', ta: 'நுகர்வோர் புகார் அளிக்க எவ்வளவு காலம் உள்ளது?' },
    a: { en: 'Generally within 2 years from the date the cause of action arose. File online at E-Daakhil (edaakhil.nic.in) or call 1915.', ta: 'பொதுவாக பிரச்சனை ஏற்பட்ட நாளிலிருந்து 2 ஆண்டுகளுக்குள். ஈ-தாக்கல் (edaakhil.nic.in) அல்லது 1915 மூலம் பதிவு செய்யுங்கள்.' }
  },
  {
    q: { en: 'Is the information on BUYWISE legal advice?', ta: 'BUYWISE தகவல் சட்ட ஆலோசனையா?' },
    a: { en: 'No. BUYWISE provides consumer awareness and guidance only. For specific legal matters, consult a qualified advocate or the consumer commission.', ta: 'இல்லை. BUYWISE விழிப்புணர்வு மற்றும் வழிகாட்டுதல் மட்டுமே வழங்குகிறது. குறிப்பிட்ட சட்ட விஷயங்களுக்கு தகுதிவாய்ந்த வழக்கறிஞரை அணுகவும்.' }
  }
];

export default function FaqAccordion() {
  const { pick } = useLanguage();
  const [open, setOpen] = useState(null);
  return (
    <div className="faq-list">
      {faqs.map((item, i) => (
        <div className="card faq-item" key={i}>
          <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            <span>{pick(item.q)}</span><span>{open === i ? '−' : '+'}</span>
          </button>
          {open === i && <p className="muted faq-a">{pick(item.a)}</p>}
        </div>
      ))}
    </div>
  );
}
