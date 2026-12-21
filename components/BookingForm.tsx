import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { site } from '../content/site';

interface Fields {
  name: string;
  phone: string;
  email: string;
  procedure: string;
  message: string;
}

type Errors = Partial<Record<keyof Fields, string>>;

const INITIAL: Fields = {
  name: '',
  phone: '',
  email: '',
  procedure: '',
  message: '',
};

function validate(f: Fields): Errors {
  const errors: Errors = {};
  if (f.name.trim().length < 2) errors.name = 'Please enter your full name.';
  const phoneDigits = f.phone.replace(/[^0-9]/g, '');
  if (phoneDigits.length < 10) errors.phone = 'Please enter a 10-digit mobile number.';
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    errors.email = 'Please check the email format.';
  }
  if (f.message.trim().length < 10) {
    errors.message = 'A short description helps us prepare for your visit.';
  }
  return errors;
}

const Field: React.FC<{ id: string; label: string; error?: string; optional?: boolean; children: React.ReactNode }> = ({ id, label, error, optional, children }) => (
  <div>
    <label htmlFor={id} className="mb-2 block font-medium">
      {label}{optional && <span className="font-normal text-soft"> (optional)</span>}
    </label>
    {children}
    {error && <p id={`${id}-error`} className="mt-2 text-base text-[#b3261e]">{error}</p>}
  </div>
);

export const BookingForm: React.FC = () => {
  const [fields, setFields] = useState<Fields>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const update = (key: keyof Fields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setFields((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = validate(fields);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      // Move focus to the first invalid field so its error is announced.
      const order: (keyof Fields)[] = ['name', 'phone', 'email', 'message'];
      const firstInvalid = order.find((k) => next[k]);
      if (firstInvalid) document.getElementById(`bf-${firstInvalid}`)?.focus();
      return;
    }

    const text = [
      `Hello Dr. Sameera K,`,
      `I would like to request a consultation.`,
      ``,
      `Full name: ${fields.name}`,
      `Mobile:    ${fields.phone}`,
      fields.email && `Email:     ${fields.email}`,
      `Regarding: ${fields.procedure || 'General consultation'}`,
      ``,
      `Note:`,
      fields.message,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://wa.me/${site.doctor.practice.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const aria = (key: keyof Fields) => ({
    'aria-invalid': !!errors[key],
    'aria-describedby': errors[key] ? `bf-${key}-error` : undefined,
  });

  if (sent) {
    return (
      <div role="status" className="border-t border-line pt-8">
        <p className="h3">Your message is ready in WhatsApp.</p>
        <p className="mt-3 max-w-[46ch] text-soft">
          Press send there to reach the clinic. If WhatsApp did not open, email{' '}
          <a href={`mailto:${site.doctor.practice.email}`} className="a">{site.doctor.practice.email}</a>.
        </p>
        <button type="button" onClick={() => { setSent(false); setFields(INITIAL); }} className="btn quiet mt-6">Write another message</button>
      </div>
    );
  }

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="bf-name" label="Your name" error={errors.name}>
          <input id="bf-name" name="name" autoComplete="name" required value={fields.name} onChange={update('name')} {...aria('name')} className="field" />
        </Field>
        <Field id="bf-phone" label="Mobile number" error={errors.phone}>
          <input id="bf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required value={fields.phone} onChange={update('phone')} {...aria('phone')} className="field tabular-nums" />
        </Field>
      </div>
      <Field id="bf-procedure" label="What is it about?" optional>
        <div className="relative">
          <select id="bf-procedure" name="procedure" value={fields.procedure} onChange={update('procedure')} className="field appearance-none pr-11">
            <option value="">I’m not sure yet</option>
            {site.procedures.map((p) => <option key={p.slug} value={p.title}>{p.title}</option>)}
            <option value="General consultation">General consultation</option>
          </select>
          <ChevronDown size={18} strokeWidth={1.75} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
        </div>
      </Field>
      <Field id="bf-message" label="What’s been happening?" error={errors.message}>
        <textarea id="bf-message" name="message" required rows={5} value={fields.message} onChange={update('message')} {...aria('message')} className="field" />
      </Field>
      <Field id="bf-email" label="Email" optional error={errors.email}>
        <input id="bf-email" name="email" type="email" autoComplete="email" value={fields.email} onChange={update('email')} {...aria('email')} className="field" />
      </Field>
      <div>
        <button type="submit" className="btn w-full sm:w-auto"><MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />Continue in WhatsApp</button>
        <p className="mt-4 text-base text-soft">You check the message and send it yourself. This website doesn’t save what you type. If it’s urgent, please call instead.</p>
      </div>
    </form>
  );
};
