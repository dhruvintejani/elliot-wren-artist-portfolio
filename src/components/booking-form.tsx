"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Send } from "lucide-react";

const initial = { name: "", email: "", eventType: "Live performance", date: "", location: "", message: "" };

export function BookingForm() {
  const [form, setForm] = useState(initial);
  const [ready, setReady] = useState(false);

  function update(field: keyof typeof initial, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setReady(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Booking enquiry — ${form.eventType}`);
    const body = encodeURIComponent(
      `Hello Elliot team,\n\nName: ${form.name}\nEmail: ${form.email}\nEnquiry: ${form.eventType}\nDate: ${form.date || "Not set"}\nLocation: ${form.location || "Not set"}\n\nDetails:\n${form.message}\n`
    );
    setReady(true);
    window.location.href = `mailto:hello@elliotwrenmusic.com?subject=${subject}&body=${body}`;
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      <div className="booking-form-heading"><span className="tiny-label">THE DETAILS</span><p>Tell us a little about what you have in mind.</p></div>
      <div className="form-grid">
        <label>Your name<input required autoComplete="name" value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="Name"/></label>
        <label>Email address<input required type="email" autoComplete="email" value={form.email} onChange={(event) => update("email", event.target.value)} placeholder="you@example.com"/></label>
        <label>What are you planning?<select value={form.eventType} onChange={(event) => update("eventType", event.target.value)}><option>Live performance</option><option>Private event</option><option>Festival / concert</option><option>Brand collaboration</option><option>Press / interview</option><option>Other enquiry</option></select></label>
        <label>Event date<input type="date" value={form.date} onChange={(event) => update("date", event.target.value)}/></label>
        <label className="form-full">Location<input value={form.location} onChange={(event) => update("location", event.target.value)} placeholder="City / venue"/></label>
        <label className="form-full">A little more about it<textarea required rows={5} value={form.message} onChange={(event) => update("message", event.target.value)} placeholder="Tell us about the event, audience, performance format or anything else that would be useful..."/></label>
      </div>
      <div className="booking-form-bottom"><p>Your email app will open with these details ready to send.</p><button className="booking-submit" type="submit">{ready ? "READY TO SEND" : "SEND ENQUIRY"} {ready ? <Check size={17}/> : <Send size={16}/>}</button></div>
    </form>
  );
}