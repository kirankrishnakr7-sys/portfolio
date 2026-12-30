var PROJECTS = [
  {
    title: "SmartCase AI – Intelligent Salesforce Case Management",
    summary: "An AI-powered Salesforce case management solution that analyzes customer support cases using Prompt Builder, retrieves relevant Knowledge Articles and historical case resolutions, and generates context-aware customer email drafts. Includes automated case and reply processing, human review, and a custom Lightning Web Component email composer.",
    tech: [
      "Salesforce AI",
      "Prompt Builder",
      "Apex",
      "LWC",
      "Salesforce Flows",
      "Salesforce Knowledge",
      "Gmail API",
      "OAuth 2.0"
    ],
    github: "https://github.com/kirankrishnakr7-sys/smartcase-ai-salesforce-case-management"
  },
  {
    title: "Salesforce Dynamic Search Filter Builder",
    summary: "A reusable Lightning Web Component for dynamically searching and filtering Salesforce records, featuring configurable object and field selection, dynamic filter conditions, and customizable result displays.",
    tech: [
      "LWC",
      "Apex",
      "JavaScript",
      "SOQL",
      "Salesforce Schema"
    ],
    github: "https://github.com/kirankrishnakr7-sys/salesforce-dynamic-search-filter-builder"
  },
  {
    title: "Google Forms → Salesforce HRMS Integration (PoC)",
    summary: "An event-driven integration that captures job applications through Google Forms, creates or updates Candidate records in Salesforce, creates linked Job Application records, and uploads applicant resumes to Salesforce Files. Includes OAuth authentication, duplicate application prevention, and integration status tracking.",
    tech: [
      "Google Apps Script",
      "Salesforce REST API",
      "OAuth 2.0",
      "Google Forms",
      "Salesforce Files"
    ],
    github: "https://github.com/kirankrishnakr7-sys/Google-forms-salesforce-hrms-integration-poc"
  }
];

(function(){
  var grid = document.getElementById("projectGrid");
  function add(parent, tag, cls, text){ var el = document.createElement(tag); if (cls) el.className = cls; if (text) el.textContent = text; parent.appendChild(el); return el; }
  PROJECTS.forEach(function(p){
    var card = add(grid, "article", "cert-card project-card");
    add(card, "h3", "cert-name", p.title);
    add(card, "p", "", p.summary);
    var tags = add(card, "div", "tl-tech");
    p.tech.forEach(function(t){ add(tags, "span", "", t); });
    var a = add(card, "a", "btn", "View on GitHub ↗"); a.href = p.github; a.target = "_blank"; a.rel = "noopener noreferrer";
  });
  var dlg = document.getElementById("certDialog");
  if (!dlg.showModal) return;
  document.querySelectorAll(".cert-img").forEach(function(a){
    a.addEventListener("click", function(e){
      e.preventDefault();
      var img = dlg.querySelector("img"); img.src = a.href; img.alt = a.querySelector("img").alt;
      dlg.showModal();
    });
  });
  dlg.addEventListener("click", function(e){ if (e.target.tagName !== "IMG") dlg.close(); });
})();

(function(){
  "use strict";
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("year").textContent = new Date().getFullYear();
  /* Mobile nav */
  var hamburgerBtn = document.getElementById("hamburgerBtn");
  var mobilePanel = document.getElementById("mobilePanel");
  function closeMenu(){
    mobilePanel.classList.remove("open");
    hamburgerBtn.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded","false");
  }
  hamburgerBtn.addEventListener("click", function(){
    var isOpen = mobilePanel.classList.toggle("open");
    hamburgerBtn.classList.toggle("open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
  mobilePanel.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", closeMenu); });

  /* Typing effect */
  var phrases = ["Salesforce Certified Professional", "CRM Consultant", "Trailblazer"];
  var typeTarget = document.getElementById("typeTarget");
  if (reduceMotion){
    typeTarget.textContent = phrases[0];
  } else {
    var pIndex = 0, cIndex = 0, deleting = false;
    function tick(){
      var current = phrases[pIndex];
      if (!deleting){
        cIndex++;
        typeTarget.textContent = current.slice(0, cIndex);
        if (cIndex === current.length){ deleting = true; setTimeout(tick, 1400); return; }
      } else {
        cIndex--;
        typeTarget.textContent = current.slice(0, cIndex);
        if (cIndex === 0){ deleting = false; pIndex = (pIndex + 1) % phrases.length; }
      }
      setTimeout(tick, deleting ? 35 : 65);
    }
    tick();
  }

  /* Contact form (static hosting — no backend) */
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var name = document.getElementById("cf-name").value.trim();
    var email = document.getElementById("cf-email").value.trim();
    var message = document.getElementById("cf-message").value.trim();
    if (!name || !email || !message){
      status.style.color = "#e5645a";
      status.textContent = "> error: all fields are required";
      return;
    }
    var subject = encodeURIComponent("Portfolio contact from " + name);
    var body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
    window.location.href = "mailto:kirankrishnakr7@gmail.com?subject=" + subject + "&body=" + body;
    status.style.color = "";
    status.textContent = "> opening mail client...";
    form.reset();
  });
})();

/* ===== One particle sculpture, six chapters ===== */
(function(){
  "use strict";
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ids = ["hero","about","skills","experience","certifications","contact"];
  var secs = ids.map(function(i){ return document.getElementById(i); });
  var themes = ["#08112e","#14205c","#06343f","#2a1247","#3b1620","#08112e"];
  var N = innerWidth < 800 ? 3500 : 8000, R = Math.random, TAU = Math.PI * 2;
  function make(f){ var a = new Float32Array(N*3); for (var i=0;i<N;i++) a.set(f(i/N,i), i*3); return a; }
  var shapes = [
    make(function(){ return [(R()-.5)*14, (R()-.5)*8, -2-R()*4]; }),
    make(function(t,i){ /* cloud */ var c=[[-1.3,0,.9],[0,.55,1.25],[1.35,0,.95],[0,-.25,1.1]][i%4], a=R()*TAU, z=R()*2-1, r=Math.sqrt(1-z*z)*c[2];
      return [c[0]+r*Math.cos(a), c[1]+r*Math.sin(a)*.8, z*c[2]*.6]; }),
    make(function(t,i){ /* orbit network */ var a=R()*TAU, k=i%3, r=2.2, x=r*Math.cos(a), y=r*Math.sin(a);
      return k==0?[x,y*.3,y] : k==1?[x*.3,y,x] : [x,y,y*.3]; }),
    make(function(t,i){ /* career helix */ var a=t*TAU*4+(i%2)*Math.PI; return [Math.cos(a)*1.2+R()*.1, t*5-2.5, Math.sin(a)*1.2]; }),
    make(function(t){ /* knot */ var a=t*TAU, r=1.4+.6*Math.cos(3*a); return [r*Math.cos(2*a)+R()*.2, r*Math.sin(2*a)+R()*.2, .8*Math.sin(3*a)+R()*.2]; }),
    make(function(t,i){ /* envelope */ var u=R()*2-1, k=i%6, x=u*2.3, y;
      if (k<2) y = k?1.4:-1.4; else if (k<4){ x = k==2?2.3:-2.3; y=u*1.4; } else if (k==4) y = 1.4-(1-Math.abs(u))*1.6; else y=R()*2.8-1.4;
      return [x, y, k==5?-.2:0]; })
  ];
  var points, renderer, scene, cam, pos = shapes[0].slice(), progress = 0, mx = 0, my = 0;
  if (window.THREE) try {
    renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("stage"), alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(50, 1, .1, 50);
    var geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    points = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x7fd4ff, size: .028, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false }));
    scene.add(points);
  } catch(e){ renderer = null; }
  var earth, air;
  if (renderer){
    var tl = new THREE.TextureLoader(); tl.setCrossOrigin("anonymous");
    earth = new THREE.Mesh(new THREE.SphereGeometry(1.7,64,64), new THREE.MeshBasicMaterial({ transparent:true, opacity:0 }));
    air = new THREE.Mesh(new THREE.SphereGeometry(1.84,64,64), new THREE.ShaderMaterial({ transparent:true, depthWrite:false, side:THREE.BackSide, blending:THREE.AdditiveBlending, uniforms:{o:{value:0}},
      vertexShader:"varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:"uniform float o;varying vec3 n;void main(){float g=pow(clamp(-n.z*2.6,0.,1.),2.);gl_FragColor=vec4(.3,.65,1.,g*o);}" }));
    tl.load("https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-blue-marble.jpg", function(x){ earth.material.map = x; earth.material.needsUpdate = true; earth.userData.ok = true; });
    scene.add(earth, air);
  }
  function size(){ if (!renderer) return; renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth/innerHeight; cam.position.z = innerWidth < 800 ? 11 : 7; cam.updateProjectionMatrix(); }
  addEventListener("resize", size); size();
  addEventListener("pointermove", function(e){ mx = e.clientX/innerWidth-.5; my = e.clientY/innerHeight-.5; });
  var accent = window.THREE && new THREE.Color(0xff7a59), base = window.THREE && new THREE.Color(0x7fd4ff);
  function frame(t){
    /* chapter position, e.g. 2.4 = 40% of the way from skills to experience */
    var p = 0;
    for (var i=1;i<secs.length;i++){ var top = secs[i].getBoundingClientRect().top; p += Math.min(1, Math.max(0, 1 - top/innerHeight)); }
    progress += (p - progress) * (still ? 1 : .07);
    var n = Math.min(4, Math.floor(progress)), f = Math.min(1, progress - n), e = f*f*(3-2*f), A = shapes[n], B = shapes[n+1], burst = still ? 0 : Math.sin(f*Math.PI)*.9;
    for (var j=0;j<N*3;j++) pos[j] = A[j] + (B[j]-A[j])*e + Math.sin(j*12.9)*burst;
    points.geometry.attributes.position.needsUpdate = true;
    points.material.color.copy(base).lerp(accent, Math.abs(Math.sin(progress*1.3)));
    points.position.x = innerWidth < 800 ? 0 : (n%2 ? -1 : 1) * (1-2*e) * 2;
    points.rotation.y = (still ? .3 : Math.sin(t*.0003)*.5) + mx*.6 + burst;
    points.rotation.x = .15 + my*.3;
    var near = Math.max(0, 1 - Math.abs(progress-2)*1.4), wide = innerWidth >= 900, o = earth.userData.ok ? near*(wide?1:.3) : 0;
    earth.visible = air.visible = o > .01;
    earth.material.opacity = o; air.material.uniforms.o.value = o;
    earth.position.set(wide?2.6:0, 0, 0); air.position.copy(earth.position);
    earth.scale.setScalar(.6+.4*near); air.scale.copy(earth.scale);
    earth.rotation.set(.35 + my*.3, (still?0:t*.00012) + mx*.8 + 3.4, 0);
    points.material.opacity = .85 - (earth.userData.ok ? near*.65 : 0);
    renderer.render(scene, cam);
    requestAnimationFrame(frame);
  }
  if (renderer) requestAnimationFrame(frame);

  if (!window.gsap || !window.ScrollTrigger || still) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis){
    var lenis = new Lenis({ lerp: .09 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function(t){ lenis.raf(t*1000); });
    document.querySelectorAll('a[href^="#"]').forEach(function(a){ a.addEventListener("click", function(ev){ ev.preventDefault(); lenis.scrollTo(a.getAttribute("href"), { duration: 1.6 }); }); });
  }
  /* horizontal career journey on wide screens (created first so later triggers measure correctly) */
  gsap.matchMedia().add("(min-width: 900px)", function(){
    var sec = secs[3], line = sec.querySelector(".timeline");
    sec.classList.add("h");
    function dist(){ return Math.max(0, line.scrollWidth - line.parentNode.clientWidth); }
    gsap.to(line, { x: function(){ return -dist(); }, ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: function(){ return "+=" + dist(); }, pin: true, scrub: .6, invalidateOnRefresh: true } });
    return function(){ sec.classList.remove("h"); };
  });
  secs.forEach(function(sec, i){ if (i) ScrollTrigger.create({ trigger: sec, start: "top 55%", end: "bottom 55%", onToggle: function(s){ if (s.isActive) gsap.to("body", { backgroundColor: themes[i] }); else if (i==1 && s.direction<0) gsap.to("body", { backgroundColor: themes[0] }); } }); });
  gsap.from(".hero-name", { yPercent: 60, opacity: 0, duration: 1.2, ease: "expo.out" });
  gsap.to(".hero-grid", { yPercent: -18, scale: .85, opacity: 0, ease: "none", scrollTrigger: { trigger: "#hero", start: "bottom bottom", end: "bottom 20%", scrub: true } });
  gsap.to(".marquee div", { xPercent: -50, ease: "none", scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: 1 } });
  gsap.utils.toArray(".section-title").forEach(function(h){ gsap.from(h, { xPercent: -40, opacity: 0, ease: "none", scrollTrigger: { trigger: h, start: "top bottom", end: "top 55%", scrub: true } }); });
  gsap.utils.toArray(".bento-card, .skill-group, .cert-card, .contact-grid > *").forEach(function(el, i){
    gsap.from(el, { y: 140, rotateX: -50, rotateY: i%2 ? 18 : -18, opacity: 0, transformPerspective: 900, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 72%", scrub: .5 } });
  });
})();

/* ===== Laptop screen, tilt, spotlight, scroll bar ===== */
(function(){
  "use strict";
  var term = document.querySelector("#hero .terminal");
  if (term){
    var lap = document.createElement("div"); lap.className = "laptop";
    term.parentNode.insertBefore(lap, term);
    var lid = document.createElement("div"); lid.className = "lid"; lid.appendChild(term);
    var bars = document.createElement("div"); bars.className = "bars"; bars.setAttribute("aria-hidden","true");
    for (var i=0;i<14;i++){ var b = document.createElement("i"); b.style.setProperty("--h",(30+(i*37)%70)+"%"); b.style.animationDelay = (-i*.23)+"s"; bars.appendChild(b); }
    term.appendChild(bars);
    var deck = document.createElement("div"); deck.className = "deck";
    lap.appendChild(lid); lap.appendChild(deck);
  }
  var bar = document.createElement("div"); bar.className = "progress"; document.body.appendChild(bar);
  addEventListener("scroll", function(){ bar.style.transform = "scaleX(" + scrollY/Math.max(1, document.documentElement.scrollHeight-innerHeight) + ")"; }, { passive:true });
  if (matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
  document.querySelectorAll(".bento-card,.skill-group,.experience-card,.cert-card,.glass-panel").forEach(function(c){
    c.classList.add("spot");
    c.addEventListener("pointermove", function(e){ var r = c.getBoundingClientRect(); c.style.setProperty("--mx",(e.clientX-r.left)+"px"); c.style.setProperty("--my",(e.clientY-r.top)+"px"); });
  });
  document.querySelectorAll(".laptop,.hero-flip-card,.cert-card,.btn").forEach(function(el){
    var k = el.classList.contains("btn") ? 0 : 14;
    el.addEventListener("pointermove", function(e){
      var r = el.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5;
      if (k){ el.style.setProperty("--rx",(-y*k)+"deg"); el.style.setProperty("--ry",(x*k)+"deg"); }
      else el.style.translate = (x*10)+"px "+(y*8)+"px";
    });
    el.addEventListener("pointerleave", function(){ el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); el.style.translate = ""; });
  });
})();
