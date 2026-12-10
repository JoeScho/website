'use client';

import { useActionState } from 'react';
import { sendMessage } from '../app/actions/contact';
import WavyOutline from './WavyOutline';

const inputClass =
  'mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-base text-ink transition placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 aria-[invalid=true]:border-red-500';

const Field = ({ name, label, state, children }) => (
  <div>
    <label htmlFor={`contact-${name}`} className="text-sm font-semibold">
      {label}
    </label>
    {children}
    {state.errors?.[name] && (
      <p id={`contact-${name}-error`} className="mt-1 text-sm text-red-600 dark:text-red-400">
        {state.errors[name]}
      </p>
    )}
  </div>
);

const notices = {
  limited: "You've already sent me a message today. I'll reply to that one, or try again tomorrow.",
  error: "Something went wrong and your message didn't send. Please try again, or message me on LinkedIn.",
};

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, { status: 'idle', values: {} });

  if (state.status === 'sent') {
    return (
      <p className="text-lg" role="status">
        Thanks, your message is on its way. I'll reply to the email address you gave.
      </p>
    );
  }

  const v = state.values ?? {};
  const invalid = (name) =>
    state.errors?.[name] ? { 'aria-invalid': true, 'aria-describedby': `contact-${name}-error` } : {};

  return (
    <form action={action} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Name" state={state}>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            maxLength={200}
            defaultValue={v.name}
            className={inputClass}
            {...invalid('name')}
          />
        </Field>
        <Field name="email" label="Email" state={state}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={320}
            defaultValue={v.email}
            className={inputClass}
            {...invalid('email')}
          />
        </Field>
      </div>
      <Field name="message" label="Message" state={state}>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={5000}
          defaultValue={v.message}
          className={`${inputClass} resize-y`}
          {...invalid('message')}
        />
      </Field>

      {/* Hidden from people; bots that fill every field get caught by it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="group relative grid h-[52px] w-[180px] place-items-center font-semibold text-ink transition-colors hover:text-paper disabled:opacity-50"
        >
          <WavyOutline
            width={180}
            height={52}
            className="fill-paper stroke-accent transition-colors group-hover:fill-accent"
          />
          <span className="relative">{pending ? 'Sending…' : 'Send message'}</span>
        </button>
        {notices[state.status] && (
          <p className="text-sm text-muted" role="alert">
            {notices[state.status]}
          </p>
        )}
      </div>
    </form>
  );
}
