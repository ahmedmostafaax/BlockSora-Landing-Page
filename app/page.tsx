import SiteHeader from '@/components/SiteHeader';
import PageEffects from '@/components/PageEffects';
import HeroThree from '@/components/HeroThree';

export const metadata = {
  title: "Blocksora | نبني. نسوّق. وأنت تكبر.",
  description: "Blocksora شريكك الواحد للتسويق والتكنولوجيا: برمجيات مخصصة، متاجر إلكترونية وتسويق رقمي.",
};

export default function IndexPage() {
  return (
    <>
      {/* home-only 3D layer stylesheet, same as the static page */}
      <link rel="stylesheet" href="/assets/site3d.css" />
      <HeroThree />
      <SiteHeader current="home" />
      <main id="top">
<section className="hero3d" aria-labelledby="h1">
 <div className="wrap">
  <div className="hero-copy">
   <span className="eyebrow">Marketing · Technology</span>
   <h1 id="h1">موقعك مش بيبيع؟ <span className="accent">نبنيه ونسوّقه.</span></h1>
   <p className="sub">برمجيات مخصصة، متاجر إلكترونية وتسويق رقمي. فريق واحد يبني نظامك ويسوّق له.</p>
   <div className="slogan" lang="en" dir="ltr"><span className="b">We build.</span><span className="m">We market.</span><span className="g">You grow.</span></div>
   <p className="slogan-ar">نبني. نسوّق. وأنت تكبر.</p>
   <div className="cta">
    <a className="btn btn-primary" href="/contact">ابدأ مشروعك</a>
    <a className="btn btn-outline" href="#work">شاهد أعمالنا</a>
   </div>
  </div>
  <div className="hero-stage">
   <canvas id="hero-3d" aria-hidden="true"></canvas>
   <img className="fallback" src="/assets/logo-stack.png" alt="لوجو Blocksora" width="816" height="808" />
   <span className="hero-badge"><i></i>Built in 3D</span>
  </div>
 </div>
</section>

<section className="journey" id="journey" aria-label="رحلة بناء البراند">
 <div className="stage" data-side="left">
  <div className="canvas-wrap">
   <canvas id="journey-3d" aria-hidden="true"></canvas>
   <img className="fallback" src="/assets/logo-stack.png" alt="مكعبات Blocksora بتتركّب" width="816" height="808" />
  </div>
  <div className="panels">
   <article className="panel on">
    <span className="num">01 — WHO</span>
    <h2>إحنا مين</h2>
    <p>شركة تسويق وتكنولوجيا في مكان واحد. بنبني الأنظمة والمتاجر، ونسوّق لها. فريق واحد بدل كذا مزوّد.</p>
    <span className="chip" dir="ltr">Build + Market</span>
   </article>
   <article className="panel">
    <span className="num">02 — WHAT</span>
    <h2>بنعمل إيه</h2>
    <p>برمجيات مخصصة وأنظمة ERP وكاشير، متاجر على سلة و Shopify و WordPress، وتسويق رقمي ومحتوى وميديا باينج و SEO.</p>
    <span className="chip">ست خدمات، فريق واحد</span>
   </article>
   <article className="panel">
    <span className="num">03 — HOW</span>
    <h2>كل خدمة بلوك</h2>
    <p>كل خدمة مكعب، والمكعبات بتتركّب فوق بعض. كل ما نزود بلوك، الشكل بيكمل لحد ما يبقى البراند كامل.</p>
    <span className="chip">المكعبات بتجمّع اللوجو</span>
   </article>
   <article className="panel">
    <span className="num">04 — RESULT</span>
    <h2>والنتيجة: البراند كامل</h2>
    <p>لوجو Blocksora جاهز: بناء، تسويق، ونمو. <span className="en" dir="ltr">We build. We market. You grow.</span></p>
    <a className="chip" href="/contact">ابدأ مشروعك</a>
   </article>
  </div>
  <div className="rail" aria-hidden="true">
   <span className="jstep on"></span><span className="jstep"></span><span className="jstep"></span><span className="jstep"></span>
   <span className="jcount">01 / 04</span>
  </div>
  <span className="hint">انزل تحت</span>
 </div>
</section>

<section id="pillars" aria-labelledby="pt">
 <div className="wrap">
  <div className="head"><span className="eyebrow">Build · Market · Grow</span><span className="bar"></span><h2 id="pt">كل خدمة بلوك. والبلوكات بتتركّب فوق بعض.</h2></div>
  <div className="pillars">
   <article className="pillar build">
    <div className="tag"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ic-code"/></svg>Build</div>
    <div className="ar">نبني</div>
    <ul><li>برمجيات مخصصة</li><li>أنظمة ERP</li><li>أنظمة كاشير POS</li><li>متاجر إلكترونية</li><li>WordPress</li><li>سلة و Shopify</li></ul>
   </article>
   <article className="pillar market">
    <div className="tag"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ic-mega"/></svg>Market</div>
    <div className="ar">نسوّق</div>
    <ul><li>تسويق رقمي</li><li>صناعة المحتوى</li><li>ميديا باينج</li><li>إدارة السوشيال ميديا</li><li>SEO وتحسين محركات البحث</li></ul>
   </article>
   <article className="pillar grow">
    <div className="tag"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ic-chart"/></svg>Grow</div>
    <div className="ar">وأنت تكبر</div>
    <ul><li>مبيعات أعلى</li><li>ظهور أقوى للعلامة</li><li>شغل منظم وأسهل</li><li>شريك واحد بدل كذا مزوّد</li></ul>
   </article>
  </div>
 </div>
</section>

<section id="how" className="steps-sec" style={{background: 'var(--n50)'}} aria-labelledby="ht">
 <div className="wrap">
  <div className="head"><span className="eyebrow">How we work</span><span className="bar"></span><h2 id="ht">إزاي بنشتغل. أربع خطوات.</h2></div>
  <div className="steps">
   <div className="step"><span className="n">01</span><h3>نسمع</h3><p>نفهم شغلك وهدفك وعملاءك قبل أي حاجة.</p></div>
   <div className="step"><span className="n">02</span><h3>نخطط</h3><p>نحدد المطلوب بالظبط: نظام، متجر، حملة أو الاتنين.</p></div>
   <div className="step"><span className="n">03</span><h3>نبني</h3><p>نبني ونسلّمك على مراحل، وتشوف الشغل وهو بيتعمل.</p></div>
   <div className="step"><span className="n">04</span><h3>نسوّق ونكبّر</h3><p>نطلق الحملات ونتابع النتايج ونطوّر معاك.</p></div>
  </div>
 </div>
</section>

<section className="why" aria-labelledby="wt">
 <div className="wrap">
  <div>
   <span className="eyebrow">Why one partner</span><span className="bar"></span>
   <h2 id="wt">ليه شريك واحد بدل كذا مزوّد؟</h2>
   <p className="lead" style={{marginTop: '14px'}}>مبرمج في مكان ومسوّق في مكان تاني؟ كل واحد بيفهم نص الصورة. عندنا الصورة كاملة.</p>
   <div className="cmp">
    <div className="x"><b>كذا مزوّد</b>رسايل كتير، مسؤوليات مشتتة.</div>
    <div className="v"><b>Blocksora</b>فريق واحد، مسؤول واحد.</div>
   </div>
  </div>
  <ul>
   <li><strong>نظام وتسويق على نفس الخطة</strong><span>اللي بيبني متجرك عارف الحملات اللي جاية، واللي بيسوّق عارف المتجر من جوه.</span></li>
   <li><strong>نقطة تواصل واحدة</strong><span>كلمة واحدة تكفي. مفيش حد يرمي المسؤولية على التاني.</span></li>
   <li><strong>رسالة واحدة للعلامة</strong><span>الموقع والمحتوى والإعلانات بنفس الصوت والشكل.</span></li>
   <li><strong>شغل منظم وأسهل</strong><span>فاتورة وخطة ومتابعة في مكان واحد.</span></li>
  </ul>
 </div>
</section>

<section id="work" aria-labelledby="wkt">
 <div className="wrap">
  <div className="head"><span className="eyebrow">Work</span><span className="bar"></span><h2 id="wkt">أعمالنا</h2><p className="lead" style={{marginTop: '10px'}}>الأماكن دي محجوزة لمشاريعنا. بنضيفها بعد موافقة العملاء.</p></div>
  <div className="work">
   <article className="card"><div className="ph"><em>مكان مخصص</em><svg viewBox="0 0 130 140" aria-hidden="true"><polygon points="65.0,5.0 125.0,39.0 65.0,73.0 5.0,39.0" fill="#12A39A"/><polygon points="5.0,39.0 65.0,73.0 65.0,141.0 5.0,107.0" fill="#0A5558"/><polygon points="65.0,73.0 125.0,39.0 125.0,107.0 65.0,141.0" fill="#06383A"/></svg></div><div className="body"><h3>مشروع برمجيات</h3><p>مساحة لدراسة حالة: المشكلة، الحل، النتيجة.</p></div></article>
   <article className="card"><div className="ph"><em>مكان مخصص</em><svg viewBox="0 0 130 140" aria-hidden="true"><polygon points="65.0,5.0 125.0,39.0 65.0,73.0 5.0,39.0" fill="#F6F8F8" stroke="#C5CECE" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="5.0,39.0 65.0,73.0 65.0,141.0 5.0,107.0" fill="#E3E8E8" stroke="#C5CECE" strokeWidth="0.8" strokeLinejoin="round"/><polygon points="65.0,73.0 125.0,39.0 125.0,107.0 65.0,141.0" fill="#C5CECE" stroke="#C5CECE" strokeWidth="0.8" strokeLinejoin="round"/></svg></div><div className="body"><h3>مشروع متجر إلكتروني</h3><p>مساحة لدراسة حالة: المشكلة، الحل، النتيجة.</p></div></article>
   <article className="card"><div className="ph"><em>مكان مخصص</em><svg viewBox="0 0 130 140" aria-hidden="true"><polygon points="65.0,5.0 125.0,39.0 65.0,73.0 5.0,39.0" fill="#FF9A5C"/><polygon points="5.0,39.0 65.0,73.0 65.0,141.0 5.0,107.0" fill="#FF5A0F"/><polygon points="65.0,73.0 125.0,39.0 125.0,107.0 65.0,141.0" fill="#C2410A"/></svg></div><div className="body"><h3>مشروع تسويق</h3><p>مساحة لدراسة حالة: المشكلة، الحل، النتيجة.</p></div></article>
  </div>
 </div>
</section>

<section id="packages" className="pk-sec" aria-labelledby="pkt">
 <div className="wrap">
  <div className="head"><span className="eyebrow">Packages</span><span className="bar"></span><h2 id="pkt">باقات على قد مشروعك</h2><p className="lead" style={{marginTop: '10px'}}>كل مشروع له حجمه. نسمعك ونديك سعر واضح.</p></div>
  <div className="tiers">
   <article className="tier"><span className="nm">BUILD</span><h3>باقة البناء</h3><p>سوفت وير ومتاجر.</p><div className="price">حسب المشروع</div>
    <ul><li>برمجيات وأنظمة ERP</li><li>أنظمة كاشير POS</li><li>متجر على سلة أو Shopify أو WordPress</li></ul><a className="btn btn-outline" href="#contact">اطلب عرض</a></article>
   <article className="tier feat"><span className="badge">الأكثر توازنًا</span><span className="nm">BUILD + MARKET</span><h3>باقة النمو</h3><p>نبني ونسوّق مع بعض.</p><div className="price">حسب المشروع</div>
    <ul><li>كل خدمات البناء</li><li>تسويق رقمي وميديا باينج</li><li>محتوى وإدارة سوشيال ميديا</li><li>SEO</li></ul><a className="btn btn-primary" href="#contact">ابدأ مشروعك</a></article>
   <article className="tier"><span className="nm">MARKET</span><h3>باقة التسويق</h3><p>لو عندك موقع أو متجر جاهز.</p><div className="price">حسب المشروع</div>
    <ul><li>تسويق رقمي وميديا باينج</li><li>صناعة المحتوى</li><li>إدارة السوشيال ميديا و SEO</li></ul><a className="btn btn-outline" href="#contact">اطلب عرض</a></article>
  </div>
 </div>
</section>

<section id="contact" className="contact" aria-labelledby="ct">
 <div className="wrap">
  <div>
   <span className="eyebrow">Contact</span><span className="bar"></span>
   <h2 id="ct">قولنا على مشروعك.</h2>
   <p className="lead" style={{marginTop: '12px'}}>املا النموذج أو كلمنا واتساب. هنرد عليك ونحدد الخطوة الجاية.</p>
   <p className="or">أو تواصل مباشر</p>
   <a className="btn btn-wa" href="https://wa.me/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1112 20.5a8.5 8.5 0 01-4-1l-4.5 1z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-1.9-1.300-2.300-2.300l.8-1-1-2z"/></svg>كلمنا على واتساب</a>
   <div className="direct"><a className="en" dir="ltr" href="mailto:hello@blocksora.com">hello@blocksora.com</a></div>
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
 </div>
</section>
</main>
      <PageEffects />
    </>
  );
}
