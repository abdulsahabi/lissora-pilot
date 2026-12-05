/* =====================================================================
   LISSORA SITE DATA. This is the only file you edit for routine updates.
   - New release  : copy the template below, paste it at the TOP of `releases`.
   - New feature  : add one line to `features`.
   - New screen   : save a .webp in assets/screens/ and add one line to `screens`.
   The pages (home, releases) redraw themselves from this data.
   ===================================================================== */
window.LISSORA = {
  config: {
    apkUrl: "https://github.com/abdulsahabi/Lissora-releases/releases/latest/download/app-release.apk",
    version: "2.0.0", // keep equal to the newest entry in `releases`
    formEndpoint: "", // optional Formspree address
    whatsapp: "", // optional, digits with country code
    email: "inogrworks@gmail.com",
  },

  /* ---- RELEASES: newest first. Dates are YYYY-MM-DD (leave "" until confirmed).
     type: "Major" | "Minor" | "Patch" | "Pilot". Empty lists show a dash.
     TEMPLATE:
     { version: "2.1.0", date: "2026-12-20", type: "Minor",
       added: ["..."], improved: ["..."], fixed: ["..."] },
  ---- */
  releases: [
    {
      version: "2.0.0",
      date: "2026-12-04",
      type: "Pilot",
      added: [
        "Fast point of sale with best sellers first",
        "Live stock, expiry dates and stock activity log",
        "Debts with part payments and WhatsApp reminders",
        "Branded invoices, Bluetooth and RawBT printing",
        "Reports with Excel and CSV export",
        "Owner and cashier logins",
        "Offline use with cloud sync",
        "English, Hausa, Yorùbá, Igbo and Pidgin",
      ],
      improved: [],
      fixed: [],
    },
  ],

  /* ---- FEATURES: group, name, text, since (version), status ("Available" | "Beta" | "Planned") ---- */
  features: [
    { group: "Sell", name: "Fast point of sale", text: "Tap an item to add it. Best sellers come first. Type a quantity for big orders.", since: "2.0.0", status: "Available" },
    { group: "Sell", name: "Flexible payments", text: "Paid in full, part payment or on credit, by cash, transfer or POS.", since: "2.0.0", status: "Available" },
    { group: "Sell", name: "Discounts, delivery and services", text: "Percentage discount, delivery charge, and one-off service lines that are not in stock.", since: "2.0.0", status: "Available" },
    { group: "Stock", name: "Live stock levels", text: "Low and out-of-stock items show early, with an alert level for each item.", since: "2.0.0", status: "Available" },
    { group: "Stock", name: "Expiry dates", text: "Enter MM/YYYY. Items are flagged 60 days ahead and blocked once expired unless you choose to sell anyway.", since: "2.0.0", status: "Available" },
    { group: "Stock", name: "Stock activity log", text: "See who added, edited or deleted an item, and when. The owner is notified.", since: "2.0.0", status: "Available" },
    { group: "Debts", name: "Debt tracking", text: "Know who owes you, how much and since when. Record part payments as they come.", since: "2.0.0", status: "Available" },
    { group: "Debts", name: "WhatsApp reminders", text: "One tap opens a ready-written reminder. The tone follows how late the debt is.", since: "2.0.0", status: "Available" },
    { group: "Invoices", name: "Branded invoices", text: "Your logo, Receipt or Classic style, five accent colours, QR code, footer note and a live preview.", since: "2.0.0", status: "Available" },
    { group: "Invoices", name: "Share and print", text: "Share as an image or PDF. Print on 58 mm or 80 mm Bluetooth thermal printers.", since: "2.0.0", status: "Available" },
    { group: "Invoices", name: "Other printers", text: "USB, Wi-Fi and Bluetooth LE printers through the free RawBT app.", since: "2.0.0", status: "Available" },
    { group: "Reports", name: "Daily summary", text: "Totals for today or any date range.", since: "2.0.0", status: "Available" },
    { group: "Reports", name: "Excel and CSV export", text: "An Excel workbook (summary, every sale, every item sold) or CSV files for sales and items.", since: "2.0.0", status: "Available" },
    { group: "Reports", name: "Sales history filters", text: "Filter by date, payment status, method, cashier or amount.", since: "2.0.0", status: "Available" },
    { group: "Team", name: "Cashier logins", text: "Each staff member signs in with a username or email, with the privileges you choose.", since: "2.0.0", status: "Available" },
    { group: "Offline", name: "Works offline", text: "Sales are saved on the phone and upload automatically when the internet returns.", since: "2.0.0", status: "Available" },
    { group: "Offline", name: "Cloud sync", text: "Your data is kept in the cloud and returns when you sign in on a new phone.", since: "2.0.0", status: "Available" },
    { group: "Account", name: "Five languages", text: "English, Hausa, Yorùbá, Igbo and Pidgin. Each phone picks its own.", since: "2.0.0", status: "Available" },
    { group: "Account", name: "Light and dark mode", text: "Follow the phone or choose one.", since: "2.0.0", status: "Available" },
    { group: "Account", name: "Account deletion", text: "The owner can delete the business and its data in two steps, after exporting records.", since: "2.0.0", status: "Available" },
  ],

  /* ---- SPECS: label, value ---- */
  specs: [
    ["Platform", "Android 10 and above"],
    ["Price", "Free to try during the pilot"],
    ["Offline", "Sales saved on the phone, synced later"],
    ["Sign-in", "Owner and cashier logins"],
    ["Languages", "English, Hausa, Yorùbá, Igbo, Pidgin"],
    ["Printers", "58 mm and 80 mm Bluetooth, others via RawBT"],
    ["Export", "Excel, CSV, image and PDF"],
    ["Business types", "30+ to choose from"],
    ["Developer", "InoGr Technologies"],
  ],

  /* ---- SCREENS: g = group tab, f = file in assets/screens/ (without .webp), t = title, d = caption ---- */
  screens: [
      {
          "g": "Sell",
          "f": "sell",
          "t": "Sell",
          "d": "Tap items, set quantities, and ring up in seconds."
      },
      {
          "g": "Sell",
          "f": "checkout-cash",
          "t": "Checkout: cash",
          "d": "Full, part or on-credit payments in one screen."
      },
      {
          "g": "Sell",
          "f": "checkout-transfer",
          "t": "Checkout: transfer",
          "d": "Record transfers and attach the customer."
      },
      {
          "g": "Sell",
          "f": "invoice",
          "t": "Invoice",
          "d": "A clean receipt with QR code, ready to print or share."
      },
      {
          "g": "Sell",
          "f": "sales-history",
          "t": "Sales history",
          "d": "Every sale, with paid and part-paid status."
      },
      {
          "g": "Sell",
          "f": "filter-sales",
          "t": "Filter sales",
          "d": "Narrow by date, payment, cashier or amount."
      },
      {
          "g": "Stock and debts",
          "f": "debts",
          "t": "Debts",
          "d": "See who owes you and how much, at a glance."
      },
      {
          "g": "Stock and debts",
          "f": "new-debt",
          "t": "New debt",
          "d": "Log what a customer owes in a few taps."
      },
      {
          "g": "Stock and debts",
          "f": "debt-payment",
          "t": "Debt payment",
          "d": "Record part-payments or remind on WhatsApp."
      },
      {
          "g": "Stock and debts",
          "f": "stock-live-tracking",
          "t": "Live stock tracking",
          "d": "Low and out-of-stock items show up early."
      },
      {
          "g": "Stock and debts",
          "f": "new-product",
          "t": "New product",
          "d": "Add an item with price and stock alert level."
      },
      {
          "g": "Stock and debts",
          "f": "stock-activity",
          "t": "Stock activity",
          "d": "Who added or edited what, and when."
      },
      {
          "g": "Set up",
          "f": "more-menu",
          "t": "More menu",
          "d": "Reports, printing, cashiers and business profile."
      },
      {
          "g": "Set up",
          "f": "invoice-designer-settings",
          "t": "Invoice designer",
          "d": "Choose layout, colour, title and footer note."
      },
      {
          "g": "Set up",
          "f": "invoice-designer-preview",
          "t": "Live preview",
          "d": "See your invoice change as you design it."
      },
      {
          "g": "Set up",
          "f": "printer-setup",
          "t": "Printer setup",
          "d": "Connect a Bluetooth thermal printer."
      },
      {
          "g": "Set up",
          "f": "printer-rawbt",
          "t": "Other printers",
          "d": "USB or Wi-Fi printing through RawBT."
      },
      {
          "g": "Set up",
          "f": "new-cashier",
          "t": "New cashier",
          "d": "Give staff their own login and privileges."
      },
      {
          "g": "Set up",
          "f": "account-language",
          "t": "Account and language",
          "d": "English, Hausa, Yorùbá, Igbo and Pidgin."
      },
      {
          "g": "Set up",
          "f": "setup-business",
          "t": "Set up your business",
          "d": "Name, logo, address and currency."
      },
      {
          "g": "Set up",
          "f": "login",
          "t": "Sign in",
          "d": "Owners and cashiers log in on their own."
      }
  ],
};
