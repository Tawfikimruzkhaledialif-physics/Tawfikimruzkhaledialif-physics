/* ==========================================================================
   PLACEHOLDER VARIABLES (Edit these to link your photo or project URLs)
   ========================================================================== */
const PHOTO = ""; // e.g., "Alif formal.jpeg" — leave "" to display the circular "A"

const PROJECT_URLS = {
  asteroid: "",
  cgpa: "",
  zapier: "",
  n8n: "",
  mayday: ""
};

/* ==========================================================================
   VERIFIED PORTFOLIO DATA (Strictly factual)
   ========================================================================== */
const WORK_ITEMS = [
  {
    id: "work-olympiad",
    category: "events",
    featuredAll: true,
    accentVar: "--accent-events",
    modelType: "atom",
    kicker: "Events · Organizer & Host (Jan 2023 – present)",
    title: "Bangladesh Physics Olympiad — Sylhet Division",
    description: "Served as Organizer and Volunteer in January 2023 and anchored the regional program, managing stage flow and audience engagement.",
    tags: ["Event Management", "Stage Hosting", "Physics Outreach"],
    url: ""
  },
  {
    id: "work-marathon",
    category: "events",
    featuredAll: true,
    accentVar: "--accent-events",
    modelType: "marathon",
    kicker: "Events · Convenor & Host (2025)",
    title: "Raise for Justice Marathon 2025",
    description: "Convened and hosted the Raise for Justice Marathon organized with Voice For Justice, coordinating logistics and live stage presentation.",
    tags: ["Convenor", "Voice For Justice", "Live Anchoring"],
    url: ""
  },
  {
    id: "work-asteroid",
    category: "projects",
    featuredAll: true,
    accentVar: "--accent-projects",
    modelType: "asteroid",
    kicker: "Projects · IASC (July 2024)",
    title: "Asteroid Hunting Project",
    description: "Analysed real-time astronomical observation data through the International Astronomical Search Collaboration (IASC) to identify potential near-Earth objects.",
    tags: ["Astronomical Data", "IASC", "Near-Earth Objects"],
    url: PROJECT_URLS.asteroid
  },
  {
    id: "work-n8n",
    category: "projects",
    featuredAll: false,
    accentVar: "--accent-projects",
    modelType: "n8n",
    kicker: "Projects · n8n Automation (May 2026)",
    title: "Automated Data Collection Workflow",
    description: "Built an automated n8n workflow that collects location-based data and organises structured results directly in Google Forms.",
    tags: ["n8n", "Workflow Automation", "Google Forms"],
    url: PROJECT_URLS.n8n
  },
  {
    id: "work-zapier",
    category: "projects",
    featuredAll: false,
    accentVar: "--accent-projects",
    modelType: "zapier",
    kicker: "Projects · Zapier (Mar 2026)",
    title: "Automated Email Notification System",
    description: "Configured an automated Zapier integration that dispatches personalised email notifications immediately following form submissions.",
    tags: ["Zapier", "Email Automation", "Workflows"],
    url: PROJECT_URLS.zapier
  },
  {
    id: "work-cgpa",
    category: "projects",
    featuredAll: false,
    accentVar: "--accent-projects",
    modelType: "barchart",
    kicker: "Projects · Microsoft Excel (Sep 2025)",
    title: "CGPA Calculator",
    description: "Designed an independent, formula-driven Microsoft Excel calculator for tracking semester grades and cumulative GPA.",
    tags: ["Microsoft Excel", "Academic Tool"],
    url: PROJECT_URLS.cgpa
  },
  {
    id: "work-mayday",
    category: "projects",
    featuredAll: false,
    accentVar: "--accent-projects",
    modelType: "filmreel",
    kicker: "Projects · Field Research & Production (May 2025)",
    title: "May Day Documentary",
    description: "Conducted on-ground field interviews and produced a documentary highlighting the everyday working conditions and challenges faced by labourers.",
    tags: ["Field Interviews", "Documentary Production"],
    url: PROJECT_URLS.mayday
  },
  {
    id: "work-sbc-events",
    category: "events",
    featuredAll: false,
    accentVar: "--accent-events",
    modelType: "hubspoke",
    kicker: "Events · Convenor & Host (2024 – present)",
    title: "SUST Business Club Programs",
    description: "Convened Mpower Financing Program 2024, Orange Corner Bangladesh Program 2024, and Iftar Program 2024, and hosted Bridging the Gap: Campus to Corporate.",
    tags: ["Mpower Financing", "Orange Corner BD", "Campus to Corporate"],
    url: ""
  },
  {
    id: "work-rabies",
    category: "events",
    featuredAll: false,
    accentVar: "--accent-events",
    modelType: "helix",
    kicker: "Events · Convenor (2025)",
    title: "Rabies Vaccination Program for Animals 2025",
    description: "Led planning and execution as Convenor for a community animal health and rabies vaccination drive with Voice For Justice.",
    tags: ["Convenor", "Voice For Justice", "Community Health"],
    url: ""
  },
  {
    id: "work-reunion",
    category: "events",
    featuredAll: false,
    accentVar: "--accent-events",
    modelType: "reunion",
    kicker: "Events · Organizer & Host (2026)",
    title: "SSC '19 Batch Reunion 2026 & Hosting Portfolio",
    description: "Organised and anchored the SSC '19 Batch Reunion alongside hosting Bangladesh History Competition, Education System Discussion (Facebook Live), Departmental Cricket Prize-Giving, and Communication Skills Awareness Program.",
    tags: ["8 Programs Hosted", "7 Events Organised"],
    url: ""
  },
  {
    id: "work-motifun",
    category: "content",
    featuredAll: false,
    accentVar: "--accent-content",
    modelType: "orbit_sphere",
    kicker: "Content · Aug 2024 – present",
    title: "Motifun 360 — Content Creator & Video Producer",
    description: "Independently handled scripting, on-camera presentation, planning, and production of informative, value-driven educational videos.",
    tags: ["Scripting", "Video Production", "CapCut"],
    url: ""
  },
  {
    id: "work-learnovate",
    category: "content",
    featuredAll: false,
    accentVar: "--accent-content",
    modelType: "nested_ico",
    kicker: "Content · Aug 2024 – present",
    title: "Learnovate — AI-Assisted Content Creator",
    description: "Produced structured educational videos utilizing AI-assisted scripting, ideation, and visual production workflows.",
    tags: ["AI-Assisted Video", "Educational Content"],
    url: ""
  }
];

const EXPERIENCE_ITEMS = [
  {
    id: "exp-sbc",
    org: "SUST Business Club",
    role: "Vice President, SRDW",
    dates: "Aug 2024 – present",
    description: "Leads student skill development and research initiatives across campus workshops and flagship club programs.",
    accentVar: "--accent-awards",
    modelType: "hubspoke"
  },
  {
    id: "exp-vfj",
    org: "Voice For Justice",
    role: "Organizing Secretary",
    dates: "Nov 2024 – Jun 2025",
    description: "Coordinated multiple social, civic, and community initiatives including marathons, competitions, and public health drives.",
    accentVar: "--accent-events",
    modelType: "waveform"
  },
  {
    id: "exp-teaching",
    org: "Compass Coaching Center & Academic Tutoring",
    role: "Higher Mathematics Instructor & Academic Tutor",
    dates: "Nov 2023 – present",
    description: "Taught Higher Mathematics to batches of 30–40 students at Compass Coaching Center (Nov 2023 – Aug 2024) and provide academic tutoring in Physics, Chemistry, and Higher Mathematics (July 2024 – present).",
    accentVar: "--accent-projects",
    modelType: "cubes_grid"
  },
  {
    id: "exp-hb",
    org: "HB Group",
    role: "Community Fieldwork",
    dates: "Aug 2025",
    description: "Conducted grassroots fieldwork supporting rural financial empowerment through structured loan services.",
    accentVar: "--accent-content",
    modelType: "hubspoke"
  },
  {
    id: "exp-sports",
    org: "Departmental Athletics (Cricket & Badminton)",
    role: "Departmental Representative",
    dates: "Mar 2023 – present",
    description: "Represented the Department of Physics in inter-departmental and hall tournaments, winning multiple championship titles.",
    accentVar: "--accent-awards",
    modelType: "trophy"
  },
  {
    id: "exp-fitness",
    org: "Fitness Training & Guidance",
    role: "Strength & Conditioning Mentor",
    dates: "Aug 2023 – present",
    description: "Draws on 3+ years of gym training experience to guide and train individuals in structured fitness routines.",
    accentVar: "--accent-certs",
    modelType: "pullup"
  }
];

const CREDENTIAL_ITEMS = [
  {
    id: "cred-man-tournament",
    kind: "Award",
    title: "Man of the Tournament",
    issuer: "Physics Department Cricket Tournament · Feb 2025",
    accentVar: "--accent-awards",
    modelType: "star"
  },
  {
    id: "cred-hall-badminton",
    kind: "Award",
    title: "Hall Badminton Champion",
    issuer: "University Hall Tournament · Dec 2024",
    accentVar: "--accent-awards",
    modelType: "medal"
  },
  {
    id: "cred-hall-cricket",
    kind: "Award",
    title: "Hall Cricket Champion",
    issuer: "University Hall Tournament · Nov 2024",
    accentVar: "--accent-awards",
    modelType: "trophy"
  },
  {
    id: "cred-cricket-runner",
    kind: "Award",
    title: "Cricket Runner-Up",
    issuer: "SUST Physics Society Tournament · Feb 2024",
    accentVar: "--accent-awards",
    modelType: "cricket_ball"
  },
  {
    id: "cred-badminton-champ",
    kind: "Award",
    title: "Badminton Champion",
    issuer: "SUST Career Club Tournament · Dec 2023",
    accentVar: "--accent-awards",
    modelType: "shuttlecock"
  },
  {
    id: "cred-jsc",
    kind: "Award",
    title: "Government Scholarship (JSC)",
    issuer: "Academic Performance Award · 2016",
    accentVar: "--accent-awards",
    modelType: "grad_cap"
  },
  {
    id: "cred-ipho",
    kind: "Certification",
    title: "International Physics Olympiad Organizer Certification",
    issuer: "Bangladesh Physics Olympiad · Jan 2023",
    accentVar: "--accent-certs",
    modelType: "atom"
  },
  {
    id: "cred-interpersonal",
    kind: "Certification",
    title: "Interpersonal Communication",
    issuer: "Saylor University · Dec 2026",
    accentVar: "--accent-certs",
    modelType: "speech"
  },
  {
    id: "cred-networking",
    kind: "Certification",
    title: "Professional Networking for Career Growth",
    issuer: "HP LIFE · Sep 2026",
    accentVar: "--accent-certs",
    modelType: "hubspoke"
  },
  {
    id: "cred-senior-fitness",
    kind: "Certification",
    title: "Senior Fitness Certification",
    issuer: "Calisthenics Association · Jun 2026",
    accentVar: "--accent-certs",
    modelType: "pullup"
  },
  {
    id: "cred-kettlebell",
    kind: "Certification",
    title: "Kettlebell Workout",
    issuer: "Cursa · Jun 2026",
    accentVar: "--accent-certs",
    modelType: "kettlebell"
  },
  {
    id: "cred-dumbbell",
    kind: "Certification",
    title: "Dumbbell Workout",
    issuer: "Cursa · Jun 2026",
    accentVar: "--accent-certs",
    modelType: "dumbbell"
  },
  {
    id: "cred-leadership",
    kind: "Certification",
    title: "Effective Leadership",
    issuer: "HP LIFE · Aug 2025",
    accentVar: "--accent-certs",
    modelType: "steps"
  },
  {
    id: "cred-hiit",
    kind: "Certification",
    title: "HIIT Workout",
    issuer: "Cursa · Feb 2025",
    accentVar: "--accent-certs",
    modelType: "torusknot"
  }
];

/* ==========================================================================
   DOM HYDRATION & INTERACTIVE UI LOGIC
   ========================================================================== */
function initProfilePhoto() {
  const container = document.getElementById("profile-avatar");
  if (PHOTO && PHOTO.trim().length > 0) {
    const img = document.createElement("img");
    img.src = PHOTO.trim();
    img.alt = "Portrait of Tawfik Imruz Khaledi Alif";
    img.onerror = () => {
      container.innerHTML = '<span class="avatar-fallback">A</span>';
    };
    container.innerHTML = "";
    container.appendChild(img);
  }
}

function renderWorkCards(filter = "all") {
  const grid = document.getElementById("work-grid");
  grid.dataset.activeFilter = filter;
  const filtered = filter === "all"
    ? WORK_ITEMS
    : WORK_ITEMS.filter(item => item.category === filter);

  grid.innerHTML = filtered.map(item => `
    <article class="work-card ${item.featuredAll ? "featured-all" : ""}"
             style="--card-accent: var(${item.accentVar});"
             data-accent-var="${item.accentVar}">
      <div class="work-visual-slot"
           data-scene-id="${item.id}"
           data-model="${item.modelType}"
           data-accent-var="${item.accentVar}"
           aria-hidden="true"></div>
      <div class="work-body">
        <div class="card-kicker">${item.kicker}</div>
        <h3 class="card-title">${item.title}</h3>
        <p class="card-desc">${item.description}</p>
        <div class="card-footer">
          <div class="tag-list">
            ${item.tags.map(t => `<span class="tag-chip">${t}</span>`).join("")}
          </div>
          ${item.url && item.url.trim()
            ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="project-link-btn">View project ↗</a>`
            : ""}
        </div>
      </div>
    </article>
  `).join("");
}

function renderExperienceRows() {
  const list = document.getElementById("exp-list");
  list.innerHTML = EXPERIENCE_ITEMS.map(item => `
    <article class="exp-row"
             style="--card-accent: var(${item.accentVar});"
             data-accent-var="${item.accentVar}">
      <div>
        <h3 class="exp-org">${item.org}</h3>
        <div class="exp-role">${item.role}</div>
        <div class="exp-date">${item.dates}</div>
      </div>
      <p class="exp-desc">${item.description}</p>
      <div class="exp-visual-slot"
           data-scene-id="${item.id}"
           data-model="${item.modelType}"
           data-accent-var="${item.accentVar}"
           aria-hidden="true"></div>
    </article>
  `).join("");
}

function renderCredentials() {
  const grid = document.getElementById("credentials-grid");
  grid.innerHTML = CREDENTIAL_ITEMS.map(item => `
    <article class="cred-card"
             style="--card-accent: var(${item.accentVar});"
             data-accent-var="${item.accentVar}">
      <div class="cred-visual-slot"
           data-scene-id="${item.id}"
           data-model="${item.modelType}"
           data-accent-var="${item.accentVar}"
           aria-hidden="true"></div>
      <div>
        <div class="cred-type">${item.kind}</div>
        <h3 class="cred-title">${item.title}</h3>
        <div class="cred-issuer">${item.issuer}</div>
      </div>
    </article>
  `).join("");
}

function initTheme() {
  const btn = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");
  const label = document.getElementById("theme-label");
  const saved = localStorage.getItem("alif-portfolio-theme");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("alif-portfolio-theme", theme);
    if (theme === "light") {
      icon.textContent = "☾";
      label.textContent = "Dark";
    } else {
      icon.textContent = "☀";
      label.textContent = "Light";
    }
    window.dispatchEvent(new CustomEvent("themechange"));
  }

  if (saved === "light" || saved === "dark") {
    applyTheme(saved);
  }

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      renderWorkCards(filter);
      window.dispatchEvent(new CustomEvent("rebuild3d"));
    });
  });

  document.querySelectorAll("[data-jump-filter]").forEach(link => {
    link.addEventListener("click", () => {
      const targetFilter = link.dataset.jumpFilter;
      const targetBtn = document.querySelector(`.filter-btn[data-filter="${targetFilter}"]`);
      if (targetBtn) {
        targetBtn.click();
      }
    });
  });
}

function initMagneticButtons() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  document.querySelectorAll(".magnetic").forEach(el => {
    el.addEventListener("mousemove", e => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate3d(0, 0, 0)";
    });
  });
}

function initContactForm() {
  const form = document.getElementById("mailto-form");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const subject = document.getElementById("sender-subject").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    const fullSubject = encodeURIComponent(`[Portfolio] ${subject}`);
    const fullBody = encodeURIComponent(`Hi Alif,\n\n${message}\n\nBest regards,\n${name}`);
    window.location.href = `mailto:sarkeralif23@gmail.com?subject=${fullSubject}&body=${fullBody}`;
  });
}

/* ==========================================================================
   THREE.JS 3D ENGINE (BACKGROUND EARTH + SINGLE-CANVAS SCISSOR MINI-SCENES
   + CURSOR FOLLOWER)
   ========================================================================== */
function initThreeEngine() {
  if (typeof THREE === "undefined") return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;

  function getCssHexColor(varName) {
    const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
    return new THREE.Color(raw || "#2ee6c5");
  }

  let bgRenderer, bgScene, bgCamera, earthGroup, satPivot, particles;
  try {
    const bgCanvas = document.getElementById("bg-canvas");
    bgRenderer = new THREE.WebGLRenderer({ canvas: bgCanvas, alpha: true, antialias: true });
    bgRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    bgRenderer.setSize(window.innerWidth, window.innerHeight);

    bgScene = new THREE.Scene();
    bgCamera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    bgCamera.position.set(0, 0, 8.5);

    earthGroup = new THREE.Group();
    earthGroup.position.set(2.3, 0.2, 0);
    earthGroup.rotation.z = 0.38;
    bgScene.add(earthGroup);

    const coreGeo = new THREE.IcosahedronGeometry(2.05, 2);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0x2ee6c5, wireframe: true, transparent: true, opacity: 0.48 });
    earthGroup.add(new THREE.Mesh(coreGeo, coreMat));

    const atmo1 = new THREE.Mesh(
      new THREE.SphereGeometry(2.35, 24, 18),
      new THREE.MeshBasicMaterial({ color: 0x9b8cff, wireframe: true, transparent: true, opacity: 0.16 })
    );
    const atmo2 = new THREE.Mesh(
      new THREE.SphereGeometry(2.65, 20, 14),
      new THREE.MeshBasicMaterial({ color: 0x9b8cff, transparent: true, opacity: 0.06 })
    );
    earthGroup.add(atmo1, atmo2);

    satPivot = new THREE.Group();
    satPivot.rotation.set(0.55, 0.2, -0.35);
    earthGroup.add(satPivot);

    const orbitRing = new THREE.Mesh(
      new THREE.RingGeometry(3.15, 3.18, 64),
      new THREE.MeshBasicMaterial({ color: 0xff6f91, side: THREE.DoubleSide, transparent: true, opacity: 0.35 })
    );
    orbitRing.rotation.x = Math.PI / 2;
    satPivot.add(orbitRing);

    const satMesh = new THREE.Group();
    const satBody = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.14, 0),
      new THREE.MeshBasicMaterial({ color: 0xff6f91 })
    );
    const satWing = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.02, 0.12),
      new THREE.MeshBasicMaterial({ color: 0xff6f91, wireframe: true })
    );
    satMesh.add(satBody, satWing);
    satMesh.position.set(3.16, 0, 0);
    satPivot.add(satMesh);

    const pCount = 90;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0xffc15e, size: 0.055, transparent: true, opacity: 0.7 })
    );
    bgScene.add(particles);
  } catch (err) {
    bgRenderer = null;
  }

  let fgRenderer;
  try {
    const fgCanvas = document.getElementById("fg-canvas");
    fgRenderer = new THREE.WebGLRenderer({ canvas: fgCanvas, alpha: true, antialias: true });
    fgRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    fgRenderer.setSize(window.innerWidth, window.innerHeight);
    fgRenderer.setScissorTest(true);
  } catch (err) {
    return;
  }

  function buildSemanticModel(type, color) {
    const root = new THREE.Group();
    const wireMat = new THREE.MeshBasicMaterial({ color, wireframe: true });
    const solidMat = new THREE.MeshBasicMaterial({ color });
    const softMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.25 });
    const lineMat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.65 });
    const updaters = [];

    switch (type) {
      case "atom": {
        root.add(new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), solidMat));
        for (let i = 0; i < 3; i++) {
          const ringGroup = new THREE.Group();
          ringGroup.rotation.set(Math.PI / 3, (i * Math.PI) / 3, 0);
          const torus = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.02, 8, 48), wireMat);
          const electron = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), solidMat);
          ringGroup.add(torus, electron);
          root.add(ringGroup);
          updaters.push((t, speed) => {
            const a = t * 2.2 * speed + i * 2.1;
            electron.position.set(Math.cos(a) * 1.05, Math.sin(a) * 1.05, 0);
          });
        }
        break;
      }

      case "marathon": {
        const trackCurve = new THREE.EllipseCurve(0, 0, 1.25, 0.68, 0, Math.PI * 2, false, 0);
        const pts = trackCurve.getPoints(64).map(p => new THREE.Vector3(p.x, p.y, 0));
        const outerLoop = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), lineMat);
        const innerCurve = new THREE.EllipseCurve(0, 0, 1.02, 0.48, 0, Math.PI * 2, false, 0);
        const innerPts = innerCurve.getPoints(64).map(p => new THREE.Vector3(p.x, p.y, 0));
        const innerLoop = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(innerPts), lineMat);

        const trackPlane = new THREE.Group();
        trackPlane.rotation.x = -0.65;
        trackPlane.add(outerLoop, innerLoop);

        const runner = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), solidMat);
        trackPlane.add(runner);
        root.add(trackPlane);

        updaters.push((t, speed) => {
          const a = t * 2.0 * speed;
          runner.position.set(Math.cos(a) * 1.135, Math.sin(a) * 0.58, 0);
        });
        break;
      }

      case "asteroid": {
        const planet = new THREE.Mesh(new THREE.IcosahedronGeometry(0.68, 1), wireMat);
        root.add(planet);

        const orbitTilt = new THREE.Group();
        orbitTilt.rotation.set(0.55, 0.25, -0.35);
        const curve = new THREE.EllipseCurve(0, 0, 1.32, 0.85, 0, Math.PI * 2, false, 0);
        const pts = curve.getPoints(64).map(p => new THREE.Vector3(p.x, 0, p.y));
        orbitTilt.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), lineMat));

        const asteroid = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), solidMat);
        orbitTilt.add(asteroid);
        root.add(orbitTilt);

        updaters.push((t, speed) => {
          planet.rotation.y = t * 0.4 * speed;
          const a = t * 1.8 * speed;
          asteroid.position.set(Math.cos(a) * 1.32, 0, Math.sin(a) * 0.85);
          asteroid.rotation.x = t * 2.5;
        });
        break;
      }

      case "n8n": {
        const nodeCoords = [
          new THREE.Vector3(-1.1, 0.35, 0),
          new THREE.Vector3(-0.35, -0.4, 0.2),
          new THREE.Vector3(0.4, 0.4, -0.2),
          new THREE.Vector3(1.1, -0.2, 0)
        ];
        nodeCoords.forEach(pos => {
          const node = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), wireMat);
          node.position.copy(pos);
          root.add(node);
        });
        const lineGeo = new THREE.BufferGeometry().setFromPoints(nodeCoords);
        root.add(new THREE.Line(lineGeo, lineMat));

        const packet = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), solidMat);
        root.add(packet);

        updaters.push((t, speed) => {
          const progress = (t * 0.85 * speed) % 3;
          const seg = Math.floor(progress);
          const frac = progress - seg;
          packet.position.lerpVectors(nodeCoords[seg], nodeCoords[seg + 1], frac);
        });
        break;
      }

      case "zapier": {
        const center = new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 0), wireMat);
        root.add(center);
        const cubes = [];
        const dirs = [
          new THREE.Vector3(1, 0.4, 0.2).normalize(),
          new THREE.Vector3(-1, 0.5, -0.2).normalize(),
          new THREE.Vector3(0.3, -1, 0.4).normalize(),
          new THREE.Vector3(-0.4, -0.8, -0.5).normalize()
        ];
        dirs.forEach(d => {
          const c = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), solidMat);
          root.add(c);
          cubes.push({ mesh: c, dir: d });
        });
        updaters.push((t, speed) => {
          center.rotation.y = t * 1.1 * speed;
          cubes.forEach((item, idx) => {
            const dist = 0.45 + ((t * 0.9 * speed + idx * 0.25) % 1) * 0.85;
            item.mesh.position.copy(item.dir).multiplyScalar(dist);
            item.mesh.rotation.set(t * 2, t * 2, 0);
          });
        });
        break;
      }

      case "barchart": {
        const bars = [];
        for (let i = 0; i < 4; i++) {
          const b = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1, 0.26), i % 2 === 0 ? wireMat : solidMat);
          b.position.set(-0.66 + i * 0.44, -0.5, 0);
          root.add(b);
          bars.push(b);
        }
        updaters.push((t, speed) => {
          bars.forEach((b, i) => {
            const h = 0.55 + 0.55 * Math.abs(Math.sin(t * 1.5 * speed + i * 0.8));
            b.scale.y = h;
            b.position.y = -0.55 + h * 0.5;
          });
        });
        break;
      }

      case "filmreel": {
        const reel = new THREE.Group();
        const rim1 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.05, 8, 36), wireMat);
        const rim2 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.05, 8, 36), wireMat);
        rim1.position.z = 0.18;
        rim2.position.z = -0.18;
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.4, 16), solidMat);
        hub.rotation.x = Math.PI / 2;
        reel.add(rim1, rim2, hub);
        for (let i = 0; i < 5; i++) {
          const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.85, 0.06), solidMat);
          spoke.rotation.z = (i * Math.PI) / 5;
          reel.add(spoke);
        }
        root.add(reel);
        updaters.push((t, speed) => {
          reel.rotation.z = -t * 1.4 * speed;
        });
        break;
      }

      case "orbit_sphere": {
        const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.66, 16, 12), wireMat);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.025, 8, 48), wireMat);
        ring.rotation.x = 1.15;
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), solidMat);
        const pivot = new THREE.Group();
        pivot.rotation.x = 1.15;
        pivot.add(dot);
        root.add(sphere, ring, pivot);
        updaters.push((t, speed) => {
          sphere.rotation.y = t * 0.6 * speed;
          const a = t * 2.0 * speed;
          dot.position.set(Math.cos(a) * 1.08, Math.sin(a) * 1.08, 0);
        });
        break;
      }

      case "nested_ico": {
        const outer = new THREE.Mesh(new THREE.IcosahedronGeometry(0.98, 0), wireMat);
        const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 0), solidMat);
        root.add(outer, inner);
        updaters.push((t, speed) => {
          outer.rotation.set(t * 0.5 * speed, t * 0.7 * speed, 0);
          inner.rotation.set(-t * 0.9 * speed, -t * 0.6 * speed, 0);
        });
        break;
      }

      case "hubspoke": {
        const hub = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), solidMat);
        root.add(hub);
        const spokes = [
          new THREE.Vector3(0.95, 0.55, 0.2),
          new THREE.Vector3(-0.95, 0.5, -0.2),
          new THREE.Vector3(0.85, -0.65, -0.25),
          new THREE.Vector3(-0.85, -0.6, 0.3),
          new THREE.Vector3(0, 0.95, -0.3)
        ];
        const nodes = [];
        spokes.forEach(p => {
          const line = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), p]),
            lineMat
          );
          const node = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), wireMat);
          node.position.copy(p);
          root.add(line, node);
          nodes.push(node);
        });
        updaters.push((t, speed) => {
          nodes.forEach((n, idx) => {
            const s = 0.85 + 0.35 * Math.sin(t * 2.4 * speed + idx);
            n.scale.setScalar(s);
          });
        });
        break;
      }

      case "helix": {
        const helixGroup = new THREE.Group();
        const count = 12;
        for (let i = 0; i < count; i++) {
          const y = -0.9 + (i / (count - 1)) * 1.8;
          const angle = i * 0.65;
          const p1 = new THREE.Vector3(Math.cos(angle) * 0.55, y, Math.sin(angle) * 0.55);
          const p2 = new THREE.Vector3(-Math.cos(angle) * 0.55, y, -Math.sin(angle) * 0.55);
          const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), solidMat);
          const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), wireMat);
          s1.position.copy(p1);
          s2.position.copy(p2);
          const rung = new THREE.Line(new THREE.BufferGeometry().setFromPoints([p1, p2]), lineMat);
          helixGroup.add(s1, s2, rung);
        }
        root.add(helixGroup);
        updaters.push((t, speed) => {
          helixGroup.rotation.y = t * 1.3 * speed;
        });
        break;
      }

      case "reunion": {
        const ringGroup = new THREE.Group();
        ringGroup.rotation.x = 0.55;
        const people = [];
        const n = 8;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2;
          const person = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), solidMat);
          person.position.set(Math.cos(a) * 0.92, 0, Math.sin(a) * 0.92);
          ringGroup.add(person);
          people.push(person);
        }
        const pulseRing = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.02, 8, 36), wireMat);
        pulseRing.rotation.x = Math.PI / 2;
        ringGroup.add(pulseRing);
        root.add(ringGroup);
        updaters.push((t, speed) => {
          const wave = (t * 1.1 * speed) % 1;
          pulseRing.scale.setScalar(0.3 + wave * 1.9);
          people.forEach((p, idx) => {
            p.position.y = Math.sin(t * 2.5 * speed + idx * 0.8) * 0.08;
          });
        });
        break;
      }

      case "waveform": {
        const bars = [];
        for (let i = 0; i < 7; i++) {
          const bar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1, 0.14), solidMat);
          bar.position.set(-0.72 + i * 0.24, 0, 0);
          root.add(bar);
          bars.push(bar);
        }
        updaters.push((t, speed) => {
          bars.forEach((b, i) => {
            b.scale.y = 0.3 + 0.95 * Math.abs(Math.sin(t * 3.0 * speed + i * 0.65));
          });
        });
        break;
      }

      case "cubes_grid": {
        const cubes = [];
        for (let x = -1; x <= 1; x++) {
          for (let z = -1; z <= 1; z++) {
            const c = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), (x + z) % 2 === 0 ? wireMat : solidMat);
            c.position.set(x * 0.48, 0, z * 0.48);
            root.add(c);
            cubes.push({ mesh: c, phase: x + z });
          }
        }
        root.rotation.x = 0.45;
        updaters.push((t, speed) => {
          cubes.forEach(item => {
            item.mesh.position.y = Math.sin(t * 2.2 * speed + item.phase) * 0.18;
          });
        });
        break;
      }

      case "shuttlecock": {
        const cork = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), solidMat);
        cork.position.y = -0.55;
        const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.58, 1.05, 14, 1, true), wireMat);
        skirt.rotation.x = Math.PI;
        skirt.position.y = 0.05;
        root.add(cork, skirt);
        root.rotation.z = 0.35;
        updaters.push((t, speed) => {
          root.position.y = Math.sin(t * 2.4 * speed) * 0.14;
        });
        break;
      }

      case "cricket_ball": {
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.76, 18, 14), wireMat);
        const seam1 = new THREE.Mesh(new THREE.TorusGeometry(0.77, 0.025, 8, 36), solidMat);
        const seam2 = new THREE.Mesh(new THREE.TorusGeometry(0.77, 0.025, 8, 36), solidMat);
        seam2.rotation.y = 0.25;
        root.add(ball, seam1, seam2);
        updaters.push((t, speed) => {
          ball.rotation.x = t * 1.4 * speed;
          seam1.rotation.x = t * 1.4 * speed;
          seam2.rotation.x = t * 1.4 * speed;
        });
        break;
      }

      case "trophy": {
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.22, 0.65), solidMat);
        base.position.y = -0.75;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 0.45, 12), solidMat);
        stem.position.y = -0.42;
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.26, 0.85, 16, 1, true), wireMat);
        cup.position.y = 0.22;
        root.add(base, stem, cup);
        break;
      }

      case "medal": {
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.1, 24), wireMat);
        disc.rotation.x = Math.PI / 2;
        disc.position.y = -0.22;
        const ribbonL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.72, 0.04), solidMat);
        ribbonL.position.set(-0.22, 0.46, 0);
        ribbonL.rotation.z = 0.28;
        const ribbonR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.72, 0.04), solidMat);
        ribbonR.position.set(0.22, 0.46, 0);
        ribbonR.rotation.z = -0.28;
        root.add(disc, ribbonL, ribbonR);
        break;
      }

      case "star": {
        const starShape = new THREE.Shape();
        const spikes = 5;
        for (let i = 0; i < spikes * 2; i++) {
          const r = i % 2 === 0 ? 0.95 : 0.42;
          const a = (i / (spikes * 2)) * Math.PI * 2 + Math.PI / 2;
          if (i === 0) starShape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else starShape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        starShape.closePath();
        const starGeo = new THREE.ExtrudeGeometry(starShape, { depth: 0.22, bevelEnabled: false });
        starGeo.center();
        root.add(new THREE.Mesh(starGeo, wireMat));
        break;
      }

      case "grad_cap": {
        const board = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.07, 1.25), wireMat);
        board.position.y = 0.25;
        board.rotation.y = Math.PI / 4;
        const skull = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.42, 16), solidMat);
        skull.position.y = 0;
        const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 8), solidMat);
        tassel.position.set(0.55, 0.0, 0.2);
        root.add(board, skull, tassel);
        break;
      }

      case "torusknot": {
        const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.58, 0.16, 64, 12), wireMat);
        root.add(knot);
        updaters.push((t, speed) => {
          const s = 0.88 + 0.16 * Math.sin(t * 3.2 * speed);
          knot.scale.setScalar(s);
        });
        break;
      }

      case "steps": {
        const climber = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), solidMat);
        for (let i = 0; i < 4; i++) {
          const step = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.2, 0.5), wireMat);
          step.position.set(-0.66 + i * 0.44, -0.55 + i * 0.34, 0);
          root.add(step);
        }
        root.add(climber);
        updaters.push((t, speed) => {
          const idx = Math.floor((t * 1.6 * speed) % 4);
          const bounce = Math.abs(Math.sin(t * Math.PI * 1.6 * speed)) * 0.22;
          climber.position.set(-0.66 + idx * 0.44, -0.3 + idx * 0.34 + bounce, 0);
        });
        break;
      }

      case "pullup": {
        const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 8), wireMat);
        postL.position.set(-0.7, 0, 0);
        const postR = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 8), wireMat);
        postR.position.set(0.7, 0, 0);
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 8), solidMat);
        bar.rotation.z = Math.PI / 2;
        bar.position.y = 0.65;

        const athlete = new THREE.Group();
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), solidMat);
        head.position.y = 0.28;
        const torso = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.48, 0.12), wireMat);
        athlete.add(head, torso);
        root.add(postL, postR, bar, athlete);

        updaters.push((t, speed) => {
          athlete.position.y = -0.15 + Math.sin(t * 2.2 * speed) * 0.25;
        });
        break;
      }

      case "kettlebell": {
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.56, 16, 14), wireMat);
        body.position.y = -0.25;
        const handle = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.07, 8, 24, Math.PI), solidMat);
        handle.position.y = 0.25;
        root.add(body, handle);
        break;
      }

      case "dumbbell": {
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.3, 10), solidMat);
        bar.rotation.z = Math.PI / 2;
        const wL1 = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 16), wireMat);
        wL1.rotation.z = Math.PI / 2;
        wL1.position.x = -0.45;
        const wR1 = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 16), wireMat);
        wR1.rotation.z = Math.PI / 2;
        wR1.position.x = 0.45;
        root.add(bar, wL1, wR1);
        root.rotation.z = 0.32;
        break;
      }

      case "speech": {
        const leftBubble = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), wireMat);
        leftBubble.position.set(-0.68, 0.15, 0);
        const rightBubble = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), wireMat);
        rightBubble.position.set(0.68, -0.15, 0);
        const msgDot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), solidMat);
        root.add(leftBubble, rightBubble, msgDot);

        updaters.push((t, speed) => {
          const s = Math.sin(t * 2.2 * speed);
          msgDot.position.set(s * 0.55, -s * 0.12, 0);
        });
        break;
      }

      default: {
        root.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.8, 0), wireMat));
      }
    }

    return { root, updaters, materials: [wireMat, solidMat, softMat, lineMat] };
  }

  let miniScenes = [];
  let hoveredCard = null;

  function rebuildMiniScenes() {
    miniScenes.forEach(item => {
      item.materials.forEach(m => m.dispose());
    });
    miniScenes = [];

    document.querySelectorAll("[data-scene-id]").forEach(slotEl => {
      const accentVar = slotEl.dataset.accentVar || "--accent-projects";
      const modelType = slotEl.dataset.model || "atom";
      const color = getCssHexColor(accentVar);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 20);
      camera.position.set(0, 0, 3.6);

      const built = buildSemanticModel(modelType, color);
      scene.add(built.root);

      const cardEl = slotEl.closest(".work-card, .exp-row, .cred-card");
      miniScenes.push({
        slotEl,
        cardEl,
        accentVar,
        scene,
        camera,
        root: built.root,
        updaters: built.updaters,
        materials: built.materials,
        rotX: 0,
        rotY: 0
      });
    });
  }

  rebuildMiniScenes();
  window.addEventListener("rebuild3d", rebuildMiniScenes);

  window.addEventListener("themechange", () => {
    miniScenes.forEach(item => {
      const c = getCssHexColor(item.accentVar);
      item.materials.forEach(m => m.color.copy(c));
    });
  });

  let cursorScene, cursorCamera, cursorRoot, cursorOrbitDot, cursorMaterials = [];
  const cursorState = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    targetX: window.innerWidth / 2,
    targetY: window.innerHeight / 2,
    prevX: window.innerWidth / 2,
    prevY: window.innerHeight / 2,
    velocity: 0,
    activeAccentVar: "--accent-projects",
    visible: false
  };

  if (isFinePointer && !prefersReducedMotion) {
    cursorScene = new THREE.Scene();
    cursorCamera = new THREE.PerspectiveCamera(40, 1, 0.1, 20);
    cursorCamera.position.set(0, 0, 3.4);

    const initialColor = getCssHexColor("--accent-projects");
    const cWire = new THREE.MeshBasicMaterial({ color: initialColor, wireframe: true });
    const cSolid = new THREE.MeshBasicMaterial({ color: initialColor });
    cursorMaterials = [cWire, cSolid];

    cursorRoot = new THREE.Group();
    const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 0), cWire);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.025, 8, 42), cWire);
    ring.rotation.x = 1.1;
    cursorOrbitDot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), cSolid);

    cursorRoot.add(ico, ring, cursorOrbitDot);
    cursorScene.add(cursorRoot);

    window.addEventListener("mousemove", e => {
      cursorState.visible = true;
      cursorState.targetX = e.clientX;
      cursorState.targetY = e.clientY;

      const card = e.target.closest("[data-accent-var]");
      hoveredCard = card || null;
      const nextAccent = card ? card.dataset.accentVar : "--accent-projects";
      if (nextAccent !== cursorState.activeAccentVar) {
        cursorState.activeAccentVar = nextAccent;
        const newColor = getCssHexColor(nextAccent);
        cursorMaterials.forEach(m => m.color.copy(newColor));
      }
    }, { passive: true });
  }

  let normMouseX = 0;
  let normMouseY = 0;
  window.addEventListener("mousemove", e => {
    normMouseX = (e.clientX / window.innerWidth) * 2 - 1;
    normMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  }, { passive: true });

  window.addEventListener("resize", () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (bgRenderer) {
      bgCamera.aspect = w / h;
      bgCamera.updateProjectionMatrix();
      bgRenderer.setSize(w, h);
    }
    fgRenderer.setSize(w, h);
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();
    const motionScale = prefersReducedMotion ? 0 : 1;

    if (bgRenderer && earthGroup) {
      const scrollRatio = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
      earthGroup.rotation.y = elapsed * 0.08 * motionScale + normMouseX * 0.25;
      earthGroup.rotation.x = normMouseY * 0.15 + scrollRatio * 0.4;
      if (satPivot) {
        satPivot.rotation.y = elapsed * 0.35 * motionScale;
      }
      if (particles) {
        particles.rotation.y = elapsed * 0.02 * motionScale;
      }
      bgRenderer.render(bgScene, bgCamera);
    }

    const width = window.innerWidth;
    const height = window.innerHeight;

    fgRenderer.setScissorTest(false);
    fgRenderer.clear();
    fgRenderer.setScissorTest(true);

    for (let i = 0; i < miniScenes.length; i++) {
      const item = miniScenes[i];
      const rect = item.slotEl.getBoundingClientRect();

      if (
        rect.bottom < 0 ||
        rect.top > height ||
        rect.right < 0 ||
        rect.left > width ||
        rect.width <= 0 ||
        rect.height <= 0
      ) {
        continue;
      }

      const isHovered = hoveredCard && hoveredCard === item.cardEl;
      const speed = prefersReducedMotion ? 0 : (isHovered ? 2.4 : 1.0);

      const slotCenterX = rect.left + rect.width * 0.5;
      const slotCenterY = rect.top + rect.height * 0.5;
      const targetRotY = isFinePointer && !prefersReducedMotion
        ? Math.max(-0.55, Math.min(0.55, (cursorState.targetX - slotCenterX) / 420))
        : 0;
      const targetRotX = isFinePointer && !prefersReducedMotion
        ? Math.max(-0.45, Math.min(0.45, (cursorState.targetY - slotCenterY) / 420))
        : 0;

      item.rotY += (targetRotY - item.rotY) * 0.08;
      item.rotX += (targetRotX - item.rotX) * 0.08;

      item.root.rotation.y = item.rotY + elapsed * 0.35 * motionScale;
      item.root.rotation.x = item.rotX;

      for (let u = 0; u < item.updaters.length; u++) {
        item.updaters[u](elapsed, speed);
      }

      const bottom = height - rect.bottom;
      fgRenderer.setViewport(rect.left, bottom, rect.width, rect.height);
      fgRenderer.setScissor(rect.left, bottom, rect.width, rect.height);
      item.camera.aspect = rect.width / rect.height;
      item.camera.updateProjectionMatrix();
      fgRenderer.render(item.scene, item.camera);
    }

    if (cursorScene && cursorState.visible) {
      cursorState.x += (cursorState.targetX - cursorState.x) * 0.14;
      cursorState.y += (cursorState.targetY - cursorState.y) * 0.14;

      const dx = cursorState.x - cursorState.prevX;
      const dy = cursorState.y - cursorState.prevY;
      const instVel = Math.min(24, Math.hypot(dx, dy));
      cursorState.velocity += (instVel - cursorState.velocity) * 0.15;
      cursorState.prevX = cursorState.x;
      cursorState.prevY = cursorState.y;

      const spinBoost = 1 + cursorState.velocity * 0.25;
      cursorRoot.rotation.x += 0.015 * spinBoost;
      cursorRoot.rotation.y += 0.022 * spinBoost;

      const orbitAngle = elapsed * 2.4 + cursorState.velocity * 0.1;
      cursorOrbitDot.position.set(
        Math.cos(orbitAngle) * 0.95,
        Math.sin(orbitAngle) * 0.42,
        Math.sin(orbitAngle) * 0.85
      );

      const size = 96;
      const left = cursorState.x - size / 2;
      const bottom = height - (cursorState.y + size / 2);

      fgRenderer.setViewport(left, bottom, size, size);
      fgRenderer.setScissor(left, bottom, size, size);
      fgRenderer.render(cursorScene, cursorCamera);
    }
  }

  animate();
}

document.addEventListener("DOMContentLoaded", () => {
  initProfilePhoto();
  renderWorkCards("all");
  renderExperienceRows();
  renderCredentials();
  initTheme();
  initFilters();
  initMagneticButtons();
  initContactForm();
  initThreeEngine();
});
