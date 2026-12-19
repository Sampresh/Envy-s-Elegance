'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { usePathname } from 'next/navigation';
import { z } from 'zod';
import { Check, Loader2 } from 'lucide-react';
import { leadService } from '@/services';
import { errorMessage } from '@/services/api';
import { leadBudgets, leadServices } from '@/lib/site';
import { Star } from '@/components/common/Marks';

const schema = z.object({
  name: z.string().trim().min(2, 'Tell us your name').max(120),
  email: z.string().trim().email('Enter a valid email').max(200),
  phone: z.string().trim().max(40).optional(),
  company: z.string().trim().max(160).optional(),
  services: z.array(z.string()).default([]),
  budget: z.string().optional(),
  message: z.string().trim().min(10, 'A sentence or two about the project, please').max(5000),
  website: z.string().optional(),
});

const empty = { name: '', email: '', phone: '', company: '', services: [], budget: '', message: '', website: '' };

function Field({ label, error, children, id }) {
  return (
    <div>
      <label htmlFor={id} className="label text-ink/60">{label}</label>
      {children}
      {error && <p className="mt-2 text-sm text-red" role="alert">{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const pathname = usePathname();
  const { register, handleSubmit, control, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: empty,
  });

  const send = useMutation({
    mutationFn: (values) =>
      leadService.create({
        ...values,
        phone: values.phone || undefined,
        company: values.company || undefined,
        budget: values.budget || undefined,
        source: pathname,
      }),
    onSuccess: () => reset(empty),
  });

  if (send.isSuccess) {
    return (
      <div className="flex min-h-[420px] flex-col items-start justify-center border border-ink/20 bg-white p-8 sm:p-12" role="status">
        <Star className="h-6 w-10 text-red" />
        <h3 className="mt-8 font-display text-4xl">Message received.</h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/70">{send.data}</p>
        <button type="button" className="btn btn-line mt-10" onClick={() => send.reset()}>Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit((v) => send.mutate(v))} noValidate className="relative space-y-8 border border-ink/20 bg-white p-6 sm:p-10">
      <div className="grid gap-8 sm:grid-cols-2">
        <Field id="name" label="Your name *" error={errors.name?.message}>
          <input id="name" autoComplete="name" className="field" placeholder="Full name" aria-invalid={!!errors.name} {...register('name')} />
        </Field>
        <Field id="email" label="Email *" error={errors.email?.message}>
          <input id="email" type="email" autoComplete="email" className="field" placeholder="you@company.com" aria-invalid={!!errors.email} {...register('email')} />
        </Field>
        <Field id="phone" label="Phone / WhatsApp" error={errors.phone?.message}>
          <input id="phone" type="tel" autoComplete="tel" className="field" placeholder="+977 98…" {...register('phone')} />
        </Field>
        <Field id="company" label="Company or brand" error={errors.company?.message}>
          <input id="company" autoComplete="organization" className="field" placeholder="Optional" {...register('company')} />
        </Field>
      </div>

      <fieldset>
        <legend className="label text-ink/60">What do you need?</legend>
        <Controller
          name="services"
          control={control}
          render={({ field }) => (
            <div className="mt-4 flex flex-wrap gap-2">
              {leadServices.map((s) => {
                const on = field.value.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    className="chip"
                    aria-pressed={on}
                    onClick={() => field.onChange(on ? field.value.filter((x) => x !== s) : [...field.value, s])}
                  >
                    {on && <Check size={12} aria-hidden />}
                    {s}
                  </button>
                );
              })}
            </div>
          )}
        />
      </fieldset>

      <fieldset>
        <legend className="label text-ink/60">Budget</legend>
        <Controller
          name="budget"
          control={control}
          render={({ field }) => (
            <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Budget">
              {leadBudgets.map((b) => (
                <button
                  key={b}
                  type="button"
                  role="radio"
                  aria-checked={field.value === b}
                  className="chip aria-checked:border-ink aria-checked:bg-ink aria-checked:text-white"
                  onClick={() => field.onChange(field.value === b ? '' : b)}
                >
                  {b}
                </button>
              ))}
            </div>
          )}
        />
      </fieldset>

      <Field id="message" label="Tell us about the project *" error={errors.message?.message}>
        <textarea id="message" rows={5} className="field resize-y" placeholder="What are you making, who is it for, and when do you need it?" aria-invalid={!!errors.message} {...register('message')} />
      </Field>

      {/* honeypot: hidden from people, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      {send.isError && <p className="border-l-2 border-red pl-4 text-red" role="alert">{errorMessage(send.error)}</p>}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink/60">We reply within one working day.</p>
        <button type="submit" className="btn btn-red" disabled={send.isPending}>
          {send.isPending ? <><Loader2 size={14} className="animate-spin" /> Sending…</> : 'Send enquiry'}
        </button>
      </div>
    </form>
  );
}
