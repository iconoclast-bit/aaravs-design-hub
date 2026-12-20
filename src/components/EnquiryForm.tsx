import { useEffect, useId, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { WhatsAppIcon } from './icons';
import { STUDIO, whatsappHref } from '@/lib/site';
import { services } from '@/lib/services';

const PROJECT_TYPES = [...services.map((s) => s.formType), 'Not sure yet'];
const BUDGETS = [
  'Under ₹10 lakh',
  '₹10 to 25 lakh',
  '₹25 to 50 lakh',
  '₹50 lakh to 1 crore',
  'Above ₹1 crore',
  'Rather discuss',
];

type Errors = Partial<Record<'name' | 'type', string>>;

const ChipGroup = ({
  label,
  options,
  value,
  onChange,
  error,
  optional,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
  optional?: boolean;
}) => {
  const id = useId();
  return (
    <fieldset aria-describedby={error ? `${id}-err` : undefined}>
      <legend className="field-label">
        {label} {optional && <span className="font-normal text-ink-3">(optional)</span>}
      </legend>
      <div className="flex flex-wrap gap-2" role="radiogroup">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={value === o}
            onClick={() => onChange(value === o && optional ? '' : o)}
            className="chip"
          >
            {o}
          </button>
        ))}
      </div>
      {error && (
        <p id={`${id}-err`} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  );
};

const EnquiryForm = () => {
  const [params] = useSearchParams();
  const [form, setForm] = useState({ name: '', type: '', place: '', budget: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  // Arriving from "Enquire about homes" etc. picks the project type.
  useEffect(() => {
    const t = params.get('type');
    const match = services.find((s) => s.id === t);
    if (match) setForm((f) => ({ ...f, type: match.formType }));
  }, [params]);

  // The style quiz can hand over a ready-written message.
  useEffect(() => {
    const apply = (msg: string) => setForm((f) => ({ ...f, message: msg }));
    const stored = sessionStorage.getItem('quizPrefillMessage');
    if (stored) {
      apply(stored);
      sessionStorage.removeItem('quizPrefillMessage');
    }
    const handler = (e: Event) => apply((e as CustomEvent<string>).detail);
    window.addEventListener('quiz:prefill', handler);
    return () => window.removeEventListener('quiz:prefill', handler);
  }, []);

  const set = (k: keyof typeof form) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (k === 'name' || k === 'type') setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const compose = () => {
    const details = [
      `Name: ${form.name.trim()}`,
      `Project: ${form.type}`,
      form.place.trim() && `Location: ${form.place.trim()}`,
      form.budget && `Budget: ${form.budget}`,
      form.message.trim() && `About the space: ${form.message.trim()}`,
    ].filter(Boolean);
    return `Hello Aarav, I would like to talk about a project.\n\n${details.join('\n')}`;
  };

  const validate = () => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = 'Please tell us your name';
    if (!form.type) e.type = 'Please choose the kind of project';
    setErrors(e);
    if (e.name) document.getElementById('enq-name')?.focus();
    return !e.name && !e.type;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    window.open(whatsappHref(compose()), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const emailHref = `mailto:${STUDIO.email}?subject=${encodeURIComponent(
    `Project enquiry${form.type ? `: ${form.type}` : ''}`,
  )}&body=${encodeURIComponent(compose())}`;

  return (
    <form onSubmit={submit} noValidate className="grid gap-8">
      <div>
        <label htmlFor="enq-name" className="field-label">Your name</label>
        <input
          id="enq-name"
          className="field"
          autoComplete="name"
          maxLength={100}
          value={form.name}
          onChange={(e) => set('name')(e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'enq-name-err' : undefined}
        />
        {errors.name && <p id="enq-name-err" className="mt-2 text-sm text-destructive">{errors.name}</p>}
      </div>

      <ChipGroup label="What is the project?" options={PROJECT_TYPES} value={form.type} onChange={set('type')} error={errors.type} />

      <div>
        <label htmlFor="enq-place" className="field-label">
          Where is it? <span className="font-normal text-ink-3">(optional)</span>
        </label>
        <input
          id="enq-place"
          className="field"
          placeholder="For example, Sector 150, Noida"
          maxLength={120}
          value={form.place}
          onChange={(e) => set('place')(e.target.value)}
        />
      </div>

      <ChipGroup label="Budget" options={BUDGETS} value={form.budget} onChange={set('budget')} optional />

      <div>
        <label htmlFor="enq-msg" className="field-label">
          Tell us about the space <span className="font-normal text-ink-3">(optional)</span>
        </label>
        <textarea
          id="enq-msg"
          rows={4}
          maxLength={1200}
          className="field resize-y"
          placeholder="Size, rooms, timing, what you love and what is not working"
          value={form.message}
          onChange={(e) => set('message')(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-primary">
          <WhatsAppIcon /> Send on WhatsApp
        </button>
        <a href={emailHref} className="link text-nav" onClick={(e) => !validate() && e.preventDefault()}>
          Or send it by email
        </a>
      </div>
      <p className="-mt-4 text-sm text-ink-3" aria-live="polite">
        {sent
          ? 'WhatsApp should have opened with your message ready. Press send there and we will take it from here.'
          : `Opens WhatsApp with your details filled in. ${STUDIO.replyPromise}.`}
      </p>
    </form>
  );
};

export default EnquiryForm;
