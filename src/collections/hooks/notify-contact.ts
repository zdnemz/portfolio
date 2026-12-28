import type { CollectionAfterChangeHook } from "payload";

const DEFAULT_TO = "business.zidanemz@gmail.com";

/** Resend's shared sender. It can only deliver to the Resend account owner. */
const DEFAULT_FROM = "Portfolio <onboarding@resend.dev>";

/**
 * Emails the owner when the contact form creates a submission.
 *
 * Does nothing without RESEND_API_KEY. A failed send never fails the
 * submission: the message is already stored in the CMS. The request is
 * awaited because a serverless function may stop once the response is sent.
 * The message body is never logged: it is personal data.
 */
export const notifyContact: CollectionAfterChangeHook = async ({
  doc,
  operation,
  req,
}) => {
  const apiKey = process.env.RESEND_API_KEY;
  if (operation !== "create" || !apiKey) return doc;

  try {
    const name = String(doc.name).replace(/\s+/g, " ").slice(0, 100);
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_NOTIFY_FROM || DEFAULT_FROM,
        to: [process.env.CONTACT_NOTIFY_EMAIL || DEFAULT_TO],
        reply_to: [String(doc.email)],
        subject: `New portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${doc.email}\n\n${doc.message}`,
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      req.payload.logger.error(`Contact notification failed: HTTP ${res.status}`);
    }
  } catch (error) {
    req.payload.logger.error(
      `Contact notification failed: ${error instanceof Error ? error.message : "unknown error"}`
    );
  }

  return doc;
};
