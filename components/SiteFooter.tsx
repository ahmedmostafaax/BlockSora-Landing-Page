export default function SiteFooter() {
  return (
    <footer>
 <div className="wrap">
  <div className="grid">
   <div>
    <div className="logo"><img src="/assets/logo-wordmark.png" alt="Blocksora" width="190" height="40" /></div>
    <div className="slogan" lang="en" dir="ltr" style={{marginTop: '22px'}}><span className="b">We build.</span><span className="m">We market.</span><span className="g">You grow.</span></div>
    <p style={{fontWeight: '600'}}>نبني. نسوّق. وأنت تكبر.</p>
   </div>
   <div><h4>تواصل</h4><ul>
    <li><a className="en" href="https://blocksora.com" dir="ltr">blocksora.com</a></li>
    <li><a className="en" href="mailto:hello@blocksora.com" dir="ltr">hello@blocksora.com</a></li>
    <li><span className="en" dir="ltr">+20 000 000 0000</span></li></ul></div>
   <div><h4>الصفحات</h4><ul><li><a href="/">الرئيسية</a></li><li><a href="/services">خدماتنا</a></li><li><a href="/about">من نحن</a></li><li><a href="/contact">تواصل معنا</a></li></ul></div>
  </div>
  <div className="copy"><span>© Blocksora</span><span>شريكك الواحد للتسويق والتكنولوجيا.</span></div>
 </div>
</footer>
  );
}
