// Your WhatsApp number with country code, digits only. Example: "919876543210"
const whatsappNumber = "";

// The address of this website. Change it here when you have your own, for example "https://example.com"
export const siteUrl: string = "https://van-0011.github.io/Website";

// The folder of that address, "/Website". Next.js puts it before links, but not before pictures.
export const base = siteUrl && new URL(siteUrl).pathname.replace(/\/$/, "");

if (whatsappNumber && !/^\d{10,15}$/.test(whatsappNumber)) {
  throw new Error("lib/site.ts: whatsappNumber must be digits only, with the country code");
}
if (!whatsappNumber && typeof window === "undefined") {
  console.warn("lib/site.ts: whatsappNumber is empty, so trial requests will not reach you");
}

export const trialLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hello, I want to try VAN free for 30 days.\nFactory:\nCity:\nNumber of looms:",
)}`;
