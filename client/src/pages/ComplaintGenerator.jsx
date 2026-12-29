import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function ComplaintGenerator() {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    orderId: '',
    seller: '',
    date: new Date().toISOString().slice(0, 10),
    issue: 'defective',
    details: '',
    relief: 'refund'
  });
  const [draft, setDraft] = useState('');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const generate = (e) => {
    e.preventDefault();
    const issueLabels = {
      defective: { en: 'defective / damaged product', ta: 'குறைபாடுள்ள / சேதமடைந்த பொருள்' },
      wrong: { en: 'wrong item delivered', ta: 'தவறான பொருள் டெலிவரி' },
      refund: { en: 'refund not credited', ta: 'பணத்திரும்பல் வரவில்லை' },
      fraud: { en: 'online shopping fraud', ta: 'ஆன்லைன் ஷாப்பிங் மோசடி' },
      cancellation: { en: 'order cancelled without refund', ta: 'பணத்திரும்பல் இல்லாமல் ஆர்டர் ரத்து' }
    };
    const reliefLabels = {
      refund: { en: 'full refund', ta: 'முழு பணத்திரும்பல்' },
      replacement: { en: 'replacement of the product', ta: 'பொருள் மாற்றம்' },
      compensation: { en: 'refund along with compensation for losses', ta: 'பணத்திரும்பல் மற்றும் இழப்பீடு' }
    };
    const il = issueLabels[form.issue][lang];
    const rl = reliefLabels[form.relief][lang];

    const text = lang === 'ta'
      ? `தேதி: ${form.date}\n\nந्यாயவு/குறைதீர்ப்பு அதிகாரி\n${form.seller || 'ஆன்லைன் விற்பனை தளம்'}\n\nபொருள்: ஆர்டர் எண் ${form.orderId || '-'} தொடர்பான நுகர்வோர் புகார்\n\nஅன்புள்ளவர்,\n\nநான் ${form.name}, ${form.email} மின்னஞ்சல் மற்றும் ${form.phone || '-'} தொலைபேசி எண் கொண்ட நுகர்வோர். ${form.date} அன்று ${form.seller || 'ஆன்லைன் தளம்'} மூலம் ${form.orderId || '-'} ஆர்டர் எண்ணில் பொருள் வாங்கினேன். டெலிவரியின் போது ${il} ஏற்பட்டது.\n\nவிவரம்: ${form.details || 'விவரம் குறிப்பிடப்படவில்லை'}\n\nஎனவே, நுகர்வோர் பாதுகாப்பு சட்டம், 2019 மற்றும் மின்-வணிக விதிகள், 2020-இன் கீழ் ${rl} வழங்குமாறு கோருகிறேன். 30 நாட்களுக்குள் தீர்வு கிடைக்காவிட்டால் தேசிய நுகர்வோர் உதவி மையம் (1915) / ஈ-தாக்கல் (edaakhil.nic.in) மூலம் சட்ட நடவடிக்கை எடுப்பேன்.\n\nஇணைப்புகள்: ரசீது, ஆர்டர் உறுதிப்படுத்தல், பொருள்/பேக்கேஜ் புகைப்படங்கள், உரையாடல் ஸ்கிரீன்ஷாட்கள்.\n\nநன்றி,\n${form.name}\n${form.email} | ${form.phone}`
      : `Date: ${form.date}\n\nTo\nThe Grievance Officer\n${form.seller || 'Online Shopping Platform'}\n\nSubject: Consumer complaint regarding Order ID ${form.orderId || '-'}\n\nDear Sir/Madam,\n\nI, ${form.name}, resident/customer with email ${form.email} and phone ${form.phone || '-'}, am writing to complain about Order No. ${form.orderId || '-'} placed on ${form.date} through ${form.seller || 'your online platform'}. I received ${il}.\n\nDetails: ${form.details || 'Not specified'}\n\nUnder the Consumer Protection Act, 2019 and the Consumer Protection (E-Commerce) Rules, 2020, I request you to provide ${rl} within 30 days of receiving this complaint. Failing a satisfactory resolution, I will escalate the matter to the National Consumer Helpline (1915) and file a formal case via E-Daakhil (edaakhil.nic.in).\n\nEnclosures: Tax invoice, order confirmation, payment receipt, photos/video of the product and packaging, customer care correspondence.\n\nSincerely,\n${form.name}\n${form.email} | ${form.phone}`;
    setDraft(text);
  };

  const download = () => {
    const blob = new Blob([draft], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BUYWISE-complaint-${form.orderId || 'draft'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container section narrow">
      <div className="section-head"><h1>{lang === 'ta' ? 'புகார் கடிதம் உருவாக்கி' : 'Complaint Draft Generator'}</h1></div>
      <p className="muted">{lang === 'ta' ? 'உங்கள் புகாரை சட்டப்படி சரியான வடிவத்தில் தயாரித்து பதிவிறக்கம் செய்யுங்கள்.' : 'Create a structured, ready-to-send consumer complaint letter in English or Tamil.'}</p>
      <div className="card">
        <form onSubmit={generate} className="form">
          <div className="two-col">
            <label>{t('name')}<input value={form.name} onChange={set('name')} required /></label>
            <label>{t('email')}<input type="email" value={form.email} onChange={set('email')} required /></label>
            <label>{lang === 'ta' ? 'தொலைபேசி' : 'Phone'}<input value={form.phone} onChange={set('phone')} /></label>
            <label>{lang === 'ta' ? 'ஆர்டர் எண்' : 'Order ID'}<input value={form.orderId} onChange={set('orderId')} required /></label>
            <label>{lang === 'ta' ? 'விற்பனையாளர் / தளம்' : 'Seller / Platform'}<input value={form.seller} onChange={set('seller')} required /></label>
            <label>{lang === 'ta' ? 'தேதி' : 'Date'}<input type="date" value={form.date} onChange={set('date')} required /></label>
          </div>
          <label>{lang === 'ta' ? 'பிரச்சனை வகை' : 'Issue type'}
            <select value={form.issue} onChange={set('issue')}>
              <option value="defective">Defective / damaged product</option>
              <option value="wrong">Wrong item delivered</option>
              <option value="refund">Refund not credited</option>
              <option value="fraud">Online shopping fraud</option>
              <option value="cancellation">Cancelled without refund</option>
            </select>
          </label>
          <label>{lang === 'ta' ? 'விவரம்' : 'Details'}<textarea rows="4" value={form.details} onChange={set('details')} required /></label>
          <label>{lang === 'ta' ? 'கோரும் நிவாரணம்' : 'Relief sought'}
            <select value={form.relief} onChange={set('relief')}>
              <option value="refund">Full refund</option>
              <option value="replacement">Replacement</option>
              <option value="compensation">Refund + compensation</option>
            </select>
          </label>
          <button className="btn btn-primary" type="submit">{lang === 'ta' ? 'புகார் உருவாக்கு' : 'Generate Complaint'}</button>
        </form>
      </div>
      {draft && (
        <div className="card section">
          <div className="section-head"><h3>{lang === 'ta' ? 'வரைவு' : 'Your Draft'}</h3>
            <div className="row gap">
              <button className="btn btn-outline btn-sm" onClick={() => navigator.clipboard.writeText(draft)}>Copy</button>
              <button className="btn btn-primary btn-sm" onClick={download}>Download .txt</button>
            </div>
          </div>
          <pre className="complaint-draft">{draft}</pre>
        </div>
      )}
    </div>
  );
}
