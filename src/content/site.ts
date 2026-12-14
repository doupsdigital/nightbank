/** All page copy lives here, so wording can change without touching layout. */

export const site = {
  name: "Nightbank",
  tagline: "Sleep well. Your money’s awake.",
  description:
    "Nightbank earns, guards and moves your money around the clock. You just get the good mornings.",
  disclaimer: "Nightbank is a fictional bank, created as a portfolio project.",
};

export const nav = [
  { label: "Features", href: "#features" },
  { label: "Security", href: "#security" },
  { label: "Savings", href: "#savings" },
  { label: "Cards", href: "#cards" },
];

export const cta = { label: "Open an account", href: "#open" };

export const cardholder = { name: "Avery Quinn", last4: "2217" };

export const hero = {
  title: ["Sleep well.", "Your money’s awake."],
  body: site.description,
  secondary: { label: "See what it earns", href: "#savings" },
  facts: [
    { value: "4.10%", label: "APY on savings" },
    { value: "$0", label: "monthly fees" },
    { value: "24/7", label: "human support" },
  ],
};

/** Used by the /typographic-manifesto animation test. */
export const manifesto = {
  captions: ["The shops are shut.", "The city’s asleep.", "Most banks are, too."],
  title: "Ours never learned how.",
  body: "Transfers, cards and real people, at 3 a.m. and every hour around it.",
};

export const features = {
  title: "Everything your bank does. Minus the hours.",
  body: "No branches, no closing time, no hold music. Every service is open whenever you are.",
  faqLink: { label: "Read the questions", href: "#faq" },
  items: [
    { title: "One clear account", body: "Balance, bills and spending on a single screen. Nothing hidden three menus deep." },
    { title: "Transfers at any hour", body: "Send money at 3 a.m. on a Sunday. It arrives at 3 a.m. on a Sunday." },
    { title: "Currency exchange", body: "Hold and swap 30 currencies at the rate you see. No markup folded in." },
    { title: "Virtual cards", body: "Create a card for one purchase, then let it disappear." },
    { title: "No monthly fees", body: "No minimum balance either. We checked twice." },
  ],
};

export const app = {
  title: "The whole bank, on your nightstand.",
  body: "Check it once. Then put the phone down.",
  points: [
    { title: "Spending that sorts itself", body: "Every purchase lands in the right category before you’ve left the shop." },
    { title: "One morning summary", body: "What came in, what went out and what you earned overnight. Ten seconds, with coffee." },
  ],
};

export const payments = {
  title: "Tap. Done. Goodnight.",
  body: "Add your card to your phone or watch and leave the wallet at home.",
  wallets: ["Apple Pay", "Google Pay"],
  points: [
    { title: "Ready in a minute", body: "Your card works on your phone before the plastic reaches your door." },
    { title: "Split it on the spot", body: "Share a bill with anyone, even if they bank somewhere that closes." },
    { title: "Receipts that keep themselves", body: "Each payment saves its own receipt, ready for tax season." },
  ],
};

export const people = {
  title: "Built for people with better things to do.",
  body: "Three fictional customers, three very real reasons to stop thinking about the bank.",
  stories: [
    { name: "Maya", role: "Night-shift nurse", time: "7:00 AM", sky: "dawn", quote: "I finish at seven in the morning. It’s the only bank on my schedule." },
    { name: "Theo", role: "Freelance designer", time: "11:42 PM", sky: "night", quote: "Clients pay in four currencies. I’ve stopped doing the math." },
    { name: "Ines", role: "Bakery owner", time: "4:00 AM", sky: "small-hours", quote: "I’m up at four. So is my bank. We get along." },
  ],
};

/** Used by the /project-gallery template: one customer per hour, dusk to morning. */
export const nightGallery = {
  body: "Eight fictional customers, one very long night. Pick an hour.",
  stories: [
    { name: "Priya", role: "High school teacher", time: "6:20 PM", quote: "I grade papers at six and pay rent at six-twenty. Only one of those hurts." },
    { name: "Omar", role: "Head chef", time: "8:45 PM", quote: "I get four free minutes a shift. That turns out to be plenty." },
    { name: "Theo", role: "Freelance designer", time: "11:42 PM", quote: "Clients pay in four currencies. I’ve stopped doing the math." },
    { name: "Jonas", role: "Bar owner", time: "2:15 AM", quote: "We lock up at two. By quarter past, the whole team is paid." },
    { name: "Sam", role: "New parent", time: "3:05 AM", quote: "I was awake anyway. Support was nicer about it than the baby." },
    { name: "Ines", role: "Bakery owner", time: "4:00 AM", quote: "I’m up at four. So is my bank. We get along." },
    { name: "Lena", role: "Airline pilot", time: "5:10 AM", quote: "New country, same card, no fees. I only adjust my watch." },
    { name: "Maya", role: "Night-shift nurse", time: "7:00 AM", quote: "I finish at seven in the morning. It’s the only bank on my schedule." },
  ],
};

export const security = {
  title: "We take the night shift.",
  body: "Someone should stay up worrying about your money. It shouldn’t be you.",
  tabs: [
    { id: "freeze", label: "Card freeze", title: "Freeze it in a second", body: "Lost your card, or just your coat? Freeze it in the app and unfreeze it when it turns up." },
    { id: "access", label: "Secure access", title: "Only opens for you", body: "Sign in with your face or fingerprint. A new device always needs your approval." },
    { id: "alerts", label: "Live alerts", title: "You’ll know first", body: "Every payment sends an alert. If it wasn’t you, one tap stops it." },
    { id: "support", label: "Night support", title: "A person, at 3 a.m.", body: "Real people answer day and night. They’ve had coffee." },
  ],
};

export const savings = {
  title: "While you were sleeping.",
  body: "Savings earn 4.10% APY and interest lands every night. Choose an amount and see where it wakes up.",
  amountLabel: "Starting amount",
  termLabel: "Time asleep",
  resultLabel: "You wake up with",
  nightLabel: "earned on the first night",
  note: "Illustrative rate for a fictional product. Assumes a constant 4.10% APY with no deposits or withdrawals.",
};

export const cards = {
  title: "Midnight or Gold. Both work after dark.",
  body: "Same account, same zero fees. Pick the one you’d rather put on the table.",
  perks: [
    { title: "Airport lounges", body: "Six visits a year, for flights that leave before sunrise." },
    { title: "No foreign fees", body: "Pay abroad at the real exchange rate." },
    { title: "Recycled metal", body: "Eighteen grams. It makes a good sound." },
  ],
};

export const faq = {
  title: "Questions that keep you up.",
  items: [
    { q: "Does anything actually close at night?", a: "No. Transfers, cards and support run every hour of every day, holidays included." },
    { q: "How is the interest paid?", a: "It’s calculated on your balance and added every night. You can withdraw at any time without losing what you’ve earned." },
    { q: "What does it cost?", a: "Nothing per month, and nothing to open. There’s no minimum balance to keep." },
    { q: "How long does it take to switch?", a: "About ten minutes to open an account. We move your regular payments over for you." },
    { q: "Is Nightbank a real bank?", a: "No. It’s a fictional brand, designed and built as a portfolio project. Please keep your money where it is." },
  ],
};

export const closing = {
  title: "Tonight’s a good night to switch.",
  body: "Ten minutes now. Good mornings from here on.",
  demoMessage: "A real bank would ask for your passport here. This one is a portfolio project, so you’re free to go to bed.",
};

export const footer = {
  newsletter: {
    title: "One letter a month. Never before 9 a.m.",
    label: "Email address",
    button: "Sign up",
    success: "This is a demo, so nothing was sent. Sleep well anyway.",
  },
};
