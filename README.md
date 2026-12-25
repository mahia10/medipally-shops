# Medipally Shops

Medipally Shops helps people find which services are available near them, and who to call. It is for everyone in Medipally, Hyderabad 500098, and especially for newcomers.

**Website:** https://mahia10.github.io/medipally-shops/ (opens after step 1 below)

It is free and for information only. It takes no orders or payments and makes no deliveries. Customers and shops deal with each other directly.

## What it does

- Lists local shops and services with phone number, street, timings, rates and offers
- Finds the right service from a problem, such as "fan not working" or "tap is leaking"
- Has Call, WhatsApp, Copy number and Directions buttons
- Shows shop types in English and Telugu
- Can be added to a phone's home screen, and shows the last saved list when offline

## Next steps

- [ ] **1. Turn on the website.** In this repo, open **Settings > Pages**. Under Branch choose `main` and `/ (root)`, then **Save**. Wait a few minutes and open the website link above.
- [ ] **2. Set up member sign-in** so only 3 people can add shops (see below).
- [ ] **3. Add the first shops** after each owner agrees: 1 bakery, 2 kirana, 1 milk, 1 tiffin centre, 1 salon, 1 electrician, 2 plumbers.
- [ ] **4. Test on a real phone.** Try Call, WhatsApp, Directions and Add to home screen.
- [ ] **5. Set a WhatsApp number** in `config.js` for "Suggest a shop" and "Report a wrong number". Everyone can see this number, so do not use a personal one.
- [ ] **6. Count visits.** Make a free account at goatcounter.com and put its code in `config.js`.
- [ ] **7. Share the link** in apartment groups, and with house brokers and watchmen.
- [ ] **8. At about 10 shops:** buy a domain name and print QR codes.
- [ ] **9. At about 500 regular users:** consider a Play Store app made from this website.

## Who can add shops

Everyone can read the website. Only 3 people can add or change shops:

| Role | Add and edit | Hide a shop | Delete a shop | Choose who has access |
|---|---|---|---|---|
| Admin | Yes | Yes | Yes | Yes |
| Co-admin | Yes | Yes | Yes | No |
| Team member | Yes | Yes | No | No |

**How someone gets access**

1. They open `admin.html` (the "Members sign in" link at the bottom of the website) and sign in with Google.
2. They enter their name and mobile number, and press **Send request**.
3. The admin opens the same page, calls the number to check who it is, and presses **Approve as co-admin** or **Approve as team member**.

The admin can **Remove** a person, **Swap roles**, or approve someone new in their place at any time. The old person loses access at once.

## Set up member sign-in (once)

This uses Firebase, on its free Spark plan. No SMS is sent, and no card is needed.

1. Go to https://console.firebase.google.com and create a project, for example `medipally-shops`.
2. **Authentication > Sign-in method:** turn on **Google**.
3. **Authentication > Settings > Authorized domains:** add `mahia10.github.io`.
4. **Firestore Database:** create a database in production mode. For the location choose `asia-south1` (Mumbai). It cannot be changed later.
5. **Firestore Database > Rules:** paste everything from `firestore.rules`, replace `ADMIN_EMAIL` with the admin's Gmail address, and press **Publish**. Do not save the real address in this public repo.
6. **Project settings > General > Your apps:** add a **Web** app and copy `apiKey`, `authDomain`, `projectId` and `appId` into `config.js`. These values are not secret. The rules in step 5 protect the data.
7. Open `admin.html`, sign in with the admin's Gmail, and add the first shop.

Do step 5 before step 6, and never use Firebase's "test mode" rules, because they let anyone change the data.

To change the admin, replace the address in the Firebase rules and publish again.

## Shop list without Firebase

Until `config.js` has a Firebase project, the website shows the shops in `shops.csv`. Its columns are:

`name`, `type`, `phone` (10 digits), `whatsapp` (Yes or No), `street`, `opens` and `closes` (7:00 am), `offer`, `rates` (`Haircut: 100; Shave: 50`), `rates_updated` (2026-12-25), `delivery` (Yes or No), `map` (link starting with `https://`), `owner_ok` (only **Yes** is shown).

Everyone can read `shops.csv`, including rows the website hides.

**Types:** bakery, kirana, milk, tiffin, salon, electrician, plumber, veg, meat, water, gas, internet, help, appliance, repair, mobile, medical, clinic, school, laundry, tailor, clothes, other

## Keep it correct

- Recheck every number once a month, and kirana rates every week.
- Remove a shop the same day if its owner asks.
- Each owner sets their own rates. The website only shows them.

## Files

| File | Use |
|---|---|
| `index.html` | The website |
| `admin.html` | Members page: sign in, add shops, approve people |
| `firestore.rules` | Who can read and change the data. Paste into Firebase |
| `config.js` | Settings: Firebase, WhatsApp number, visit counter |
| `shops.csv` | Shop list, used until Firebase is set up |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | Home screen shortcut and offline use |
