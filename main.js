//Sofía Barrios
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 120);
camera.lookAt(0, 0, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

//Grupo del Sol (padre de todos los planetas)
const solGroup = new THREE.Object3D();
scene.add(solGroup);

// Sol
const geomSol = new THREE.SphereGeometry(5.0, 32, 32);
const matSol = new THREE.MeshBasicMaterial({ color: 0xffcc33 });
const sol = new THREE.Mesh(geomSol, matSol);
solGroup.add(sol);

// Las velocidades de cada planeta
const velocidadMercurio = 0.04;
const velocidadVenus = 0.035;
const velocidadTierra = 0.03;
const velocidadMarte = 0.025;
const velocidadJupiter = 0.02;
const velocidadSaturno = 0.017;
const velocidadUrano = 0.013;
const velocidadNeptuno = 0.01;

// Todas las velocidades de las lunas van a ser iguales
const velocidadLunas = 0.06;

// Rotación propia común
const spinComun = 0.01;

//Creación de los planetas y sus lunas

// MERCURIO (1 luna)
// Crea un objeto vacío para la órbita de Mercurio y Agrega la órbita al grupo del Sol
const mercurioOrbit = new THREE.Object3D(); solGroup.add(mercurioOrbit);
const geomMercurio = new THREE.SphereGeometry(1.0, 24, 24); 
const matMercurio = new THREE.MeshBasicMaterial({ color: 0x999999 });
const mercurio = new THREE.Mesh(geomMercurio, matMercurio);
mercurio.position.set(8, 0, 0); // Posiciona el planeta a cierta distancia del Sol
mercurioOrbit.add(mercurio);

//acá creamos un objeto vacio para la órbita de la luna y la agregamos al grupo mercurio para que esta siga su movimiento
const mercurioLunaOrbit1 = new THREE.Object3D(); mercurio.add(mercurioLunaOrbit1);
const geomMercL1 = new THREE.SphereGeometry(0.18, 12, 12);
const matMercL1 = new THREE.MeshBasicMaterial({ color: 0xcccccc });
const mercurioLuna1 = new THREE.Mesh(geomMercL1, matMercL1);
mercurioLuna1.position.set(1.6, 0, 0);
//Agrega la luna al objeto órbita, para que luego pueda rotar esa órbita.
mercurioLunaOrbit1.add(mercurioLuna1);

// VENUS (2 lunas)
const venusOrbit = new THREE.Object3D(); solGroup.add(venusOrbit);
const geomVenus = new THREE.SphereGeometry(1.5, 24, 24);
const matVenus = new THREE.MeshBasicMaterial({ color: 0xff9933 });
const venus = new THREE.Mesh(geomVenus, matVenus);
venus.position.set(11, 0, 0);
venusOrbit.add(venus);

const venusLunaOrbit1 = new THREE.Object3D(); venus.add(venusLunaOrbit1);
const geomVenL1 = new THREE.SphereGeometry(0.25, 12, 12);
const matVenL1 = new THREE.MeshBasicMaterial({ color: 0xdddddd });
const venusLuna1 = new THREE.Mesh(geomVenL1, matVenL1);
venusLuna1.position.set(2.0, 0, 0);
venusLunaOrbit1.add(venusLuna1);

const venusLunaOrbit2 = new THREE.Object3D(); venus.add(venusLunaOrbit2);
const geomVenL2 = new THREE.SphereGeometry(0.16, 12, 12);
const matVenL2 = new THREE.MeshBasicMaterial({ color: 0xbbbbbb });
const venusLuna2 = new THREE.Mesh(geomVenL2, matVenL2);
venusLuna2.position.set(-2.2, 0, 0);
venusLunaOrbit2.add(venusLuna2);

// TIERRA (1 luna EXACTA)
const tierraOrbit = new THREE.Object3D(); solGroup.add(tierraOrbit);
const geomTierra = new THREE.SphereGeometry(1.7, 24, 24);
const matTierra = new THREE.MeshBasicMaterial({ color: 0x3366ff });
const tierra = new THREE.Mesh(geomTierra, matTierra);
tierra.position.set(14, 0, 0);
tierraOrbit.add(tierra);

const tierraLunaOrbit1 = new THREE.Object3D(); tierra.add(tierraLunaOrbit1);
const geomTierraL1 = new THREE.SphereGeometry(0.3, 12, 12); 
const matTierraL1 = new THREE.MeshBasicMaterial({ color: 0xdddddd });
const tierraLuna1 = new THREE.Mesh(geomTierraL1, matTierraL1);
tierraLuna1.position.set(2.6, 0, 0);
tierraLunaOrbit1.add(tierraLuna1);

// MARTE (2 lunas)
const marteOrbit = new THREE.Object3D(); solGroup.add(marteOrbit);
const geomMarte = new THREE.SphereGeometry(1.2, 24, 24);
const matMarte = new THREE.MeshBasicMaterial({ color: 0xff3333 });
const marte = new THREE.Mesh(geomMarte, matMarte);
marte.position.set(18, 0, 0);
marteOrbit.add(marte);

const marteLunaOrbit1 = new THREE.Object3D(); marte.add(marteLunaOrbit1);
const geomMarL1 = new THREE.SphereGeometry(0.18, 12, 12);
const matMarL1 = new THREE.MeshBasicMaterial({ color: 0xaaaaaa });
const marteLuna1 = new THREE.Mesh(geomMarL1, matMarL1);
marteLuna1.position.set(1.8, 0, 0);
marteLunaOrbit1.add(marteLuna1);

const marteLunaOrbit2 = new THREE.Object3D(); marte.add(marteLunaOrbit2);
const geomMarL2 = new THREE.SphereGeometry(0.14, 12, 12);
const matMarL2 = new THREE.MeshBasicMaterial({ color: 0x999999 });
const marteLuna2 = new THREE.Mesh(geomMarL2, matMarL2);
marteLuna2.position.set(-2.1, 0, 0);
marteLunaOrbit2.add(marteLuna2);

// JÚPITER (4 lunas) - MUY GRANDE
const jupiterOrbit = new THREE.Object3D(); solGroup.add(jupiterOrbit);
const geomJupiter = new THREE.SphereGeometry(3.8, 24, 24);
const matJupiter = new THREE.MeshBasicMaterial({ color: 0xffcc99 });
const jupiter = new THREE.Mesh(geomJupiter, matJupiter);
jupiter.position.set(24, 0, 0);
jupiterOrbit.add(jupiter);

const jupLunaOrbit1 = new THREE.Object3D(); jupiter.add(jupLunaOrbit1);
const geomJupL1 = new THREE.SphereGeometry(0.6, 12, 12);
const matJupL1 = new THREE.MeshBasicMaterial({ color: 0xdddddd });
const jupLuna1 = new THREE.Mesh(geomJupL1, matJupL1);
jupLuna1.position.set(4.0, 0, 0);
jupLunaOrbit1.add(jupLuna1);

const jupLunaOrbit2 = new THREE.Object3D(); jupiter.add(jupLunaOrbit2);
const geomJupL2 = new THREE.SphereGeometry(0.5, 12, 12);
const matJupL2 = new THREE.MeshBasicMaterial({ color: 0xcccccc });
const jupLuna2 = new THREE.Mesh(geomJupL2, matJupL2);
jupLuna2.position.set(-3.4, 0, 0);
jupLunaOrbit2.add(jupLuna2);

const jupLunaOrbit3 = new THREE.Object3D(); jupiter.add(jupLunaOrbit3);
const geomJupL3 = new THREE.SphereGeometry(0.4, 12, 12);
const matJupL3 = new THREE.MeshBasicMaterial({ color: 0xbbbbbb });
const jupLuna3 = new THREE.Mesh(geomJupL3, matJupL3);
jupLuna3.position.set(2.6, 2.0, 0);
jupLunaOrbit3.add(jupLuna3);

const jupLunaOrbit4 = new THREE.Object3D(); jupiter.add(jupLunaOrbit4);
const geomJupL4 = new THREE.SphereGeometry(0.36, 12, 12);
const matJupL4 = new THREE.MeshBasicMaterial({ color: 0x999999 });
const jupLuna4 = new THREE.Mesh(geomJupL4, matJupL4);
jupLuna4.position.set(-2.8, -2.0, 0);
jupLunaOrbit4.add(jupLuna4);

// SATURNO (3 lunas) - grande también
const saturnoOrbit = new THREE.Object3D(); solGroup.add(saturnoOrbit);
const geomSaturno = new THREE.SphereGeometry(3.2, 24, 24);
const matSaturno = new THREE.MeshBasicMaterial({ color: 0xffdd99 });
const saturno = new THREE.Mesh(geomSaturno, matSaturno);
saturno.position.set(32, 0, 0);
saturnoOrbit.add(saturno);

const satLunaOrbit1 = new THREE.Object3D(); saturno.add(satLunaOrbit1);
const geomSatL1 = new THREE.SphereGeometry(0.6, 12, 12);
const matSatL1 = new THREE.MeshBasicMaterial({ color: 0xdddddd });
const satLuna1 = new THREE.Mesh(geomSatL1, matSatL1);
satLuna1.position.set(3.8, 0, 0);
satLunaOrbit1.add(satLuna1);

const satLunaOrbit2 = new THREE.Object3D(); saturno.add(satLunaOrbit2);
const geomSatL2 = new THREE.SphereGeometry(0.45, 12, 12);
const matSatL2 = new THREE.MeshBasicMaterial({ color: 0xcccccc });
const satLuna2 = new THREE.Mesh(geomSatL2, matSatL2);
satLuna2.position.set(-3.2, 1.2, 0);
satLunaOrbit2.add(satLuna2);

const satLunaOrbit3 = new THREE.Object3D(); saturno.add(satLunaOrbit3);
const geomSatL3 = new THREE.SphereGeometry(0.36, 12, 12);
const matSatL3 = new THREE.MeshBasicMaterial({ color: 0xbbbbbb });
const satLuna3 = new THREE.Mesh(geomSatL3, matSatL3);
satLuna3.position.set(2.6, -2.0, 0);
satLunaOrbit3.add(satLuna3);

// URANO (2 lunas)
const uranoOrbit = new THREE.Object3D(); solGroup.add(uranoOrbit);
const geomUrano = new THREE.SphereGeometry(2.5, 24, 24);
const matUrano = new THREE.MeshBasicMaterial({ color: 0x66ccff });
const urano = new THREE.Mesh(geomUrano, matUrano);
urano.position.set(40, 0, 0);
uranoOrbit.add(urano);

const uraLunaOrbit1 = new THREE.Object3D(); urano.add(uraLunaOrbit1);
const geomUraL1 = new THREE.SphereGeometry(0.4, 12, 12);
const matUraL1 = new THREE.MeshBasicMaterial({ color: 0xdddddd });
const uraLuna1 = new THREE.Mesh(geomUraL1, matUraL1);
uraLuna1.position.set(3.0, 0, 0);
uraLunaOrbit1.add(uraLuna1);

const uraLunaOrbit2 = new THREE.Object3D(); urano.add(uraLunaOrbit2);
const geomUraL2 = new THREE.SphereGeometry(0.3, 12, 12);
const matUraL2 = new THREE.MeshBasicMaterial({ color: 0xcccccc });
const uraLuna2 = new THREE.Mesh(geomUraL2, matUraL2);
uraLuna2.position.set(-2.6, 1.4, 0);
uraLunaOrbit2.add(uraLuna2);

// NEPTUNO (1 luna)
const neptunoOrbit = new THREE.Object3D(); solGroup.add(neptunoOrbit);
const geomNeptuno = new THREE.SphereGeometry(2.3, 24, 24);
const matNeptuno = new THREE.MeshBasicMaterial({ color: 0x3333ff });
const neptuno = new THREE.Mesh(geomNeptuno, matNeptuno);
neptuno.position.set(48, 0, 0);
neptunoOrbit.add(neptuno);

const nepLunaOrbit1 = new THREE.Object3D(); neptuno.add(nepLunaOrbit1);
const geomNepL1 = new THREE.SphereGeometry(0.36, 12, 12);
const matNepL1 = new THREE.MeshBasicMaterial({ color: 0xcccccc });
const nepLuna1 = new THREE.Mesh(geomNepL1, matNepL1);
nepLuna1.position.set(3.2, 0, 0);
nepLunaOrbit1.add(nepLuna1);


// Movimiento de cada planeta

function animate() {
  requestAnimationFrame(animate);

  // Rotación lenta del Sol
  sol.rotation.y += 0.001;

  // Orbitar: cada planeta rota su propio grupo con velocidad distinta
  mercurioOrbit.rotation.z += velocidadMercurio;
  venusOrbit.rotation.z += velocidadVenus;
  tierraOrbit.rotation.z += velocidadTierra;
  marteOrbit.rotation.z += velocidadMarte;
  jupiterOrbit.rotation.z += velocidadJupiter;
  saturnoOrbit.rotation.z += velocidadSaturno;
  uranoOrbit.rotation.z += velocidadUrano;
  neptunoOrbit.rotation.z += velocidadNeptuno;

  // Rotación propia
  mercurio.rotation.y += spinComun;
  venus.rotation.y += spinComun;
  tierra.rotation.y += spinComun;
  marte.rotation.y += spinComun;
  jupiter.rotation.y += spinComun;
  saturno.rotation.y += spinComun;
  urano.rotation.y += spinComun;
  neptuno.rotation.y += spinComun;

  // Todas las lunas orbitan con la misma velocidad
  mercurioLunaOrbit1.rotation.z += velocidadLunas;

  venusLunaOrbit1.rotation.z += velocidadLunas;
  venusLunaOrbit2.rotation.z += velocidadLunas;

  tierraLunaOrbit1.rotation.z += velocidadLunas;

  marteLunaOrbit1.rotation.z += velocidadLunas;
  marteLunaOrbit2.rotation.z += velocidadLunas;

  jupLunaOrbit1.rotation.z += velocidadLunas;
  jupLunaOrbit2.rotation.z += velocidadLunas;
  jupLunaOrbit3.rotation.z += velocidadLunas;
  jupLunaOrbit4.rotation.z += velocidadLunas;

  satLunaOrbit1.rotation.z += velocidadLunas;
  satLunaOrbit2.rotation.z += velocidadLunas;
  satLunaOrbit3.rotation.z += velocidadLunas;

  uraLunaOrbit1.rotation.z += velocidadLunas;
  uraLunaOrbit2.rotation.z += velocidadLunas;

  nepLunaOrbit1.rotation.z += velocidadLunas;

  renderer.render(scene, camera);
}
animate();

