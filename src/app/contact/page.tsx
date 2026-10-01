"use client";

import { useState } from "react";
import styles from "./contact.module.css";

interface FormData {
  name: string;
  email: string;
  phone: string;
  location: string;
  category: string;
  message: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    location: "",
    category: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit enquiry.");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        location: "",
        category: "",
        message: "",
      });
    } catch (err: unknown) {
      setStatus("error");
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage("Something went wrong. Please try again or reach out directly.");
      }
    }
  };

  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=2000"
          alt="Contact us"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Get In Touch
          </span>
          <h1 className={styles.heroTitle}>
            Let&apos;s create
            <br />
            <span className={styles.italic}>together</span>
          </h1>
        </div>
      </section>

      <section className={styles.contact}>
        <div className={styles.contactGrid}>
          <div className={styles.contactInfo}>
            <h2 className={styles.contactTitle}>
              Start a <span className={styles.italic}>conversation</span>
            </h2>
            <p className={styles.contactText}>
              Whether you have a fully formed vision or just the seed of an
              idea, we&apos;d love to hear from you. Tell us about your space,
              and we&apos;ll tell you what&apos;s possible.
            </p>

            <div className={styles.details}>
              <div className={styles.detailGroup}>
                <span className={styles.detailLabel}>Email</span>
                <a href="mailto:teams@aayaminterio.com" className={styles.detailValue}>
                  teams@aayaminterio.com
                </a>
              </div>
              <div className={styles.detailGroup}>
                <span className={styles.detailLabel}>Phone</span>
                <a href="tel:+918104544368" className={styles.detailValue}>
                  +91 810 4544 368
                </a>
              </div>
              <div className={styles.detailGroup}>
                <span className={styles.detailLabel}>Studio</span>
                <span className={styles.detailValue}>
                  BS-716, Galaxy Diamond Plaza,
                  <br />
                  Sector 4, Greater Noida- 201016
                </span>
              </div>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            {status === "success" ? (
              <div className={styles.alertSuccess}>
                <h3 className={styles.alertSuccessTitle}>Enquiry Received</h3>
                <p className={styles.alertSuccessText}>
                  Thank you for reaching out to AAYAM INTERIO. Your details have been sent to our design studio, and our team will get in touch with you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className={styles.resetBtn}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                {status === "error" && (
                  <div className={styles.alertError}>
                    {errorMessage || "Unable to send enquiry. Please check your details and try again."}
                  </div>
                )}

                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel} htmlFor="contact-name">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className={styles.input}
                      placeholder="Your full name"
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel} htmlFor="contact-email">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={styles.input}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel} htmlFor="contact-phone">
                      Phone *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className={styles.input}
                      placeholder="+91 99101 77934"
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel} htmlFor="contact-location">
                      Location / City
                    </label>
                    <input
                      id="contact-location"
                      name="location"
                      type="text"
                      value={formData.location}
                      onChange={handleChange}
                      className={styles.input}
                      placeholder="e.g. Mansarover Garden, Delhi"
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.fieldLabel} htmlFor="contact-category">
                    Project Type
                  </label>
                  <select
                    id="contact-category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={styles.input}
                  >
                    <option value="">Select one</option>
                    <option value="Residential Interior">Residential Interior</option>
                    <option value="Corporate / Office">Corporate / Office</option>
                    <option value="Commercial / Hospitality">Commercial / Hospitality</option>
                    <option value="Renovation">Renovation</option>
                    <option value="Glass Film Dealers">Glass Film Dealers</option>
                    <option value="Consultation Only">Consultation Only</option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label className={styles.fieldLabel} htmlFor="contact-message">
                    Tell us about your project
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className={styles.textarea}
                    placeholder="Describe your space, ideas, and goals..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className={styles.submitBtn}
                >
                  {status === "loading" ? "Submitting..." : "Send Enquiry"}
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

