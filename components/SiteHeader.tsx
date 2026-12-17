const LINKS = [
  { key: 'home', href: '/', label: 'الرئيسية' },
  { key: 'services', href: '/services', label: 'خدماتنا' },
  { key: 'about', href: '/about', label: 'من نحن' },
  { key: 'contact', href: '/contact', label: 'تواصل معنا' },
];

export default function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="nav">
      <div className="wrap">
        <a href="/" className="brand" aria-label="Blocksora، الرئيسية">
          <img src="/assets/logo-wordmark.png" alt="Blocksora" width={160} height={34} />
        </a>
        <nav id="menu" className="menu" aria-label="التنقل الرئيسي">
          <ul>
            {LINKS.map((l) => (
              <li key={l.key}>
                <a href={l.href} aria-current={current === l.key ? 'page' : undefined}>{l.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary menu-cta" href="/contact">ابدأ مشروعك</a>
        </nav>
        <button className="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="فتح القائمة">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
