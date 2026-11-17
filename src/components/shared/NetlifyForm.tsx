'use client';

import { useState } from 'react';
import { FORM_ERROR, submitNetlifyForm, trackEvent } from '@/lib/forms';

type Props = {
  /** Netlify form name: this is what appears under Netlify → Forms */
  name: string;
  children: React.ReactNode;
  /** Shown in place of the form (and `header`) after a successful submission */
  success: React.ReactNode;
  header?: React.ReactNode;
  wrapperClassName?: string;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  /** Extra analytics params sent with the generate_lead event */
  trackingParams?: Record<string, unknown>;
  /** Called just before submit, e.g. to stamp hidden fields */
  beforeSubmit?: (form: HTMLFormElement) => void;
};

/**
 * A Netlify Form that submits via fetch and swaps in a success message.
 * Because the site is statically exported, the <form> markup (with data-netlify) is in the
 * prerendered HTML, which is what Netlify scans at deploy time.
 */
export default function NetlifyForm({ name, children, success, header, wrapperClassName, className, style, id, trackingParams, beforeSubmit }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    beforeSubmit?.(form);
    setStatus('sending');
    try {
      await submitNetlifyForm(form);
      setStatus('done');
      trackEvent('generate_lead', { form_name: name, ...trackingParams });
    } catch {
      setStatus('idle');
      alert(FORM_ERROR);
    }
  }

  if (status === 'done') return <>{success}</>;

  const form = (
    <form name={name} method="POST" data-netlify="true" netlify-honeypot="bot-field" className={className} style={style} id={id} onSubmit={onSubmit} aria-busy={status === 'sending'}>
      <input type="hidden" name="form-name" value={name} />
      <p hidden><label>Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <fieldset disabled={status === 'sending'} style={{ border: 0, padding: 0, margin: 0, minWidth: 0, display: 'contents' }}>
        {children}
      </fieldset>
    </form>
  );

  return wrapperClassName || header ? <div className={wrapperClassName}>{header}{form}</div> : form;
}
