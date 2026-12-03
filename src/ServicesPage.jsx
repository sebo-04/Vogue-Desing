import { useState, useEffect } from 'react';
import bgImage from './assets/background.png';
const ServicesPage = () => {
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('translate', 'no');
    document.documentElement.classList.add('notranslate');

    let metaGoogle = document.querySelector('meta[name="google"]');
    if (!metaGoogle) {
      metaGoogle = document.createElement('meta');
      metaGoogle.name = 'google';
      document.head.appendChild(metaGoogle);
    }
    metaGoogle.content = 'notranslate';
  }, []);

  const services = [
    {
      id: 'presentations',
      title: 'عروض برزنتيشن',
      description: 'تصميم عروض تقديمية احترافية وجذابة لمؤتمراتكم واجتماعاتكم.',
      icon: (
        <svg viewBox="0 0 80 80" width="44" height="44" style={{ display: 'block' }}>
          <path d="M12 56 L68 56 L74 64 L6 64 Z" fill="#94a3b8" stroke="#1e293b" strokeWidth="2" />
          <rect x="32" y="58" width="16" height="3" rx="1" fill="#475569" />
          <rect x="16" y="20" width="48" height="36" rx="3" fill="#334155" stroke="#1e293b" strokeWidth="2" />
          <rect x="20" y="24" width="40" height="28" fill="#f8fafc" />
          <rect x="23" y="27" width="22" height="22" fill="#e0f2fe" />
          <polygon points="23,49 31,37 37,44 41,40 45,49" fill="#34d399" />
          <circle cx="38" cy="32" r="2.5" fill="#fbbf24" />
          <rect x="48" y="27" width="9" height="10" fill="#fb923c" rx="1" />
          <rect x="48" y="40" width="9" height="2" fill="#94a3b8" />
          <rect x="48" y="44" width="9" height="2" fill="#94a3b8" />
          <rect x="48" y="48" width="6" height="2" fill="#94a3b8" />
        </svg>
      ),
    },
    {
      id: 'research',
      title: 'بحوث جامعية',
      description: 'إعداد بحوث ودراسات جامعية دقيقة وموثقة في مختلف التخصصات.',
      icon: (
        <svg viewBox="0 0 80 80" width="44" height="44" style={{ display: 'block' }}>
          <rect x="22" y="52" width="38" height="9" rx="2" fill="#38bdf8" stroke="#1e293b" strokeWidth="2" />
          <rect x="25" y="54" width="32" height="5" fill="#f8fafc" />
          <rect x="20" y="42" width="38" height="9" rx="2" fill="#f87171" stroke="#1e293b" strokeWidth="2" />
          <rect x="23" y="44" width="32" height="5" fill="#f8fafc" />
          <rect x="24" y="32" width="38" height="9" rx="2" fill="#94a3b8" stroke="#1e293b" strokeWidth="2" />
          <rect x="27" y="34" width="32" height="5" fill="#f8fafc" />
          <polygon points="40,12 66,22 40,32 14,22" fill="#334155" stroke="#1e293b" strokeWidth="2" />
          <path d="M26 26 L26 33 C26 36 54 36 54 33 L54 26" fill="#475569" stroke="#1e293b" strokeWidth="2" />
          <path d="M58 24 L58 37" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="58" cy="38" r="2.5" fill="#fbbf24" />
        </svg>
      ),
    },
    {
      id: 'web-design',
      title: 'تصميم مواقع',
      description: 'تطوير وتصميم مواقع ويب متجاوبة وسهلة الاستخدام.',
      icon: (
        <svg viewBox="0 0 80 80" width="44" height="44" style={{ display: 'block' }}>
          <rect x="14" y="16" width="46" height="36" rx="3" fill="#f8fafc" stroke="#1e293b" strokeWidth="2" />
          <path d="M14 19 C14 17 15 16 17 16 L57 16 C59 16 60 17 60 19 L60 24 L14 24 Z" fill="#64748b" />
          <circle cx="19" cy="20" r="1.5" fill="#f87171" />
          <circle cx="24" cy="20" r="1.5" fill="#fbbf24" />
          <circle cx="29" cy="20" r="1.5" fill="#34d399" />
          <rect x="18" y="28" width="16" height="16" rx="1" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
          <rect x="38" y="28" width="18" height="3" fill="#94a3b8" />
          <rect x="38" y="34" width="18" height="3" fill="#94a3b8" />
          <rect x="38" y="40" width="12" height="3" fill="#94a3b8" />
          <rect x="10" y="42" width="26" height="20" rx="2" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2" />
          <rect x="13" y="45" width="20" height="14" fill="#38bdf8" />
          <rect x="48" y="38" width="18" height="26" rx="3" fill="#334155" stroke="#1e293b" strokeWidth="2" />
          <rect x="50" y="41" width="14" height="19" fill="#6ee7b7" />
        </svg>
      ),
    },
    {
      id: 'snap-filters',
      title: 'فلاتر سناب',
      description: 'تصميم فلاتر سناب شات إبداعية ومخصصة للمناسبات والشركات.',
      icon: (
        <div
          style={{
            width: '44px',
            height: '44px',
            backgroundColor: '#FFFC00',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg viewBox="0 0 64 64" width="32" height="32" style={{ display: 'block' }}>
            <path
              d="M32 11c-7.5 0-13 5.4-13 13.2 0 1.9.3 3.7.6 5.1-.5.3-1.2.5-1.9.5-1.4 0-2.7-.6-3.3-.6-1.1 0-2.1.8-2.1 1.9 0 1.3 1.4 2.1 3.3 2.7.7.2 1.2.6 1.2 1.2 0 .9-1.4 3.5-5.7 5.6-1.2.6-1.8 1.3-1.6 2.2.3 1.1 1.8 1.6 4.4 2 .7.1 1.1.5 1.3 1.3.3 1.2.6 2.4 1.7 2.4.8 0 1.9-.4 3.4-.4 1.8 0 3.5.5 5.4 1.6 2 1.1 4.1 1.9 6.3 1.9s4.3-.8 6.3-1.9c1.9-1.1 3.6-1.6 5.4-1.6 1.5 0 2.6.4 3.4.4 1.1 0 1.4-1.2 1.7-2.4.2-.8.6-1.2 1.3-1.3 2.6-.4 4.1-.9 4.4-2 .2-.9-.4-1.6-1.6-2.2-4.3-2.1-5.7-4.7-5.7-5.6 0-.6.5-1 1.2-1.2 1.9-.6 3.3-1.4 3.3-2.7 0-1.1-1-1.9-2.1-1.9-.6 0-1.9.6-3.3.6-.7 0-1.4-.2-1.9-.5.3-1.4.6-3.2.6-5.1C45 16.4 39.5 11 32 11z"
              fill="#FFFFFF"
              stroke="#000000"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      ),
    },
    {
      id: 'invitations',
      title: 'دعوات إلكترونية',
      description: 'تصميم بطاقات دعوة رقمية مميزة وأنيقة لجميع المناسبات.',
      icon: (
        <svg viewBox="0 0 80 80" width="44" height="44" style={{ display: 'block' }}>
          <rect x="23" y="12" width="34" height="56" rx="5" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
          <rect x="26" y="18" width="28" height="44" rx="2" fill="#e0f2fe" />
          <rect x="35" y="14.5" width="10" height="1.5" rx="0.75" fill="#64748b" />
          <rect x="30" y="22" width="20" height="4" rx="1" fill="#38bdf8" />
          <rect x="31" y="29" width="18" height="18" rx="1.5" fill="#ffffff" stroke="#0284c7" strokeWidth="1" />
          <rect x="33" y="31" width="5" height="5" fill="#1e293b" />
          <rect x="42" y="31" width="5" height="5" fill="#1e293b" />
          <rect x="33" y="40" width="5" height="5" fill="#1e293b" />
          <rect x="40" y="38" width="3" height="3" fill="#1e293b" />
          <rect x="44" y="42" width="3" height="3" fill="#1e293b" />
          <rect x="32" y="51" width="16" height="2" rx="1" fill="#64748b" />
          <rect x="35" y="55" width="10" height="2" rx="1" fill="#94a3b8" />
        </svg>
      ),
    },
  ];
  const socialLinks = [
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/profile.php?id=100094655020521&mibextid=ZbWKwL',
      bgColor: '#1877F2',
      glowColor: 'rgba(24, 119, 242, 0.85)',
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="#ffffff" style={{ display: 'block' }}>
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/vogue.dsn?rpxt=azk2d2IzbGV6dmlt',
      bgColor: '#ffffff',
      glowColor: 'rgba(225, 48, 108, 0.85)',
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" style={{ display: 'block' }}>
          <defs>
            <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f09433" />
              <stop offset="25%" stopColor="#e6683c" />
              <stop offset="50%" stopColor="#dc2743" />
              <stop offset="75%" stopColor="#cc2366" />
              <stop offset="100%" stopColor="#bc1888" />
            </linearGradient>
          </defs>
          <path
            fill="url(#ig-grad)"
            d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
          />
        </svg>
      ),
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@vogue.dsn?_r=1&_t=ZS-9BQqB5LSfWW',
      bgColor: '#000000',
      glowColor: 'rgba(37, 244, 238, 0.85)',
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" style={{ display: 'block' }}>
          <path
            fill="#25F4EE"
            d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"
            transform="translate(-0.8, -0.6)"
          />
          <path
            fill="#FE2C55"
            d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"
            transform="translate(0.8, 0.6)"
          />
          <path
            fill="#FFFFFF"
            d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"
          />
        </svg>
      ),
    },
    {
      name: 'Snapchat',
      url: 'https://www.snapchat.com/add/vogue.dsn?share_id=BWesFZyrp_4&locale=ar-AE',
      bgColor: '#FFFC00',
      glowColor: 'rgba(255, 252, 0, 0.85)',
      icon: (
        <svg viewBox="0 0 64 64" width="22" height="22" style={{ display: 'block' }}>
          <path
            d="M32 11c-7.5 0-13 5.4-13 13.2 0 1.9.3 3.7.6 5.1-.5.3-1.2.5-1.9.5-1.4 0-2.7-.6-3.3-.6-1.1 0-2.1.8-2.1 1.9 0 1.3 1.4 2.1 3.3 2.7.7.2 1.2.6 1.2 1.2 0 .9-1.4 3.5-5.7 5.6-1.2.6-1.8 1.3-1.6 2.2.3 1.1 1.8 1.6 4.4 2 .7.1 1.1.5 1.3 1.3.3 1.2.6 2.4 1.7 2.4.8 0 1.9-.4 3.4-.4 1.8 0 3.5.5 5.4 1.6 2 1.1 4.1 1.9 6.3 1.9s4.3-.8 6.3-1.9c1.9-1.1 3.6-1.6 5.4-1.6 1.5 0 2.6.4 3.4.4 1.1 0 1.4-1.2 1.7-2.4.2-.8.6-1.2 1.3-1.3 2.6-.4 4.1-.9 4.4-2 .2-.9-.4-1.6-1.6-2.2-4.3-2.1-5.7-4.7-5.7-5.6 0-.6.5-1 1.2-1.2 1.9-.6 3.3-1.4 3.3-2.7 0-1.1-1-1.9-2.1-1.9-.6 0-1.9.6-3.3.6-.7 0-1.4-.2-1.9-.5.3-1.4.6-3.2.6-5.1C45 16.4 39.5 11 32 11z"
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];
  return (
    <>
      <style>{`
- {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        html, body, #root {
          height: 100%;
          width: 100%;
          overflow: hidden;
          font-family: 'Cairo', Tahoma, Arial, sans-serif;
        }
        .service-box {
          background: rgba(15, 23, 42, 0.55);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(56, 189, 248, 0.35);
          border-radius: 14px;
          padding: 9px 14px;
          display: flex;
          flex-direction: row-reverse;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          transition: all 0.25s ease;
          cursor: default;
        }
        .service-box:hover,
        .service-box.active {
          border-color: #67e8f9;
          box-shadow: 0 0 18px rgba(56, 189, 248, 0.75), inset 0 0 10px rgba(168, 85, 247, 0.45);
        }
        .social-btn {
          width: 36px;
          height: 36px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          text-decoration: none;
        }
        .social-btn:hover {
          transform: translateY(-2px) scale(1.08);
        }
      `}</style>
      <div
        dir="rtl"
        lang="ar"
        translate="no"
        className="notranslate"
        style={{
          height: '100vh',
          width: '100vw',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0b132b',
          backgroundImage: `url(${bgImage}), linear-gradient(135deg, #09152e 0%, #16214c 50%, #2a1b4e 100%)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          color: '#ffffff',
          userSelect: 'none',
          padding: '12px 16px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(9, 18, 44, 0.35)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        <main
          style={{
            position: 'relative',
            zIndex: 1,
            width: '100%',
            maxWidth: '430px',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-evenly',
            alignItems: 'center',
          }}
        >
          <header style={{ textAlign: 'center' }}>
            <h1
              style={{
                fontSize: 'clamp(1.35rem, 3.5vh, 1.75rem)',
                fontWeight: 800,
                marginBottom: '6px',
                textShadow: '0 2px 8px rgba(0,0,0,0.5)',
              }}
            >
              خدماتنا الاحترافية الشاملة
            </h1>
            <p
              style={{
                fontSize: 'clamp(0.75rem, 1.8vh, 0.88rem)',
                color: '#e2e8f0',
                lineHeight: 1.4,
                padding: '0 6px',
              }}
            >
              نحن نقدم حلولاً إبداعية ومبتكرة لتلبية احتياجاتكم. فريقنا المتخصص جاهز لتقديم خدمات
              احترافية في المجالات التالية:
            </p>
          </header>
          <section
            aria-label="قائمة الخدمات"
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            {services.map((service) => {
              const isActive = activeCard === service.id;
              return (
                <div
                  key={service.id}
                  onClick={() => setActiveCard(isActive ? null : service.id)}
                  className={`service-box ${isActive ? 'active' : ''}`}
                >
                  <div style={{ flexShrink: 0 }}>{service.icon}</div>
                  <div style={{ flex: 1, textAlign: 'right' }}>
                    <h2
                      style={{
                        fontSize: 'clamp(0.95rem, 2.2vh, 1.1rem)',
                        fontWeight: 700,
                        color: '#ffffff',
                        marginBottom: '2px',
                      }}
                    >
                      {service.title}
                    </h2>
                    <p
                      style={{
                        fontSize: 'clamp(0.7rem, 1.6vh, 0.8rem)',
                        color: '#cbd5e1',
                        lineHeight: 1.35,
                      }}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </section>
          <footer style={{ paddingTop: '4px', textAlign: 'center' }}>
            <p
              style={{
                fontSize: 'clamp(0.72rem, 1.65vh, 0.84rem)',
                color: '#e2e8f0',
                marginBottom: '8px',
                lineHeight: 1.35,
              }}
            >
              اضغط على الايقونات للذهاب لمواقع التواصل الاجتماعي الخاصة بنا
            </p>
            <div
              dir="ltr"
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '14px',
              }}
            >
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="social-btn"
                  style={{
                    backgroundColor: social.bgColor,
                    border: social.name === 'TikTok' ? '1px solid #374151' : 'none',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.35)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 0 15px ${social.glowColor}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.35)';
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </footer>
        </main>
      </div>
    </>
  );
};
export default ServicesPage;