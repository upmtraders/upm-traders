import React, { useEffect, useRef, memo } from 'react';

const EconomicCalendarWidget: React.FC = () => {
  const container = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = container.current;
    if (!host) return;

    // Clear previous content to avoid duplicates on re-mounts
    host.innerHTML = '';

    const widgetContainer = document.createElement('div');
    widgetContainer.className = 'tradingview-widget-container__widget';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-events.js';
    script.type = 'text/javascript';
    script.async = true;

    // Add error handling
    script.onerror = () => {
      if (process.env.NODE_ENV === 'development') {
        console.error('Failed to load TradingView Economic Calendar widget');
      }
    };

    script.innerHTML = JSON.stringify({
      colorTheme: 'dark',
      isTransparent: false,
      width: '100%',
      height: '500',
      locale: 'en',
      importanceFilter: '-1,0,1',
      countryFilter: 'us,eu,gb,jp,cn,au,ca,ch,de,fr,it,es',
    });

    widgetContainer.appendChild(script);
    host.appendChild(widgetContainer);

    return () => {
      if (host) {
        host.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="tradingview-widget-container" ref={container}>
      <div
        className="tradingview-widget-copyright"
        style={{ fontSize: '13px', marginTop: '10px', textAlign: 'center' }}
      >
        <a
          href="https://www.tradingview.com/"
          rel="noopener noreferrer nofollow"
          target="_blank"
          style={{ color: '#06b6d4', textDecoration: 'none' }}
        >
          <span>Economic Calendar by TradingView</span>
        </a>
      </div>
    </div>
  );
};

export default memo(EconomicCalendarWidget);
