import { onValueCreated } from "firebase-functions/v2/database";
import { defineSecret, defineString } from "firebase-functions/params";
import { logger } from "firebase-functions";

const RESEND_API_KEY = defineSecret("RESEND_API_KEY");
const CONTACT_EMAIL_TO = defineString("CONTACT_EMAIL_TO");
const CONTACT_EMAIL_FROM = defineString("CONTACT_EMAIL_FROM", {
  default: "Portfolio <onboarding@resend.dev>",
});

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isValidContact(contact) {
  return (
    contact &&
    typeof contact.name === "string" &&
    typeof contact.email === "string" &&
    typeof contact.message === "string" &&
    contact.name.trim().length >= 2 &&
    contact.name.trim().length <= 80 &&
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
      contact.email.trim(),
    ) &&
    contact.message.trim().length >= 3 &&
    contact.message.trim().length <= 1000
  );
}

export const sendContactNotification = onValueCreated(
  {
    ref: "/contacts/{messageId}",
    region: "europe-west1",
    secrets: [RESEND_API_KEY],
  },
  async (event) => {
    const contact = event.data.val();

    if (!isValidContact(contact)) {
      logger.warn("Contact message ignored because it is invalid", {
        messageId: event.params.messageId,
      });
      return;
    }

    const name = contact.name.trim();
    const email = contact.email.trim();
    const message = contact.message.trim();
    const submittedAt =
      typeof contact.createdAtText === "string"
        ? contact.createdAtText
        : new Date().toISOString();

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY.value()}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_EMAIL_FROM.value(),
        to: [CONTACT_EMAIL_TO.value()],
        reply_to: email,
        subject: `Nouveau message portfolio - ${name}`,
        html: `
          <h2>Nouveau message depuis le portfolio</h2>
          <p><strong>Nom:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Date:</strong> ${escapeHtml(submittedAt)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message).replaceAll("\n", "<br>")}</p>
        `,
        text: [
          "Nouveau message depuis le portfolio",
          "",
          `Nom: ${name}`,
          `Email: ${email}`,
          `Date: ${submittedAt}`,
          "",
          message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      logger.error("Resend email failed", {
        messageId: event.params.messageId,
        status: response.status,
        error: errorText,
      });
      throw new Error("Resend email failed");
    }

    logger.info("Contact notification sent", {
      messageId: event.params.messageId,
    });
  },
);
