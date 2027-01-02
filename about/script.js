const faqs = [
  [
    "Are your programs really free?",
    "Yes! All CodeUnity programs cost $0 for students. We believe talent should not be limited by circumstance.",
  ],
  [
    "What are the requirements to join?",
    "No prior coding experience is required. Our programs are designed for beginners and for students looking to grow their skills.",
  ],
  [
    "Where are your programs offered?",
    "We currently operate across Alaska, Florida, Massachusetts, Minnesota, New Jersey, Ohio, and Wisconsin, with students in the United States, India, and Thailand. Our online programs are open regardless of location.",
  ],
  [
    "How can I get involved if I already know Python?",
    "If you already know Python and want to join our team as a positional officer or mentor, fill out our team application form.",
  ],
  [
    "What programs do you offer?",
    "We offer C.O.R.E, TurtleLab, and Stack, with another course in development, alongside workshops and mentorship.",
  ],
];

const stack = document.querySelector("[data-about-faq]");
if (stack) {
  for (const [question, answer] of faqs) {
    const details = document.createElement("details");
    details.className = "about-faq-item";

    const summary = document.createElement("summary");
    summary.textContent = question;

    const text = document.createElement("p");
    text.textContent = answer;

    details.append(summary, text);
    stack.append(details);
  }
}
