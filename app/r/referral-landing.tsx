"use client";

import { useEffect, useState } from "react";

type Props = { code: string; signature: string; autoLaunch: boolean };

export default function ReferralLanding({ code, signature, autoLaunch }: Props) {
  const [attempted, setAttempted] = useState(false);

  function openApp() {
    const query = new URLSearchParams();
    if (code) query.set("ref", code);
    if (signature) query.set("sig", signature);

    const fallback = `${window.location.origin}/r?${query.toString()}&launch=0`;
    const intent = `intent://referral?${query.toString()}#Intent;scheme=eurocars;package=com.eurocars.euro_cars;S.browser_fallback_url=${encodeURIComponent(fallback)};end`;
    window.location.href = intent;
    setAttempted(true);
  }

  useEffect(() => {
    if (!autoLaunch || !code || attempted) return;
    const timer = window.setTimeout(openApp, 450);
    return () => window.clearTimeout(timer);
  }, [autoLaunch, attempted, code, signature]);

  return (
    <main className="page">
      <div className="glow glow-one" aria-hidden="true" />
      <div className="glow glow-two" aria-hidden="true" />

      <section className="invite-card">
        <div className="app-icon">
          <img
            src="/euro-icon.jpg"
            alt="EURO CARS"
            width={96}
            height={96}
          />
        </div>

        <p className="brand" dir="ltr">EURO CARS</p>
        <h1>{code ? "أنت مدعو للانضمام إلى EURO CARS" : "افتح تطبيق EURO CARS"}</h1>
        <p className="description">
          {code
            ? "تم استلام دعوة المسوّق. افتح التطبيق للمتابعة، وسيبقى رمز الدعوة محفوظاً أثناء إنشاء حساب الورشة."
            : "تابع إلى التطبيق للوصول إلى خدمات قطع السيارات الأوروبية."}
        </p>

        {code ? (
          <div className="code-box">
            <span>رمز الدعوة</span>
            <strong dir="ltr">{code}</strong>
          </div>
        ) : null}

        {code ? (
          <>
          <a
            className="open-button"
            href="#open-app"
            onClick={(event) => {
              event.preventDefault();
              openApp();
            }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path d="M14 3h7v7M10 14 21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
            </svg>
            فتح تطبيق EURO CARS
          </a>
          <a className="download-button" href="/r?launch=0">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v3h16v-3" />
            </svg>
            تحميل التطبيق
          </a>
          </>
        ) : (
          <div className="store-options">
            <div className="store-option">
              <p className="store-caption">لأجهزة Android</p>
              <a
                className="store-badge google-badge"
                href="https://play.google.com/store/apps/details?id=com.eurocars.euro_cars"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تحميل EURO CARS من Google Play"
              >
                <svg className="badge-icon google-icon" viewBox="0 0 48 48" aria-hidden="true">
                  <defs>
                    <clipPath id="play-mark-clip">
                      <path d="M7.2 4.5c-.9.5-1.4 1.5-1.4 3v33c0 1.5.5 2.5 1.4 3L40.5 26c2.1-1.2 2.1-2.8 0-4L7.2 4.5Z"/>
                    </clipPath>
                  </defs>
                  <g clipPath="url(#play-mark-clip)">
                    <path fill="#00D6FF" d="M5.8 4.5 25.2 24 5.8 43.5Z"/>
                    <path fill="#00F076" d="M5.8 4.5 31.5 17.8 25.2 24Z"/>
                    <path fill="#FFCE00" d="m31.5 17.8 11 5.7c1.1.6 1.1 1.4 0 2l-11 5.7L25.2 24Z"/>
                    <path fill="#FF3B4D" d="M5.8 43.5 31.5 30.2 25.2 24Z"/>
                  </g>
                </svg>
                <span className="badge-copy"><small>احصل عليه من</small><strong>Google Play</strong></span>
              </a>
            </div>

            <div className="store-option">
              <p className="store-caption">لأجهزة iPhone و iPad</p>
              <div className="store-badge disabled-badge" aria-disabled="true">
                <svg className="badge-icon apple-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d="M16.7 12.8c0-2 1.6-3 1.7-3.1a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.3.7-2.9.7s-1.5-.7-2.5-.7a3.9 3.9 0 0 0-3.3 2c-1.4 2.4-.4 6 1 8 .7 1 1.5 2 2.5 2s1.3-.6 2.5-.6 1.5.6 2.5.6 1.7-.9 2.4-1.9a8 8 0 0 0 1.1-2.2 3.5 3.5 0 0 1-2.1-3.2ZM14.8 6.8a3.6 3.6 0 0 0 .8-2.6 3.7 3.7 0 0 0-2.4 1.2 3.4 3.4 0 0 0-.8 2.5 3.1 3.1 0 0 0 2.4-1.1Z"/>
                </svg>
                <span className="badge-copy"><small>قريباً على</small><strong>App Store</strong></span>
                <span className="coming-soon">قريباً</span>
              </div>
            </div>

            <div className="store-option">
              <p className="store-caption">تثبيت مباشر على iPhone بدون App Store</p>
              <a
                className="store-badge pwa-badge"
                href="https://euro-parts-pwa.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="فتح نسخة الويب لتثبيت EURO CARS على iPhone"
              >
                <svg className="badge-icon pwa-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="5" y="2.5" width="14" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.8"/>
                  <path d="M10 18.2h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                <span className="badge-copy"><small>نسخة الويب</small><strong>تثبيت PWA</strong></span>
                <svg className="external-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M14 4h6v6M20 4l-9 9M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        )}

        <p className="hint">
          {code
            ? "إذا لم يفتح التطبيق، تأكد من تثبيته ثم اضغط زر الفتح مرة أخرى."
            : "اختر طريقة التثبيت المناسبة لجهازك، ويمكن لمستخدمي iPhone تثبيت نسخة الويب مباشرة."}
        </p>
        <div className="separator" />
        <p className="footer">EURO CARS · قطع السيارات الأوروبية</p>
      </section>
    </main>
  );
}
