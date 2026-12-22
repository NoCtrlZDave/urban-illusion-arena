import { useMemo, useState } from 'react';
import { CalendarDays, Users, UserRound, MessageCircle, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppLink, buildWhatsAppText, formatDateForMessage } from '../data.js';

const TODAY = new Date().toISOString().split('T')[0];

export default function BookingForm() {
  const [date, setDate] = useState('');
  const [visitors, setVisitors] = useState('2');
  const [name, setName] = useState('');
  const [review, setReview] = useState(false);

  const validVisitors = visitors === '20+' || (Number(visitors) >= 1 && Number.isFinite(Number(visitors)));
  const dateError = Boolean(date && date < TODAY);
  const valid = Boolean(date) && validVisitors && !dateError;
  const formatted = useMemo(() => formatDateForMessage(date) || '—', [date]);
  const enquiry = { date, visitors, name };
  const waLink = buildWhatsAppLink(enquiry);
  const messagePreview = buildWhatsAppText(enquiry);

  return (
    <div className="booking-card">
      {!review ? (
        <form
          className="booking-form"
          onSubmit={(e) => { e.preventDefault(); if (valid) setReview(true); }}
          noValidate
        >
          <div className="booking-fields">
            <div className="field">
              <label className="field-label" htmlFor="visit-date"><CalendarDays size={14} aria-hidden="true" /> Preferred date</label>
              <input
                id="visit-date"
                className="field-input"
                type="date"
                min={TODAY}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                aria-required="true"
                aria-invalid={dateError || undefined}
                aria-describedby={dateError ? 'date-error' : undefined}
              />
              {dateError && <p className="field-error" id="date-error" role="alert">Please select today or a future date.</p>}
            </div>
            <div className="field">
              <label className="field-label" htmlFor="visitor-count"><Users size={14} aria-hidden="true" /> Number of visitors</label>
              <select
                id="visitor-count"
                className="field-input"
                value={visitors}
                onChange={(e) => setVisitors(e.target.value)}
                required
              >
                {Array.from({ length: 20 }).map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? 'visitor' : 'visitors'}</option>
                ))}
                <option value="20+">20+ visitors</option>
              </select>
            </div>
            <div className="field">
              <label className="field-label" htmlFor="visitor-name"><UserRound size={14} aria-hidden="true" /> Your name <span>(optional)</span></label>
              <input
                id="visitor-name"
                className="field-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="How should we address you?"
                maxLength={60}
                autoComplete="name"
              />
            </div>
          </div>
          <button className="btn-primary booking-next" type="submit" disabled={!valid}>
            Review enquiry <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </form>
      ) : (
        <div className="booking-review">
          <span className="label">Review your enquiry</span>
          <div className="review-rows">
            <div><span>Preferred date</span><strong>{formatted}</strong></div>
            <div><span>Visitors</span><strong>{visitors}</strong></div>
            <div><span>Name</span><strong>{name.trim() || 'Not provided'}</strong></div>
          </div>
          <div className="review-message">
            <span className="field-label">Message preview</span>
            <p>{messagePreview}</p>
          </div>
          <div className="review-actions">
            <a className="btn-primary" href={waLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} aria-hidden="true" /> Send on WhatsApp
            </a>
            <button className="btn-ghost" onClick={() => setReview(false)}>Edit details</button>
          </div>
        </div>
      )}
      <div className="booking-disclaimer">
        <span aria-hidden="true">ⓘ</span>
        <p>Your enquiry is sent to the arena through WhatsApp. <strong>Your visit is not confirmed until the business acknowledges your arrangement.</strong> Payment is made at the venue. We do not store your details.</p>
      </div>
    </div>
  );
}
