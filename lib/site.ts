// Your WhatsApp number with country code, digits only. Example: "919876543210"
const whatsappNumber = "";

// The address of this website, once you have one. Example: "https://example.com"
// A link that is shared on WhatsApp shows its picture only when this is filled in.
export const siteUrl: string = "";

if (whatsappNumber && !/^\d{10,15}$/.test(whatsappNumber)) {
  throw new Error("lib/site.ts: whatsappNumber must be digits only, with the country code");
}
if (!whatsappNumber && typeof window === "undefined") {
  console.warn("lib/site.ts: whatsappNumber is empty, so trial requests will not reach you");
}

export const trialLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hello, I want to try VAN free for 30 days.\nFactory:\nCity:\nNumber of looms:",
)}`;
