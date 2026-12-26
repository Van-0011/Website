<img src="design/logo/van-logo.svg" alt="VAN" width="220">

# VAN: software for weaving factories

**From yarn to payment, in one place.** VAN is a Windows program for factories in India that weave fabric from yarn. It covers looms, beams, yarn, taka, wages, orders, GST bills and accounts, in English, Gujarati and Hindi.

![The Today page](docs/pictures/today.webp)

This file is the source for the VAN website: the words, facts, pictures and colours to build it from. **Use only what is written here.** What is not true yet is under [Do not say yet](#do-not-say-yet).

## Who it is for

- Owners and managers of weaving factories with water jet, air jet, rapier, jacquard or power looms, with their own warping and twisting (TFO) or without.
- Factories that weave their own yarn, and factories that also weave a trader's yarn. The two are never mixed in stock.
- People who use a paper register, Excel, Tally or Vyapar today.

It is not for dyeing, printing, embroidery or garment making.

## The first screen of the website

- **Headline:** Know what every loom made today.
- **Under it:** VAN follows your factory from yarn to payment: looms, beams, taka, wages, GST bills and accounts. In English, Gujarati and Hindi.
- **Button:** Try it free for 30 days
- **Second button:** See how it looks
- **Picture:** `docs/pictures/today.webp`

## What it solves

| Today | With VAN |
|---|---|
| The day's metres are known the next morning, from a register | Today shows metres, target, stopped looms and what needs you now |
| A loom stands because its beam ended | VAN works out how long each beam will last and warns before it ends |
| Nobody knows how much yarn is wasted | Yarn that left the store, beside what the cloth should have needed |
| Wages take days to work out | Wages come from the daily entry, by metre, shift or month |
| Bills, stock and accounts are in different places | Pick the taka, make the GST bill, and stock and accounts follow |

## What it does

### The factory
- **Daily entry:** one loom after the other, made for speed. Type the metres, press Enter. Or a whole table at once.
- **Machines:** a card for every machine, floor by floor, with metres, weaver, fabric, time lost and how long the beam lasts. Repairs and services too.
- **On a TV:** the machines in large letters for the factory floor.
- **Yarn and beams:** lots, what is left and how many days it lasts.
- **Fabric:** every taka with its number, metres, grade and fault, with stickers to print. More than 80 fabric types are known by name, and a factory can add its own.
- **People:** attendance, advances and wage slips.

### The money
- **Orders:** what is woven, what is in stock, and a ready date worked out from what the looms make.
- **GST bills:** CGST, SGST and IGST, HSN, copies, challans, credit notes, a UPI code to pay, and sending by WhatsApp.
- **GST:** lists for GSTR-1, and files for e-invoices and e-way bills to upload on the government's sites.
- **Job work:** numbered challans, what came back and what was lost, and the lists for ITC-04.
- **Accounts:** who owes what, payments, purchases, cash and bank book, profit by month, trial balance and balance sheet.
- **Cost and profit** of each fabric.

### For everyone
- **Three languages,** changed with one click.
- **Works when the internet stops:** the daily work is kept on the PC and sent when the line is back. A new bill needs the internet, so that two PCs never use the same number.
- **Several people at once,** each with a role. A supervisor enters the work and never sees rates, wages or accounts.
- **Easy to begin:** bring in lists from Excel, Tally or Vyapar, and see everything before it is added.
- **The day by WhatsApp:** a few lines, sent to whom you choose.
- **Light or dark,** and Today can be arranged by dragging.

## Pictures

All show an invented factory, so they can be published.

| | |
|---|---|
| ![Machines](docs/pictures/machines.webp) Machines, floor by floor | ![Daily entry](docs/pictures/daily-entry.webp) Daily entry |
| ![Fabric](docs/pictures/fabric.webp) Every taka in stock | ![Orders](docs/pictures/orders.webp) Orders with a ready date |
| ![Bill](docs/pictures/bill.webp) A GST bill | ![GST](docs/pictures/gst.webp) GST of the month |
| ![Wages](docs/pictures/wages.webp) Wages | ![TV](docs/pictures/tv.webp) On a television |
| ![Gujarati](docs/pictures/gujarati.webp) In Gujarati | ![Dark](docs/pictures/dark.webp) The dark look |

## How it starts

1. Download VAN and install it. No administrator is needed.
2. Make an account and name the factory.
3. Add machines, fabrics and people. Common choices are offered, or bring in a list.
4. Enter the first shift.

## Price

The first 30 days are free, without a card. After that VAN is paid by the month or by the year.

| Monthly | Yearly |
|---|---|
| ₹ _to be decided_ | ₹ _to be decided_ |

When the time is over, 7 more days are left to pay. After that everything can still be read, but nothing new can be added.

## Questions people will ask

- **Is it a website or a phone app?** Neither. It is a program for a Windows PC, and its data is also kept in the cloud, so several PCs see the same.
- **What do I need?** A 64-bit PC with Windows 10 or 11, and internet for signing in and for bills.
- **What if the PC breaks?** Install VAN on another PC and sign in. What was sent to the cloud is there.
- **Who sees my data?** Only the people you invite, and only what their role allows. One factory cannot see another's.
- **Can I take my data out?** Yes. Lists can be saved for Excel, and one button saves a copy of everything.
- **Does VAN file my GST returns?** No. It prepares the lists and files. You or your accountant check and file them.

## How it should look

Calm, matt and roomy, like the program. No gloss, no gradients, no crowded pages.

| Colour | Code | Use |
|---|---|---|
| Dark blue | `#2b5797` | buttons, headings |
| Sky blue | `#7cc4f0` | accents |
| Off-white | `#f9f7f2` | cards |
| Pale blue-grey | `#dde6ee` | background |
| Charcoal | `#282b30` | text |
| Red | `#b3372f` | only what is really urgent |

- **Letters:** Anek Latin, Anek Gujarati and Anek Devanagari (free, on Google Fonts).
- **Corners:** large and soft.
- **Logos:** in [`design/logo`](design/logo), for light and dark backgrounds.
- **Words:** short and plain. Say taka, beam and pick, as people in a factory do.

## Do not say yet

These are not true, or not checked, today. Put them on the website only when they are done.

- Customers, reviews, numbers of factories, awards, or "trusted by". There are none yet.
- "Government approved", "GST certified", or that e-invoices go to the government by themselves.
- That GST, ITC-04 or the balance sheet were checked by an accountant.
- Sign-in with Google or Outlook, and paying by card: built, not switched on.
- That moving from Tally or Vyapar is automatic. It was tried with made-up files, not yet with one of a real factory.
- Automatic updates, a phone app, PF, ESI, TDS, attendance machines.
- That another program is worse. Compare only facts you can prove.

## Before the website goes live

- [ ] The two prices, and whether GST is included
- [ ] Name and address of the business, its GSTIN, a phone number and an email for help
- [ ] A web address
- [ ] Privacy, terms and refund pages, read by a lawyer (Razorpay asks for them as well)
- [ ] A signed installer, or Windows warns people who download it
- [ ] A place for the download. This repository is private and holds the program itself: never link to it.

---

## For developers

Electron, React and TypeScript, with Supabase as the cloud.

```
npm install
npm run dev          # the sample factory, no cloud needed
npx vitest run       # calculations and database
npm run build && npx playwright test   # the screens
npm run dist         # installer with the sample factory
npm run dist:cloud   # installer for customers, in dist/cloud
```

Setting up the cloud: [`docs/cloud-setup.md`](docs/cloud-setup.md). What was decided and why: [`docs/superpowers`](docs/superpowers).

© VAN. All rights reserved. The licence for customers is in [`build/license.txt`](build/license.txt).
