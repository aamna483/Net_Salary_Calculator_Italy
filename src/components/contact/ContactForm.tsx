"use client";

import { Heading } from "@/components/ui/Heading";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import styles from "./ContactForm.module.css";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = (data.get("name") as string)?.trim();
    const email = (data.get("email") as string)?.trim();
    const message = (data.get("message") as string)?.trim();

    const newErrors: Record<string, string> = {};
    if (!name) newErrors.name = "Il nome è obbligatorio.";
    if (!email) newErrors.email = "L'email è obbligatoria.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Inserisci un indirizzo email valido.";
    if (!message) newErrors.message = "Il messaggio è obbligatorio.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    form.reset();
  };

  if (submitted) {
    return (
      <div className={styles.success}>
        <span className={styles.successIcon}>✓</span>
        <Heading level={3}>Messaggio inviato!</Heading>
        <p>Grazie per averci contattato. Ti risponderemo entro 2 giorni lavorativi.</p>
        <button type="button" onClick={() => setSubmitted(false)} className={styles.resetBtn}>
          Invia un altro messaggio
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <div className={styles.group}>
        <label htmlFor="name" className={styles.label}>
          Nome completo
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
          placeholder="Il tuo nome"
        />
        {errors.name && <span className={styles.errorMsg}>{errors.name}</span>}
      </div>

      <div className={styles.group}>
        <label htmlFor="email" className={styles.label}>
          Indirizzo email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
          placeholder="tu@esempio.it"
        />
        {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
      </div>

      <div className={styles.group}>
        <label htmlFor="subject" className={styles.label}>
          Oggetto
        </label>
        <select id="subject" name="subject" className={styles.select}>
          <option value="general">Richiesta generale</option>
          <option value="accuracy">Accuratezza del calcolatore</option>
          <option value="feature">Richiesta funzionalità</option>
          <option value="bug">Segnalazione bug</option>
          <option value="partnership">Partnership</option>
        </select>
      </div>

      <div className={styles.group}>
        <label htmlFor="message" className={styles.label}>
          Messaggio
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
          placeholder="Come possiamo aiutarti?"
        />
        {errors.message && <span className={styles.errorMsg}>{errors.message}</span>}
      </div>

      <Button type="submit" size="lg" className={styles.submitBtn}>
        Invia messaggio
      </Button>
    </form>
  );
}
