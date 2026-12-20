// lucide has no WhatsApp mark, so this one is drawn to match: 1.5 stroke, round joins.
export const WhatsAppIcon = ({ className = 'h-[18px] w-[18px]' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M3.5 20.5l1.2-4.1A8.5 8.5 0 1 1 8 19.6z" />
    <path d="M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.6-.5c.2-.1.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.6.8-.6.3-1.5.5-2.6.1-2.1-.8-3.9-2.6-4.7-4.7-.4-1.1-.2-2 .1-2.6z" />
  </svg>
);
