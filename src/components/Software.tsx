import { useEffect, useRef, useState } from 'react';

interface SoftwareItem {
  name: string;
  logo: string;
  fallback: string;
  brandMark?: 'odoo' | 'zoho' | 'wafeq';
  sizeClass: string;
}

const softwareItems: SoftwareItem[] = [
  {
    name: 'OFIS (Powered by Oracle)',
    logo: '/images/software/oracle-logo.svg',
    fallback: 'ORACLE',
    sizeClass: 'max-h-[26px] max-w-[152px] sm:max-h-[30px] sm:max-w-[172px]',
  },
  {
    name: 'QuickBooks',
    logo: '/images/software/quickbooks-logo.svg',
    fallback: 'QuickBooks',
    sizeClass: 'max-h-[42px] max-w-[150px] sm:max-h-[48px] sm:max-w-[166px]',
  },
  {
    name: 'Arqami',
    logo: '/images/software/Arqami Logo.png',
    fallback: 'ARQAMI',
    sizeClass: 'max-h-[40px] max-w-[146px] sm:max-h-[44px] sm:max-w-[160px]',
  },
  {
    name: 'Delta Financial',
    logo: '/images/software/delta-logo.svg',
    fallback: 'DELTA',
    sizeClass: 'max-h-[44px] max-w-[152px] sm:max-h-[50px] sm:max-w-[168px]',
  },
  {
    name: 'SMACC',
    logo: '/images/software/smacc-logo.png',
    fallback: 'SMACC',
    sizeClass: 'max-h-[52px] max-w-[52px] sm:max-h-[58px] sm:max-w-[58px]',
  },
  {
    name: 'Daftra',
    logo: '/images/software/Daftra logo.png',
    fallback: 'DAFTRA',
    sizeClass: 'max-h-[40px] max-w-[146px] sm:max-h-[44px] sm:max-w-[160px]',
  },
  {
    name: 'Qoyod',
    logo: '/images/software/Qoyod logo.png',
    fallback: 'QOYOD',
    sizeClass: 'max-h-[38px] max-w-[148px] sm:max-h-[42px] sm:max-w-[164px]',
  },
  {
    name: 'Peachtree',
    logo: '/images/software/Peachtree logo.png',
    fallback: 'PEACHTREE',
    sizeClass: 'max-h-[58px] max-w-[74px] sm:max-h-[66px] sm:max-w-[84px]',
  },
  {
    name: 'Tally',
    logo: '/images/software/Tally logo.png',
    fallback: 'TALLY',
    sizeClass: 'max-h-[50px] max-w-[134px] sm:max-h-[56px] sm:max-w-[148px]',
  },
  {
    name: 'Odoo',
    logo: '',
    fallback: 'odoo',
    brandMark: 'odoo',
    sizeClass: 'max-h-[42px] max-w-[134px] sm:max-h-[46px] sm:max-w-[148px]',
  },
  {
    name: 'Zoho Books',
    logo: '',
    fallback: 'Zoho Books',
    brandMark: 'zoho',
    sizeClass: 'max-h-[44px] max-w-[144px] sm:max-h-[50px] sm:max-w-[158px]',
  },
  {
    name: 'Wafeq',
    logo: '',
    fallback: 'wafeq',
    brandMark: 'wafeq',
    sizeClass: 'max-h-[42px] max-w-[140px] sm:max-h-[48px] sm:max-w-[154px]',
  },
  {
    name: 'Advanced Microsoft Excel',
    logo: '/images/software/excel-logo.svg',
    fallback: 'EXCEL',
    sizeClass: 'max-h-[48px] max-w-[54px] sm:max-h-[54px] sm:max-w-[60px]',
  },
  {
    name: 'Microsoft Office',
    logo: '/images/software/office-logo.svg',
    fallback: 'OFFICE',
    sizeClass: 'max-h-[48px] max-w-[44px] sm:max-h-[54px] sm:max-w-[50px]',
  },
];

/**
 * Decorative, pointer-transparent side network. Used inside Software.
 * Draws slowly drifting dots and fine connecting lines in the side gutters.
 * Kept behind section content (z-[1]) so it never overlaps any logo or text.
 */
function SoftwareSideNetwork() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let lastTime = 0;
    type Dot = { x: number; y: number; vx: number; vy: number; r: number; depth: number; side: number };
    let dots: Dot[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const nextWidth = rect.width;
      const nextHeight = rect.height;
      if (Math.abs(nextWidth - width) < 1 && Math.abs(nextHeight - height) < 1 && dots.length) return;

      const oldWidth = width;
      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (dots.length) {
        for (const dot of dots) {
          dot.y = Math.max(0, Math.min(height, dot.y));
          const oldSideStart = dot.side === 0 ? 0 : oldWidth * 0.81;
          const oldSideSize = oldWidth * 0.19;
          const fraction = oldSideSize > 0 ? (dot.x - oldSideStart) / oldSideSize : 0.5;
          dot.x = (dot.side === 0 ? 0 : width * 0.81) + fraction * width * 0.19;
        }
        return;
      }

      const count = 80;
      dots = Array.from({ length: count }, (_, i) => {
        const side = i % 2 === 0;
        return {
          x: side ? Math.random() * width * 0.19 : width * (0.81 + Math.random() * 0.19),
          y: Math.random() * height,
          vx: (Math.random() < 0.5 ? -1 : 1) * (0.45 + Math.random() * 0.45),
          vy: (Math.random() < 0.5 ? -1 : 1) * (0.45 + Math.random() * 0.45),
          r: 1.3 + Math.random() * 1.4,
          depth: 0.65 + Math.random() * 0.6,
          side: side ? 0 : 1,
        };
      });
    };

    const draw = (time: number) => {
      const delta = Math.min(2, Math.max(0, (time - (lastTime || time)) / 16.67));
      lastTime = time;
      context.clearRect(0, 0, width, height);
      if (width < 700) {
        frame = window.requestAnimationFrame(draw);
        return;
      }

      for (const dot of dots) {
        dot.x += dot.vx * delta;
        dot.y += dot.vy * delta;
        if (dot.y < 0 || dot.y > height) dot.vy *= -1;
        const minX = dot.side === 0 ? 0 : width * 0.81;
        const maxX = dot.side === 0 ? width * 0.19 : width;
        if (dot.x < minX || dot.x > maxX) {
          dot.vx *= -1;
          dot.x = Math.max(minX, Math.min(maxX, dot.x));
        }
      }

      dots.forEach((a, i) => {
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > 125) continue;
          context.beginPath();
          context.strokeStyle = `rgba(220,231,240,${(1 - distance / 125) * 0.46})`;
          context.lineWidth = 0.7;
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
        context.beginPath();
        context.arc(a.x, a.y, a.r * a.depth * 2.4, 0, Math.PI * 2);
        context.fillStyle = 'rgba(190,152,82,0.065)';
        context.fill();
        context.beginPath();
        context.arc(a.x, a.y, a.r * a.depth, 0, Math.PI * 2);
        context.fillStyle = 'rgba(229,199,142,0.98)';
        context.fill();
      });
      frame = window.requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    frame = window.requestAnimationFrame(draw);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      style={{
        maskImage: 'linear-gradient(to right, black 0%, black 14%, transparent 27%, transparent 73%, black 86%, black 100%)',
        WebkitMaskImage: 'linear-gradient(to right, black 0%, black 14%, transparent 27%, transparent 73%, black 86%, black 100%)',
      }}
    />
  );
}

// Clean transparent vector marks for Odoo, Zoho Books, and Wafeq.
function BuiltInBrandLogo({ brand, className }: { brand: 'odoo' | 'zoho' | 'wafeq'; className: string }) {
  if (brand === 'odoo') {
    return (
      <svg className={className} viewBox="0 0 240 75" width="240" height="75" role="img" aria-label="Odoo logo">
        <text x="120" y="54" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="66" letterSpacing="-5">
          <tspan fill="#D66BCB">o</tspan>
          <tspan fill="#B8B7C5">doo</tspan>
        </text>
      </svg>
    );
  }
  if (brand === 'zoho') {
    return (
      <svg className={className} viewBox="0 0 260 82" width="260" height="82" role="img" aria-label="Zoho Books logo">
        <g transform="translate(5,12)" fill="none" stroke="#25B8F5" strokeWidth="5" strokeLinejoin="round">
          <rect x="0" y="0" width="54" height="54" rx="9" />
          <path d="M13 12h23c11 0 11 15 0 15H13m0 0h25c11 0 11 15 0 15H13z" />
        </g>
        <text x="73" y="34" fill="#F6FAFF" fontSize="25" fontFamily="Arial, sans-serif" fontWeight="700">
          Zoho
        </text>
        <text x="73" y="62" fill="#F6FAFF" fontSize="29" fontFamily="Arial, sans-serif" fontWeight="800">
          Books
        </text>
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 250 80" width="250" height="80" role="img" aria-label="Wafeq logo">
      <defs>
        <linearGradient id="wafeqMarkGradient" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#A76BFF" />
          <stop offset="1" stopColor="#507DF9" />
        </linearGradient>
      </defs>
      <path
        d="M7 20 L25 58 L41 29 L57 58 L76 20"
        fill="none"
        stroke="url(#wafeqMarkGradient)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="92" y="56" fill="#F0F2FF" fontSize="46" fontWeight="700" fontFamily="Arial, sans-serif">
        wafeq
      </text>
    </svg>
  );
}

function SoftwareLogo({ item }: { item: SoftwareItem }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <div
      className="software-logo-item group flex h-[78px] w-full items-center justify-center px-2 py-2 sm:h-[88px]"
      title={item.name}
    >
      <div className="flex h-full w-full items-center justify-center transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:transform-none">
        {item.brandMark ? (
          <BuiltInBrandLogo
            brand={item.brandMark}
            className={`block h-auto w-auto select-none object-contain ${item.sizeClass}`}
          />
        ) : logoError ? (
          <span className="text-center text-sm font-bold tracking-wide text-[#F3F7FA]">
            {item.fallback}
          </span>
        ) : (
          <img
            src={item.logo}
            alt={`${item.name} logo`}
            loading="lazy"
            onError={() => setLogoError(true)}
            className={`block h-auto w-auto select-none object-contain ${item.sizeClass}`}
          />
        )}
      </div>
    </div>
  );
}

interface SoftwareProps {
  software?: unknown;
}

export function Software(_props?: SoftwareProps) {
  return (
    <section
      id="software"
      className="misty-portfolio relative overflow-hidden border-b border-[#C5D5E2] bg-[#305879] py-16 transition-colors duration-300 sm:py-20"
      style={{ backgroundColor: '#305879' }}
    >
      <style>{`
        #software { background-color: #305879 !important; }
        #software .main-heading-3d { color: #F3F7FA; }
        #software .main-heading-3d:hover { color: #BE9852; }
        @media (min-width: 1024px) {
          #software .software-logo-item:nth-last-child(2) { grid-column: 2; }
        }
      `}</style>

      {/* Full-section background: cover, center, no-repeat */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat select-none"
        style={{
          backgroundImage: "url('/assets/aistudio/Solid_About_Me_Blue_Background_e6873484.png')",
          backgroundPosition: 'center center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
        }}
        aria-hidden="true"
      />

      {/* Original side particle network behind content */}
      <SoftwareSideNetwork />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex max-w-3xl flex-col items-start gap-1.5">
            <span className="block text-xs font-bold uppercase tracking-widest text-[#BE9852]">
              ERP &amp; SOFTWARE
            </span>
            <div>
              <h2 className="main-heading-3d text-3xl font-extrabold tracking-tight text-[#17324A] sm:text-4xl">
                ERP Systems &amp; Accounting Software
              </h2>
            </div>
            <p className="mt-1 text-sm text-[#F3F7FA]">
              Tools and systems I have worked with for accounting, reporting,
              inventory, AP/AR and financial management.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-[1080px] grid-cols-2 items-center justify-items-center gap-x-6 gap-y-6 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-7 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-8">
          {softwareItems.map((item) => (
            <SoftwareLogo key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
