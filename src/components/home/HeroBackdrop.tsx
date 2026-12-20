/**
 * Behind the hero: the studio's drafting board. Fine ink lines of things the
 * studio places in a room (a pair of pendants, a door swing from a floor plan,
 * a lounge chair, a dimension line) sit at low contrast behind the content.
 * The pendants sway, the door slowly opens and closes, and each layer drifts
 * with the pointer at its own depth. Hero.tsx drives all of it with GSAP.
 */
const HeroBackdrop = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {/* drafting-paper dots, very faint */}
    <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--ink)/0.07)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full text-ink"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        {/* a pair of pendants in the gap between the words and the room */}
        <g data-depth="0.6" opacity="0.22" className="max-md:hidden">
          <g data-sway style={{ transformOrigin: '676px 0px' }}>
            <path data-draw d="M676 0 V176" />
            <path data-draw d="M646 206 C650 178 702 178 706 206 Z" />
            <path data-draw d="M666 206 C668 214 684 214 686 206" />
          </g>
          <g data-sway data-sway-alt style={{ transformOrigin: '736px 0px' }}>
            <path data-draw d="M736 0 V122" />
            <circle data-draw cx="736" cy="140" r="18" />
          </g>
        </g>

        {/* a floor-plan door: hinge, leaf and its swing */}
        <g data-depth="0.35" opacity="0.2">
          <path data-draw d="M1180 150 H1260 M1380 150 H1420" />
          <path data-fade d="M1380 150 A120 120 0 0 0 1260 30" strokeDasharray="4 6" />
          <path data-door d="M1260 150 H1380" style={{ transformOrigin: '1260px 150px' }} />
          <path data-draw d="M1180 146 H1260 M1380 146 H1420" opacity="0.6" />
        </g>

        {/* a lounge chair in side view, bottom left */}
        <g data-depth="0.9" opacity="0.16">
          <path data-draw d="M70 860 L92 770 C96 752 112 744 128 746 L150 750" />
          <path data-draw d="M92 800 H236 C250 800 258 808 258 822 V836 H86" />
          <path data-draw d="M110 836 L100 880 M236 836 L248 880" />
          <path data-draw d="M236 800 V776 C236 768 244 764 252 766" />
        </g>

        {/* a dimension line under the room */}
        <g data-depth="0.25" opacity="0.28">
          <path data-draw d="M770 868 H1360" />
          <path data-draw d="M770 858 V878 M1360 858 V878" />
          <path data-draw d="M764 874 L776 862 M1354 874 L1366 862" />
        </g>
      </g>
      <text
        data-depth-label
        x="1065"
        y="858"
        textAnchor="middle"
        className="fill-ink-3 font-sans"
        style={{ fontSize: 13, letterSpacing: '0.08em' }}
      >
        4 200
      </text>
    </svg>
  </div>
);

export default HeroBackdrop;
