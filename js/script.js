document.addEventListener("DOMContentLoaded",()=>{setupMobileMenu();setupThreeScene();setupCourseUniverse();setupTiltCards()});

function setupMobileMenu(){
  const button=document.getElementById("menuBtn");
  const nav=document.getElementById("navLinks");
  if(!button||!nav)return;
  button.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    button.textContent=open?"✕":"☰";
    button.setAttribute("aria-expanded",String(open));
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    nav.classList.remove("open");
    button.textContent="☰";
  }));
}

function setupThreeScene(){
  const container=document.getElementById("three-container");
  if(!container)return;

  if(typeof THREE==="undefined"){
    container.innerHTML='<div style="height:100%;display:flex;align-items:center;justify-content:center;text-align:center;padding:30px;color:#94a3b8">3D library could not load. Check the internet connection.</div>';
    return;
  }

  const mobile=window.innerWidth<=768;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(45,container.clientWidth/container.clientHeight,.1,100);
  camera.position.set(0,0,7);

  const renderer=new THREE.WebGLRenderer({antialias:!mobile,alpha:true,powerPreference:"high-performance"});
  renderer.setSize(container.clientWidth,container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,mobile?1.4:2));
  renderer.setClearColor(0x000000,0);
  container.appendChild(renderer.domElement);

  const group=new THREE.Group();
  scene.add(group);

  const sphereMaterial=new THREE.MeshStandardMaterial({
    color:0x0891b2,emissive:0x083344,emissiveIntensity:1.25,
    metalness:.45,roughness:.28,transparent:true,opacity:.96
  });
  const sphere=new THREE.Mesh(new THREE.IcosahedronGeometry(1.45,mobile?2:4),sphereMaterial);
  group.add(sphere);

  const wire=new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.62,mobile?1:2),
    new THREE.MeshBasicMaterial({color:0x67e8f9,wireframe:true,transparent:true,opacity:.24})
  );
  group.add(wire);

  const core=new THREE.Mesh(
    new THREE.SphereGeometry(.78,mobile?24:40,mobile?24:40),
    new THREE.MeshBasicMaterial({color:0x22d3ee,transparent:true,opacity:.24})
  );
  group.add(core);

  const ring1=new THREE.Mesh(new THREE.TorusGeometry(2.15,.022,12,130),new THREE.MeshBasicMaterial({color:0x22d3ee,transparent:true,opacity:.48,side:THREE.DoubleSide}));
  ring1.rotation.x=Math.PI/2.6; ring1.rotation.y=Math.PI/5; group.add(ring1);

  const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.45,.018,12,130),new THREE.MeshBasicMaterial({color:0xa855f7,transparent:true,opacity:.4,side:THREE.DoubleSide}));
  ring2.rotation.x=Math.PI/1.7; ring2.rotation.z=Math.PI/4; group.add(ring2);

  const particleCount=mobile?350:850;
  const positions=new Float32Array(particleCount*3);
  for(let i=0;i<particleCount;i++){
    const radius=4+Math.random()*5;
    const angle=Math.random()*Math.PI*2;
    const vertical=Math.acos(2*Math.random()-1);
    positions[i*3]=radius*Math.sin(vertical)*Math.cos(angle);
    positions[i*3+1]=radius*Math.sin(vertical)*Math.sin(angle);
    positions[i*3+2]=radius*Math.cos(vertical);
  }
  const particleGeometry=new THREE.BufferGeometry();
  particleGeometry.setAttribute("position",new THREE.BufferAttribute(positions,3));
  const particles=new THREE.Points(particleGeometry,new THREE.PointsMaterial({color:0x67e8f9,size:mobile?.022:.028,transparent:true,opacity:.62,depthWrite:false}));
  scene.add(particles);

  scene.add(new THREE.AmbientLight(0xffffff,.48));
  const cyan=new THREE.PointLight(0x22d3ee,3.3,15); cyan.position.set(3,3,4); scene.add(cyan);
  const purple=new THREE.PointLight(0xa855f7,2.8,15); purple.position.set(-4,-2,3); scene.add(purple);

  const target={x:0,y:0};
  container.addEventListener("pointermove",event=>{
    const b=container.getBoundingClientRect();
    const x=((event.clientX-b.left)/b.width)*2-1;
    const y=-((event.clientY-b.top)/b.height)*2+1;
    target.y=x*.32; target.x=y*.2;
  });
  container.addEventListener("pointerleave",()=>{target.x=0;target.y=0});

  function resize(){
    const w=container.clientWidth,h=container.clientHeight;
    if(!w||!h)return;
    camera.aspect=w/h; camera.updateProjectionMatrix();
    renderer.setSize(w,h);
  }
  window.addEventListener("resize",resize);
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(resize);
    observer.observe(container);
  }

  const clock=new THREE.Clock();
  function animate(){
    requestAnimationFrame(animate);
    const t=clock.getElapsedTime();

    sphere.rotation.x+=.0015; sphere.rotation.y+=.0026;
    wire.rotation.x-=.001; wire.rotation.y+=.0037;
    ring1.rotation.z+=.002; ring2.rotation.y-=.0018;
    particles.rotation.y+=.00045;
    core.scale.setScalar(1+Math.sin(t*2.4)*.07);

    group.rotation.x+=(target.x-group.rotation.x)*.035;
    group.rotation.y+=(target.y-group.rotation.y)*.035;
    group.position.y=Math.sin(t*.9)*.08;

    renderer.render(scene,camera);
  }
  animate();
}


/* =========================
   Second 3D Scene
========================= */

function setupCourseUniverse() {
  const container = document.getElementById("course-3d-container");
  if (!container || typeof THREE === "undefined") return;

  const isMobile = window.innerWidth <= 768;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, isMobile ? 9 : 8);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isMobile,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.8));
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const scienceLab = new THREE.Group();
  scienceLab.scale.setScalar(isMobile ? 0.82 : 1);
  scene.add(scienceLab);

  // ---------- Biology: 3D plant ----------
  const plant = new THREE.Group();

  const potMaterial = new THREE.MeshStandardMaterial({
    color: 0xb45309,
    roughness: 0.65,
    metalness: 0.08
  });
  const soilMaterial = new THREE.MeshStandardMaterial({
    color: 0x3f2a1d,
    roughness: 1
  });
  const stemMaterial = new THREE.MeshStandardMaterial({
    color: 0x16a34a,
    roughness: 0.5
  });
  const leafMaterial = new THREE.MeshStandardMaterial({
    color: 0x22c55e,
    emissive: 0x052e16,
    emissiveIntensity: 0.35,
    roughness: 0.45
  });
  const petalMaterial = new THREE.MeshStandardMaterial({
    color: 0xf472b6,
    emissive: 0x500724,
    emissiveIntensity: 0.4,
    roughness: 0.4
  });
  const flowerCenterMaterial = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0x713f12,
    emissiveIntensity: 0.5
  });

  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.72, 0.85, 32),
    potMaterial
  );
  pot.position.y = -1.65;
  plant.add(pot);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.59, 0.09, 12, 40),
    potMaterial
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -1.23;
  plant.add(rim);

  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 0.08, 32),
    soilMaterial
  );
  soil.position.y = -1.22;
  plant.add(soil);

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.1, 2.7, 16),
    stemMaterial
  );
  stem.position.y = 0.1;
  plant.add(stem);

  const leaves = [];
  function addLeaf(x, y, zRotation, yRotation) {
    const leaf = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 24, 16),
      leafMaterial
    );
    leaf.scale.set(1.35, 0.32, 0.65);
    leaf.position.set(x, y, 0);
    leaf.rotation.z = zRotation;
    leaf.rotation.y = yRotation;
    plant.add(leaf);
    leaves.push(leaf);
  }

  addLeaf(-0.48, -0.55, 0.45, -0.35);
  addLeaf(0.48, -0.1, -0.45, 0.35);
  addLeaf(-0.45, 0.4, 0.5, -0.25);
  addLeaf(0.42, 0.85, -0.5, 0.25);

  const flower = new THREE.Group();
  flower.position.y = 1.5;
  flower.add(new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 24, 24),
    flowerCenterMaterial
  ));

  for (let i = 0; i < 7; i += 1) {
    const angle = (i / 7) * Math.PI * 2;
    const petal = new THREE.Mesh(
      new THREE.SphereGeometry(0.23, 20, 16),
      petalMaterial
    );
    petal.scale.set(0.65, 1.25, 0.4);
    petal.position.set(Math.cos(angle) * 0.38, Math.sin(angle) * 0.38, 0);
    petal.rotation.z = -angle;
    flower.add(petal);
  }
  plant.add(flower);
  scienceLab.add(plant);

  // ---------- Physics: atom ----------
  const atom = new THREE.Group();
  const protonMaterial = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0x450a0a,
    emissiveIntensity: 0.65
  });
  const neutronMaterial = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    emissive: 0x172554,
    emissiveIntensity: 0.65
  });

  [
    [-0.15, 0.05, 0],
    [0.15, -0.05, 0],
    [0, 0.17, 0.08],
    [0, -0.18, -0.08]
  ].forEach((position, index) => {
    const particle = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 20, 20),
      index % 2 === 0 ? protonMaterial : neutronMaterial
    );
    particle.position.set(position[0], position[1], position[2]);
    atom.add(particle);
  });

  const electronOrbits = [];
  for (let i = 0; i < 3; i += 1) {
    const orbit = new THREE.Group();
    orbit.rotation.x = i === 0 ? 0 : Math.PI / 3;
    orbit.rotation.y = i === 1 ? Math.PI / 2.5 : 0;
    orbit.rotation.z = i === 2 ? Math.PI / 3 : 0;

    orbit.add(new THREE.Mesh(
      new THREE.TorusGeometry(0.85, 0.012, 8, 90),
      new THREE.MeshBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0.48
      })
    ));

    const electron = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    electron.position.x = 0.85;
    orbit.add(electron);
    atom.add(orbit);
    electronOrbits.push({ group: orbit, speed: 0.008 + i * 0.003 });
  }

  atom.position.set(-2.45, 0.8, -0.3);
  atom.scale.setScalar(0.9);
  scienceLab.add(atom);

  // ---------- Chemistry: molecule ----------
  const molecule = new THREE.Group();
  const carbonMaterial = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.35,
    roughness: 0.3
  });
  const hydrogenMaterial = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0x64748b,
    emissiveIntensity: 0.2
  });
  const oxygenMaterial = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0x450a0a,
    emissiveIntensity: 0.45
  });
  const bondMaterial = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.35,
    roughness: 0.4
  });

  molecule.add(new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 24, 24),
    carbonMaterial
  ));

  function addBond(start, end) {
    const direction = new THREE.Vector3().subVectors(end, start);
    const length = direction.length();
    const bond = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, length, 12),
      bondMaterial
    );
    bond.position.copy(start).add(end).multiplyScalar(0.5);
    bond.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.clone().normalize()
    );
    molecule.add(bond);
  }

  [
    { position: new THREE.Vector3(0.9, 0.45, 0), material: oxygenMaterial, size: 0.27 },
    { position: new THREE.Vector3(-0.85, 0.55, 0.2), material: hydrogenMaterial, size: 0.2 },
    { position: new THREE.Vector3(-0.65, -0.7, -0.15), material: hydrogenMaterial, size: 0.2 },
    { position: new THREE.Vector3(0.55, -0.75, 0.25), material: hydrogenMaterial, size: 0.2 }
  ].forEach(item => {
    const atomMesh = new THREE.Mesh(
      new THREE.SphereGeometry(item.size, 22, 22),
      item.material
    );
    atomMesh.position.copy(item.position);
    molecule.add(atomMesh);
    addBond(new THREE.Vector3(0, 0, 0), item.position);
  });

  molecule.position.set(2.45, -0.35, 0);
  molecule.scale.setScalar(0.9);
  scienceLab.add(molecule);

  // ---------- Base platform rings ----------
  const platformMaterial = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide
  });
  [-2.45, 0, 2.45].forEach((x, index) => {
    const platform = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 1.05, 48),
      platformMaterial
    );
    platform.rotation.x = -Math.PI / 2;
    platform.position.set(x, -2.05 + (index === 1 ? 0 : 0.1), 0);
    scienceLab.add(platform);
  });

  // ---------- Particles and lighting ----------
  const particleCount = isMobile ? 250 : 550;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );
  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: isMobile ? 0.02 : 0.028,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    })
  );
  scene.add(particles);

  scene.add(new THREE.AmbientLight(0xffffff, 0.58));
  const greenLight = new THREE.PointLight(0x22c55e, 3, 15);
  greenLight.position.set(0, 4, 4);
  scene.add(greenLight);
  const cyanLight = new THREE.PointLight(0x22d3ee, 3, 15);
  cyanLight.position.set(-4, 2, 4);
  scene.add(cyanLight);
  const purpleLight = new THREE.PointLight(0xa855f7, 2.7, 15);
  purpleLight.position.set(4, -1, 4);
  scene.add(purpleLight);

  // ---------- Mouse interaction ----------
  const target = { x: 0, y: 0 };
  container.addEventListener("pointermove", event => {
    const bounds = container.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
    target.y = x * 0.18;
    target.x = y * 0.12;
  });
  container.addEventListener("pointerleave", () => {
    target.x = 0;
    target.y = 0;
  });

  function resizeScene() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }
  window.addEventListener("resize", resizeScene);
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(resizeScene);
    observer.observe(container);
  }

  // ---------- Animation ----------
  const clock = new THREE.Clock();
  function animateScienceLab() {
    requestAnimationFrame(animateScienceLab);
    const time = clock.getElapsedTime();

    plant.rotation.z = Math.sin(time * 1.2) * 0.025;
    flower.rotation.z += 0.002;
    leaves.forEach((leaf, index) => {
      leaf.rotation.y += Math.sin(time * 1.5 + index) * 0.0008;
    });

    atom.rotation.y += 0.003;
    atom.rotation.x = Math.sin(time * 0.7) * 0.08;
    electronOrbits.forEach(orbit => {
      orbit.group.rotation.z += orbit.speed;
    });

    molecule.rotation.x += 0.003;
    molecule.rotation.y += 0.005;
    molecule.position.y = -0.35 + Math.sin(time * 1.1) * 0.12;

    particles.rotation.y += 0.0005;
    scienceLab.rotation.x += (target.x - scienceLab.rotation.x) * 0.035;
    scienceLab.rotation.y += (target.y - scienceLab.rotation.y) * 0.035;

    renderer.render(scene, camera);
  }

  animateScienceLab();
}


/* =========================
   3D Tilt Cards
========================= */

function setupTiltCards() {
  const cards = document.querySelectorAll(".tilt-card");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || window.innerWidth <= 768) return;

  cards.forEach(card => {
    card.addEventListener("pointermove", event => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      card.style.transform =
        `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateY(-6px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform =
        "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  });
}
