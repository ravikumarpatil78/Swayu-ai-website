const questions = [
  {
    q: "How would you describe your body frame?",
    icon: "👤",
    opts: [
      { text: "Thin & lean — I find it hard to gain weight", dosha: "vata" },
      { text: "Medium build — athletic and proportionate", dosha: "pitta" },
      { text: "Broad & solid — I gain weight easily", dosha: "kapha" }
    ]
  },
  {
    q: "How is your skin naturally?",
    icon: "✨",
    opts: [
      { text: "Dry, rough, or cool to touch", dosha: "vata" },
      { text: "Warm, sensitive, prone to redness", dosha: "pitta" },
      { text: "Oily, smooth, thick, and cool", dosha: "kapha" }
    ]
  },
  {
    q: "How do you handle cold weather?",
    icon: "❄️",
    opts: [
      { text: "I hate the cold — always need layers", dosha: "vata" },
      { text: "I'm comfortable — I actually prefer cooler weather", dosha: "pitta" },
      { text: "Cold doesn't bother me much, but damp weather does", dosha: "kapha" }
    ]
  },
  {
    q: "How would you describe your digestion?",
    icon: "🍽️",
    opts: [
      { text: "Irregular — sometimes good, sometimes bloated or gassy", dosha: "vata" },
      { text: "Strong — I get very hungry and irritable if I skip meals", dosha: "pitta" },
      { text: "Slow but steady — I can skip meals without much trouble", dosha: "kapha" }
    ]
  },
  {
    q: "How is your sleep?",
    icon: "🌙",
    opts: [
      { text: "Light sleeper — I wake up easily, sometimes have trouble falling asleep", dosha: "vata" },
      { text: "Moderate — I sleep well but don't need a lot of sleep", dosha: "pitta" },
      { text: "Deep & heavy — I love sleeping and can sleep long hours", dosha: "kapha" }
    ]
  },
  {
    q: "How do you respond to stress?",
    icon: "🧘",
    opts: [
      { text: "I become anxious, worried, or overthink", dosha: "vata" },
      { text: "I become frustrated, irritable, or impatient", dosha: "pitta" },
      { text: "I withdraw, become quiet, or feel unmotivated", dosha: "kapha" }
    ]
  },
  {
    q: "How would you describe your energy levels?",
    icon: "⚡",
    opts: [
      { text: "Bursts of energy followed by fatigue — up and down", dosha: "vata" },
      { text: "High and focused — I'm driven and productive", dosha: "pitta" },
      { text: "Steady and enduring — slow to start but I last long", dosha: "kapha" }
    ]
  },
  {
    q: "How is your memory and learning style?",
    icon: "🧠",
    opts: [
      { text: "Quick to learn, but quick to forget too", dosha: "vata" },
      { text: "Sharp and focused — I grasp concepts fast and remember well", dosha: "pitta" },
      { text: "Takes time to learn, but once I learn, I never forget", dosha: "kapha" }
    ]
  },
  {
    q: "How would you describe your hair?",
    icon: "💇",
    opts: [
      { text: "Dry, thin, frizzy, or curly", dosha: "vata" },
      { text: "Fine, straight, prone to early greying or thinning", dosha: "pitta" },
      { text: "Thick, oily, wavy, lustrous", dosha: "kapha" }
    ]
  },
  {
    q: "How would your friends describe your personality?",
    icon: "💬",
    opts: [
      { text: "Creative, talkative, always full of ideas", dosha: "vata" },
      { text: "Sharp, ambitious, natural leader", dosha: "pitta" },
      { text: "Calm, loyal, nurturing, steady presence", dosha: "kapha" }
    ]
  }
];

const doshaData = {
  vata: {
    name: "Vata",
    sanskrit: "वात",
    element: "Air & Space",
    color: "#7C6DC5",
    gradient: "linear-gradient(135deg, #7C6DC5, #A78BFA)",
    title: "You are Light & Active",
    tagline: "Creative. Quick-thinking. Always in motion.",
    description: "Your body energy is like the wind — creative, dynamic, and ever-changing. You thrive with grounding, warming foods that settle your energy.",
    traits: ["Creative & imaginative", "Quick learner", "Enthusiastic & lively", "Adaptable to change", "Light on your feet"],
    bestFoods: ["Warm soups & stews", "Ghee & healthy fats", "Sweet fruits (banana, mango)", "Cooked vegetables", "Warm milk with turmeric"],
    avoidFoods: ["Raw salads", "Cold drinks", "Dry snacks", "Excess caffeine", "Bitter greens"]
  },
  pitta: {
    name: "Pitta",
    sanskrit: "पित्त",
    element: "Fire & Water",
    color: "#E8715A",
    gradient: "linear-gradient(135deg, #E8715A, #F59E0B)",
    title: "You are Focused & Driven",
    tagline: "Sharp mind. Strong digestion. Natural leader.",
    description: "Your body energy burns bright — ambitious, precise, and powerful. You run warm, so cooling foods are your superpower.",
    traits: ["Strong intellect", "Natural leader", "Goal-oriented", "Excellent digestion", "Warm & passionate"],
    bestFoods: ["Cooling cucumbers & mint", "Sweet fruits (grapes, pomegranate)", "Coconut water", "Basmati rice", "Fresh coriander & fennel"],
    avoidFoods: ["Spicy food", "Sour & fermented foods", "Excess salt", "Red meat", "Alcohol"]
  },
  kapha: {
    name: "Kapha",
    sanskrit: "कफ",
    element: "Earth & Water",
    color: "#0D9488",
    gradient: "linear-gradient(135deg, #0D9488, #2DD4BF)",
    title: "You are Steady & Strong",
    tagline: "Reliable. Deep-rooted. Resilient.",
    description: "Your body energy is like the earth — stable, nurturing, and deeply grounded. Light, stimulating foods spark your inner fire.",
    traits: ["Loyal & dependable", "Strong endurance", "Calm & compassionate", "Great long-term memory", "Physically strong"],
    bestFoods: ["Light & warm meals", "Spiced herbal teas", "Leafy greens & bitter veggies", "Honey (in moderation)", "Ginger & black pepper"],
    avoidFoods: ["Heavy dairy", "Fried foods", "Excess sweets", "Cold desserts", "White bread & pasta"]
  }
};

let currentQ = 0;
let scores = { vata: 0, pitta: 0, kapha: 0 };

function startQuiz() {
  document.getElementById('intro-screen').classList.remove('active');
  document.getElementById('quiz-screen').classList.add('active');
  showQuestion();
}

function showQuestion() {
  const q = questions[currentQ];
  document.getElementById('quiz-meta').textContent = `Question ${currentQ + 1} of ${questions.length}`;
  document.getElementById('quiz-question').innerHTML = `<span class="q-icon">${q.icon}</span> ${q.q}`;
  document.getElementById('progress-fill').style.width = `${((currentQ) / questions.length) * 100}%`;

  const optEl = document.getElementById('options');
  optEl.innerHTML = '';
  optEl.classList.remove('fade-in');
  void optEl.offsetWidth;
  optEl.classList.add('fade-in');

  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="opt-letter">${String.fromCharCode(65 + i)}</span><span>${opt.text}</span>`;
    btn.onclick = () => selectOption(opt.dosha, btn);
    optEl.appendChild(btn);
  });
}

function selectOption(dosha, btn) {
  scores[dosha]++;
  btn.classList.add('selected');

  document.querySelectorAll('.option-btn').forEach(b => b.style.pointerEvents = 'none');

  setTimeout(() => {
    currentQ++;
    if (currentQ < questions.length) {
      showQuestion();
    } else {
      document.getElementById('progress-fill').style.width = '100%';
      setTimeout(showResult, 400);
    }
  }, 500);
}

function showResult() {
  document.getElementById('quiz-screen').classList.remove('active');
  document.getElementById('result-screen').classList.add('active');

  const total = scores.vata + scores.pitta + scores.kapha;
  const pcts = {
    vata: Math.round((scores.vata / total) * 100),
    pitta: Math.round((scores.pitta / total) * 100),
    kapha: Math.round((scores.kapha / total) * 100)
  };

  const dominant = Object.keys(scores).reduce((a, b) => scores[a] >= scores[b] ? a : b);
  const d = doshaData[dominant];

  document.getElementById('result-tag').textContent = `${d.element} Energy`;
  document.getElementById('result-tag').style.background = d.gradient;
  document.getElementById('result-title').textContent = d.title;
  document.getElementById('result-subtitle').innerHTML = `<span class="sanskrit-big">${d.sanskrit}</span> ${d.tagline}`;
  document.getElementById('result-card').style.borderTop = `4px solid ${d.color}`;

  // Dosha bars
  const barsEl = document.getElementById('dosha-bars');
  barsEl.innerHTML = ['vata', 'pitta', 'kapha'].map(key => `
    <div class="bar-row">
      <span class="bar-label">${doshaData[key].name}</span>
      <div class="bar-track">
        <div class="bar-fill" style="width:0%;background:${doshaData[key].gradient}" data-width="${pcts[key]}%"></div>
      </div>
      <span class="bar-pct">${pcts[key]}%</span>
    </div>
  `).join('');

  setTimeout(() => {
    document.querySelectorAll('.bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.width;
    });
  }, 300);

  // Traits
  document.getElementById('result-traits').innerHTML = `
    <h3>Your Strengths</h3>
    <div class="trait-pills">${d.traits.map(t => `<span class="trait-pill" style="border-color:${d.color}">${t}</span>`).join('')}</div>
  `;

  // Foods
  document.getElementById('result-foods').innerHTML = `
    <div class="foods-grid">
      <div class="foods-col best">
        <h4>Best Foods For You</h4>
        <ul>${d.bestFoods.map(f => `<li>${f}</li>`).join('')}</ul>
      </div>
      <div class="foods-col avoid">
        <h4>Foods To Limit</h4>
        <ul>${d.avoidFoods.map(f => `<li>${f}</li>`).join('')}</ul>
      </div>
    </div>
  `;

  // Store result for sharing
  window._quizResult = { dominant, pcts, d };
}

function getShareText() {
  const { dominant, pcts, d } = window._quizResult;
  return `🌿 I just discovered my Ayurvedic body type!\n\n` +
    `I'm ${d.name} (${d.element}) — ${d.tagline}\n\n` +
    `My Prakriti breakdown:\n` +
    `🌬️ Vata: ${pcts.vata}%\n` +
    `🔥 Pitta: ${pcts.pitta}%\n` +
    `🌍 Kapha: ${pcts.kapha}%\n\n` +
    `Take the free 2-min quiz 👉 https://swayu.ai/quiz.html\n\n` +
    `#Swayu #Prakriti #Ayurveda #BodyType`;
}

function shareWhatsApp() {
  const text = encodeURIComponent(getShareText());
  window.open(`https://wa.me/?text=${text}`, '_blank');
}

function copyResult() {
  navigator.clipboard.writeText(getShareText()).then(() => {
    const btn = document.querySelector('.btn-copy');
    btn.innerHTML = '<i data-lucide="check" style="width:16px;height:16px"></i> Copied!';
    lucide.createIcons();
    setTimeout(() => {
      btn.innerHTML = '<i data-lucide="copy" style="width:16px;height:16px"></i> Copy Result';
      lucide.createIcons();
    }, 2000);
  });
}
