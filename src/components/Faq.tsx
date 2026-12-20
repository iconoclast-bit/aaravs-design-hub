import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    q: 'Is the first consultation free?',
    a: 'Yes. Tell us about your space on WhatsApp, by phone or with the form, and we will set up a first conversation at no cost.',
  },
  {
    q: 'Which areas do you work in?',
    a: 'Our studio is in Sector 62, Noida, and most of our work is across Delhi NCR: Noida, Greater Noida, Delhi, Gurugram and Ghaziabad. We also take on projects elsewhere in India, so ask us.',
  },
  {
    q: 'Do you only design, or do you also build?',
    a: 'Both. You can have the design alone, or a turnkey project where our team builds, installs and styles everything from bare shell to handover.',
  },
  {
    q: 'Will I see the design before work starts?',
    a: 'Yes. We share layouts, mood boards and photoreal 3D renders, so you can walk through the room and make changes before anything is built.',
  },
  {
    q: 'What budgets do you work with?',
    a: 'Projects of many sizes, from a single room to a full home or office. Share a rough range when you get in touch and we will tell you honestly what it can achieve.',
  },
];

const Faq = () => (
  <section aria-labelledby="faq-title" className="band border-t border-ink/10">
    <div className="shell grid gap-10 md:grid-cols-12">
      <h2 id="faq-title" className="title md:col-span-4">Questions clients ask first</h2>
      <Accordion type="single" collapsible className="md:col-span-7 md:col-start-6">
        {faqs.map((f) => (
          <AccordionItem key={f.q} value={f.q} className="border-ink/10">
            <AccordionTrigger className="py-5 text-left font-sans text-lg font-medium hover:no-underline">{f.q}</AccordionTrigger>
            <AccordionContent className="pb-5 text-base text-ink-2">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default Faq;
