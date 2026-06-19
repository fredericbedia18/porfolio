import { useRef, useState } from "react";
import { push, ref, serverTimestamp } from "firebase/database";
import { db } from "../firebase";
import Button from "../components/Button";
import Input from "../components/Input";
import NavBar from "../components/NavBar";
import PageHeader from "../components/PageHeader";
import Textarea from "../components/Textarea";
import styles from "../css/contact.module.css";

const SUBMIT_TIMEOUT_MS = 12000;
const SUBMIT_COOLDOWN_MS = 30000;
const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function withTimeout(promise, ms) {
  let timeoutId;

  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error("timeout"));
    }, ms);
  });

  return Promise.race([promise, timeout]).finally(() => {
    clearTimeout(timeoutId);
  });
}

function devLog(...args) {
  if (import.meta.env.DEV) {
    console.error(...args);
  }
}

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const lastSubmitRef = useRef(0);

  const handleNameChange = (value) => {
    const sanitized = value.replace(/[^\p{L}\s'-]/gu, "");
    setName(sanitized);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (website) {
      return;
    }

    const now = Date.now();
    const elapsed = now - lastSubmitRef.current;

    if (elapsed < SUBMIT_COOLDOWN_MS) {
      const remaining = Math.ceil((SUBMIT_COOLDOWN_MS - elapsed) / 1000);
      setStatus(`Veuillez attendre ${remaining}s avant de renvoyer.`);
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus("Veuillez remplir tous les champs.");
      return;
    }

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      setStatus("Le nom doit contenir entre 2 et 80 caractères.");
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus("Veuillez entrer une adresse email valide.");
      return;
    }

    if (trimmedMessage.length < 3 || trimmedMessage.length > 1000) {
      setStatus("Le message doit contenir entre 3 et 1000 caractères.");
      return;
    }

    setLoading(true);
    setStatus("Envoi du message...");

    try {
      await withTimeout(
        push(ref(db, "contacts"), {
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          createdAt: serverTimestamp(),
          createdAtText: new Date().toISOString(),
        }),
        SUBMIT_TIMEOUT_MS,
      );

      lastSubmitRef.current = Date.now();
      setStatus("Message envoyé avec succès !");
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch (error) {
      devLog("Erreur Firebase :", error);
      setStatus(
        error.message === "timeout"
          ? "L'envoi prend trop de temps. Vérifiez votre connexion."
          : "Une erreur est survenue. Veuillez réessayer plus tard.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <NavBar />
      <div>
        <PageHeader heading='Contact us' text='Feel free to ask us anything' />

        <form className={styles.formContainer} onSubmit={handleSubmit}>
          <input
            type='text'
            name='website'
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            className={styles.honeypot}
            tabIndex='-1'
            autoComplete='off'
            aria-hidden='true'
          />
          <Input
            id='name'
            name='name'
            ariaLabel='Full name'
            type='text'
            placeholder='Full Name'
            value={name}
            setValue={handleNameChange}
          />
          <Input
            id='email'
            name='email'
            ariaLabel='Email'
            type='email'
            placeholder='Email'
            value={email}
            setValue={setEmail}
          />
          <Textarea
            id='message'
            name='message'
            ariaLabel='Message'
            value={message}
            setValue={setMessage}
            placeholder='Message'
          />
          <Button
            text={loading ? "Envoi..." : "Submit"}
            type='submit'
            disabled={loading}
          />
          {status && <p className={styles.statusMessage}>{status}</p>}
        </form>

        <div className={styles.infoContainer}>
          
        </div>
      </div>
    </div>
  );
}

export default Contact;
