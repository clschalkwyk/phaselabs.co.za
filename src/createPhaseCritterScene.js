import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function createPhaseCritterScene(host, onLost) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  const canvas = renderer.domElement;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, .1, 20);
  camera.position.set(0, .47, 5.7);
  camera.lookAt(0, .1, 0);
  const bot = new THREE.Group();
  scene.add(bot, new THREE.HemisphereLight(0xd8f9ff, 0x57439b, 2.3));
  const key = new THREE.DirectionalLight(0x9dffff, 2.7);
  key.position.set(-2, 3, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9d73ff, 2.8);
  rim.position.set(2, 1, -3);
  scene.add(rim);

  const shell = new THREE.MeshStandardMaterial({ color: 0x224451, roughness: .34, metalness: .32 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x091724, roughness: .27, metalness: .2 });
  const glow = new THREE.MeshBasicMaterial({ color: 0x8affff });
  const purple = new THREE.MeshBasicMaterial({ color: 0xbb9dff });
  const orbit = new THREE.MeshBasicMaterial({ color: 0x26dce8, transparent: true, opacity: .48 });
  function add(parent, geometry, material, x, y, z) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  add(bot, new RoundedBoxGeometry(1.40, 1.09, .75, 3, .19), shell, 0, .04, 0);
  add(bot, new RoundedBoxGeometry(1.21, .82, .1, 3, .14), glass, 0, .065, .383);
  const eyes = [-.24, .24].map(x => add(bot, new THREE.CapsuleGeometry(.045, .105, 4, 8), glow, x, .16, .446));
  const smile = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-.11, -.103, .446), new THREE.Vector3(0, -.24, .446), new THREE.Vector3(.11, -.103, .446));
  add(bot, new THREE.TubeGeometry(smile, 12, .018, 6, false), glow, 0, 0, 0);
  for (const side of [-1, 1]) {
    const stalk = add(bot, new THREE.CylinderGeometry(.023, .03, .36, 8), shell, side * .43, .67, 0);
    stalk.rotation.z = -side * .36;
    add(bot, new THREE.SphereGeometry(.064, 12, 8), side < 0 ? glow : purple, side * .495, .841, 0);
  }
  const ring = add(scene, new THREE.TorusGeometry(.93, .012, 6, 56), orbit, 0, -.76, 0);
  ring.rotation.x = Math.PI / 2;
  const ring2 = add(scene, new THREE.TorusGeometry(.63, .010, 6, 44), purple, 0, -.78, 0);
  ring2.rotation.x = Math.PI / 2;

  let frame = 0;
  let start = 0;
  let until = 0;
  let direction = [0, 0];
  let origin = [0, 0];
  let current = [0, 0];
  function resize() {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  function draw(now) {
    frame = 0;
    const t = Math.min(1, (now - start) / 205);
    const eased = 1 - (1 - t) ** 3;
    current = origin.map((value, i) => THREE.MathUtils.lerp(value, direction[i], eased));
    bot.rotation.y = -.28 + current[0] * .46;
    bot.rotation.x = .02 + current[1] * .29;
    const wink = until > now ? Math.sin(Math.PI * (until - now) / 350) : 0;
    eyes[1].scale.y = 1 - Math.max(0, wink) * .86;
    bot.position.y = .06 * Math.max(0, wink);
    renderer.render(scene, camera);
    if (t < 1 || until > now) frame = requestAnimationFrame(draw);
  }
  function look(x, y, tap = false) {
    origin = current;
    direction = [THREE.MathUtils.clamp(x, -1, 1), THREE.MathUtils.clamp(y, -1, 1)];
    start = performance.now();
    if (tap) until = start + 350;
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function lost(event) { event.preventDefault(); onLost(); }
  const observer = new ResizeObserver(resize);
  canvas.addEventListener('webglcontextlost', lost);
  host.append(canvas);
  bot.rotation.y = -.28;
  observer.observe(host);
  resize();
  return {
    look,
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.remove();
      scene.traverse(object => object.geometry?.dispose());
      for (const material of [shell, glass, glow, purple, orbit]) material.dispose();
      renderer.dispose();
    },
  };
}
