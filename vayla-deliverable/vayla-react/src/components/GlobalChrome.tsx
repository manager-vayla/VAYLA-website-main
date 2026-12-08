import { useEffect } from 'react';
import { VAYLA_FACTS } from '@/lib/officialFacts';
import { useVaylaMarket } from '@/lib/vaylaMarket';

export function GlobalChrome() {
  const market = useVaylaMarket();
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    document.body.classList.add('has-mouse');
    const apply = () => {
      raf = 0;
      const spot = document.getElementById('bgSpot');
      if (spot) spot.style.transform = 'translate3d(' + (x - 700) + 'px, ' + (y - 700) + 'px, 0)';
      document.body.style.setProperty('--mx', x + 'px');
      document.body.style.setProperty('--my', y + 'px');
    };
    const onMove = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => document.body.classList.remove('has-mouse');
    const onEnter = () => document.body.classList.add('has-mouse');
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      document.body.classList.remove('has-mouse');
    };
  }, []);

  return (
    <>
      <div className="bg-mesh" /><div className="bg-grid" /><div className="bg-dots-dim" />
      <div className="bg-orbs"><span /><span /><span /></div>
      <div className="bg-dots-bright" /><div className="bg-spot" id="bgSpot" /><div className="bg-noise" />
      <div className="statusbar">
        <div className="ticker-track">
          <div className="ticker-rail">
            <div className="ticker-set"><TickerItems market={market} /></div>
            <div className="ticker-set" aria-hidden><TickerItems market={market} /></div>
            <div className="ticker-set" aria-hidden><TickerItems market={market} /></div>
            <div className="ticker-set" aria-hidden><TickerItems market={market} /></div>
          </div>
        </div>
        <span className="clock">VAYLA</span>
      </div>
    </>
  );
}

function TickerItems({ market }: { market: ReturnType<typeof useVaylaMarket> }) {
  return (
    <>
      <span>$VAYLA <strong>{VAYLA_FACTS.totalSupply}</strong></span><span className="sep">/</span>
      <span>NETWORK <strong>{VAYLA_FACTS.network}</strong></span><span className="sep">/</span>
      <span>STANDARD <strong>{VAYLA_FACTS.tokenStandard}</strong></span><span className="sep">/</span>
      <span>VAYLA/USD <strong>{market?.price ?? 'UNAVAILABLE'}</strong>{market && <> CoinGecko <time dateTime={market.updatedAt}>{market.updatedAt.slice(11, 16)} UTC</time></>}</span><span className="sep">/</span>
      <span>WHITEPAPER <strong>{VAYLA_FACTS.whitepaperVersion}</strong></span><span className="sep">/</span>
    </>
  );
}
