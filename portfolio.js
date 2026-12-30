const projects = [
  {
    "key": "wedding",
    "name": "Wedding Planner",
    "field": "Full-stack development",
    "cat": "software",
    "tags": [
      "Python",
      "FastAPI",
      "SQLite",
      "JavaScript"
    ],
    "brief": "A shared workspace for guest lists, seating plans, budgets, and vendors.",
    "story": "Planning a wedding means sharing information with people who need different levels of access. Someone arranging the tables might need the guest list without needing to see the budget.",
    "method": "I worked on a web app that keeps each wedding’s data separate. Organizers can choose who can view or edit a section, track RSVPs, and place tables on an interactive floor plan.",
    "outcome": "The app connects guest records to the seating plan and keeps budget access separate. All 84 Python tests and 16 JavaScript tests passed locally, including a database migration test run separately.",
    "credit": "Personal project",
    "url": "https://github.com/dmelamed1/wedding-planner"
  },
  {
    "key": "logistics",
    "name": "First-Mile Logistics",
    "field": "Algorithms & optimization",
    "cat": "software",
    "tags": ["Python", "Generalized assignment", "Greedy heuristics", "Iterated local search"],
    "brief": "Finding a drop-off point for each of 1,100 sellers across 310 depots.",
    "story": "What happens when several sellers want to drop off parcels at the same depot and it fills up? Sending one seller a little farther might save another a much longer trip.",
    "method": "My teammates and I compared two strategies in Python. The first assigned each seller to the nearest available depot in turn. The second prioritized sellers who faced the longest detour if their first choice filled up. We then used iterated local search to test swaps and reassignments.",
    "outcome": "Starting from the second strategy, local search reduced the total assignment cost by 1.7%, from 718 to 705.7. All 1,100 sellers received a drop-off point, and none of the 310 depots exceeded capacity.",
    "credit": "Team of three · Algorithm Design · Universidad Torcuato Di Tella"
  },
  {
    "key": "boarding",
    "name": "Aircraft Boarding Simulator",
    "field": "Simulation & analytics",
    "cat": "data",
    "tags": [
      "Python",
      "NumPy",
      "Monte Carlo",
      "JavaScript"
    ],
    "brief": "A simulation of how 100 passengers board a plane, one second at a time.",
    "story": "The fastest way to board a plane may not be the most profitable. Our team looked at the time passengers spend waiting in the aisle and the potential revenue from priority boarding.",
    "method": "We modeled a 25-row cabin, including time spent stowing bags and stepping aside for passengers in window seats. We compared four boarding strategies across three baggage scenarios, with 5,000 runs per combination.",
    "outcome": "With a 75% chance of bringing a carry-on, Steffen boarding averaged 16.26 minutes and random boarding averaged 19.55. In a separate pricing scenario, priority boarding took longer but generated enough simulated revenue to cover the delay.",
    "credit": "Team project · Universidad Torcuato Di Tella"
  },
  {
    "key": "checkout",
    "name": "Smart Checkout Vision",
    "field": "Computer vision",
    "cat": "data",
    "tags": [
      "YOLO11n",
      "ByteTrack",
      "OpenCV",
      "PyTorch"
    ],
    "brief": "A checkout prototype that follows grocery items from video to receipt.",
    "story": "A detector can identify a product correctly in dozens of frames and still charge for it twice. My teammate and I wanted to know which errors would change the total on the receipt.",
    "method": "We adapted YOLO11n to recognize nine products and used ByteTrack to follow them through a video. We compared a basic counting rule with a filter that required repeated observations and used the most frequent label for each track.",
    "outcome": "The detector reached 85.06% mAP@50 on held-out images. The filter reduced the billing error in one test clip, but a persistent false detection still added an extra item. More clips would be needed to judge performance in a store.",
    "credit": "Team project · Universidad Torcuato Di Tella"
  },
  {
    "key": "land",
    "name": "EuroSAT Land Cover",
    "field": "Deep learning",
    "cat": "data",
    "tags": [
      "PyTorch",
      "Torchvision",
      "ResNet18",
      "scikit-learn"
    ],
    "brief": "A comparison of two ways to classify land cover in satellite imagery.",
    "story": "How much extra training time is a small gain in accuracy worth? My teammate and I compared a compact convolutional network with a pretrained ResNet18 on 27,000 RGB satellite images.",
    "method": "We trained the models to distinguish ten land-cover classes. We reviewed the confusion matrices and timed batches on the same hardware to compare the cost of a training epoch.",
    "outcome": "Test accuracy rose from 95.1% to 97.9% with ResNet18. Each epoch took an estimated 17 times as long. Input resolution and architecture also changed, so pretraining alone cannot explain the difference.",
    "credit": "Team project · Universidad Torcuato Di Tella"
  },
  {
    "key": "music",
    "name": "Music Genre Classification",
    "field": "Machine learning",
    "cat": "data",
    "tags": [
      "Python",
      "pandas",
      "XGBoost",
      "LightGBM"
    ],
    "brief": "Predicting six music genres from the acoustic features of a song.",
    "story": "A music app might need a single genre label or a short list of suggestions. My teammate and I explored how those two goals change the way we evaluate a classifier.",
    "method": "We compared models on 4,200 labeled tracks using stratified cross-validation. Macro F1 gave each genre equal weight, while MAP@3 measured how well models ranked the correct genre among three suggestions.",
    "outcome": "Regularized XGBoost achieved our best competition result, a macro F1 of 0.84380. LightGBM scored slightly higher in cross-validation, but that advantage disappeared on the competition data.",
    "credit": "Team project · Universidad Torcuato Di Tella"
  },
  {
    "key": "logi",
    "name": "LOGI 2040",
    "field": "Interaction design",
    "cat": "design",
    "tags": [
      "JavaScript",
      "HTML",
      "CSS",
      "SVG"
    ],
    "brief": "An interactive story about borrowing everyday objects in a future city.",
    "story": "What would you keep at home if you could borrow everyday objects on demand? LOGI imagines a small apartment connected to a shared network of objects in Buenos Aires in 2040.",
    "method": "The apartment itself becomes the interface. A rainy morning introduces an umbrella, and a dinner with friends brings a set of glasses into the story. Visitors explore a catalog, use a delivery hatch, and handle returns.",
    "outcome": "The interactive prototype explores ordinary moments as well as exceptions, such as returning a broken glass. A storyboard and short film tell the wider story of the fictional service.",
    "credit": "Speculative design project"
  }
];

const cards = [...document.querySelectorAll(".project")];
const filters = [...document.querySelectorAll(".filters button")];
const dialog = document.querySelector("dialog");
const closeButton = dialog.querySelector(".close");
const detail = dialog.querySelector(".detail");
let selection = projects;
let opener;

function cover(key, prefix = "") {
  if (typeof covers === "undefined") return "";
  // Prefix the detail view's SVG IDs to avoid collisions with its card.
  return covers[key]().replaceAll('id="', 'id="' + prefix)
    .replaceAll("url(#", "url(#" + prefix);
}

function showProject(project) {
  const next = selection[(selection.indexOf(project) + 1) % selection.length];
  dialog.querySelector(".type").textContent = project.field;
  detail.innerHTML = `
    <h2 id="case-title" tabindex="-1">${project.name}</h2>
    <div class="cover">${cover(project.key, "case-")}</div>
    <p>${project.story}</p>
    <h3>Approach</h3>
    <p>${project.method}</p>
    <h3>Outcome</h3>
    <p>${project.outcome}</p>
    <div class="tools">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
    <p class="credit">${project.credit} · Concept illustration</p>
    <div class="actions">
      ${project.url ? `<a href="${project.url}">View on GitHub ↗</a>` : ""}
      <button>${selection.length > 1 ? "Next project →" : "Back to work"}</button>
    </div>`;
  detail.querySelector(".actions button").onclick = () => {
    if (selection.length === 1) dialog.close();
    else showProject(next);
  };
  if (!dialog.open) dialog.showModal();
  else detail.querySelector("h2").focus({preventScroll:true});
  dialog.scrollTop = 0;
}

cards.forEach(card => {
  const project = projects.find(item => item.key === card.dataset.key);
  const button = card.querySelector("button");
  card.querySelector(".cover").innerHTML = cover(project.key);
  button.disabled = false;
  button.onclick = () => {
    opener = button;
    showProject(project);
  };
});

filters.forEach(button => {
  button.onclick = () => {
    const category = button.dataset.category;
    selection = projects.filter(item => category === "all" || item.cat === category);
    cards.forEach(card => {
      card.hidden = !selection.some(item => item.key === card.dataset.key);
    });
    filters.forEach(filter => filter.setAttribute("aria-pressed", String(button === filter)));
    document.querySelector("#count").textContent =
      selection.length === 1 ? "1 project" : selection.length + " projects";
  };
});
closeButton.onclick = () => dialog.close();
dialog.onclose = () => opener?.focus({preventScroll:true});
dialog.onclick = event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close();
};

function drawKnot(w,h,angle=0,tilt=0) {
  const {cos,sin,PI,min,max,hypot}=Math;
  const steps=420, strands=72, turn=2*PI;
  const points=[];
  let left=Infinity, right=-Infinity, top=Infinity, bottom=-Infinity;
  // A tube around a trefoil, swept with an orthonormal frame.
  for(let i=0;i<=steps;i++){
    const t=i*turn/steps, a=t*2, b=t*3;
    const x=sin(t)+2*sin(a), y=cos(t)-2*cos(a), z=-1.14*sin(b);
    const dx=cos(t)+4*cos(a), dy=-sin(t)+4*sin(a), dz=-3.42*cos(b);
    const size=hypot(dx,dy,dz), planar=hypot(dx,dy);
    const nx=-dy/planar,ny=dx/planar;
    const bx=-dz*ny/size,by=dz*nx/size,bz=planar/size;
    const radius=.55+.12*cos(b+.45);
    for(let j=0;j<strands;j++){
      const u=turn*j/strands+t, c=radius*cos(u), s=radius*sin(u);
      const X=x+nx*c+bx*s,Y=y+ny*c+by*s,Z=z+bz*s;
      const alpha=.69+tilt,beta=-.28+angle;
      const yy=Y*cos(alpha)-Z*sin(alpha),zz=Z*cos(alpha)+Y*sin(alpha);
      const xx=X*cos(beta)+zz*sin(beta);
      const px=xx*cos(-.6)-yy*sin(-.6), py=xx*sin(-.6)+yy*cos(-.6);
      left=min(left,px);right=max(right,px);top=min(top,py);bottom=max(bottom,py);
      if(!points[j])points[j]=[];
      points[j].push([px,py]);
    }
  }
  const scale=min(w*.96/(right-left),h*.94/(bottom-top));
  return points.map(line=>line.map(([x,y])=>[w/2+(x-(left+right)/2)*scale,h/2+(y-(top+bottom)/2)*scale]));
}

// Draw once at rest. Dragging changes the projection of the same knot.
function mountKnot(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let angle = .32, tilt = -.58, start, scheduled = false;

  function paint() {
    scheduled = false;
    const {width:w, height:h} = canvas.getBoundingClientRect();
    if (!w || !h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w*dpr);
    canvas.height = Math.round(h*dpr);
    const stretch = 1.12;
    ctx.setTransform(dpr*stretch, 0, 0, dpr, 0, 0);
    ctx.strokeStyle = "rgba(39, 57, 235, .82)";
    ctx.lineWidth = Math.max(.6, Math.min(.86, w/720));
    ctx.lineJoin = "round";
    for (const strand of drawKnot(w/stretch, h, angle, tilt)) {
      ctx.beginPath();
      ctx.moveTo(...strand[0]);
      for (let i=1; i<strand.length; i++) ctx.lineTo(...strand[i]);
      ctx.stroke();
    }
  }
  function schedule() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(paint);
    }
  }

  canvas.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    start = {x:event.clientX, y:event.clientY, angle, tilt};
    canvas.setPointerCapture(event.pointerId);
  };
  canvas.onpointermove = event => {
    if (!start || !canvas.hasPointerCapture(event.pointerId)) return;
    angle = start.angle + (event.clientX - start.x) * .009;
    tilt = start.tilt + (event.clientY - start.y) * .008;
    schedule();
  };
  canvas.onlostpointercapture = () => { start = null; };
  window.addEventListener("resize", schedule);
  paint();
}
mountKnot(document.querySelector(".art canvas"));
