import type { Shot } from "@/components/ui";

type Feature = { name: string; text: string; shot?: Shot; alt?: string };

/** The pages about what VAN does. A feature without a picture stands in the list at the end of its page. */
export const areas: { slug: string; title: string; heading: string; text: string; features: Feature[] }[] = [
  {
    slug: "factory",
    title: "Factory",
    heading: "Your factory, loom by loom",
    text: "Looms, beams, yarn, taka and people. See what runs, what stands still and why.",
    features: [
      { name: "Machines", text: "A card for every machine, floor by floor: metres, weaver, fabric, time lost and how long the beam lasts.", shot: "machines", alt: "Cards of six looms with metres, target, weaver, fabric and beam left" },
      { name: "Daily entry", text: "One loom after the other, made for speed. Type the metres, press Enter. Or fill a whole table at once.", shot: "entry", alt: "Entering 28.4 metres for loom 23" },
      { name: "Beams", text: "Which beam is ready, which one ends first, and in how many shifts.", shot: "beams", alt: "Beams that are ready, on looms and being made" },
      { name: "Yarn", text: "Your lots, what is left and how many days it lasts. A trader’s yarn is never mixed with your own.", shot: "yarn", alt: "Four yarns with kilos and days left" },
      { name: "Fabric", text: "Every taka with its number, metres, grade and fault, with stickers to print. More than 80 fabric types are known by name.", shot: "fabric", alt: "Taka in stock, sorted by fabric" },
      { name: "People", text: "Attendance, advances and wage slips. Work on a machine counts as present by itself.", shot: "attendance", alt: "Attendance of one shift" },
      { name: "On a TV", text: "The machines in large letters for the factory floor.", shot: "tv", alt: "Ten looms in large letters on a television" },
      { name: "Repairs and services", text: "Kept with each machine, with the date of the next one." },
      { name: "Your own fabrics", text: "Add the types that only you weave." },
    ],
  },
  {
    slug: "money",
    title: "Money",
    heading: "From the taka to the payment",
    text: "Pick the taka, make the GST bill, and stock and accounts follow.",
    features: [
      { name: "GST bills", text: "CGST, SGST and IGST, HSN, copies, challans and credit notes. Add a UPI code to pay, and send the bill by WhatsApp.", shot: "bill", alt: "A GST bill with the buttons Print, Save as PDF and WhatsApp" },
      { name: "Orders", text: "What is woven, what is in stock, and a ready date worked out from what the looms make.", shot: "orders", alt: "Four orders: late, ready to send, will be late and on time" },
      { name: "Wages", text: "They come from the daily entry, by metre, shift or month.", shot: "wages", alt: "Wages of the weavers for half a month" },
      { name: "GST of the month", text: "Lists for GSTR-1, and files for e-invoices and e-way bills that you upload on the government’s sites.", shot: "gst", alt: "GST on sales, credit on purchases and the list by HSN" },
      { name: "Cost and profit", text: "What one metre of each fabric leaves after its yarn and its weaver.", shot: "cost", alt: "Five fabrics with selling price, yarn, wage and what is left over" },
      { name: "Accounts", text: "Who owes what, payments, purchases, and the cash and bank book." },
      { name: "The books", text: "Profit by month, trial balance and balance sheet." },
      { name: "Job work", text: "Numbered challans, what came back and what was lost, and the lists for ITC-04." },
    ],
  },
  {
    slug: "everyone",
    title: "For everyone",
    heading: "Easy for everyone who uses it",
    text: "For the owner, the supervisor and the office. In English, Gujarati and Hindi, changed with one click.",
    features: [
      { name: "Easy to begin", text: "Bring in lists from Excel, Tally or Vyapar, and see everything before it is added.", shot: "bring", alt: "Bringing in a list from Excel, Tally or Vyapar" },
      { name: "Each person sees their part", text: "Several people work at once, each with a role. A supervisor enters the work and never sees rates, wages or accounts.", shot: "access", alt: "An owner and a supervisor with what each may do" },
      { name: "Light or dark", text: "Choose the look that is easy on your eyes, and arrange the Today page by dragging.", shot: "today-dark", alt: "The Today page in the dark look" },
      { name: "Works when the internet stops", text: "The daily work is kept on the PC and sent when the line is back. A new bill needs the internet, so that two PCs never use the same number." },
      { name: "The day by WhatsApp", text: "A few lines about the day, sent to whom you choose." },
      { name: "Your data stays yours", text: "Save any list for Excel, or a copy of everything with one button." },
    ],
  },
];

export const steps = [
  ["Message us on WhatsApp", "We send you VAN. Install it on your PC. No administrator is needed."],
  ["Name your factory", "Make an account and give the factory its name."],
  ["Add machines, fabrics and people", "Common choices are offered, or bring in a list."],
  ["Enter the first shift", "Type the metres of each loom."],
];

export const questions = [
  ["Which factories is VAN for?", "Weaving factories with water jet, air jet, rapier, jacquard or power looms, with their own warping and twisting (TFO) or without. It is not for dyeing, printing, embroidery or garment making."],
  ["Is it a website or a phone app?", "Neither. It is a program for a Windows PC. Its data is also kept in the cloud, so several PCs see the same."],
  ["What do I need?", "A 64-bit PC with Windows 10 or 11, and internet for signing in and for bills."],
  ["Who sees my data?", "Only the people you invite, and only what their role allows. One factory cannot see another’s."],
  ["What if the PC breaks?", "Install VAN on another PC and sign in. What was sent to the cloud is there."],
  ["We also weave a trader’s yarn. Does that work?", "Yes. Your own yarn and a trader’s yarn are never mixed in stock."],
  ["Can I take my data out?", "Yes. Lists can be saved for Excel, and one button saves a copy of everything."],
  ["Does VAN file my GST returns?", "No. It prepares the lists and files. You or your accountant check and file them."],
];
