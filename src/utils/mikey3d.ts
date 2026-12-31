// Mikey in 3D: gold head, brass collar, charcoal stick body and arms. The model
// is the one from Mikey's Lounge (docs/yilbasi/mikey3d.js) without its shoes,
// standing pose only, with the tutorial's moods, a talking mouth and a head that
// turns towards the cursor.
import * as THREE from 'three';
import type { MikeyMood } from '../components/Mikey';

/** What the owner can change at any time; read once per frame. */
export interface MikeyPose {
    mood: MikeyMood;
    /** A line is being said: the free arm gestures and the head nods. */
    talking: boolean;
    /** How far the mouth is open, 0 (closed smile) to 1. */
    mouth: number;
    /** Screen angle to point at in degrees (0 = right, 90 = down), or null. */
    aim: number | null;
}

const { clamp, degToRad, lerp } = THREE.MathUtils;

// Head centre in model units; the camera frames the whole figure around it.
const HEAD_Y = 1.1;

function headTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const g = c.getContext('2d')!;
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, '#F0C255');
    gr.addColorStop(1, '#D79B2C');
    g.fillStyle = gr;
    g.fillRect(0, 0, 512, 256);
    g.fillStyle = 'rgba(160,106,18,.5)';
    for (let y = 14; y < 256; y += 14) {
        for (let x = (y / 14 % 2) * 8; x < 512; x += 16) {
            g.beginPath();
            g.arc(x, y, 2.6, 0, 7);
            g.fill();
        }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
}

function buildMikey() {
    const mat = (color: number, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: .6, ...o });
    const basic = (color: number, o: THREE.MeshBasicMaterialParameters = {}) => new THREE.MeshBasicMaterial({ color, ...o });
    const skull = mat(0xffffff, { map: headTexture(), roughness: .4, metalness: .25 });
    const body = mat(0x403E4A, { roughness: .5, metalness: .3 });
    const brass = mat(0xB8862F, { metalness: .65, roughness: .35 });
    const key = mat(0xE0AE4E, { metalness: .6, roughness: .35 });
    const line = mat(0x5A5866);
    const box = mat(0x2A2830);
    const face = basic(0x2A2622);
    const white = basic(0xffffff);
    const blush = basic(0xF2958A, { transparent: true, opacity: .6 });
    const mouthMat = basic(0x3A1A1A);
    const tongue = basic(0xF0718A);

    const root = new THREE.Group();
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D) => {
        const o = new THREE.Mesh(g, m);
        o.position.set(x, y, z);
        parent.add(o);
        return o;
    };

    const torso = new THREE.Group();
    torso.position.y = .1;
    root.add(torso);
    mesh(new THREE.CylinderGeometry(.125, .11, .56, 16), body, 0, .28, 0, torso);
    const strip = new THREE.BoxGeometry(.012, .46, .012);
    for (const x of [-.05, 0, .05]) mesh(strip, line, x, .28, Math.sqrt(.12 * .12 - x * x), torso);
    mesh(new THREE.BoxGeometry(.1, .12, .03), box, 0, .3, .12, torso);
    mesh(new THREE.BoxGeometry(.05, .035, .01), key, 0, .33, .138, torso);
    mesh(new THREE.CylinderGeometry(.15, .15, .08, 20), brass, 0, .6, 0, torso);

    const head = new THREE.Group();
    head.position.y = HEAD_Y - torso.position.y;
    torso.add(head);
    mesh(new THREE.SphereGeometry(.4, 48, 32), skull, 0, 0, 0, head);

    const eyeGeo = new THREE.SphereGeometry(.05, 16, 12);
    const glintGeo = new THREE.SphereGeometry(.014, 8, 6);
    const eyes = [-1, 1].map(s => {
        const g = new THREE.Group();
        g.position.set(s * .13, .02, .372);
        head.add(g);
        const ball = mesh(eyeGeo, face, 0, 0, 0, g);
        ball.scale.z = .5;
        mesh(glintGeo, white, .014, .016, .02, g);
        return g;
    });
    // Alarmed eyes are wide: a white ring behind each pupil.
    const wideGeo = new THREE.SphereGeometry(.082, 16, 12);
    const wide = [-1, 1].map(s => {
        const w = mesh(wideGeo, white, s * .13, .02, .358, head);
        w.scale.z = .42;
        return w;
    });
    const arcGeo = new THREE.TorusGeometry(.045, .011, 8, 16, Math.PI);
    const closed = [-1, 1].map(s => mesh(arcGeo, face, s * .13, 0, .377, head));
    const browGeo = new THREE.CapsuleGeometry(.011, .08, 4, 8);
    const brows = [-1, 1].map(s => {
        const b = mesh(browGeo, face, s * .13, .13, .365, head);
        b.userData.s = s;
        return b;
    });
    const smile = mesh(new THREE.TorusGeometry(.07, .012, 8, 18, Math.PI), face, 0, -.085, .382, head);
    const open = new THREE.Group();
    open.position.set(0, -.12, .376);
    head.add(open);
    mesh(new THREE.SphereGeometry(.07, 16, 12), mouthMat, 0, 0, 0, open).scale.set(1, .75, .35);
    mesh(new THREE.SphereGeometry(.04, 10, 8), tongue, 0, -.03, .012, open).scale.set(1, .6, .4);
    const blushGeo = new THREE.CircleGeometry(.06, 16);
    for (const s of [-1, 1]) mesh(blushGeo, blush, s * .25, -.08, .31, head).rotation.y = s * .69;

    const upper = new THREE.CylinderGeometry(.035, .035, .22, 10);
    const fore = new THREE.CylinderGeometry(.032, .032, .2, 10);
    const hand = new THREE.SphereGeometry(.055, 14, 10);
    const arms = [-1, 1].map(s => {
        const sh = new THREE.Group();
        sh.position.set(s * .14, .46, 0);
        torso.add(sh);
        mesh(upper, body, 0, -.11, 0, sh);
        const el = new THREE.Group();
        el.position.y = -.22;
        sh.add(el);
        mesh(fore, body, 0, -.1, 0, el);
        mesh(hand, body, 0, -.21, 0, el);
        return { s, sh, el, x: 0, z: .25, e: .2 };
    });

    return { root, torso, head, eyes, wide, closed, brows, smile, open, arms };
}

/**
 * Draws Mikey on `canvas` until the returned function is called. Throws if the
 * browser cannot give a WebGL context.
 */
export function mountMikey(canvas: HTMLCanvasElement, pose: () => MikeyPose): () => void {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xfff6e0, 0x4a5a40, 2.2));
    const sun = new THREE.DirectionalLight(0xffffff, 1.8);
    sun.position.set(2, 3, 4);
    scene.add(sun);
    const camera = new THREE.PerspectiveCamera(24, 1, .1, 20);
    // Frames him from the foot of the stick (y .06) to above his head (y 1.66).
    camera.position.set(0, 1.1, 3.76);
    camera.lookAt(0, .86, 0);

    const m = buildMikey();
    scene.add(m.root);

    const still = matchMedia('(prefers-reduced-motion: reduce)');
    // Where the cursor (or the last touch) is; null until the player moves it.
    let cursor: { x: number; y: number } | null = null;
    const onPointer = (e: PointerEvent) => { cursor = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });

    const headAt = new THREE.Vector3();
    let yaw = 0, pitch = 0, lips = 0;
    let blinkAt = 2, blinkEnd = 0;
    let last = performance.now();
    let t = 0;
    let frame = 0;

    const draw = (now: number) => {
        const dt = Math.min(.05, Math.max(0, (now - last) / 1000));
        last = now;
        t += dt;
        const { mood, talking, mouth, aim } = pose();
        const motion = still.matches ? 0 : 1;
        const ease = 1 - Math.exp(-dt * 9);

        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (w && h && (canvas.width !== Math.floor(w * renderer.getPixelRatio()) || canvas.height !== Math.floor(h * renderer.getPixelRatio()))) {
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
        }

        // Head: turn towards the cursor, seen from the head's place on screen.
        let wantYaw = 0, wantPitch = 0;
        if (cursor && w && h) {
            const r = canvas.getBoundingClientRect();
            headAt.set(0, HEAD_Y, 0).project(camera);
            const dx = cursor.x - (r.left + (headAt.x + 1) / 2 * r.width);
            const dy = cursor.y - (r.top + (1 - headAt.y) / 2 * r.height);
            // The cursor floats this many pixels in front of the screen.
            const depth = Math.max(220, r.height);
            wantYaw = clamp(Math.atan2(dx, depth), -.85, .85);
            wantPitch = clamp(Math.atan2(dy, Math.hypot(dx, depth)), -.45, .45);
        }
        const droop = mood === 'sad' ? .16 : 0;
        yaw = lerp(yaw, wantYaw, ease);
        pitch = lerp(pitch, wantPitch + droop, ease);
        m.head.rotation.set(pitch + (talking ? Math.sin(t * 7) * .035 * motion : 0), yaw, Math.sin(t * .9) * .025 * motion);

        // Body: breathe and sway.
        m.torso.rotation.set(0, yaw * .18, Math.sin(t * .7) * .025 * motion);
        m.torso.scale.y = 1 + Math.sin(t * 1.7) * .012 * motion;
        m.root.position.y = mood === 'alarmed' ? Math.abs(Math.sin(t * 6)) * .025 * motion : 0;

        // Arms: x swings forward, z out to the side, e bends the elbow.
        const gest = talking ? Math.max(0, Math.sin(t * 2.6)) * motion : 0;
        const pointing = mood === 'point' && aim !== null ? (Math.abs(aim) > 90 ? -1 : 1) : 0;
        for (const a of m.arms) {
            let x = 0, z = .25, e = .2;
            if (mood === 'alarmed') {
                x = .25; z = 2.05 + Math.sin(t * 9 + a.s) * .12 * motion; e = .5;
            } else if (mood === 'happy') {
                z = 2.3 + Math.sin(t * 8) * .25 * a.s * motion; e = .2;
            } else if (mood === 'sad') {
                z = .1; x = .15; e = .1;
            } else if (a.s === pointing) {
                const d = degToRad(aim!);
                // Past 2.2 the hand would disappear into the head.
                z = clamp(Math.atan2(a.s * Math.cos(d), Math.sin(d)), .5, 2.2);
                x = .35; e = 0;
            } else if (a.s === (pointing ? -pointing : 1)) {
                x = gest * .9; z = .3 + gest * .6; e = .2 + gest * .8;
            }
            a.x = lerp(a.x, x, ease);
            a.z = lerp(a.z, z, ease);
            a.e = lerp(a.e, e, ease);
            a.sh.rotation.set(-a.x, 0, a.s * a.z);
            a.el.rotation.set(-a.e, 0, 0);
        }

        // Face.
        if (t > blinkAt) { blinkAt = t + 2 + Math.random() * 4; blinkEnd = t + .12; }
        const happy = mood === 'happy';
        const shut = happy || t < blinkEnd;
        for (const eye of m.eyes) eye.visible = !shut;
        for (const arc of m.closed) arc.visible = shut;
        for (const ring of m.wide) ring.visible = mood === 'alarmed' && !shut;
        for (const brow of m.brows) {
            const s = brow.userData.s as number;
            brow.visible = mood === 'sad' || mood === 'alarmed';
            brow.position.y = mood === 'alarmed' ? .15 : .12;
            brow.rotation.z = Math.PI / 2 + (mood === 'sad' ? -s * .35 : s * .12);
        }
        // Eased, so the lips move between letters instead of snapping.
        lips = lerp(lips, mouth, 1 - Math.exp(-dt * 30));
        m.open.visible = lips > .08;
        m.open.scale.set(1 - lips * .12, .25 + lips * .95, 1);
        m.smile.visible = !m.open.visible;
        // A sad closed mouth is the smile turned upside down.
        m.smile.rotation.z = mood === 'sad' ? 0 : Math.PI;
        m.smile.position.y = mood === 'sad' ? -.15 : -.085;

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
            material.dispose();
        });
        renderer.dispose();
    };
}
