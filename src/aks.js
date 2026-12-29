// Mashina kuzovida ko'cha va binolar aksi: atrof kubga har kadrda bittadan tomon chiziladi
import * as T from 'three';
import { scene, sky, M } from './world.js';
let rt, cam, tex = null, f = -1, X = 1e9, Z = 1e9, kut = 0, R, pm; const g = [];
export const bor = () => !!tex; export const ulash = (r, p) => { R = r; pm = p; }; export const eskir = () => { X = 1e9; f = -1; };
export function ochir() { if (tex) { tex.dispose(); tex = null; } eskir(); }
/** true - akslar yangilandi */
export function qadam(dt, x, z, y = 1.1) { kut -= dt; if (f < 0) { if (kut > 0 || Math.hypot(x - X, z - Z) < 18) return; X = x; Z = z; f = 0; if (!rt) { rt = new T.WebGLCubeRenderTarget(128, { type: T.HalfFloatType, generateMipmaps: false }); cam = new T.CubeCamera(.4, 240, rt); cam.coordinateSystem = R.coordinateSystem; cam.updateCoordinateSystem(); } cam.position.set(X, y, Z); cam.updateMatrixWorld(true); }
  if (f < 6) { g.length = 0; for (const o of scene.children) if (o.visible && (o.userData.actor || o.isPoints)) { o.visible = false; g.push(o); } const su = R.shadowMap.autoUpdate, nu = R.shadowMap.needsUpdate, sp = sky.position.clone(), old = R.getRenderTarget(); R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = false; sky.position.set(X, 0, Z); sky.scale.setScalar(.2); sky.updateMatrixWorld(true); R.setRenderTarget(rt, f); R.clear(); R.render(scene, cam.children[f]); R.setRenderTarget(old); sky.scale.setScalar(1); sky.position.copy(sp); sky.updateMatrixWorld(true); R.shadowMap.autoUpdate = su; R.shadowMap.needsUpdate = nu; for (const o of g) o.visible = true; f++; return; }
  const e = pm.fromCubemap(rt.texture); tex?.dispose(); tex = e; for (const m of M.cars) m.envMap = e.texture; f = -1; kut = 1.4; }
