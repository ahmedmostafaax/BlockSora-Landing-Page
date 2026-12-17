import SiteHeader from '@/components/SiteHeader';
import PageEffects from '@/components/PageEffects';

export const metadata = {
  title: "تواصل معنا | Blocksora",
  description: "قولنا على مشروعك. نموذج تواصل وواتساب وإيميل.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader current="contact" />
      <main id="top">
<section className="phero"><div className="wrap"><div><p className="crumbs"><a href="/">الرئيسية</a> / تواصل معنا</p><span className="bar"></span>
<h1>تواصل معنا. <span className="accent">قولنا على مشروعك.</span></h1>
<p className="lead">املا النموذج أو كلمنا واتساب. هنرد عليك ونحدد الخطوة الجاية.</p></div>
<div className="art" aria-hidden="true"><svg viewBox="0 0 200 200"><polygon points="100.0,90.0 124.0,103.6 100.0,117.2 76.0,103.6" fill="#12A39A" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="76.0,103.6 100.0,117.2 100.0,144.4 76.0,130.8" fill="#0A5558" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="100.0,117.2 124.0,103.6 124.0,130.8 100.0,144.4" fill="#06383A" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="124.0,103.6 148.0,117.2 124.0,130.8 100.0,117.2" fill="#12A39A" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="100.0,117.2 124.0,130.8 124.0,158.0 100.0,144.4" fill="#0A5558" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="124.0,130.8 148.0,117.2 148.0,144.4 124.0,158.0" fill="#06383A" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="76.0,103.6 100.0,117.2 76.0,130.8 52.0,117.2" fill="#12A39A" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="52.0,117.2 76.0,130.8 76.0,158.0 52.0,144.4" fill="#0A5558" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="76.0,130.8 100.0,117.2 100.0,144.4 76.0,158.0" fill="#06383A" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="100.0,62.8 124.0,76.4 100.0,90.0 76.0,76.4" fill="#F6F8F8" stroke="#C5CECE" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="76.0,76.4 100.0,90.0 100.0,117.2 76.0,103.6" fill="#E3E8E8" stroke="#C5CECE" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="100.0,90.0 124.0,76.4 124.0,103.6 100.0,117.2" fill="#C5CECE" stroke="#C5CECE" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="100.0,117.2 124.0,130.8 100.0,144.4 76.0,130.8" fill="#12A39A" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="76.0,130.8 100.0,144.4 100.0,171.6 76.0,158.0" fill="#0A5558" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="100.0,144.4 124.0,130.8 124.0,158.0 100.0,171.6" fill="#06383A" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="124.0,76.4 148.0,90.0 124.0,103.6 100.0,90.0" fill="#12A39A" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="100.0,90.0 124.0,103.6 124.0,130.8 100.0,117.2" fill="#0A5558" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="124.0,103.6 148.0,90.0 148.0,117.2 124.0,130.8" fill="#06383A" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="76.0,76.4 100.0,90.0 76.0,103.6 52.0,90.0" fill="#F6F8F8" stroke="#C5CECE" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="52.0,90.0 76.0,103.6 76.0,130.8 52.0,117.2" fill="#E3E8E8" stroke="#C5CECE" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="76.0,103.6 100.0,90.0 100.0,117.2 76.0,130.8" fill="#C5CECE" stroke="#C5CECE" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="100.0,90.0 124.0,103.6 100.0,117.2 76.0,103.6" fill="#FF9A5C" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="76.0,103.6 100.0,117.2 100.0,144.4 76.0,130.8" fill="#FF5A0F" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="100.0,117.2 124.0,103.6 124.0,130.8 100.0,144.4" fill="#C2410A" stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinejoin="round"/></svg></div></div></section>
<section className="contact" aria-labelledby="ct"><div className="wrap page">
 <div>
  <h2 id="ct">طرق التواصل</h2>
  <p className="lead" style={{marginTop: '12px'}}>اختار الأسهل ليك.</p>
  <div style={{marginTop: '22px'}}><a className="btn btn-wa" href="https://wa.me/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1112 20.5a8.5 8.5 0 01-4-1l-4.5 1z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-1.9-1.3-2.3-2.3l.8-1-1-2z"/></svg>كلمنا على واتساب</a></div>
  <div className="channels">
   <div className="chan"><div className="ibox"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#ic-mail"/></svg></div><div><small>الإيميل</small><a className="en" dir="ltr" href="mailto:hello@blocksora.com">hello@blocksora.com</a></div></div>
   <div className="chan"><div className="ibox"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#ic-phone"/></svg></div><div><small>الموبايل</small><span className="en" dir="ltr">+20 000 000 0000</span></div></div>
   <div className="chan"><div className="ibox"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#ic-web"/></svg></div><div><small>الموقع</small><a className="en" dir="ltr" href="https://blocksora.com">blocksora.com</a></div></div>
  </div>
 </div>
 <form className="cform" id="f-form" noValidate data-email="hello@blocksora.com" aria-describedby="f-status">
   <div className="row2">
    <div className="field"><label htmlFor="f-name">الاسم</label><input id="f-name" name="name" autoComplete="name" data-rule="name" aria-describedby="f-name-err" /><p className="err" id="f-name-err" role="alert"></p></div>
    <div className="field"><label htmlFor="f-phone">رقم الموبايل</label><input id="f-phone" name="phone" type="tel" dir="ltr" className="ltr-in" autoComplete="tel" placeholder="+20 000 000 0000" data-rule="phone" aria-describedby="f-phone-err" /><p className="err" id="f-phone-err" role="alert"></p></div>
   </div>
   <div className="field"><label htmlFor="f-email">الإيميل <span className="opt">(اختياري)</span></label><input id="f-email" name="email" type="email" dir="ltr" className="ltr-in" autoComplete="email" placeholder="name@example.com" data-rule="email" aria-describedby="f-email-err" /><p className="err" id="f-email-err" role="alert"></p></div>
   <div className="field"><label htmlFor="f-service">محتاج إيه؟</label>
    <select id="f-service" name="service" data-rule="service" aria-describedby="f-service-err"><option value="">اختار الخدمة</option><option>تسويق ومحتوى وسوشيال ميديا</option><option>هوية بصرية وتصميم وفيديو</option><option>موقع أو متجر إلكتروني</option><option>نظام مخصص أو ERP أو موارد بشرية</option><option>بناء وتسويق مع بعض</option><option>مش متأكد، عايز أستشير</option></select><p className="err" id="f-service-err" role="alert"></p></div>
   <div className="field"><label htmlFor="f-msg">حكيلنا عن مشروعك</label><textarea id="f-msg" name="message" data-rule="message" aria-describedby="f-msg-err"></textarea><p className="err" id="f-msg-err" role="alert"></p></div>
   <button className="btn btn-primary" type="submit">ابعت الطلب</button>
   <p className="status" id="f-status" role="status" aria-live="polite"></p>
  </form>
</div></section>
</main>
      <PageEffects />
    </>
  );
}
