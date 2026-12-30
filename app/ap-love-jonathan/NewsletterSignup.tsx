"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import styles from "./page.module.css";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return submitted ? (
    <div className={styles.newsletterSuccess}>
      <CheckCircle2 size={22} />
      <span>You&apos;re on the preview list.</span>
    </div>
  ) : (
    <form
      className={styles.newsletterForm}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <label htmlFor="newsletter-email">Email address</label>
      <div>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
        />
        <button type="submit" aria-label="Join the newsletter">
          Join the list <ArrowRight size={16} />
        </button>
      </div>
      <small>Leadership insights and practical resources. No backend is connected in this preview.</small>
    </form>
  );
}
