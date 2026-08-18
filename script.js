/* ==========================================================================
   Gopi Mani - Personal Portfolio Logic (Pure Vanilla JavaScript)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // --------------------------------------------------------------------------
  // 1. Auto-Typing Role Effect
  // --------------------------------------------------------------------------
  const roles = [
    "AI & Data Science Student",
    "Machine Learning Specialist",
    "Android App Engineer (Kotlin)",
    "AI Chatbot Developer"
  ];
  
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const typingElement = document.getElementById('roleTypingText');

  function typeRole() {
    if (!typingElement) return;
    const currentRole = roles[roleIdx];

    if (!isDeleting) {
      typingElement.textContent = "> " + currentRole.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === currentRole.length) {
        isDeleting = true;
        setTimeout(typeRole, 2000);
        return;
      }
    } else {
      typingElement.textContent = "> " + currentRole.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }
    }
    setTimeout(typeRole, isDeleting ? 40 : 80);
  }

  typeRole();

  // --------------------------------------------------------------------------
  // 2. Interactive Skills Matrix Category Filtering
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.skill-filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-gradient-to-r', 'from-cyan-500', 'to-blue-600', 'text-white', 'scale-105');
        b.classList.add('bg-slate-900/60', 'text-slate-300');
      });

      btn.classList.remove('bg-slate-900/60', 'text-slate-300');
      btn.classList.add('bg-gradient-to-r', 'from-cyan-500', 'to-blue-600', 'text-white', 'scale-105');

      const category = btn.getAttribute('data-category');

      skillCards.forEach(card => {
        if (category === 'All' || card.getAttribute('data-category') === category) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 3. Resume Modal Toggle (Scan Image & Digital Text View)
  // --------------------------------------------------------------------------
  const resumeModal = document.getElementById('resumeModal');

  window.openResumeModal = function() {
    if (resumeModal) {
      resumeModal.classList.add('active');
    }
  };

  window.closeResumeModal = function() {
    if (resumeModal) {
      resumeModal.classList.remove('active');
    }
  };

  // Switch views inside Resume Modal
  const viewScanBtn = document.getElementById('viewScanBtn');
  const viewDigitalBtn = document.getElementById('viewDigitalBtn');
  const scanViewContainer = document.getElementById('scanViewContainer');
  const digitalViewContainer = document.getElementById('digitalViewContainer');

  if (viewScanBtn && viewDigitalBtn) {
    viewScanBtn.addEventListener('click', () => {
      viewScanBtn.className = 'px-3 py-1 text-xs font-semibold rounded-lg bg-cyan-500 text-white transition-colors';
      viewDigitalBtn.className = 'px-3 py-1 text-xs font-semibold rounded-lg text-slate-400 hover:text-white transition-colors';
      scanViewContainer.style.display = 'flex';
      digitalViewContainer.style.display = 'none';
    });

    viewDigitalBtn.addEventListener('click', () => {
      viewDigitalBtn.className = 'px-3 py-1 text-xs font-semibold rounded-lg bg-cyan-500 text-white transition-colors';
      viewScanBtn.className = 'px-3 py-1 text-xs font-semibold rounded-lg text-slate-400 hover:text-white transition-colors';
      scanViewContainer.style.display = 'none';
      digitalViewContainer.style.display = 'block';
    });
  }

  // --------------------------------------------------------------------------
  // 4. Interactive AI Chatbot Assistant Widget
  // --------------------------------------------------------------------------
  const aiChatWidget = document.getElementById('aiChatWidget');
  const chatMessagesContainer = document.getElementById('chatMessagesContainer');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');

  window.toggleAIChat = function() {
    if (aiChatWidget) {
      aiChatWidget.classList.toggle('hidden');
      aiChatWidget.classList.toggle('flex');
    }
  };

  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = chatInput.value.trim();
      if (!query) return;

      // Append User Message
      appendMessage('user', query);
      chatInput.value = '';

      // Generate AI Answer
      setTimeout(() => {
        const answer = getAIResponse(query);
        appendMessage('bot', answer);
      }, 500);
    });
  }

  window.sendQuickPrompt = function(promptText) {
    appendMessage('user', promptText);
    setTimeout(() => {
      const answer = getAIResponse(promptText);
      appendMessage('bot', answer);
    }, 500);
  };

  function appendMessage(sender, text) {
    if (!chatMessagesContainer) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = sender === 'user' ? 'text-right' : 'text-left';

    const innerSpan = document.createElement('div');
    innerSpan.className = sender === 'user'
      ? 'inline-block max-w-[85%] bg-gradient-to-r from-cyan-600 to-blue-600 text-white p-3 rounded-2xl rounded-br-none text-xs leading-relaxed'
      : 'inline-block max-w-[85%] bg-slate-900 border border-white/10 text-slate-200 p-3 rounded-2xl rounded-bl-none text-xs leading-relaxed whitespace-pre-line';
    
    innerSpan.textContent = text;
    msgDiv.appendChild(innerSpan);
    chatMessagesContainer.appendChild(msgDiv);
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
  }

  function getAIResponse(input) {
    const q = input.toLowerCase();

    if (q.includes('cgpa') || q.includes('mark') || q.includes('gpa') || q.includes('score')) {
      return "🎓 Gopi Mani holds an outstanding CGPA of 8.38 / 10.00 in B.Tech Artificial Intelligence and Data Science at Annapoorana Engineering College (Autonomous, Anna University Affiliated).";
    }

    if (q.includes('project') || q.includes('rag') || q.includes('ocr') || q.includes('chatbot')) {
      return "🚀 Gopi has engineered 2 major projects:\n1. AI-Based College Chatbot: Integrated Retrieval-Augmented Generation (RAG), OCR timetable/notice parsing, Voice Assistant, Attendance tracking & Cloud DB.\n2. Android College Chatbot App: Developed natively using Kotlin & Jetpack Compose with modern MVVM architecture.";
    }

    if (q.includes('skill') || q.includes('python') || q.includes('kotlin') || q.includes('language')) {
      return "💻 Core Technical Skills:\n• Programming: Python, Kotlin, Java, SQL\n• AI & ML: Machine Learning, Deep Learning, NLP\n• Mobile & Cloud: Android Native, Jetpack Compose, AWS\n• Tools & DB: MySQL, Firebase, Git, GitHub, Android Studio, VS Code";
    }

    if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('location')) {
      return "📬 Contact Gopi Mani:\n• Phone: +91 9344436427\n• Email: gopimani0804@gmail.com\n• Location: Salem, Tamil Nadu, India";
    }

    if (q.includes('intern') || q.includes('ibm') || q.includes('certif')) {
      return "🏆 Industry Credentials:\n• IBM SkillsBuild - Artificial Intelligence & Emerging Technologies (Internship & Training)\n• IBM SkillsBuild - AI Certification\n• NPTEL Certification\n• George Academy Certificate";
    }

    return "🤖 Gopi Mani is an AI & Data Science Engineering student with an 8.38 CGPA. Feel free to contact him at gopimani0804@gmail.com or +91 9344436427!";
  }

  // --------------------------------------------------------------------------
  // 5. Contact Form Simulation
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const formSuccessAlert = document.getElementById('formSuccessAlert');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.style.display = 'none';
      if (formSuccessAlert) {
        formSuccessAlert.style.display = 'block';
      }
    });
  }
});
