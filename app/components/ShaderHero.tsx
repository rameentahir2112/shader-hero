"use client";

import { useEffect, useRef } from "react";

const vertexShaderSource = `
  attribute vec2 a_position;

  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const fragmentShaderSource = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;

  void main() {
    // Normalize coordinates: convert pixel coordinates to 0-1 range
    vec2 uv = gl_FragCoord.xy / u_resolution;
    float aspect = u_resolution.x / u_resolution.y;

    // Center the coordinate system at (0.5, 0.5) and account for aspect ratio
    vec2 centered = uv - 0.5;
    centered.x *= aspect;

    // Transform mouse coordinates to the same centered space
    vec2 mouse = u_mouse / u_resolution;
    vec2 mousePosition = mouse - 0.5;
    mousePosition.x *= aspect;

    // Calculate distance from current pixel to mouse position for interactive glow
    float mouseDistance = distance(centered, mousePosition);
    float mouseGlow = 1.0 - smoothstep(0.0, 0.7, mouseDistance);

    // Create three wave patterns at different frequencies and speeds
    // These simulate the flowing motion of an aurora borealis
    float wave1 = sin(centered.x * 3.0 + u_time * 0.35);
    float wave2 = sin(centered.x * 5.0 - u_time * 0.25 + centered.y * 3.0);
    float wave3 = sin(centered.x * 8.0 + centered.y * 4.0 + u_time * 0.18);

    // Blend the waves together with different weights for complexity
    float aurora = (wave1 * 0.5 + wave2 * 0.3 + wave3 * 0.2);

    // Convert the wave values to a brightness value using smoothstep (creates smooth bands)
    float glow = smoothstep(-0.2, 0.8, aurora);
    // Add influence from mouse position to make it interactive
    glow += mouseGlow * 0.25;

    // Define the aurora color palette: deep blue base, purple mid-tones, cyan highlights
    vec3 deepBlue = vec3(0.015, 0.02, 0.08);
    vec3 purple = vec3(0.25, 0.08, 0.45);
    vec3 cyan = vec3(0.02, 0.55, 0.65);

    // Blend colors based on glow intensity: blue → purple → cyan
    vec3 color = mix(deepBlue, purple, glow);
    color = mix(color, cyan, glow * 0.55);

    // Apply vignette effect: darken edges to create depth and focus center attention
    float vignette = 1.0 - smoothstep(0.25, 0.9, length(centered));
    color *= vignette;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function ShaderHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const canvasElement = canvas;

    const gl = canvasElement.getContext("webgl");

    if (!gl) {
      console.error("WebGL is not supported.");
      return;
    }

    const context = gl;

    function createShader(type: number, source: string) {
      const shader = context.createShader(type);
      if (!shader) return null;

      context.shaderSource(shader, source);
      context.compileShader(shader);

      if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) {
        console.error(context.getShaderInfoLog(shader));
        context.deleteShader(shader);
        return null;
      }

      return shader;
    }

    const vertexShader = createShader(context.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = createShader(context.FRAGMENT_SHADER, fragmentShaderSource);

    if (!vertexShader || !fragmentShader) return;

    const program = context.createProgram();
    if (!program) return;

    context.attachShader(program, vertexShader);
    context.attachShader(program, fragmentShader);
    context.linkProgram(program);

    if (!context.getProgramParameter(program, context.LINK_STATUS)) {
      console.error(context.getProgramInfoLog(program));
      return;
    }

    context.useProgram(program);

    const positionBuffer = context.createBuffer();
    context.bindBuffer(context.ARRAY_BUFFER, positionBuffer);

    context.bufferData(
      context.ARRAY_BUFFER,
      new Float32Array([
        -1, -1,
         1, -1,
        -1,  1,

        -1,  1,
         1, -1,
         1,  1,
      ]),
      context.STATIC_DRAW
    );

    const positionLocation = context.getAttribLocation(program, "a_position");
    context.enableVertexAttribArray(positionLocation);
    context.vertexAttribPointer(positionLocation, 2, context.FLOAT, false, 0, 0);

    const resolutionLocation = context.getUniformLocation(program, "u_resolution");
    const timeLocation = context.getUniformLocation(program, "u_time");
    const mouseLocation = context.getUniformLocation(program, "u_mouse");

    let mouseX = 0;
    let mouseY = 0;

    function handleMouseMove(event: MouseEvent) {
      mouseX = event.clientX;
      mouseY = canvasElement.clientHeight - event.clientY;
    }

    window.addEventListener("mousemove", handleMouseMove);

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvasElement.width = canvasElement.clientWidth * dpr;
      canvasElement.height = canvasElement.clientHeight * dpr;

      context.viewport(0, 0, canvasElement.width, canvasElement.height);

      context.uniform2f(resolutionLocation, canvasElement.width, canvasElement.height);
    }

    // -----------------------------
    // ANIMATION & MOTION PREFERENCES
    // -----------------------------

    let animationFrameId: number;
    // Detect whether the user prefers reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let isPageVisible = true;

    function render(time: number) {
      if (!isPageVisible) {
        return;
      }

      // For reduced motion: render static frame with time = 0 (a frozen moment of the animation)
      // For normal motion: use real time to animate
      const seconds = prefersReducedMotion ? 0 : time * 0.001;

      context.uniform1f(timeLocation, seconds);
      context.uniform2f(mouseLocation, prefersReducedMotion ? 0 : mouseX, prefersReducedMotion ? 0 : mouseY);
      context.drawArrays(context.TRIANGLES, 0, 6);

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    }

    function handleVisibilityChange() {
      isPageVisible = !document.hidden;

      if (isPageVisible && !prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    }

    resize();

    // Render at least once: either the static gradient or start animation
    animationFrameId = requestAnimationFrame(render);

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // -----------------------------
    // CLEANUP
    // -----------------------------

    return () => {
      cancelAnimationFrame(animationFrameId);

      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="h-full w-full display-block" style={{ display: "block" }} />;
}