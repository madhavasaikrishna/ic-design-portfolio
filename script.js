/**
 * ===================================================================
 * SEMICONDUCTOR & IC DESIGN PORTFOLIO INTERACTION ENGINE
 * Author: Gamalapally Madhava Sai Krishna
 * Target: GitHub Pages / Master's Admissions & Academic Showcase
 * ===================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSiliconCanvas();
  initNavigation();
  initArchInspector();
  initAsicStepper();
  initProjectFilters();
  initProjectModals();
  initClipboardButtons();
  initDynamicYear();
});

/* --------------------------------------------------
   1. THEME TOGGLE ENGINE
   -------------------------------------------------- */
function initTheme() {
  const toggleBtn = document.getElementById('themeToggle');
  const html = document.documentElement;
  const savedTheme = localStorage.getItem('theme') || 'dark';

  setTheme(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = html.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    if (toggleBtn) {
      toggleBtn.innerHTML = theme === 'dark' 
        ? '<i class="fa-solid fa-moon"></i>' 
        : '<i class="fa-solid fa-sun"></i>';
      toggleBtn.setAttribute('title', `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`);
    }
  }
}

/* --------------------------------------------------
   2. SILICON CHIP CANVAS (SUBTLE CIRCUIT TRACE BG)
   -------------------------------------------------- */
function initSiliconCanvas() {
  const canvas = document.getElementById('siliconCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Circuit Grid Nodes
  const nodes = [];
  const nodeCount = Math.min(35, Math.floor((width * height) / 35000));

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 1,
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const traceColor = isDark ? 'rgba(6, 182, 212, 0.12)' : 'rgba(2, 132, 199, 0.1)';
    const nodeColor = isDark ? 'rgba(34, 211, 238, 0.4)' : 'rgba(2, 132, 199, 0.3)';

    // Draw traces
    for (let i = 0; i < nodes.length; i++) {
      const p1 = nodes[i];
      p1.x += p1.vx;
      p1.y += p1.vy;

      if (p1.x < 0 || p1.x > width) p1.vx *= -1;
      if (p1.y < 0 || p1.y > height) p1.vy *= -1;

      // Draw node point
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.fill();

      // Connect orthogonal circuit traces
      for (let j = i + 1; j < nodes.length; j++) {
        const p2 = nodes[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 180) {
          ctx.beginPath();
          ctx.strokeStyle = traceColor;
          ctx.lineWidth = 1;
          // Manhattan (orthogonal) circuit-trace style
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p1.x, p2.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }

  render();
}

/* --------------------------------------------------
   3. NAVIGATION & SCROLLSPY
   -------------------------------------------------- */
function initNavigation() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // Scrollspy
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.pageYOffset + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------
   4. INTERACTIVE SOC ARCHITECTURE INSPECTOR
   -------------------------------------------------- */
const ARCH_DATA = {
  cpu: {
    title: '32-bit RISC-V RV32I Processor Core',
    badge: 'Host Processor &bull; 5-Stage In-Order Pipeline',
    description: `
      <h5>Core Architecture Details</h5>
      <p>The host processing element is based on the open-source <strong>RV32I Base Integer Instruction Set</strong>, featuring a canonical 5-stage pipeline (IF, ID, EX, MEM, WB) engineered for deterministic execution.</p>
      <ul>
        <li><strong>Instruction Set:</strong> RV32I (32 general-purpose 32-bit registers x0–x31).</li>
        <li><strong>Pipeline Hazards:</strong> Forwarding logic for RAW data hazards and branch penalty mitigation.</li>
        <li><strong>Memory Interface:</strong> Decoupled instruction/data buses supporting Harvard architectural throughput.</li>
        <li><strong>Target EDA Tooling:</strong> Modeled in synthesizable Verilog HDL; synthesized with <strong>Cadence Genus</strong>.</li>
      </ul>
    `
  },
  mac: {
    title: 'Custom Multiply-Accumulate (MAC) Hardware Accelerator',
    badge: 'Edge AI / DSP Acceleration Engine',
    description: `
      <h5>Domain-Specific Accelerator Design</h5>
      <p>A specialized hardware coprocessor designed to offload matrix multiplications and dot-product compute kernels commonly found in neural network inferences (e.g., convolution layers and dense matrix-vector operations).</p>
      <ul>
        <li><strong>Arithmetic Units:</strong> Pipelined integer multiply-accumulate unit with saturation and overflow flags.</li>
        <li><strong>Control Interface:</strong> Memory-mapped register control (MMIO) with configurable stride and batch length.</li>
        <li><strong>Throughput:</strong> Single-cycle accumulation capability for pre-buffered tensor streams.</li>
        <li><strong>Power Efficiency:</strong> Fine-grained clock gating enabled during idle phases, cutting dynamic switching power significantly.</li>
      </ul>
    `
  },
  sram: {
    title: 'SRAM-Based Scratchpad Memory Subsystem',
    badge: 'On-Chip High-Bandwidth Storage',
    description: `
      <h5>Low-Latency Memory Hierarchy</h5>
      <p>Tightly coupled on-chip SRAM designed to provide zero-wait-state operand streaming directly to the MAC accelerator and host RISC-V core.</p>
      <ul>
        <li><strong>Access Architecture:</strong> Dual-port memory topology allowing concurrent host core read/write and accelerator DMA bursts.</li>
        <li><strong>Address Decoding:</strong> Fast synchronous row/column decoders optimized for low latency and minimum parasitic routing capacitance.</li>
        <li><strong>ASIC Implementation:</strong> Evaluated using Cadence Innovus memory placement macros and power routing rings.</li>
      </ul>
    `
  },
  ctrl: {
    title: 'Integrated Clock Gating & Power Control Unit',
    badge: 'Energy Reduction & Low-Power Management',
    description: `
      <h5>Low-Power Silicon Strategies</h5>
      <p>Silicon area and energy management infrastructure implementing both architectural and physical-level low-power design paradigms.</p>
      <ul>
        <li><strong>Clock Gating:</strong> Integrated Clock Gating (ICG) cells inserted during logic synthesis to eliminate switching activity in unselected registers.</li>
        <li><strong>PPA Evaluation:</strong> Explored dynamic and leakage power reduction trade-offs using <strong>Cadence Voltus</strong>.</li>
        <li><strong>Safety Interlocks:</strong> Hardware watchdog and power state sequencing for safe transient execution.</li>
      </ul>
    `
  }
};

function initArchInspector() {
  const cards = document.querySelectorAll('.arch-interactive-card');
  const titleElem = document.getElementById('inspectorTitle');
  const bodyElem = document.getElementById('inspectorBody');

  if (!cards.length || !titleElem || !bodyElem) return;

  cards.forEach(card => {
    card.addEventListener('click', () => {
      cards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');

      const blockKey = card.getAttribute('data-block');
      const data = ARCH_DATA[blockKey];

      if (data) {
        titleElem.innerHTML = `<strong>${data.title}</strong> &bull; <small style="color:var(--accent-cyan);">${data.badge}</small>`;
        bodyElem.innerHTML = data.description;
      }
    });
  });

  // Select MAC by default
  const defaultCard = document.querySelector('.arch-interactive-card[data-block="mac"]');
  if (defaultCard) {
    defaultCard.click();
  }

  // Lab Tab Switching
  const tabBtns = document.querySelectorAll('.lab-tab-btn');
  const tabContents = document.querySelectorAll('.lab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetId = `tab-${btn.getAttribute('data-tab')}`;
      const targetContent = document.getElementById(targetId);
      if (targetContent) targetContent.classList.add('active');
    });
  });
}

/* --------------------------------------------------
   5. INTERACTIVE ASIC STEPPER (RTL TO GDSII)
   -------------------------------------------------- */
const ASIC_STEPS = {
  1: {
    title: '01. RTL Synthesis & Logic Mapping',
    tool: 'Cadence Genus',
    details: `
      <p>Transforms high-level synthesizable Verilog RTL code into a gate-level netlist mapped to standard cell libraries (e.g. 45nm technology node).</p>
      <div class="modal-section-title"><i class="fa-solid fa-gear"></i> Key Execution Activities</div>
      <ul>
        <li>Applying timing constraints via Synopsys Design Constraints (SDC) file (target clock period, input/output delays, false paths).</li>
        <li>Boolean logic optimization, unneeded logic pruning, and operator sharing.</li>
        <li>Technology mapping to standard logic cells (NAND, NOR, Inverters, Flip-Flops).</li>
        <li>Generation of initial area, gate count, and timing slack reports.</li>
      </ul>
    `
  },
  2: {
    title: '02. Floorplanning & Power Planning',
    tool: 'Cadence Innovus',
    details: `
      <p>Defines the core/die boundaries, aspect ratio, IO pad placements, and builds the robust power distribution network (PDN).</p>
      <div class="modal-section-title"><i class="fa-solid fa-gear"></i> Key Execution Activities</div>
      <ul>
        <li>Determining core utilization (target ~65-75% for congestion headroom) and aspect ratio (typically 1.0).</li>
        <li>Macro placement (SRAM blocks) with adequate routing channel clearance and halo boundaries.</li>
        <li>Creating power rings (VDD & VSS) around the core boundary using upper metal layers.</li>
        <li>Power mesh and stripe generation to deliver low-resistance supply rails across all standard cell rows.</li>
      </ul>
    `
  },
  3: {
    title: '03. Standard Cell Placement & Congestion Analysis',
    tool: 'Cadence Innovus',
    details: `
      <p>Places all standard cells in legal row sites while minimizing total wirelength, timing delays, and routing congestion.</p>
      <div class="modal-section-title"><i class="fa-solid fa-gear"></i> Key Execution Activities</div>
      <ul>
        <li>Global placement followed by detailed legal placement.</li>
        <li>High-Fanout Net Synthesis (HFNS) to insert buffer trees for control and reset nets.</li>
        <li>Congestion map inspection to detect routing bottlenecks (Gcell density checks).</li>
        <li>Pre-CTS timing optimization and zero-cycle slack verification.</li>
      </ul>
    `
  },
  4: {
    title: '04. Clock Tree Synthesis (CTS)',
    tool: 'Cadence Innovus',
    details: `
      <p>Distributes the master clock signal to all sequential elements (flip-flops, registers) while minimizing clock skew and insertion delay.</p>
      <div class="modal-section-title"><i class="fa-solid fa-gear"></i> Key Execution Activities</div>
      <ul>
        <li>Clock tree topology generation (H-tree or balanced mesh) using symmetric clock buffer inverters.</li>
        <li>Clock skew optimization (maintaining skew < 50ps) and transition time control.</li>
        <li>Post-CTS timing optimization: fixing hold-time violations introduced by clock skew variations.</li>
        <li>Verifying clock latency and clock power dissipation metrics.</li>
      </ul>
    `
  },
  5: {
    title: '05. Global & Detailed Routing',
    tool: 'Cadence Innovus',
    details: `
      <p>Physically connects all standard cell pins and macro ports according to the netlist using designated metal layers.</p>
      <div class="modal-section-title"><i class="fa-solid fa-gear"></i> Key Execution Activities</div>
      <ul>
        <li>Global routing: Planning route guides through global cells (Gcells).</li>
        <li>Detailed routing (NanoRoute): Assigning physical metal tracks and inserting vias.</li>
        <li>Crosstalk prevention through shielding and net spacing on critical timing paths.</li>
        <li>Design Rule Checking (DRC) and Layout Versus Schematic (LVS) cleanup.</li>
      </ul>
    `
  },
  6: {
    title: '06. Static Timing Analysis (STA) & Physical Signoff',
    tool: 'Cadence Tempus & Voltus',
    details: `
      <p>Final signoff verification ensuring zero timing violations (setup/hold), power integrity (IR drop), and export of production GDSII stream.</p>
      <div class="modal-section-title"><i class="fa-solid fa-gear"></i> Key Execution Activities</div>
      <ul>
        <li>Golden STA signoff across multi-corner multi-mode (MCMM) conditions with <strong>Cadence Tempus</strong>.</li>
        <li>Static and dynamic IR drop analysis & electromigration (EM) checks with <strong>Cadence Voltus</strong>.</li>
        <li>Filler cell insertion, metal density balancing, and antenna diode insertion.</li>
        <li>Stream-out to industry-standard GDSII layout stream format for silicon foundry handoff.</li>
      </ul>
    `
  }
};

function initAsicStepper() {
  const stepBtns = document.querySelectorAll('.step-btn');
  const detailsElem = document.getElementById('stepDetails');

  if (!stepBtns.length || !detailsElem) return;

  stepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      stepBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const stepNum = btn.getAttribute('data-step');
      const stepData = ASIC_STEPS[stepNum];

      if (stepData) {
        detailsElem.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.25rem;">
            <h3 style="font-size:1.45rem; color:var(--text-bright);">${stepData.title}</h3>
            <code>${stepData.tool}</code>
          </div>
          ${stepData.details}
        `;
      }
    });
  });

  // Activate Step 1 by default
  const defaultStep = document.querySelector('.step-btn[data-step="1"]');
  if (defaultStep) defaultStep.click();
}

/* --------------------------------------------------
   6. PROJECT FILTERS
   -------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* --------------------------------------------------
   7. PROJECT DEEP DIVE MODAL ENGINE
   -------------------------------------------------- */
const PROJECT_MODAL_DATA = {
  'proj-soc': {
    title: 'Low-Power RISC-V SoC with Custom MAC Accelerator and SRAM Subsystem',
    badge: 'Major Research Project | Proposed / In Progress',
    tech: 'Verilog HDL, RISC-V (RV32I), Custom MAC Engine, Xilinx Vivado, Cadence Genus & Innovus',
    content: `
      <div class="modal-section-title"><i class="fa-solid fa-bullseye"></i> Research Motivation & Problem Statement</div>
      <p>
        Modern Edge AI and sensor analytics require energy-efficient execution of matrix-intensive algorithms without 
        relying on power-hungry general-purpose processors or constant cloud offloading. This research project focuses on 
        architecting a configurable 32-bit RISC-V System-on-Chip (SoC) augmented with a domain-tailored hardware accelerator.
      </p>

      <div class="modal-section-title"><i class="fa-solid fa-microchip"></i> Architectural Architecture & Methodology</div>
      <ul>
        <li><strong>Host Processor:</strong> Configurable 32-bit RV32I scalar core handling supervisory tasks, branch logic, and peripheral coordination.</li>
        <li><strong>Hardware Accelerator:</strong> Custom Multiply-Accumulate (MAC) coprocessor operating directly on memory-mapped tensor buffers for high-throughput arithmetic.</li>
        <li><strong>SRAM Hierarchy:</strong> Low-latency on-chip scratchpad memory subsystem enabling sustained bandwidth without bus contention.</li>
        <li><strong>Low-Power Methodology:</strong> Fine-grained clock gating, datapath optimization, and operand isolation to suppress unnecessary switching activity during idle intervals.</li>
      </ul>

      <div class="modal-section-title"><i class="fa-solid fa-chart-line"></i> Verification & Implementation Roadmap</div>
      <table class="modal-metrics-table">
        <thead>
          <tr>
            <th>Milestone Phase</th>
            <th>Platform / Tool</th>
            <th>Primary Objective</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>RTL Architecture</td>
            <td>Verilog HDL</td>
            <td>Modular pipeline, hazard unit, MAC math datapath modeling</td>
          </tr>
          <tr>
            <td>Functional Verification</td>
            <td>Verilog Testbenches</td>
            <td>Comprehensive test vectors, corner-case arithmetic checking</td>
          </tr>
          <tr>
            <td>FPGA Prototyping</td>
            <td>Xilinx Vivado</td>
            <td>Hardware-in-the-loop timing, resource utilization validation</td>
          </tr>
          <tr>
            <td>ASIC Implementation</td>
            <td>Cadence Genus & Innovus</td>
            <td>Synthesis, floorplan, CTS, routing, and PPA analysis</td>
          </tr>
        </tbody>
      </table>
    `
  },
  'proj-asic': {
    title: 'RTL-to-GDSII Implementation of 32-bit Low-Power RISC-V Processor',
    badge: 'Cadence EDA Suite | 45nm Technology Library',
    tech: 'Cadence Genus, Cadence Innovus, Cadence Tempus, Cadence Voltus, 45nm Standard Cells',
    content: `
      <div class="modal-section-title"><i class="fa-solid fa-bullseye"></i> Project Scope & Objective</div>
      <p>
        Executed an end-to-end ASIC physical design implementation for a 32-bit low-power RISC-V processor using a 
        45nm standard cell technology library, taking the design from behavioral Verilog RTL to clean physical GDSII layout.
      </p>

      <div class="modal-section-title"><i class="fa-solid fa-layer-group"></i> Physical Design Flow Execution</div>
      <ul>
        <li><strong>Logic Synthesis:</strong> Synthesized with <em>Cadence Genus</em>, optimizing gate-level mapping under stringent SDC timing constraints.</li>
        <li><strong>Floorplanning & Power Grid:</strong> Designed core ring and multi-layer power straps (VDD/VSS) to minimize IR drop across all cell rows.</li>
        <li><strong>Placement:</strong> Optimized cell placement density, addressed local cell congestion, and ran pre-CTS timing analysis.</li>
        <li><strong>Clock Tree Synthesis (CTS):</strong> Built symmetric clock buffers, balancing clock arrival times to eliminate setup and hold hazards.</li>
        <li><strong>NanoRoute & DRC/LVS:</strong> Routed all signal and power nets with zero DRC design rule violations.</li>
      </ul>

      <div class="modal-section-title"><i class="fa-solid fa-stopwatch"></i> Timing Closure & Power Analysis (STA)</div>
      <table class="modal-metrics-table">
        <thead>
          <tr>
            <th>Metric Parameter</th>
            <th>Tool Utilized</th>
            <th>Achieved Result / Observation</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Setup Slack (WNS / TNS)</td>
            <td>Cadence Tempus</td>
            <td>Positive slack closure across worst-case corner</td>
          </tr>
          <tr>
            <td>Hold Slack</td>
            <td>Cadence Tempus</td>
            <td>Zero hold violations through delay buffer insertion</td>
          </tr>
          <tr>
            <td>IR Drop & Reliability</td>
            <td>Cadence Voltus</td>
            <td>Static & dynamic IR drop verified within acceptable limits</td>
          </tr>
          <tr>
            <td>Physical Layout</td>
            <td>Cadence Innovus</td>
            <td>DRC / LVS clean layout stream exported to GDSII</td>
          </tr>
        </tbody>
      </table>
    `
  },
  'proj-fpga': {
    title: 'Smart FPGA-Based Charging Adapter with Programmable Control',
    badge: 'FPGA Prototyping | Digital Systems Design',
    tech: 'Verilog HDL, Xilinx Vivado, FPGA Hardware, FSM Architecture',
    content: `
      <div class="modal-section-title"><i class="fa-solid fa-bullseye"></i> Engineering Concept</div>
      <p>
        Conceived and designed a programmable digital controller on an FPGA fabric to govern intelligent power delivery and battery charging 
        cycles, demonstrating reconfigurable digital control systems for embedded power electronics.
      </p>

      <div class="modal-section-title"><i class="fa-solid fa-microchip"></i> System Architecture</div>
      <ul>
        <li><strong>Digital Control FSM:</strong> Multi-state control machine managing constant-current (CC), constant-voltage (CV), and trickle-charge regimes.</li>
        <li><strong>Safety Interlocks:</strong> Hardware-level over-voltage, over-current, and thermal threshold monitors implemented directly in digital logic for sub-microsecond trip response.</li>
        <li><strong>Reconfigurability:</strong> Easily parameterizable Verilog RTL allowing runtime adjustment of charging parameters.</li>
      </ul>
    `
  },
  'proj-alu': {
    title: 'FPGA Implementation of 32-bit ALU Using Verilog HDL',
    badge: 'Datapath Modeling | Xilinx Vivado',
    tech: 'Verilog HDL, Xilinx Vivado, Digital Datapath Modeling, Testbenches',
    content: `
      <div class="modal-section-title"><i class="fa-solid fa-bullseye"></i> Datapath Design & Verification</div>
      <p>
        Designed, simulated, and synthesized a 32-bit Arithmetic Logic Unit capable of performing arithmetic, logical, barrel shifting, 
        and comparison operations, forming the mathematical compute backbone of modern microprocessor execution stages.
      </p>

      <div class="modal-section-title"><i class="fa-solid fa-microchip"></i> Key Implementation Highlights</div>
      <ul>
        <li><strong>Operations Supported:</strong> ADD, SUB, AND, OR, XOR, NOR, SLT (Set Less Than), SLL, SRL, SRA.</li>
        <li><strong>Hardware Optimization:</strong> Minimized critical path latency in adder/subtractor logic using carry-lookahead principles.</li>
        <li><strong>Verification Rigor:</strong> Self-checking Verilog testbench covering directed edge cases (overflow, sign-extension, underflow) with 100% functional assertion pass rate.</li>
      </ul>
    `
  }
};

function initProjectModals() {
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const modalOverlay = document.getElementById('modalOverlay');
  const triggers = document.querySelectorAll('.project-modal-trigger');

  if (!modal || !modalBody) return;

  triggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const projId = btn.getAttribute('data-project');
      const data = PROJECT_MODAL_DATA[projId];

      if (data) {
        modalBody.innerHTML = `
          <div class="modal-header-meta">
            <span class="project-type-badge major">${data.badge}</span>
          </div>
          <h2 class="modal-title">${data.title}</h2>
          <div style="margin-bottom: 1.5rem;">
            <code>${data.tech}</code>
          </div>
          ${data.content}
        `;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------
   8. CLIPBOARD COPY BUTTONS
   -------------------------------------------------- */
function initClipboardButtons() {
  const copyBtns = document.querySelectorAll('.copy-btn');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          const originalHTML = btn.innerHTML;
          btn.innerHTML = '<i class="fa-solid fa-check" style="color:var(--accent-emerald);"></i>';
          setTimeout(() => {
            btn.innerHTML = originalHTML;
          }, 2000);
        });
      }
    });
  });
}

/* --------------------------------------------------
   9. CONTACT FORM HELPER
   -------------------------------------------------- */
window.handleFormSubmit = function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const affiliation = document.getElementById('affiliation').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;

  const fullSubject = encodeURIComponent(`[${subject}] Inquiry from ${name} (${affiliation || 'Academic/Industry'})`);
  const fullBody = encodeURIComponent(
    `Dear Madhava Sai Krishna,\n\n` +
    `My Name: ${name}\n` +
    `Email: ${email}\n` +
    `Institution / Organization: ${affiliation || 'N/A'}\n\n` +
    `Inquiry / Message:\n${message}\n\n` +
    `Best regards,\n${name}`
  );

  window.location.href = `mailto:madhavsaikrishna123@gmail.com?subject=${fullSubject}&body=${fullBody}`;
};

/* --------------------------------------------------
   10. DYNAMIC YEAR
   -------------------------------------------------- */
function initDynamicYear() {
  const yearElem = document.getElementById('currentYear');
  if (yearElem) {
    yearElem.textContent = new Date().getFullYear();
  }
}
