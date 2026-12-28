import type { CollectionConfig } from "payload";
import { notifyContact } from "./hooks/notify-contact";

export const ContactSubmissions: CollectionConfig = {
  slug: "contact-submissions",
  timestamps: true,
  hooks: { afterChange: [notifyContact] },
  access: {
    // The public contact form posts here.
    create: () => true,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "read", "createdAt"],
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "email", type: "text", required: true },
    { name: "message", type: "textarea", required: true },
    { name: "read", type: "checkbox", defaultValue: false },
  ],
};
