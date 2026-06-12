/* =====================================================
   DSCS — Site-wide JavaScript
   Components, animations, chatbot, counters
   ===================================================== */

/* ============ LOGO SVGs ============
   FULL  — DSCS wordmark + tagline + 3 bars (use in footer / large displays)
   COMPACT — DSCS wordmark + 3 bars only (use in nav / small spaces)
   Both are loaded from external SVG files for pixel-perfect rendering.
   ====================================================================== */
const LOGO_SVG = `<img class="brand-svg" src="logo.svg" alt="DSCS — We Deliver High Standard" />`;
const LOGO_SVG_COMPACT = `<img class="brand-svg" src="logo-compact.svg" alt="DSCS" />`;

/* ============ NAVIGATION ============ */
function injectNav(){
  const current = document.body.dataset.page || 'home';
  const nav = `
  <nav class="nav" id="nav">
    <div class="container nav-inner">
      <a href="index.html" class="brand-logo" aria-label="DSCS Home">${LOGO_SVG_COMPACT}</a>
      <div class="nav-links" id="navLinks">
        <a href="index.html" class="${current==='home'?'active':''}">Home</a>
        <a href="about.html" class="${current==='about'?'active':''}">About</a>
        <div class="has-drop">
          <a href="services.html" class="${['services','accounting','recruitment','education'].includes(current)?'active':''}">Services <i class="fa-solid fa-chevron-down drop-arrow"></i></a>
          <div class="dropdown">
            <a href="accounting.html"><i class="fa-solid fa-chart-line"></i><div><strong>Accounting & Finance</strong><small>For US, UK & AUS clients</small></div></a>
            <a href="recruitment.html"><i class="fa-solid fa-user-tie"></i><div><strong>HR Recruitment</strong><small>Finance & IB talent</small></div></a>
            <a href="education.html"><i class="fa-solid fa-graduation-cap"></i><div><strong>Finance Academy</strong><small>Career-launching courses</small></div></a>
          </div>
        </div>
        <a href="careers.html" class="${current==='careers'?'active':''}">Careers</a>
        <a href="blog.html" class="${current==='blog'?'active':''}">Insights</a>
        <a href="contact.html" class="${current==='contact'?'active':''}">Contact</a>
        <a href="contact.html" class="btn btn-primary btn-sm">Book Consultation <i class="fa-solid fa-arrow-right"></i></a>
      </div>
      <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu"><i class="fa-solid fa-bars"></i></button>
    </div>
  </nav>`;
  document.getElementById('nav-mount').innerHTML = nav;

  // Scroll state
  const navEl = document.getElementById('nav');
  window.addEventListener('scroll', () => navEl.classList.toggle('scrolled', window.scrollY > 30));

  // Mobile menu
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  toggle?.addEventListener('click', () => links.classList.toggle('open'));
  links?.querySelectorAll('a').forEach(a => a.addEventListener('click', e => {
    if(!e.target.closest('.has-drop') || a.dataset.allow) links.classList.remove('open');
  }));
}

/* ============ FOOTER ============ */
function injectFooter(){
  const year = new Date().getFullYear();
  const footer = `
  <footer class="footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <a href="index.html">${LOGO_SVG.replace('class="brand-svg"','class="brand-svg" style="height:60px"')}</a>
          <p>A premium consultancy delivering outsourced accounting, finance recruitment, and career-defining education to clients across the US, UK, Australia and India. <em style="color:var(--lavender)">We Deliver High Standard.</em></p>
          <div class="social-links">
            <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
            <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="#" aria-label="X / Twitter"><i class="fa-brands fa-x-twitter"></i></a>
            <a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
          </div>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li><a href="accounting.html">Outsourced Accounting</a></li>
            <li><a href="recruitment.html">Recruitment Agency</a></li>
            <li><a href="education.html">Finance Academy</a></li>
            <li><a href="services.html">All Services</a></li>
            <li><a href="contact.html">Book a Consultation</a></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="about.html">About DSCS</a></li>
            <li><a href="careers.html">Careers</a></li>
            <li><a href="blog.html">Insights & Blog</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h4>For Students</h4>
          <ul>
            <li><a href="education.html#courses">Browse Courses</a></li>
            <li><a href="education.html#placements">Placement Stories</a></li>
            <li><a href="contact.html">Free Career Advice</a></li>
            <li><a href="careers.html">Apply to Jobs</a></li>
          </ul>
        </div>
        <div>
          <h4>Get in Touch</h4>
          <ul class="footer-contact">
            <li><i class="fa-solid fa-envelope"></i><a href="mailto:hr@desireconsultancyservices.com">hr@desireconsultancyservices.com</a></li>
            <li><i class="fa-solid fa-phone"></i><a href="tel:+916381578274">+91 63815 78274</a></li>
            <li><i class="fa-solid fa-phone"></i><a href="tel:+919940166542">+91 99401 66542</a></li>
            <li><i class="fa-brands fa-whatsapp"></i><a href="https://wa.me/916381578274" target="_blank">Chat on WhatsApp</a></li>
          </ul>
          <div class="newsletter">
            <div class="newsletter-input">
              <input type="email" placeholder="Your email..." />
              <button onclick="toast('Subscribed! Watch your inbox.')">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${year} <strong style="color:#fff">DSCS</strong> — Desire Solutions & Consultancy Services. All rights reserved.</span>
        <span><a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Sitemap</a></span>
      </div>
    </div>
  </footer>`;
  document.getElementById('footer-mount').innerHTML = footer;
}

/* ============ FAB + CHATBOT ============ */
function injectFAB(){
  const fab = `
  <div class="fab-stack">
    <button class="fab fab-chat" onclick="toggleChatbot()" aria-label="Chat with AI assistant">
      <i class="fa-solid fa-comments"></i><span class="dot"></span>
    </button>
    <a class="fab fab-wa" href="https://wa.me/916381578274?text=Hi%20DSCS%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services." target="_blank" aria-label="WhatsApp us">
      <i class="fa-brands fa-whatsapp"></i>
    </a>
  </div>

  <div class="chatbot" id="chatbot" role="dialog" aria-label="DSCS Assistant">
    <div class="chatbot-head">
      <div class="av"><i class="fa-solid fa-robot"></i></div>
      <div class="info">
        <strong>Desi — DSCS Assistant</strong>
        <span>Online · Replies instantly</span>
      </div>
      <button class="close" onclick="toggleChatbot()" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="chatbot-body" id="chatBody">
      <div class="msg bot">Hi there! 👋 I'm Desi, the DSCS virtual assistant. How can I help you today?</div>
      <div class="msg bot">You can ask me about our services, courses, careers, or how to book a consultation.</div>
    </div>
    <div class="quick" id="quickReplies">
      <button onclick="chatSend('Tell me about your services')">Services</button>
      <button onclick="chatSend('Show me available courses')">Courses</button>
      <button onclick="chatSend('I want to hire talent')">Hire talent</button>
      <button onclick="chatSend('Book a consultation')">Book a call</button>
    </div>
    <form class="chatbot-input" onsubmit="event.preventDefault();const i=this.querySelector('input');chatSend(i.value);i.value='';">
      <input type="text" placeholder="Type your message..." aria-label="Message" />
      <button type="submit" aria-label="Send"><i class="fa-solid fa-paper-plane"></i></button>
    </form>
  </div>

  <div class="toast" id="toast"><i class="fa-solid fa-circle-check"></i> <span id="toastMsg">Done</span></div>
  `;
  document.getElementById('fab-mount').innerHTML = fab;
}

/* ============ CHATBOT LOGIC ============ */
function toggleChatbot(){ document.getElementById('chatbot').classList.toggle('open'); }
function chatSend(text){
  if(!text || !text.trim()) return;
  const body = document.getElementById('chatBody');
  const userMsg = document.createElement('div');
  userMsg.className = 'msg user';
  userMsg.textContent = text;
  body.appendChild(userMsg);
  body.scrollTop = body.scrollHeight;

  // Hide quick replies after first send
  const quick = document.getElementById('quickReplies');
  if(quick) quick.style.display = 'none';

  setTimeout(() => {
    const reply = generateReply(text);
    const botMsg = document.createElement('div');
    botMsg.className = 'msg bot';
    botMsg.innerHTML = reply;
    body.appendChild(botMsg);
    body.scrollTop = body.scrollHeight;
  }, 700);
}
function generateReply(text){
  const t = text.toLowerCase();
  if(/hi|hello|hey|hii/.test(t)) return "Hello! 👋 Welcome to DSCS. Are you looking for accounting services, hiring help, or a finance course?";
  if(/service|what.*do|offer/.test(t)) return "We have <strong>3 core divisions</strong>:<br>• Outsourced Accounting (US/UK/AUS)<br>• HR Recruitment & Staffing<br>• Finance Academy<br><br>Which one interests you?";
  if(/course|class|training|learn|bootcamp|gaap|ifrs|model/.test(t)) return "Our flagship courses:<br>📈 Investment Banking Bootcamp (12 wks)<br>📊 Professional Accounting GAAP/IFRS (10 wks)<br>💼 Financial Modeling & Valuation (8 wks)<br>🎓 Graduate Career Accelerator (6 wks)<br><br><a href='education.html' style='color:#B388EB'>See all courses →</a>";
  if(/hire|recruit|hiring|talent|cv|resume|candidate|staff/.test(t)) return "Great! We help firms hire pre-screened finance, accounting & IB professionals. Tell me the role, location & seniority — or visit <a href='recruitment.html' style='color:#B388EB'>our recruitment page</a> to share a brief.";
  if(/accounting|bookkeep|tax|payroll|audit|xero|quickbook|sage|myob/.test(t)) return "Our outsourced accounting team supports <strong>US (IRS), UK (HMRC) and AUS (ATO)</strong> standards — bookkeeping, payroll, tax, year-end & MIS. <a href='accounting.html' style='color:#B388EB'>Read more →</a> or book a free call from the contact page.";
  if(/price|cost|fee|how much|charge/.test(t)) return "Pricing depends on volume and scope. Outsourced accounting starts from <strong>$15/hr</strong>. Course fees start at <strong>$399</strong>. <a href='contact.html' style='color:#B388EB'>Request a custom quote →</a>";
  if(/book|consult|call|meeting|appointment|demo/.test(t)) return "Sure! Head to our <a href='contact.html' style='color:#B388EB'>contact page</a> and fill the form — we respond within 24 hours. Or WhatsApp us on +91 63815 78274.";
  if(/contact|email|phone|reach|whatsapp|number/.test(t)) return "📧 hr@desireconsultancyservices.com<br>📞 +91 63815 78274 / +91 99401 66542<br>💬 WhatsApp the same numbers — we reply in minutes.";
  if(/job|career|vacanc|opening|apply|hire me/.test(t)) return "We're hiring! Check open roles on the <a href='careers.html' style='color:#B388EB'>Careers page</a> or upload your resume there.";
  if(/placement|salary|package|job guarantee/.test(t)) return "Our graduates land roles at top firms — average package <strong>₹4.5 LPA</strong> for IB Bootcamp grads. 96% placement rate. <a href='education.html#placements' style='color:#B388EB'>See success stories →</a>";
  if(/thank|thanks|cheers/.test(t)) return "You're welcome! Anything else I can help with? 😊";
  if(/bye|exit|goodbye/.test(t)) return "Goodbye! Feel free to reach us anytime on WhatsApp at +91 63815 78274. 👋";
  return "I'd love to help. Could you rephrase, or pick one of: <strong>services, courses, hiring, accounting, careers, booking a call</strong>? You can also reach a human at hr@desireconsultancyservices.com.";
}

/* ============ TOAST ============ */
function toast(message){
  const t = document.getElementById('toast');
  if(!t) return alert(message);
  document.getElementById('toastMsg').textContent = message;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

/* ============ FORM HANDLER ============ */
function submitForm(e, msg){
  e.preventDefault();
  toast(msg || "Message received! We'll reply within 24 hours.");
  e.target.reset();
}

/* ============ ANIMATED COUNTERS ============ */
function initCounters(){
  const counters = document.querySelectorAll('[data-count]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if(en.isIntersecting){
        animateCount(en.target);
        obs.unobserve(en.target);
      }
    });
  }, {threshold:.4});
  counters.forEach(c => obs.observe(c));
}
function animateCount(el){
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const dur = 1800;
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = target * eased;
    let display;
    if(target % 1 !== 0) display = val.toFixed(1);
    else if(target >= 1000) display = Math.floor(val).toLocaleString();
    else display = Math.floor(val);
    el.textContent = prefix + display + suffix;
    if(p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ============ REVEAL ON SCROLL ============ */
function initReveal(){
  const els = document.querySelectorAll('.reveal,.reveal-l,.reveal-r,.reveal-scale');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if(en.isIntersecting){
        en.target.classList.add('in');
        obs.unobserve(en.target);
      }
    });
  }, {threshold:.12, rootMargin:'-40px'});
  els.forEach(el => obs.observe(el));
}

/* ============ COURSE ENROLL HELPER ============ */
function enroll(courseName){
  const sel = document.getElementById('interest');
  if(sel){
    [...sel.options].forEach(o => { if(o.text.includes(courseName)) o.selected = true; });
  }
  document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})
    || window.location.assign('contact.html?course=' + encodeURIComponent(courseName));
}

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', () => {
  if(document.getElementById('nav-mount')) injectNav();
  if(document.getElementById('footer-mount')) injectFooter();
  if(document.getElementById('fab-mount')) injectFAB();
  initCounters();
  initReveal();

  // Pre-fill course from URL param
  const params = new URLSearchParams(location.search);
  const course = params.get('course');
  if(course){
    const sel = document.getElementById('interest');
    if(sel){
      [...sel.options].forEach(o => { if(o.text === course) o.selected = true; });
    }
  }
});
