import { useRef, useState } from "react";
import { push, ref, serverTimestamp } from "firebase/database";
import { db } from "../firebase";
import Button from "../components/Button";
import Input from "../components/Input";
import NavBar from "../components/NavBar";
import PageHeader from "../components/PageHeader";
import Textarea from "../components/Textarea";
import styles from "../css/contact.module.css";
import emailjs from "@emailjs/browser";

const SUBMIT_TIMEOUT_MS = 12000;
const SUBMIT_COOLDOWN_MS = 30000;
const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9]{10,15}$/;
const NAME_PATTERN = /^[\p{L}]{2,10}$/u;
const PRENOM_PATTERN = /^[\p{L}]{2,30}$/u;
const MESSAGE_PATTERN = /^[^<>{}()\[\]`$@]{3,1000}$/;

function withTimeout(promise, ms) {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error("timeout")), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timeoutId));
}

function devLog(...args) {
  if (import.meta.env.DEV) console.error(...args);
}

function Contact() {
  const [name, setName] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const lastSubmitRef = useRef(0);

  const [nameError, setNameError] = useState("");
  const [prenomError, setPrenomError] = useState("");
  const [telephoneError, setTelephoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [messageError, setMessageError] = useState("");

  const handleNameChange = (value) => {
    const sanitized = value.replace(/[^\p{L}]/gu, "");
    if (value !== sanitized) setNameError("Caractères invalides — lettres uniquement");
    else if (sanitized.length > 0 && sanitized.length < 2) setNameError("Minimum 2 caractères");
    else setNameError("");
    setName(sanitized);
  };

  const handlePrenomChange = (value) => {
    const sanitized = value.replace(/[^\p{L}]/gu, "");;
    if (value !== sanitized) setPrenomError("Caractères invalides — lettres uniquement");
    else if (sanitized.length > 0 && sanitized.length < 2) setPrenomError("Minimum 2 caractères");
    else setPrenomError("");
    setPrenom(sanitized);
  };

  const handleTelephoneChange = (value) => {
    const sanitized = value.replace(/[^0-9+]/g, "").replace(/(?!^)\+/g, "").slice(0, 16);
    if (value !== sanitized) setTelephoneError("Caractères invalides — chiffres et + uniquement");
    else if (sanitized.length > 0 && sanitized.length < 10) setTelephoneError("Numéro trop court (min 10 chiffres)");
    else setTelephoneError("");
    setTelephone(sanitized);
  };

  const handleEmailChange = (value) => {
    setEmail(value);
    if (value.length > 0 && !EMAIL_PATTERN.test(value)) setEmailError("Adresse email invalide");
    else setEmailError("");
  };

 const handleMessageChange = (value) => {
  const sanitized = value.replace(/[<>{}()\[\]`$@]/g, "");
  setMessage(sanitized);
  if (sanitized.length > 0 && sanitized.length < 3) setMessageError("Message trop court (min 3 caractères)");
  else if (sanitized.length > 1000) setMessageError("Message trop long (max 1000 caractères)");
  else setMessageError("");
};

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (website) return;

    const now = Date.now();
    const elapsed = now - lastSubmitRef.current;

    if (elapsed < SUBMIT_COOLDOWN_MS) {
      const remaining = Math.ceil((SUBMIT_COOLDOWN_MS - elapsed) / 1000);
      setStatus(`Veuillez attendre ${remaining}s avant de renvoyer.`);
      return;
    }

    const trimmedName = name.trim();
    const trimmedPrenom = prenom.trim();
    const trimmedTelephone = telephone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPrenom || !trimmedTelephone || !trimmedEmail || !trimmedMessage) {
      setStatus("Veuillez remplir tous les champs.");
      return;
    }

    if (!NAME_PATTERN.test(trimmedName)) {
      setStatus("Le nom doit contenir entre 2 et 10 caractères.");
      return;
    }

    if (!PRENOM_PATTERN.test(trimmedPrenom)) {
      setStatus("Le prénom doit contenir entre 2 et 30 caractères.");
      return;
    }

    if (!PHONE_PATTERN.test(trimmedTelephone)) {
      setStatus("Le numéro de téléphone doit contenir entre 10 et 15 chiffres.");
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus("Veuillez entrer une adresse email valide.");
      return;
    }

    if (!MESSAGE_PATTERN.test(trimmedMessage)) {
      setStatus("Le message doit contenir entre 3 et 1000 caractères.");
      return;
    }

    setLoading(true);
    setStatus("Envoi du message...");

    try {
      await withTimeout(
        push(ref(db, "contacts"), {
          name: trimmedName,
          prenom: trimmedPrenom,
          email: trimmedEmail,
          telephone: trimmedTelephone,
          message: trimmedMessage,
          createdAt: serverTimestamp(),
          createdAtText: new Date().toISOString(),
        }),
        SUBMIT_TIMEOUT_MS,
      );

      // 👇 EmailJS ici, juste après Firebase
  await emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    {
      name: trimmedName,
      prenom: trimmedPrenom,
      email: trimmedEmail,
      telephone: trimmedTelephone,
      message: trimmedMessage,
    },
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  );

      lastSubmitRef.current = Date.now();
      setStatus("Message envoyé avec succès !");
      setName("");
      setPrenom("");
      setTelephone("");
      setEmail("");
      setMessage("");
      setWebsite("");
      setNameError("");
      setPrenomError("");
      setTelephoneError("");
      setEmailError("");
      setMessageError("");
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
            ariaLabel='First name'
            type='text'
            placeholder='First Name'
            value={name}
            setValue={handleNameChange}
          />
          {nameError && <p className={styles.fieldError}>{nameError}</p>}

          <Input
            id='prenom'
            name='prenom'
            ariaLabel='Last name'
            type='text'
            placeholder='Last Name'
            value={prenom}
            setValue={handlePrenomChange}
          />
          {prenomError && <p className={styles.fieldError}>{prenomError}</p>}

          <Input
            id='telephone'
            name='telephone'
            ariaLabel='Phone number'
            type='tel'
            placeholder='Phone Number'
            value={telephone}
            setValue={handleTelephoneChange}
          />
          {telephoneError && <p className={styles.fieldError}>{telephoneError}</p>}

          <Input
            id='email'
            name='email'
            ariaLabel='Email'
            type='email'
            placeholder='Email'
            value={email}
            setValue={handleEmailChange}
          />
          {emailError && <p className={styles.fieldError}>{emailError}</p>}

          <Textarea
            id='message'
            name='message'
            ariaLabel='Message'
            value={message}
            setValue={handleMessageChange}
            placeholder='Message'
          />
          {messageError && <p className={styles.fieldError}>{messageError}</p>}

          <Button
            text={loading ? "Envoi..." : "Submit"}
            type='submit'
            disabled={loading}
          />
          {status && <p className={styles.statusMessage}>{status}</p>}
        </form>

        <div className={styles.infoContainer}></div>
      </div>
    </div>
  );
}

export default Contact;