const page = document.body.dataset.page || "home";

const header = `
<header class="site-header">
  <div class="container nav-wrap">
    <a class="brand" href="index.html" aria-label="Advocate home">
      <span class="brand-mark">G</span>
      <span class="brand-name">Gagan Yadav<small>Advocate</small></span>
    </a>
    <button class="menu-toggle" id="menu-toggle" aria-label="Open navigation" aria-expanded="false"><i data-lucide="menu"></i></button>
    <nav class="nav-links" id="nav-links" aria-label="Main navigation">
      <a href="index.html" data-link="home">Home</a>
      <a href="about.html" data-link="about">About</a>
      <a href="practice-areas.html" data-link="practice">Practice Areas</a>
      <a href="team.html" data-link="team">Our Team</a>
      <a href="contact.html" data-link="contact">Contact</a>
      <a class="nav-cta" href="contact.html">Enquire Now <span aria-hidden="true">↗</span></a>
    </nav>
  </div>
</header>`;

const footer = `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="index.html"><span class="brand-mark">§</span><span class="brand-name">Gagan Yadav<small>Advocate</small></span></a>
        <p>Professional profile and office contact information. Replace this sample content with verified details approved by the advocate.</p>
      </div>
      <div><p class="footer-title">Explore</p><div class="footer-links">
        <a href="index.html">Home</a><a href="about.html">About</a><a href="practice-areas.html">Practice Areas</a><a href="team.html">Our Team</a><a href="contact.html">Contact</a>
      </div></div>
      <div class="footer-contact"><p class="footer-title">Office contact</p><p>123, Legal Chambers, Jaipur, Rajasthan – 302001</p><p style="margin-top:10px">+91 98765 43210</p><p>office@example.com</p></div>
    </div>
    <p class="legal-disclaimer">Disclaimer: This website is intended only to provide general professional and office information. It is not an advertisement, solicitation or legal advice. No advocate-client relationship is created by visiting this website or submitting a general enquiry. Content and functionality must be reviewed by the advocate for compliance with applicable Bar Council of India rules before publication.</p>
    <div class="footer-bottom"><span>© <span id="year"></span> Gagan Yadav. All rights reserved.</span><span><a href="#" aria-label="Privacy policy placeholder">Privacy Policy</a><a href="#" aria-label="Disclaimer">Disclaimer</a></span></div>
  </div>
</footer>`;

document.getElementById("site-header").innerHTML = header;
document.getElementById("site-footer").innerHTML = footer;

document.querySelectorAll("[data-link]").forEach(link => {
  if (link.dataset.link === page) link.classList.add("active");
});

const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-links");
toggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
});

nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
  if (toggle) toggle.innerHTML = '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

if (window.lucide) lucide.createIcons();

// Front-end demonstration only: connect this form to a secure backend before launch.
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
form?.addEventListener("submit", event => {
  event.preventDefault();
  status.classList.remove("error");
  if (!form.checkValidity()) {
    form.reportValidity();
    status.textContent = "Please complete all required fields correctly.";
    status.classList.add("error");
    return;
  }
  status.textContent = "The form design is working. Connect a backend/email service to receive enquiries.";
  form.reset();
});
