import { Link } from 'react-router-dom';
import { BadgeCheck, Camera, Check, Clock, Lock, Smartphone } from 'lucide-react';
import SplitWords from '@/components/motion/SplitWords';

/**
 * "Your project, live": how clients follow their build through the studio's
 * Site Visibility app. Copy leads with what the client gets; the phone is an
 * illustrative mock of the private client page (no real names, links or dates).
 */

const benefits = [
  { title: 'No more chasing', body: 'You know where your home stands every day, without a call or a WhatsApp to ask.' },
  { title: 'Real photos, checked first', body: 'Pictures taken on site that day, reviewed by Aarav before they reach you.' },
  { title: 'An honest timeline', body: 'The next milestone is always in view, and any delay is shown with its reason.' },
  { title: 'Your own private link', body: 'Nothing to install. It opens in your phone’s browser, and only you have it.' },
];

const steps = [
  { icon: Camera, title: 'Supervisor checks in', body: 'At the end of each day, a three-minute check-in from site with fresh photos.' },
  { icon: BadgeCheck, title: 'Aarav approves', body: 'Aarav reviews every update and approves it in one tap.' },
  { icon: Smartphone, title: 'You see it', body: 'The update appears on your private page, ready whenever you look.' },
];

const stages = ['Civil', 'Electrical', 'False ceiling', 'Flooring', 'Painting', 'Furniture', 'Handover'];
const CURRENT = 2;

/** A drawn phone showing an example client page. Decorative: the text beside it says the same thing. */
const PhoneMock = () => (
  <div className="relative mx-auto w-[300px] sm:w-[320px]" aria-hidden="true">
    <div className="rounded-[44px] bg-night p-[10px] shadow-[0_40px_80px_-30px_rgba(31,27,22,0.45)]">
      <div className="relative overflow-hidden rounded-[36px] bg-sheet">
        <div className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[90px] -translate-x-1/2 rounded-full bg-night" />
        <div className="h-[620px] overflow-hidden px-4 pb-4 pt-12 text-ink">
          <div className="flex items-center justify-between">
            <img src="/images/monogram.png" alt="" className="h-6 w-auto" />
            <span className="inline-flex items-center gap-1 text-[11px] text-ink-3">
              <Lock className="h-3 w-3" strokeWidth={1.75} /> Private
            </span>
          </div>
          <p className="mt-3 text-[11px] text-ink-3">Your home</p>
          <p className="font-serif text-[26px] leading-tight">3 BHK apartment</p>

          <div className="mt-4 rounded-2xl border border-ink/10 bg-paper p-3">
            <div className="flex items-baseline justify-between text-[11px]">
              <span className="text-ink-3">Now</span>
              <span className="text-ink-3 tabular-nums">Stage {CURRENT + 1} of {stages.length}</span>
            </div>
            <p className="mt-0.5 text-[15px] font-medium">{stages[CURRENT]}</p>
            <div className="mt-2.5 flex gap-1">
              {stages.map((s, i) => (
                <span key={s} className={`h-1.5 flex-1 rounded-full ${i < CURRENT ? 'bg-ink' : i === CURRENT ? 'bg-bronze' : 'bg-ink/10'}`} />
              ))}
            </div>
          </div>

          <div className="mt-3 overflow-hidden rounded-2xl border border-ink/10 bg-paper">
            <div className="grid grid-cols-3 gap-0.5">
              <img src="/process/01-shell.webp" alt="" className="col-span-2 row-span-2 aspect-square h-full w-full object-cover" />
              <img src="/process/02-render.webp" alt="" className="aspect-square w-full object-cover" />
              <img src="/process/04-final.webp" alt="" className="aspect-square w-full object-cover" />
            </div>
            <div className="p-3">
              <div className="flex items-center justify-between text-[11px] text-ink-3">
                <span>Today’s update</span>
                <span className="inline-flex items-center gap-1 text-bronze-ink">
                  <Check className="h-3 w-3" strokeWidth={2} /> Approved by Aarav
                </span>
              </div>
              <p className="mt-1.5 text-[13px] leading-snug text-ink-2">
                Ceiling framing done in the living room. Bedrooms next.
              </p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-2xl border border-ink/10 bg-paper p-3">
              <p className="text-[11px] text-ink-3">Next milestone</p>
              <p className="mt-0.5 text-[13px] font-medium">Flooring</p>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-paper p-3">
              <p className="inline-flex items-center gap-1 text-[11px] text-ink-3">
                <Clock className="h-3 w-3" strokeWidth={1.75} /> Delay
              </p>
              <p className="mt-0.5 text-[13px] font-medium">Tile delivery</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const LiveUpdates = () => (
  <section id="live-updates" aria-labelledby="live-title" className="band scroll-mt-20 border-t border-ink/10">
    <div className="shell">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="text-sm text-bronze-ink">Your project, live</p>
          <h2 id="live-title" data-reveal="words" className="title mt-3">
            <SplitWords text="See your home take shape, every day" />
          </h2>
          <p data-reveal className="lede mt-6">
            While we build, you get a private page with photos from site, where things stand, and what comes next. No phone calls to ask.
          </p>

          <ul data-reveal="stagger" className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b.title} className="border-t border-ink/10 pt-4">
                <h3 className="font-sans text-base font-medium text-ink">{b.title}</h3>
                <p className="mt-1.5 text-ink-2">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <figure className="lg:col-span-5 lg:col-start-8">
          <PhoneMock />
          <figcaption className="mt-6 text-center text-sm text-ink-3">An example client page. Details are illustrative.</figcaption>
        </figure>
      </div>

      <ol data-reveal="stagger" className="mt-20 grid gap-10 border-t border-ink/10 pt-10 md:grid-cols-3 md:gap-8">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/15 text-bronze-ink">
              <s.icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-serif text-serif-md leading-tight">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 text-ink-2">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-14 flex flex-col gap-6 rounded-2xl bg-paper-raised p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <p className="flex max-w-2xl gap-3 text-ink-2">
          <Lock className="mt-1 h-4 w-4 shrink-0 text-bronze-ink" strokeWidth={1.75} aria-hidden="true" />
          Only approved updates reach you. Your photos are never shown to anyone else without your consent.
        </p>
        <Link to="/#enquire" className="btn btn-primary shrink-0">Start your project</Link>
      </div>
    </div>
  </section>
);

export default LiveUpdates;
