(function(){
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ========== PROJECT DATA (verbatim from saipratheekbanda.com/projects.html) ==========
  var PROJECTS = [
    {
      id:"cx-team-performance-platform", category:"Data Engineering",
      name:"CX Team Performance Platform",
      summary:"Unified CX performance platform combining case data, telephony metrics, and workforce signals into a governed KPI layer.",
      situation:"CX performance across North America relied on data spread across Salesforce, telephony systems, and operational sources, leading to fragmented and inconsistent reporting.",
      task:"Build a centralized platform delivering reliable daily KPIs for colleagues, managers, and leadership.",
      action:"Designed and implemented pipelines and a KPI analytics layer that integrates Salesforce case data with Cisco Webex Contact Center metrics, standardizes KPIs, and enables rollups from individual to manager to leadership while separating KPI logic from reporting.",
      result:"A single source of truth used by 300+ colleagues and leadership, replacing fragmented reporting with consistent daily KPI delivery and enabling faster operational decisions at every level of the organization.",
      note:"Liked: designing a KPI layer that stays consistent across products. Hated: reconciling identities without breaking rollups.",
      outcomes:["Single source of truth","Consistent KPI definitions","Reduced manual reporting"],
      stack:["ADLS","ADF","Databricks","Delta","SQL","Power BI","Salesforce","Cisco Webex Contact Center"]
    },
    {
      id:"transit-delivery-performance", category:"Data Engineering",
      name:"Transit & Delivery Time Performance",
      summary:"Operational analytics on middle-mile transit performance to identify service gaps and prevent revenue leakage.",
      situation:"CX lacked a clear operational view of middle-mile performance, making it hard to understand delivery delays and customer impact.",
      task:"Highlight transit delays, link them to contractual expectations, and identify lanes causing revenue loss.",
      action:"Built analytics tracking lane-level performance, comparing actuals vs contractual commitments, and identifying recurring delay patterns.",
      result:"Immediate impact: identified chronically late lanes, enabling decisions to adjust or remove underperforming lanes.",
      note:"Liked: instant impact from clear lane-level insight. Hated: validating inconsistent contractual data from sales.",
      outcomes:["Lane-level performance insights","Revenue leakage reduction"],
      stack:["Snowflake","Azure Data Platform","SQL","PySpark","KPI Modeling"]
    },
    {
      id:"financial-forecast-accuracy", category:"Data Engineering",
      name:"Financial Forecast Accuracy & Performance Analytics",
      summary:"Budget vs forecast vs actual analytics across multiple products to measure forecast accuracy and improve planning visibility.",
      situation:"The business had limited visibility into how well budgeted and partner-provided forecasts aligned with actual monthly performance across products.",
      task:"Analyze forecast quality across roughly 10 products by comparing budget, forecast, and actual results for both financial performance and operational volumes.",
      action:"Built a structured analytical process using Excel and SQL to validate actuals, compare budget vs forecast vs actual performance, and measure forecast accuracy using APE and MAPE.",
      result:"Created clear visibility into forecast reliability and planning gaps, helping stakeholders make better-informed future planning and performance decisions.",
      note:"Liked: making an existing planning process measurable without a major process change. Hated: Excel as the source system.",
      outcomes:["Forecast accuracy visibility","Improved planning decisions","Better understanding of budget and partner forecast gaps"],
      stack:["Excel","SQL","Financial KPI Modeling","Forecast Accuracy Metrics","APE","MAPE"]
    },
    {
      id:"icdm-marketplace", category:"Data Engineering",
      name:"Integrated Customer Data Marketplace",
      summary:"Central KPI marketplace and governed data model to standardize program performance reporting and reduce ad-hoc analysis.",
      situation:"Program and performance reporting needed a central place for products/programs and common KPIs to support monthly and ad-hoc decision-making.",
      task:"Create a structured marketplace of KPI views with consistent definitions and reusable relationships across key entities.",
      action:"Built a curated KPI marketplace and implemented an ER model to maintain relationships between customers, colleagues, products/programs, and KPI metrics, making KPI definitions reusable and governed.",
      result:"Became the primary analytics layer for program reporting, cutting ad-hoc analysis requests and enabling consistent KPI reviews across product and leadership teams.",
      note:"Liked: turning scattered program knowledge into a clean, reusable catalog. Hated: normalizing KPI names/thresholds that varied by team.",
      outcomes:["Consistent KPI views","Lower ad-hoc reporting","Reusable KPI definitions"],
      stack:["Databricks","Delta","SQL","PySpark","ER Modeling","KPI Governance"]
    },
    {
      id:"azure-data-platform-architecture", category:"Data Engineering",
      name:"Azure Data Platform Architecture & Environment Standardization",
      summary:"Standardized Azure data platform structure for environments, storage layers, governance, and pipeline patterns.",
      situation:"Multiple analytics solutions were being developed without a consistent structure for environments, storage, naming, and governance.",
      task:"Design a repeatable platform structure so analytics products follow the same environment, storage, and governance standards.",
      action:"Defined the Azure data platform blueprint: dev vs prod workspace strategy, ADLS layer structure (raw to curated to publish), table standards, secret management, cluster usage patterns, and Delta maintenance conventions.",
      result:"A consistent foundation for analytics products, reducing onboarding time and improving performance and governance predictability.",
      note:"Liked: turning scattered practices into a clear blueprint. Hated: untangling legacy structures with no conventions.",
      outcomes:["Consistent platform foundation","Improved maintainability","Faster onboarding"],
      stack:["Azure Databricks","ADLS Gen2","Delta Lake","Azure Key Vault","Data Governance"]
    },
    {
      id:"exception-notifier-na", category:"Automation & Data Apps",
      name:"Exception Notifier (North America)",
      summary:"Rule-driven automation that monitors arriving shipments for exceptions and notifies customers proactively to prevent delays and fines.",
      situation:"Arriving shipments often had operational exceptions that were not consistently communicated to customers in time, leading to port delays, financial penalties, and movement disruptions.",
      task:"Use data rules to detect shipment exceptions early and automatically inform customers, enabling smoother transitions and reduced operational risk.",
      action:"Built a rule-based automation that applies exception rules to shipment data, identifies potential issues before arrival, and sends proactive customer communications.",
      result:"Prevented port delays and fines across North America, saving an estimated $100K+/year and eliminating 400+ hours of manual exception handling annually, shifting the team from reactive firefighting to proactive communication.",
      note:"Liked: leaning on SMEs across the US/Canada/Mexico to define real, rule-based exceptions. Hated: being the sole technical person navigating the landscape.",
      outcomes:["Proactive customer communication","Reduced risk of port delays/fines","Lower manual effort"],
      stack:["Python","Data rules","Email/API automation","Logging & monitoring","Idempotent processing"]
    },
    {
      id:"microsoft-integrations-toolkit", category:"Automation & Data Apps",
      name:"Microsoft Ecosystem Integrations Toolkit (Python)",
      summary:"Reusable Python toolkit standardizing authentication, retries, and operations across SharePoint, Power BI, email, and SQL.",
      situation:"Multiple projects required repeated integrations with Microsoft services (SharePoint, Power BI, SQL, email), causing duplicated effort and inconsistent patterns.",
      task:"Create a reusable toolkit that simplifies common operations and standardizes how integrations are handled across projects.",
      action:"Packaged a Python toolkit with modules for SharePoint publishing/archival, Power BI status checks and refresh triggers, SendGrid email automation, and SQL helpers, centralizing auth, retries, and logging.",
      result:"Faster project delivery and less “reinvent the wheel” scripting across analytics and automation solutions.",
      note:"Liked: a plug-and-play toolkit replacing repeated custom code. Hated: small API differences plus ongoing maintenance.",
      outcomes:["Faster delivery","Reduced repeated scripting","More reliable integrations"],
      stack:["Python","SharePoint API","Power BI API","SendGrid API","Azure SQL","Auth + retries"]
    },
    {
      id:"cisco-webex-cc-graphql", category:"Automation & Data Apps",
      name:"Cisco Webex Contact Center API (GraphQL)",
      summary:"Python-based GraphQL integration extracting agent and telephony performance metrics for accessibility and adherence analytics.",
      situation:"Phone performance metrics (agent activity, accessibility, adherence) were difficult to retrieve consistently and often required manual exports.",
      task:"Build a reliable way to extract Cisco Webex Contact Center metrics on a repeatable cadence for analytics and reporting.",
      action:"Developed a Python package using GraphQL queries to retrieve agent/queue performance stats, standardize outputs for downstream KPI layers, and handle pagination/query shaping efficiently.",
      result:"Reliable, automated access to telephony performance data used in CX analytics and operational reporting.",
      note:"Liked: GraphQL’s precision, pulling exactly the fields needed. Hated: pagination limits and cross-schema linking.",
      outcomes:["Automated telephony metrics retrieval","Stable inputs for KPI layers"],
      stack:["Python","GraphQL","Cisco Webex Contact Center","API integration","Data shaping"]
    },
    {
      id:"org-maintenance-automation", category:"Automation & Data Apps",
      name:"Org Maintenance Automation",
      summary:"Python automation replacing a manual FTE-driven process to maintain organizational hierarchies for downstream analytics.",
      situation:"Organizational hierarchy maintenance was manual and required dedicated effort, leading to inconsistencies and broken reporting rollups.",
      task:"Automate hierarchy maintenance and reflect structural changes reliably for downstream dashboards and analytics systems.",
      action:"Built a Python automation sourcing data from Workday, detecting reporting structure changes, and updating organizational hierarchies accordingly.",
      result:"Replaced a manual FTE-driven process with automation and improved consistency of org data across analytics products.",
      note:"Liked: automating a complex, human-driven process. Hated: accounting for multiple regional exceptions.",
      outcomes:["Automated hierarchy updates","Consistent org structures","Reduced manual effort"],
      stack:["Python","Workday integration","Hierarchy logic","Delta Lake","Data validation"]
    },
    {
      id:"cx-intelligence-platform", category:"Automation & Data Apps",
      name:"CX Intelligence Platform",
      summary:"A self-built workspace of AI-assisted (\"vibe coded\") internal apps for the CX organization: KPI feedback, initiative tracking, customer mapping, and retention-risk signals in one place.",
      situation:"CX teams across North America tracked KPI feedback, tactical initiatives, customer-to-org mapping, and retention risk across scattered spreadsheets and a manual Power App process, with no single connected place to work from.",
      task:"Build and ship a workspace of purpose-built apps covering the recurring operational gaps the team kept running into, moving fast as a single builder using AI-assisted development.",
      action:"Designed and shipped a workspace of five live apps, including Performance Feedback (KPI-linked comments tied to operating model meetings, with full review history per metric), CX TIP (tactical initiatives tracked from open to closed with clear ownership), Voice of the Customer & Retention Risk (customer sentiment, retention risk, and churn/downtrade signals), and NAM CX Mapping (consolidated customer-to-org mapping, replacing a manual Power App process).",
      result:"Five apps live and in active day-to-day use across the CX organization, replacing manual spreadsheet and Power App workflows with one connected workspace, built and shipped solo using AI-assisted (\"vibe coded\") development.",
      note:"Liked: shipping a full workspace of real, actively-used tools solo by leaning on AI-assisted development to move fast.",
      outcomes:["5 apps shipped and live","Replaced manual Power App mapping","Single connected CX workspace"],
      stack:["AI-assisted (\"vibe coded\") development","Internal web apps"]
    },
    {
      id:"customer-temperature", category:"Machine Learning and AI",
      name:"Voice of the Customer & Retention Risk",
      summary:"Daily CX sentiment, retention-risk, and churn/downtrade signals surfaced from frontline feedback via topic clustering, now part of the CX Intelligence Platform workspace.",
      situation:"Leadership needed a daily read on customer sentiment, retention risk, and the reasons behind churn and downtrading from frontline CX colleagues.",
      task:"Capture daily feedback/comments and analyze trends to proactively spot retention risks and highlights.",
      action:"Built an app to collect daily feedback; analyzed time trends and used topic clustering on free-text to surface themes (what’s going well vs. issues) and retention-risk signals.",
      result:"A year-round journey view for leadership/managers, plus theme rollups that remove the need to read every comment. Now one of five apps in the CX Intelligence Platform workspace, renamed Voice of the Customer & Retention Risk to reflect its expanded scope.",
      note:"Liked: turning qualitative feedback into actionable themes. Hated: very short comments that reduce separability.",
      outcomes:["Proactive risk spotting","Theme-level rollups","Retention-risk visibility"],
      stack:["App (feedback capture)","Topic clustering","Analytics"]
    },
    {
      id:"supplier-optimization", category:"Machine Learning and AI",
      name:"Supplier Assignment Optimization",
      summary:"Linear programming for weekly PO allocation by lane/supplier under FEU targets and MQC ceilings.",
      situation:"Weekly purchase orders had to be allocated across lanes/suppliers with FEU and MQC constraints.",
      task:"Build an optimization that respects business rules and produces auditable allocations.",
      action:"Implemented linear programming with constraints for FEU (Forty-foot Equivalent Unit) targets and MQC (Minimum Quantity Commitment) ceilings.",
      result:"Assignments that meet targets and run reliably on a weekly cadence with clear auditability.",
      note:"Liked: translating rules into a solvable model. Hated: edge cases where targets conflict with MQC limits.",
      outcomes:["Auditable runs","Targets respected"],
      stack:["PySpark","Optimization","Delta","Python"]
    },
    {
      id:"scm-forward-forecasting", category:"Machine Learning and AI",
      name:"SCM Forward-Looking Forecasting",
      summary:"Forward-looking supply chain forecasting pipeline estimating shipment volumes to improve planning and allocation decisions.",
      situation:"Forecasting for shipment volumes lacked consistency due to fragmented data sources (NSCP, MODS) and unclear validation logic, leading to planning inefficiencies.",
      task:"Develop a forward-looking forecasting process that consolidates multiple data sources and provides reliable volume estimates for planning and allocation.",
      action:"Built a PySpark pipeline integrating NSCP and MODS shipment data, applying validation rules, and generating weekly forward-looking forecasts at lane level, with smoothing and logic-based adjustments for stability.",
      result:"Delivered structured and validated forecasts enabling better planning discussions, improved allocation visibility, and identification of data inconsistencies impacting forecast accuracy.",
      note:"Liked: solving messy real-world data problems with a directly usable output. Hated: reconciling systems with different definitions of truth.",
      outcomes:["Improved forecast reliability","Better allocation planning","Enhanced visibility into shipment volumes and trends"],
      stack:["PySpark","Delta","Python","SQL","Forecasting Logic","Feature Engineering"]
    },
    {
      id:"iac-cicd-standardization", category:"Cloud Engineering",
      name:"Azure Infrastructure as Code (IaC) + CI/CD",
      summary:"Dev & prod environments in HCL with pipelines managing all resource changes.",
      situation:"Needed consistent dev and production environments managed as code.",
      task:"Create environments using HCL following IaC standards and manage changes via pipelines.",
      action:"Wrote IaC for dev/prod; wired CI/CD so all resource changes move through code review and deployment.",
      result:"Repeatable environments with changes tracked and deployed through CI/CD.",
      note:"Liked: code-reviewable infra changes. Hated: cleaning up drift from prior manual edits.",
      outcomes:["Repeatable environments"],
      stack:["HCL (Terraform style)","Azure","CI/CD"]
    },
    {
      id:"github-workflows", category:"Cloud Engineering",
      name:"GitHub Workflows (Databricks & ADF)",
      summary:"CI/CD from dev to main to promote Databricks and ADF changes into production.",
      situation:"Needed a reliable path to move code from development to production for Azure Databricks and Azure Data Factory.",
      task:"Use GitHub workflows to create CI/CD from the dev branch to main.",
      action:"Implemented GitHub workflows to build/test and promote Databricks/ADF changes from dev to main for production.",
      result:"A consistent release path from development to production.",
      note:"Liked: clear, repeatable releases. Hated: timing between pipeline runs and dependent artifacts.",
      outcomes:["Consistent releases"],
      stack:["GitHub Actions","Azure Databricks","Azure Data Factory"]
    }
  ];

  var CATS = [
    { key:"Data Engineering", cls:"cat-de", color:"var(--brine)", code:"DE" },
    { key:"Automation & Data Apps", cls:"cat-auto", color:"var(--amber)", code:"AU" },
    { key:"Machine Learning and AI", cls:"cat-ml", color:"var(--violet)", code:"ML" },
    { key:"Cloud Engineering", cls:"cat-cloud", color:"var(--steel)", code:"CE" }
  ];

  var SKILLS = [
    { h:"Languages", tags:["Python","SQL","PySpark","DAX"] },
    { h:"Data Engineering", tags:["ETL / ELT","Data Modeling","Delta Lake","Incremental Processing","Data Quality","Forecasting"] },
    { h:"Cloud & Platforms", tags:["Azure Databricks","ADLS Gen2","Azure SQL","Azure Data Factory","Azure PostgreSQL"] },
    { h:"BI & Data Products", tags:["Power BI","Superset","Embedded Analytics","Semantic Models"] },
    { h:"Automation & DevOps", tags:["REST APIs","Python Automation","GitHub Actions","CI/CD","Terraform"] },
    { h:"Architecture", tags:["Data Architecture","System Design","Event-Driven Design","Observability","Data Governance"] }
  ];

  function el(tag, cls, html){
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  // ========== cargo tally chips (chapter opener legend) ==========
  var tallyHost = document.getElementById('cargo-tally');
  CATS.forEach(function(cat){
    var n = PROJECTS.filter(function(p){ return p.category === cat.key; }).length;
    if (!n) return;
    var chip = el('div', 'chip');
    chip.style.setProperty('--chip-c', cat.color);
    chip.innerHTML = '<div class="n">' + n + '</div><div class="t">' + cat.key + '</div>';
    tallyHost.appendChild(chip);
  });

  // ========== build cargo bays ==========
  var cargoHost = document.getElementById('cargo-bays');
  var lastTrigger = null;

  CATS.forEach(function(cat){
    var items = PROJECTS.filter(function(p){ return p.category === cat.key; });
    if (!items.length) return;
    var bay = el('div', 'bay reveal');
    var head = el('div', 'bay-head');
    head.innerHTML = '<span class="swatch" style="background:' + cat.color + '"></span><h3>' + cat.key + '</h3><span class="n">' + items.length + ' container' + (items.length>1?'s':'') + '</span>';
    bay.appendChild(head);
    var grid = el('div', 'containers');
    items.forEach(function(p, i){
      var tile = document.createElement('button');
      tile.className = 'container-tile ' + cat.cls;
      tile.setAttribute('data-id', p.id);
      var code = cat.code + '-' + String(i + 1).padStart(2, '0');
      tile.innerHTML = '<span class="t-name">' + p.name + '</span><span class="t-id">' + code + '</span><span class="t-lock" aria-hidden="true"></span>';
      tile.addEventListener('click', function(){ openModal(p, tile); });
      grid.appendChild(tile);
    });
    bay.appendChild(grid);
    cargoHost.appendChild(bay);
  });

  // ========== modal ==========
  var overlay = document.getElementById('modal-overlay');
  function openModal(p, trigger){
    lastTrigger = trigger || null;
    document.getElementById('modal-cat').textContent = p.category;
    document.getElementById('modal-id').textContent = p.id;
    document.getElementById('modal-title').textContent = p.name;
    document.getElementById('modal-summary').textContent = p.summary;
    document.getElementById('modal-problem').textContent = p.situation + ' ' + p.task;
    document.getElementById('modal-build').textContent = p.action;
    document.getElementById('modal-change').textContent = p.result;
    document.getElementById('modal-note').textContent = p.note;

    var out = document.getElementById('modal-outcomes'); out.innerHTML = '';
    (p.outcomes||[]).forEach(function(o){ out.appendChild(el('span', null, o)); });

    var stk = document.getElementById('modal-stack'); stk.innerHTML = '';
    (p.stack||[]).forEach(function(s){ stk.appendChild(el('span', null, s)); });

    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    document.getElementById('modal-close').focus();
  }
  function closeModal(){
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }
  document.getElementById('modal-close').addEventListener('click', closeModal);
  overlay.addEventListener('click', function(e){ if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal(); });

  // keep Tab inside the open popup
  overlay.addEventListener('keydown', function(e){
    if (e.key !== 'Tab') return;
    var f = overlay.querySelectorAll('button, a[href]');
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // ========== skills ==========
  var skillsWrap = document.getElementById('skills-wrap');
  SKILLS.forEach(function(s){
    var crate = el('div', 'skill-crate reveal');
    var h = el('h3', null, s.h);
    crate.appendChild(h);
    s.tags.forEach(function(t){ crate.appendChild(el('span', 'tag', t)); });
    skillsWrap.appendChild(crate);
  });

  // ========== manifest fallback lists ==========
  var mp = document.getElementById('manifest-projects');
  PROJECTS.forEach(function(p){
    var li = document.createElement('li');
    li.innerHTML = '<b>' + p.name + '</b> <span class="when">· ' + p.category + '</span><span class="mini-summary">' + p.summary + '</span>';
    mp.appendChild(li);
  });
  var ms = document.getElementById('manifest-skills');
  SKILLS.forEach(function(s){
    var p = document.createElement('p');
    var tags = s.tags.map(function(t){ return '<span class="tag">' + t + '</span>'; }).join('');
    p.innerHTML = '<strong>' + s.h + ':</strong><br>' + tags;
    ms.appendChild(p);
  });

  // ========== generic reveal-on-scroll ==========
  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting) e.target.classList.add('is-seen'); });
    }, { rootMargin:'0px 0px -8% 0px', threshold:0.08 });
    document.querySelectorAll('.reveal').forEach(function(elx){ revealObs.observe(elx); });
  } else {
    document.querySelectorAll('.reveal').forEach(function(elx){ elx.classList.add('is-seen'); });
  }

  // ========== journey: single-screen port switcher ==========
  var tracker = document.getElementById('tracker');
  var trPort = document.getElementById('tr-port');
  var trFill = document.getElementById('tr-fill');
  var trPct = document.getElementById('tr-pct');

  var portPanels = Array.prototype.slice.call(document.querySelectorAll('.port-panel'));
  var portTabs = Array.prototype.slice.call(document.querySelectorAll('.route-stop'));
  var portPrevBtn = document.getElementById('port-prev');
  var portNextBtn = document.getElementById('port-next');
  var portCounterEl = document.getElementById('port-counter');
  var portPlaceNames = ['B.Tech · MGIT', 'M.S. · UT Dallas', 'Data Analyst · Maersk', 'Data Engineer · Maersk', 'Sr. Analytics Engineer · Maersk', 'Next leg'];
  var currentPortIndex = 0;

  function showPort(i){
    currentPortIndex = Math.max(0, Math.min(portPanels.length - 1, i));
    portPanels.forEach(function(p, idx){ p.hidden = idx !== currentPortIndex; });
    portTabs.forEach(function(t, idx){ t.setAttribute('aria-selected', idx === currentPortIndex ? 'true' : 'false'); });
    if (portCounterEl) portCounterEl.textContent = (currentPortIndex + 1) + ' / ' + portPanels.length;
    if (portPrevBtn) portPrevBtn.disabled = currentPortIndex === 0;
    if (portNextBtn) portNextBtn.disabled = currentPortIndex === portPanels.length - 1;
    if (currentLeg === 'Route') trPort.textContent = portPlaceNames[currentPortIndex];
  }
  portTabs.forEach(function(tab, idx){
    tab.addEventListener('click', function(){ showPort(idx); tab.focus(); });
    tab.addEventListener('keydown', function(e){
      if (e.key === 'ArrowRight') { e.preventDefault(); var n = Math.min(portTabs.length - 1, idx + 1); showPort(n); portTabs[n].focus(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); var p = Math.max(0, idx - 1); showPort(p); portTabs[p].focus(); }
    });
  });
  if (portPrevBtn) portPrevBtn.addEventListener('click', function(){ showPort(currentPortIndex - 1); });
  if (portNextBtn) portNextBtn.addEventListener('click', function(){ showPort(currentPortIndex + 1); });
  showPort(0);

  // swipe left/right on mobile to move between ports
  var portPanelsEl = document.querySelector('.port-panels');
  if (portPanelsEl) {
    var touchStartX = 0, touchStartY = 0, touchDX = 0, touchDY = 0, touching = false;
    portPanelsEl.addEventListener('touchstart', function(e){
      var t = e.changedTouches[0];
      touchStartX = t.clientX; touchStartY = t.clientY;
      touchDX = 0; touchDY = 0; touching = true;
    }, { passive: true });
    portPanelsEl.addEventListener('touchmove', function(e){
      if (!touching) return;
      var t = e.changedTouches[0];
      touchDX = t.clientX - touchStartX;
      touchDY = t.clientY - touchStartY;
      if (Math.abs(touchDX) > Math.abs(touchDY)) e.preventDefault();
    }, { passive: false });
    portPanelsEl.addEventListener('touchend', function(){
      if (!touching) return;
      touching = false;
      var SWIPE_THRESHOLD = 40;
      if (Math.abs(touchDX) > SWIPE_THRESHOLD && Math.abs(touchDX) > Math.abs(touchDY)) {
        if (touchDX < 0) showPort(currentPortIndex + 1);
        else showPort(currentPortIndex - 1);
      }
    });
  }

  // ========== page-level "leg" tracking + tracker visibility ==========
  var legSections = Array.prototype.slice.call(document.querySelectorAll('[data-leg]'));
  var currentLeg = legSections.length ? legSections[0].getAttribute('data-leg') : '';
  if ('IntersectionObserver' in window) {
    var legObserver = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting) {
          currentLeg = entry.target.getAttribute('data-leg');
          trPort.textContent = (currentLeg === 'Route') ? portPlaceNames[currentPortIndex] : currentLeg;
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    legSections.forEach(function(s){ legObserver.observe(s); });
  }

  var heroEl = document.getElementById('hero');
  var legnavEl = document.getElementById('legnav');
  var legnavButtons = Array.prototype.slice.call(legnavEl.querySelectorAll('button'));
  var manifestTabEl = document.getElementById('manifest-tab');
  var toggleObserver = ('IntersectionObserver' in window) ? new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      var show = !entry.isIntersecting;
      tracker.classList.toggle('is-on', show);
      legnavEl.classList.toggle('is-on', show);
      manifestTabEl.classList.toggle('is-compact', show);
      nextLegBtn.classList.toggle('is-on', show);
      // Keyboard/screen-reader users should never tab through nav controls that
      // are invisible (opacity:0, pointer-events:none) while still in the hero.
      legnavButtons.forEach(function(b){ b.tabIndex = show ? 0 : -1; });
    });
  }, { threshold: 0.05 }) : null;
  if (toggleObserver) toggleObserver.observe(heroEl);
  else legnavButtons.forEach(function(b){ b.tabIndex = -1; });

  var legnavMap = { 'Depart':'hero', 'Route':'journey', 'Cargo':'cargo', 'Storm':'storm', 'Control tower':'tower', 'Skills':'delivery', 'Delivery':'delivery' };
  function syncLegnav(){
    var targetId = legnavMap[currentLeg];
    document.querySelectorAll('#legnav button').forEach(function(b){
      if (b.getAttribute('data-target') === targetId) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
  }

  // "next screen" button: advance one viewport at a time so long chapters
  // (cargo bays, storm card, tower stats, skills grid) never get skipped
  var nextLegBtn = document.getElementById('next-leg-btn');
  function syncNextLegBtn(){
    var doc = document.documentElement;
    var maxScroll = doc.scrollHeight - window.innerHeight;
    nextLegBtn.hidden = maxScroll <= 0 || window.scrollY >= maxScroll - 24;
  }
  nextLegBtn.addEventListener('click', function(){
    var doc = document.documentElement;
    var maxScroll = doc.scrollHeight - window.innerHeight;
    var target = Math.min(maxScroll, window.scrollY + window.innerHeight * 0.9);
    window.scrollTo({ top: target, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  var ticking = false;
  function updateProgress(){
    ticking = false;
    var doc = document.documentElement;
    var total = doc.scrollHeight - window.innerHeight;
    var pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
    trFill.style.width = pct.toFixed(0) + '%';
    trPct.textContent = pct.toFixed(0) + '%';
    syncLegnav();
    syncNextLegBtn();
  }
  window.addEventListener('scroll', function(){
    if (!ticking) { ticking = true; requestAnimationFrame(updateProgress); }
  }, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  document.querySelectorAll('#legnav button').forEach(function(b){
    b.addEventListener('click', function(){
      var target = document.getElementById(b.getAttribute('data-target'));
      if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  // ========== storm simulation ==========
  var stormRunBtn = document.getElementById('storm-run');
  var stormResetBtn = document.getElementById('storm-reset');
  var banner = document.getElementById('storm-banner');
  var counters = document.getElementById('storm-counters');
  var numSavings = document.getElementById('num-savings');
  var numHours = document.getElementById('num-hours');
  var stormTimers = [];

  var ICON_WARN = '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.5 2.5 20h19L12 3.5Z" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 9.5v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="17" r="1" fill="currentColor"/></svg>';
  var ICON_GOOD = '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="1.4"/><path d="M8 12.5l2.5 2.5L16 9.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function setBanner(text, cls, icon){
    banner.className = 'storm-banner show ' + cls;
    var ic = icon === 'warn' ? ICON_WARN : icon === 'good' ? ICON_GOOD : '';
    banner.innerHTML = ic + '<span>' + text + '</span>';
  }
  function countUp(elx, target, prefix, suffix, duration){
    if (reduceMotion) { elx.textContent = prefix + target.toLocaleString() + suffix; return; }
    var start = null;
    function step(ts){
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / duration);
      var val = Math.floor(p * target);
      elx.textContent = prefix + val.toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(step);
      else elx.textContent = prefix + target.toLocaleString() + suffix;
    }
    requestAnimationFrame(step);
  }
  function runStorm(){
    stormTimers.forEach(clearTimeout); stormTimers = [];
    stormRunBtn.disabled = true;
    counters.hidden = true;
    numSavings.textContent = '$0'; numHours.textContent = '0';

    if (reduceMotion) {
      setBanner('Exception detected on NA-4471. Customer notified automatically. No manual intervention needed.', 'resolved', 'good');
      counters.hidden = false;
      countUp(numSavings, 100000, '$', '+');
      countUp(numHours, 400, '', '+');
      stormRunBtn.disabled = false;
      stormResetBtn.hidden = false;
      return;
    }

    setBanner('Shipment NA-4471 approaching port of entry…', 'idle');
    stormTimers.push(setTimeout(function(){
      setBanner('Exception detected: missing customs document. Risk: port delay + fine.', 'alert', 'warn');
    }, 700));
    stormTimers.push(setTimeout(function(){
      setBanner('Customer notified automatically. Zero manual hours spent on this exception.', 'resolved', 'good');
    }, 1900));
    stormTimers.push(setTimeout(function(){
      counters.hidden = false;
      countUp(numSavings, 100000, '$', '+', 900);
      countUp(numHours, 400, '', '+', 900);
      stormRunBtn.disabled = false;
      stormResetBtn.hidden = false;
    }, 2700));
  }
  function resetStorm(){
    stormTimers.forEach(clearTimeout); stormTimers = [];
    setBanner('Shipment approaching port. All systems nominal. Press run to simulate an incoming exception.', 'idle');
    counters.hidden = true;
    stormResetBtn.hidden = true;
  }
  stormRunBtn.addEventListener('click', runStorm);
  stormResetBtn.addEventListener('click', function(){ resetStorm(); runStorm(); stormRunBtn.focus(); });

  // ========== delivery doors ==========
  var crate = document.getElementById('delivery-crate');
  var contactGrid = document.getElementById('contact-grid');
  crate.addEventListener('click', function(){
    var open = crate.classList.toggle('is-open');
    crate.setAttribute('aria-expanded', open ? 'true' : 'false');
    crate.querySelector('.delivery-inside').textContent = open ? 'Delivered ✓' : 'Tap to open';
    if (open) { contactGrid.hidden = false; contactGrid.classList.add('is-seen'); }
    else contactGrid.hidden = true;
  });
})();
