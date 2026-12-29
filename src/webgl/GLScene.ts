import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform, Triangle } from "ogl";
import type { OGLRenderingContext } from "ogl";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { scrollVelocity, scrollY } from "../lib/scroll";
import { bgFragment, bgVertex, planeFragment, planeVertex } from "./shaders";

type Item = {
  el: HTMLElement;
  mesh: Mesh;
  program: Program;
  state: { loaded: boolean; revealed: boolean };
  cleanup: () => void;
};

const MAX_VELOCITY = 60;

/**
 * One fixed, full-screen canvas behind the page: the liquid background, plus
 * a plane for every <GLImage> laid exactly over its DOM box each frame.
 */
class GLScene {
  private renderer: Renderer;
  private gl: OGLRenderingContext;
  private camera: Camera;
  private scene = new Transform();
  private geometry: Plane;
  private bg: Mesh;
  private bgProgram: Program;
  private items = new Set<Item>();
  private textures = new Map<string, Promise<{ texture: Texture; w: number; h: number }>>();
  private mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  private velocity = 0;
  private width = 0;
  private height = 0;
  private dead = false;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new Renderer({ canvas, dpr: Math.min(window.devicePixelRatio, 1.25), antialias: true });
    this.gl = this.renderer.gl;
    if (!this.gl) throw new Error("WebGL unavailable");
    this.gl.clearColor(0.016, 0.039, 0.102, 1);

    this.camera = new Camera(this.gl, { near: 0.1, far: 100 });
    this.camera.position.z = 10;

    this.bgProgram = new Program(this.gl, {
      vertex: bgVertex,
      fragment: bgFragment,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uVelocity: { value: 0 },
        uRes: { value: [1, 1] },
        uMouse: { value: [0.5, 0.5] },
      },
    });
    this.bg = new Mesh(this.gl, { geometry: new Triangle(this.gl), program: this.bgProgram });
    this.bg.frustumCulled = false;
    this.bg.renderOrder = -1;
    this.bg.setParent(this.scene);

    this.geometry = new Plane(this.gl, { widthSegments: 24, heightSegments: 24 });

    this.resize();
    window.addEventListener("resize", this.resize);
    window.addEventListener("pointermove", this.onPointer, { passive: true });
    canvas.addEventListener("webglcontextlost", this.onContextLost);
    gsap.ticker.add(this.update);
  }

  /** The GPU dropped the context (driver reset, too many tabs): show the real images instead. */
  private onContextLost = () => {
    gsap.ticker.remove(this.update);
    window.removeEventListener("resize", this.resize);
    window.removeEventListener("pointermove", this.onPointer);
    for (const item of this.items) item.cleanup();
    this.items.clear();
    this.dead = true;
    this.renderer.gl.canvas.remove();
    document.documentElement.classList.remove("webgl");
  };

  private resize = () => {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.renderer.setSize(this.width, this.height);
    const w = this.width / 2;
    const h = this.height / 2;
    this.camera.orthographic({ left: -w, right: w, top: h, bottom: -h, near: 0.1, far: 100 });
    this.bgProgram.uniforms.uRes.value = [this.width, this.height];
  };

  private onPointer = (e: PointerEvent) => {
    this.mouse.tx = e.clientX / this.width;
    this.mouse.ty = 1 - e.clientY / this.height;
  };

  private loadTexture(src: string) {
    let pending = this.textures.get(src);
    if (!pending) {
      pending = new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.decoding = "async";
        img.onload = () => {
          const texture = new Texture(this.gl, { generateMipmaps: false });
          texture.image = img;
          resolve({ texture, w: img.naturalWidth, h: img.naturalHeight });
        };
        img.onerror = reject;
        img.src = src;
      });
      this.textures.set(src, pending);
    }
    return pending;
  }

  /** Puts a liquid plane over `el`; resolves nothing, returns its remover. */
  add(el: HTMLElement, src: string, radius: number): () => void {
    if (this.dead) return () => {};
    const program = new Program(this.gl, {
      vertex: planeVertex,
      fragment: planeFragment,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tMap: { value: new Texture(this.gl) },
        uImageSize: { value: [1, 1] },
        uPlaneSize: { value: [1, 1] },
        uViewport: { value: [this.width, this.height] },
        uMouse: { value: [0.5, 0.5] },
        uHover: { value: 0 },
        uVelocity: { value: 0 },
        uTime: { value: 0 },
        uAlpha: { value: 0 },
        uReveal: { value: 0 },
        uRadius: { value: radius },
      },
    });
    const state = { loaded: false, revealed: false };
    const mesh = new Mesh(this.gl, { geometry: this.geometry, program });
    mesh.visible = false;
    mesh.setParent(this.scene);

    let alive = true;
    const hover = { v: 0 };
    const enter = () => gsap.to(hover, { v: 1, duration: 0.8, ease: "power3.out", onUpdate: () => (program.uniforms.uHover.value = hover.v) });
    const leave = () => gsap.to(hover, { v: 0, duration: 1.1, ease: "power3.out", onUpdate: () => (program.uniforms.uHover.value = hover.v) });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      program.uniforms.uMouse.value = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height];
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointermove", move);

    this.loadTexture(src)
      .then(({ texture, w, h }) => {
        if (!alive) return;
        program.uniforms.tMap.value = texture;
        program.uniforms.uImageSize.value = [w, h];
        el.classList.add("gl-ready");
        state.loaded = true;
      })
      .catch(() => {
        /* the DOM <img> simply stays visible */
      });

    const item: Item = {
      el,
      mesh,
      program,
      state,
      cleanup: () => {
        alive = false;
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointerleave", leave);
        el.removeEventListener("pointermove", move);
        el.classList.remove("gl-ready");
        mesh.setParent(null);
      },
    };
    this.items.add(item);
    return () => {
      item.cleanup();
      this.items.delete(item);
    };
  }

  private update = (time: number) => {
    this.velocity += (gsap.utils.clamp(-MAX_VELOCITY, MAX_VELOCITY, scrollVelocity()) - this.velocity) * 0.12;
    this.mouse.x += (this.mouse.tx - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.ty - this.mouse.y) * 0.05;

    const u = this.bgProgram.uniforms;
    u.uTime.value = time;
    u.uScroll.value = scrollY();
    u.uVelocity.value = this.velocity;
    u.uMouse.value = [this.mouse.x, this.mouse.y];

    for (const { el, mesh, program, state } of this.items) {
      const r = el.getBoundingClientRect();
      const onScreen = r.bottom > -100 && r.top < this.height + 100 && r.width > 0;
      if (state.loaded && !state.revealed && r.top < this.height * 0.9 && r.bottom > 0) {
        state.revealed = true;
        gsap.to(program.uniforms.uAlpha, { value: 1, duration: 0.6, ease: "power2.out" });
        gsap.to(program.uniforms.uReveal, { value: 1, duration: 1.9, ease: "expo.out" });
      }
      mesh.visible = onScreen && program.uniforms.uAlpha.value > 0.001;
      if (!onScreen) continue;
      mesh.scale.set(r.width, r.height, 1);
      mesh.position.set(r.left + r.width / 2 - this.width / 2, this.height / 2 - r.top - r.height / 2, 0);
      const pu = program.uniforms;
      pu.uPlaneSize.value = [r.width, r.height];
      pu.uViewport.value = [this.width, this.height];
      pu.uVelocity.value = this.velocity;
      pu.uTime.value = time;
    }

    this.renderer.render({ scene: this.scene, camera: this.camera });
  };
}

let scene: GLScene | null | undefined;

/** The shared scene, made on first use; null where WebGL or motion is off. */
export function getScene(): GLScene | null {
  if (scene !== undefined) return scene;
  scene = null;
  if (typeof window === "undefined" || prefersReducedMotion()) return scene;
  const probe = document.createElement("canvas");
  if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) return scene;
  const canvas = document.createElement("canvas");
  canvas.className = "gl-canvas";
  canvas.setAttribute("aria-hidden", "true");
  try {
    document.body.prepend(canvas);
    scene = new GLScene(canvas);
    document.documentElement.classList.add("webgl");
  } catch {
    canvas.remove();
    scene = null;
  }
  return scene;
}
