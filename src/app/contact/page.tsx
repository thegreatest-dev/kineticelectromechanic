"use client";

import { useState } from "react";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";
import { SiteBreadcrumbs } from "@/components/ui/site-breadcrumbs";

type FormState = "idle" | "submitting" | "success" | "error";

const contactDetails = [
  {
    label: "Email Address",
    value: "customerservice@kineticelectromechanic.com",
    href: "mailto:customerservice@kineticelectromechanic.com",
    icon: "mail" as const
  },
  {
    label: "Phone Number",
    value: "+234 803 545 7405",
    href: "tel:+2348035457405",
    icon: "phone" as const
  },
  {
    label: "Office Address",
    value: "16B Estate Road, Bons Avenue, Rumuogba, Port Harcourt, Rivers State, Nigeria",
    icon: "location" as const
  }
];

export default function ContactPage() {
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");

    await new Promise((resolve) => setTimeout(resolve, 900));
    setState("success");
  }

  return (
    <main className="contact-page">
      <div className="contact-breadcrumb-bar">
        <div className="contact-container">
          <SiteBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Contact Us" }
            ]}
          />
        </div>
      </div>

      <div className="contact-container contact-content">
        <section className="contact-intro" aria-labelledby="contact-title">
          <ImageWithSkeleton
            alt="Customer service representative ready to help"
            className="contact-hero-image"
            loading="eager"
            src="https://images.unsplash.com/photo-1587560699334-cc4ff634909a?auto=format&fit=crop&w=1200&q=85"
          />
          <div className="contact-intro-card">
            <h1 id="contact-title">Contact Us</h1>
            <p>
              We are always here to assist you, tell us how to get back to you.
              Kindly fill the form below to get in touch.
            </p>
          </div>
        </section>

        <section className="contact-details-layout" aria-label="Contact form and information">
          <div className="contact-form-panel">
            <h2 className="contact-panel-heading">Contact Form</h2>
            <form
              className={`contact-form${state === "success" ? " contact-form--sent" : ""}`}
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="contact-row">
                <div className="contact-field">
                  <label className="visually-hidden" htmlFor="cf-first-name">First Name</label>
                  <input
                    id="cf-first-name"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    disabled={state === "submitting" || state === "success"}
                    placeholder="First Name"
                  />
                </div>
                <div className="contact-field">
                  <label className="visually-hidden" htmlFor="cf-last-name">Last Name</label>
                  <input
                    id="cf-last-name"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    disabled={state === "submitting" || state === "success"}
                    placeholder="Last Name"
                  />
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-field">
                  <label className="visually-hidden" htmlFor="cf-email">Email Address</label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    disabled={state === "submitting" || state === "success"}
                    placeholder="Email Address"
                  />
                </div>
                <div className="contact-field">
                  <label className="visually-hidden" htmlFor="cf-phone">Phone Number</label>
                  <input
                    id="cf-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    disabled={state === "submitting" || state === "success"}
                    placeholder="Phone Number"
                  />
                </div>
              </div>

              <div className="contact-field">
                <label className="visually-hidden" htmlFor="cf-subject">Subject</label>
                <input
                  id="cf-subject"
                  name="subject"
                  type="text"
                  required
                  disabled={state === "submitting" || state === "success"}
                  placeholder="Subject"
                />
              </div>

              <div className="contact-field">
                <label className="visually-hidden" htmlFor="cf-message">Message</label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={5}
                  required
                  disabled={state === "submitting" || state === "success"}
                  placeholder="Write your message"
                />
              </div>

              <button
                type="submit"
                className="contact-submit"
                disabled={state === "submitting" || state === "success"}
              >
                {state === "submitting" ? "Sending…" : "Send message"}
              </button>
            </form>

            <div
              className={`contact-success${state === "success" ? " contact-success--visible" : ""}`}
              role="status"
              aria-live="polite"
            >
              <span className="contact-success-icon" aria-hidden="true">✓</span>
              <p>Message sent — we&apos;ll be in touch soon.</p>
            </div>
          </div>

          <aside className="contact-info-panel" aria-labelledby="contact-info-title">
            <h2 id="contact-info-title" className="contact-info-heading">
              Contact information
            </h2>
            <div className="contact-info-list">
              {contactDetails.map((detail) => (
                <div className="contact-info-card" key={detail.label}>
                  <ContactInfoIcon type={detail.icon} />
                  <div>
                    <h3>{detail.label}</h3>
                    {detail.href ? (
                      <a href={detail.href}>{detail.value}</a>
                    ) : (
                      <p>{detail.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}

function ContactInfoIcon({ type }: { type: "mail" | "phone" | "location" }) {
  return <img className="contact-info-icon" src={`/icons/${type}.png`} alt="" aria-hidden="true" />;
}
