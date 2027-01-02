// Mikey in 3D: gold head, brass collar, charcoal stick body and arms. He is the
// Mikey of Mikey's Lounge (docs/yilbasi/mikey3d.js) without the shoes: here his
// stick runs out of the bottom of the picture, so he always rises from an edge.
// The face is laid onto the sphere, so it holds up when he turns to the cursor.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { MikeyMood } from '../components/Mikey';

/** What the owner can change at any time; read once per frame. */
export interface MikeyPose {
    mood: MikeyMood;
    /** A line is being said: the free arm gestures and the head nods. */
    talking: boolean;
    /** How far the mouth is open, 0 (closed) to 1, and how wide it is pulled. */
    mouth: { open: number; wide: number };
    /** Screen angle to point at in degrees (0 = right, 90 = down), or null. */
    aim: number | null;
    /** Where the speech box is: 1 on his right of the screen, -1 on the left. */
    side: 1 | -1;
}

type Mesh = THREE.Mesh<THREE.BufferGeometry, THREE.Material>;

const { clamp, degToRad, lerp } = THREE.MathUtils;

const HEAD_R = .4;
const HEAD_Y = 1.1;
const SHOULDER_Y = .55;
// The slice of the model the picture shows, bottom to top. MikeyHints aims from
// the shoulders' place in it (SHOULDER_AT there).
const FRAME = { bottom: -.25, top: 1.62 };

/** The grille: rows of dots, fewer towards the poles so they stay evenly spread. */
function grille(base: (g: CanvasRenderingContext2D, w: number, h: number) => void, dot: string) {
    const c = document.createElement('canvas');
    c.width = 2048;
    c.height = 1024;
    const g = c.getContext('2d')!;
    base(g, c.width, c.height);
    g.fillStyle = dot;
    const rows = 34;
    for (let i = 1; i < rows; i++) {
        const y = i / rows * c.height;
        const ring = Math.sin(i / rows * Math.PI);
        const n = Math.max(4, Math.round(rows * 2 * ring));
        for (let k = 0; k < n; k++) {
            g.beginPath();
            g.ellipse((k + (i % 2) / 2) / n * c.width, y, Math.min(40, 7.5 / ring), 7.5, 0, 0, Math.PI * 2);
            g.fill();
        }
    }
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 8;
    return t;
}

/** The point of the head's surface in front of (x, y), raised by `lift`. */
function onHead(x: number, y: number, lift: number) {
    const z = Math.sqrt(Math.max(.0001, HEAD_R ** 2 - x * x - y * y));
    return new THREE.Vector3(x, y, z).setLength(HEAD_R + lift);
}

/** A round-ended pen stroke on the head through the given points. */
function stroke(points: [number, number][], radius: number, material: THREE.Material): Mesh {
    const at = points.map(([x, y]) => onHead(x, y, .002));
    const line = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(at), 28, radius, 10), material);
    const cap = new THREE.SphereGeometry(radius, 12, 8);
    for (const end of [at[0], at[at.length - 1]]) {
        const o = new THREE.Mesh(cap, material);
        o.position.copy(end);
        line.add(o);
    }
    return line;
}

/** Points of a shallow curve: `bend` above 0 is a smile, below 0 a frown. */
const curve = (cx: number, cy: number, half: number, bend: number) =>
    [-1, -.6, -.2, .2, .6, 1].map((u): [number, number] => [cx + u * half, cy + bend * (u * u - .5)]);

// A disc that can be reshaped and laid onto the head again every frame.
const RINGS = 5, SEGMENTS = 36;
function disc(material: THREE.Material): Mesh {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((RINGS * SEGMENTS + 1) * 3), 3));
    const index: number[] = [];
    for (let s = 0; s < SEGMENTS; s++) {
        const next = (s + 1) % SEGMENTS;
        index.push(0, 1 + s, 1 + next);
        for (let r = 1; r < RINGS; r++) {
            const a = 1 + (r - 1) * SEGMENTS, b = a + SEGMENTS;
            index.push(a + s, b + s, b + next, a + s, b + next, a + next);
        }
    }
    g.setIndex(index);
    const o = new THREE.Mesh(g, material);
    o.frustumCulled = false;
    return o;
}
/** `top` flattens the upper half: 1 is an ellipse, .3 a laughing mouth. */
function layDisc(o: Mesh, cx: number, cy: number, rx: number, ry: number, lift: number, top = 1) {
    const p = o.geometry.getAttribute('position') as THREE.BufferAttribute;
    const put = (i: number, x: number, y: number) => { const v = onHead(x, y, lift); p.setXYZ(i, v.x, v.y, v.z); };
    put(0, cx, cy);
    for (let r = 1; r <= RINGS; r++) {
        for (let s = 0; s < SEGMENTS; s++) {
            const a = s / SEGMENTS * Math.PI * 2, u = Math.cos(a) * r / RINGS, v = Math.sin(a) * r / RINGS;
            put(1 + (r - 1) * SEGMENTS + s, cx + u * rx, cy + (v > 0 ? v * top : v) * ry);
        }
    }
    p.needsUpdate = true;
}

const FORWARD = new THREE.Vector3(0, 0, 1);
/** Puts a face part on the head, facing outwards. */
function place(o: THREE.Object3D, x: number, y: number, lift: number) {
    o.position.copy(onHead(x, y, lift));
    o.quaternion.setFromUnitVectors(FORWARD, o.position.clone().normalize());
}

const EYE_X = .135, EYE_Y = .035, MOUTH_Y = -.095;

function buildMikey() {
    const mat = (color: number, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: .6, ...o });
    const flat = (color: number, o: THREE.MeshBasicMaterialParameters = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...o });
    const gold = grille((g, w, h) => {
        const gr = g.createLinearGradient(0, 0, 0, h);
        gr.addColorStop(.1, '#FFD066');
        gr.addColorStop(.55, '#F0B23C');
        gr.addColorStop(1, '#C27F1E');
        g.fillStyle = gr;
        g.fillRect(0, 0, w, h);
    }, 'rgba(150,92,12,.42)');
    gold.colorSpace = THREE.SRGBColorSpace;
    const dents = grille((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); }, '#000');
    const skull = mat(0xffffff, { map: gold, bumpMap: dents, bumpScale: .8, roughness: .42, metalness: .15 });
    const body = mat(0x45434F, { roughness: .42, metalness: .25 });
    const brass = mat(0xD39B34, { metalness: .8, roughness: .28 });
    const line = mat(0x67646F);
    const box = mat(0x24222A);
    const ink = flat(0x2A2018);
    const white = flat(0xffffff);
    const blush = flat(0xF0826F, { transparent: true, opacity: .5, depthWrite: false });
    const throat = flat(0x5A1F1C);
    const tongueMat = flat(0xF27C86);

    const root = new THREE.Group();
    const add = <T extends THREE.Object3D>(o: T, x: number, y: number, z: number, parent: THREE.Object3D) => {
        o.position.set(x, y, z);
        parent.add(o);
        return o;
    };
    const solid = (g: THREE.BufferGeometry, m: THREE.Material) => {
        const o = new THREE.Mesh(g, m);
        o.castShadow = o.receiveShadow = true;
        return o;
    };

    const torso = new THREE.Group();
    root.add(torso);
    // Long enough to leave the picture at the bottom whatever he does.
    add(solid(new THREE.CylinderGeometry(.13, .1, 1.7, 36), body), 0, -.17, 0, torso);
    const rib = new THREE.CapsuleGeometry(.006, 1.4, 4, 8);
    for (const x of [-.055, 0, .055]) add(new THREE.Mesh(rib, line), x, -.24, Math.sqrt(.121 ** 2 - x * x), torso).rotation.x = .017;
    add(solid(new THREE.CapsuleGeometry(.036, .05, 6, 16), box), 0, .36, .1, torso);
    add(solid(new THREE.CapsuleGeometry(.018, .012, 6, 12), brass), 0, .377, .13, torso);
    add(solid(new THREE.CylinderGeometry(.165, .145, .075, 40), brass), 0, .69, 0, torso);
    const lip = new THREE.TorusGeometry(.158, .014, 12, 40);
    add(solid(lip, brass), 0, .725, 0, torso).rotation.x = Math.PI / 2;
    add(solid(lip, brass), 0, .652, 0, torso).rotation.x = Math.PI / 2;

    const head = add(new THREE.Group(), 0, HEAD_Y, 0, torso);
    head.add(solid(new THREE.SphereGeometry(HEAD_R, 72, 48), skull));

    const ball = new THREE.SphereGeometry(1, 28, 20);
    const eyes = [-1, 1].map(s => {
        const g = new THREE.Group();
        head.add(g);
        add(new THREE.Mesh(ball, ink), 0, 0, 0, g).scale.set(.049, .062, .016);
        add(new THREE.Mesh(ball, white), .016, .024, .014, g).scale.set(.0155, .0175, .005);
        add(new THREE.Mesh(ball, white), -.016, -.024, .013, g).scale.set(.007, .008, .004);
        return { s, g };
    });
    // Alarmed eyes are wide: white around a smaller pupil.
    const wide = [-1, 1].map(s => {
        const w = new THREE.Mesh(ball, white);
        w.scale.set(.084, .098, .01);
        place(w, s * EYE_X, EYE_Y, 0);
        head.add(w);
        return w;
    });
    const closed = [-1, 1].map(s => stroke(curve(s * EYE_X, EYE_Y, .048, -.04), .0105, ink));
    const sadBrows = [-1, 1].map(s => stroke([[s * .085, .155], [s * .135, .145], [s * .185, .115]], .0105, ink));
    const highBrows = [-1, 1].map(s => stroke(curve(s * (EYE_X + .01), .182, .05, -.025), .0105, ink));
    const smile = stroke(curve(0, MOUTH_Y - .012, .068, .05), .0105, ink);
    const frown = stroke(curve(0, MOUTH_Y - .03, .06, -.045), .0105, ink);
    const mouth = disc(throat), tongue = disc(tongueMat);
    head.add(...closed, ...sadBrows, ...highBrows, smile, frown, mouth, tongue);
    for (const s of [-1, 1]) {
        const cheek = disc(blush);
        layDisc(cheek, s * .225, -.062, .046, .032, .003);
        head.add(cheek);
    }

    const upper = new THREE.CapsuleGeometry(.036, .23, 8, 18);
    const fore = new THREE.CapsuleGeometry(.033, .2, 8, 18);
    const palm = new THREE.SphereGeometry(.058, 24, 18);
    const fingerGeo = new THREE.CapsuleGeometry(.02, .075, 6, 14);
    const arms = [-1, 1].map(s => {
        const sh = add(new THREE.Group(), s * .125, SHOULDER_Y, .01, torso);
        add(solid(upper, body), 0, -.115, 0, sh);
        const el = add(new THREE.Group(), 0, -.23, 0, sh);
        add(solid(fore, body), 0, -.1, 0, el);
        add(solid(palm, body), 0, -.225, 0, el);
        const finger = add(solid(fingerGeo, body), 0, -.29, .012, el);
        return { s, sh, el, finger, x: 0, z: .25, e: .2, f: 0 };
    });

    return { root, torso, head, eyes, wide, closed, sadBrows, highBrows, smile, frown, mouth, tongue, arms };
}

/**
 * Draws Mikey on `canvas` until the returned function is called. Throws if the
 * browser cannot give a WebGL context.
 */
export function mountMikey(canvas: HTMLCanvasElement, pose: () => MikeyPose): () => void {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    // Something for the brass to reflect.
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, .04);
    room.dispose();
    pmrem.dispose();
    scene.environment = env.texture;
    scene.environmentIntensity = .55;
    // Warm sun from the front, the map's sea light from behind on both sides.
    const sun = new THREE.DirectionalLight(0xFFF1D6, 2.3);
    sun.position.set(1.6, 3, 3.2);
    sun.target.position.set(0, .7, 0);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.radius = 5;
    sun.shadow.bias = -.002;
    sun.shadow.normalBias = .01;
    Object.assign(sun.shadow.camera, { left: -1.1, right: 1.1, top: 1.1, bottom: -1.1, near: .5, far: 8 });
    scene.add(sun, sun.target);
    for (const [x, power] of [[-2.4, 4], [2.6, 2.2]]) {
        const rim = new THREE.DirectionalLight(0x7FD0E6, power);
        rim.position.set(x, 1.4, -2.2);
        scene.add(rim);
    }

    const camera = new THREE.PerspectiveCamera(22, 1, .1, 20);
    const middle = (FRAME.top + FRAME.bottom) / 2;
    camera.position.set(0, middle, (FRAME.top - FRAME.bottom) / 2 / Math.tan(degToRad(11)));

    const m = buildMikey();
    scene.add(m.root);

    const still = matchMedia('(prefers-reduced-motion: reduce)');
    // Where the cursor (or the last touch) is; null until the player moves it.
    let cursor: { x: number; y: number } | null = null;
    const onPointer = (e: PointerEvent) => { cursor = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });

    const headAt = new THREE.Vector3();
    let yaw = 0, pitch = 0, open = 0, wideness = 1;
    let blinkAt = 2, blinkEnd = 0;
    let last = performance.now();
    let t = 0;
    let frame = 0;

    const draw = (now: number) => {
        const dt = Math.min(.05, Math.max(0, (now - last) / 1000));
        last = now;
        t += dt;
        const { mood, talking, mouth, aim, side } = pose();
        const motion = still.matches ? 0 : 1;
        const ease = 1 - Math.exp(-dt * 9);

        const w = canvas.clientWidth, h = canvas.clientHeight, ratio = renderer.getPixelRatio();
        if (w && h && (canvas.width !== Math.floor(w * ratio) || canvas.height !== Math.floor(h * ratio))) {
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
        }

        // Head: turn towards the cursor, seen from the head's place on screen.
        // Until there is one he looks past the speech box into the map.
        let wantYaw = .3 * side, wantPitch = 0;
        if (cursor && w && h) {
            const r = canvas.getBoundingClientRect();
            headAt.set(0, HEAD_Y, 0).project(camera);
            const dx = cursor.x - (r.left + (headAt.x + 1) / 2 * r.width);
            const dy = cursor.y - (r.top + (1 - headAt.y) / 2 * r.height);
            // The cursor floats this many pixels in front of the screen.
            const depth = Math.max(260, r.height * .9);
            wantYaw = clamp(Math.atan2(dx, depth), -.75, .75);
            wantPitch = clamp(Math.atan2(dy, Math.hypot(dx, depth)), -.4, .4);
        }
        // The eyes get there first, the head follows.
        const glanceX = clamp((wantYaw - yaw) * .06 + wantYaw * .022, -.03, .03);
        const glanceY = clamp((wantPitch - pitch) * -.06 - wantPitch * .03, -.02, .02);
        yaw = lerp(yaw, wantYaw, ease);
        pitch = lerp(pitch, wantPitch + (mood === 'sad' ? .14 : 0), ease);
        m.head.rotation.set(
            pitch + (talking ? Math.sin(t * 7) * .03 * motion : 0),
            yaw,
            -.05 * side + Math.sin(t * .9) * .025 * motion,
        );

        // Body: lean towards the speech box, breathe and sway.
        m.torso.rotation.set(0, yaw * .2, -.045 * side + Math.sin(t * .7) * .015 * motion);
        m.torso.position.y = Math.sin(t * 1.7) * .006 * motion
            + (mood === 'alarmed' ? Math.abs(Math.sin(t * 6)) * .02 * motion : 0)
            - (mood === 'sad' ? .03 : 0);

        // Arms: x swings forward, z out to the side, e bends the elbow, f is the
        // pointing finger.
        const gest = talking ? Math.max(0, Math.sin(t * 2.6)) * motion : 0;
        const pointing = mood === 'point' && aim !== null ? (Math.abs(aim) > 90 ? -1 : 1) : 0;
        for (const a of m.arms) {
            let x = .05, z = .28, e = .35, f = 0;
            if (mood === 'alarmed') {
                x = .3; z = 1.95 + Math.sin(t * 9 + a.s) * .1 * motion; e = .5;
            } else if (mood === 'happy') {
                z = 2.1 + Math.sin(t * 8) * .2 * a.s * motion; e = .2;
            } else if (mood === 'sad') {
                z = .12; x = .12; e = .15;
            } else if (a.s === pointing) {
                const d = degToRad(aim!);
                // Past 2 the hand would disappear behind the head.
                z = clamp(Math.atan2(a.s * Math.cos(d), Math.sin(d)), .5, 2);
                x = .3; e = .12; f = 1;
            } else if (a.s === (pointing ? -pointing : side)) {
                x = .05 + gest * .7; z = .28 + gest * .4; e = .35 + gest * .9;
            }
            a.x = lerp(a.x, x, ease);
            a.z = lerp(a.z, z, ease);
            a.e = lerp(a.e, e, ease);
            a.f = lerp(a.f, f, ease);
            a.sh.rotation.set(-a.x, 0, a.s * a.z);
            a.el.rotation.set(-a.e, 0, 0);
            a.finger.visible = a.f > .05;
            a.finger.position.y = -.225 - .065 * a.f;
        }

        // Face.
        if (t > blinkAt) { blinkAt = t + 2 + Math.random() * 4; blinkEnd = t + .12; }
        const shut = mood === 'happy' || t < blinkEnd;
        const alarmed = mood === 'alarmed', sad = mood === 'sad';
        for (const { s, g } of m.eyes) {
            g.visible = !shut;
            place(g, s * EYE_X + glanceX, EYE_Y + glanceY, alarmed ? .008 : 0);
            g.scale.setScalar(alarmed ? .72 : 1);
        }
        for (const o of m.closed) o.visible = shut;
        for (const o of m.wide) o.visible = alarmed && !shut;
        for (const o of m.sadBrows) o.visible = sad;
        for (const o of m.highBrows) o.visible = alarmed;
        // Eased, so the lips move between letters instead of snapping.
        const lips = 1 - Math.exp(-dt * 26);
        open = lerp(open, mouth.open, lips);
        wideness = lerp(wideness, mouth.wide, lips);
        const isOpen = open > .1;
        m.mouth.visible = m.tongue.visible = isOpen;
        m.smile.visible = !isOpen && !sad;
        m.frown.visible = !isOpen && sad;
        if (isOpen) {
            const rx = .04 + .036 * wideness, ry = .02 + .075 * open;
            // Rounder when pursed, a flat upper lip when wide.
            const top = lerp(.9, .3, wideness), y = MOUTH_Y - .01;
            layDisc(m.mouth, 0, y, rx, ry, .003, top);
            layDisc(m.tongue, 0, y - ry * .64, rx * .56, ry * .32, .005);
        }

        renderer.render(scene, camera);
        frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('pointermove', onPointer);
        window.removeEventListener('pointerdown', onPointer);
        scene.traverse(o => {
            if (!(o instanceof THREE.Mesh)) return;
            o.geometry.dispose();
            const material = o.material as THREE.MeshStandardMaterial;
            material.map?.dispose();
            material.bumpMap?.dispose();
            material.dispose();
        });
        sun.dispose();
        env.dispose();
        renderer.dispose();
    };
}
