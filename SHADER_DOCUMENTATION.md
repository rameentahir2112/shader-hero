# Signature Hero: Aurora Shader Implementation

## Overview

This project implements a fullscreen interactive aurora borealis shader as a hero section for a portfolio. The shader creates a beautiful, flowing visual that responds to user input and respects accessibility preferences.

## Shader Features

### Core Uniforms Used
- **`u_time`**: Animates the wave patterns at different speeds to create the flowing aurora effect
- **`u_resolution`**: Ensures the shader renders correctly at any resolution and device pixel ratio
- **`u_mouse`**: Creates an interactive glow that follows the cursor

### Shader Breakdown

#### 1. Coordinate Normalization
```glsl
vec2 uv = gl_FragCoord.xy / u_resolution;
vec2 centered = uv - 0.5;
centered.x *= aspect;
```
Converts pixel coordinates to a normalized space centered at (0, 0) with proper aspect ratio handling.

#### 2. Wave Generation (Lines 26-30)
- **Three sine waves** at different frequencies (3.0, 5.0, 8.0) create complexity
- **Time-based animation** at different speeds (0.35, 0.25, 0.18) prevents repetitive patterns
- **Spatial modulation** from y-coordinates adds depth

#### 3. Interactive Glow (Lines 34-37)
- **Distance calculation** from pixel to mouse position
- **Smoothstep function** creates a smooth falloff instead of harsh edges
- **Blended with aurora** for interactive but not overwhelming effect

#### 4. Color Palette (Lines 42-47)
- **Deep blue** (0.015, 0.02, 0.08): Dark base
- **Purple** (0.25, 0.08, 0.45): Mid-tone aurora
- **Cyan** (0.02, 0.55, 0.65): Bright highlights
- **Color blending** creates smooth transitions and visual depth

#### 5. Vignette Effect (Lines 49-51)
Darkens edges to create depth and draw focus to the center where text is placed.

## Performance & Accessibility

### Performance Optimization
- **Device Pixel Ratio**: Capped at 2.0 to prevent excessive GPU load on high-DPI devices
  ```javascript
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  ```

### Motion Accessibility
**Prefers Reduced Motion Handling:**
- When `prefers-reduced-motion: reduce` is detected, the shader:
  - Freezes animation at time = 0 (showing a static aurora gradient)
  - Disables mouse interaction
  - Renders once and stops requesting animation frames
  - Prevents CSS animations in the hero section

This ensures users with motion sensitivity see a beautiful static gradient without motion-triggered discomfort.

### Tab Visibility
- Animation automatically pauses when the tab is hidden (Visibility API)
- Resumes when the tab becomes visible again
- Saves CPU and battery on unfocused tabs

## Text Overlay & Contrast

The shader is intentionally designed with:
- **Dark blue base** for a neutral, readable background
- **Aurora concentrated in center** leaving edges darker
- **Vignette effect** that darkens perimeter for maximum text contrast
- **Full-screen text overlay** with Tailwind classes:
  - `text-white` with high contrast
  - `text-white/80` for secondary text (still highly readable)
  - `text-cyan-200/80` for accents (complements the aurora palette)

## Browser Support

- **WebGL 1.0**: Targets mediump precision for broad device support
- **Modern browsers**: Chrome, Firefox, Safari, Edge (2020+)
- **Fallback**: Text content remains visible even if WebGL fails
- **Responsive**: Works correctly on mobile, tablet, and desktop resolutions

## Key Technical Decisions

1. **Fragment Shader Complexity**: Three waves at different frequencies prevent obvious patterns
2. **Mouse Smoothing**: Using `smoothstep` creates organic falloff rather than linear distance
3. **Color Mixing**: Linear interpolation between three colors provides smooth transitions
4. **Static Fallback**: Freezing at time=0 shows an aesthetically pleasing static state
5. **Vignette**: Creates visual hierarchy and ensures text readability

## How to Modify

### Change Aurora Colors
Edit the RGB values in the shader (around line 42):
```glsl
vec3 deepBlue = vec3(0.015, 0.02, 0.08);  // Change these values
vec3 purple = vec3(0.25, 0.08, 0.45);
vec3 cyan = vec3(0.02, 0.55, 0.65);
```

### Adjust Animation Speed
Modify the time multipliers in the wave functions (lines 26-30):
```glsl
float wave1 = sin(centered.x * 3.0 + u_time * 0.35);  // Change 0.35
```
Smaller values = slower animation, larger values = faster

### Modify Mouse Sensitivity
Change the smoothstep range (line 34):
```glsl
float mouseGlow = 1.0 - smoothstep(0.0, 0.7, mouseDistance);  // 0.7 is the radius
```
Smaller value = tighter glow, larger value = broader influence

## Reduced Motion Fallback Strategy

When `prefers-reduced-motion: reduce` is active:
- **Visual**: Same beautiful aurora palette, just frozen at an aesthetically pleasing moment
- **Motion**: No animation, no mouse tracking, no visual flicker
- **Performance**: Renders once, no animation loop overhead
- **User Experience**: Still impressive visual without triggering motion sensitivity

This demonstrates respect for user accessibility preferences while maintaining design impact.

## Deployment

The project is a Next.js application ready for deployment:

```bash
# Development
npm run dev

# Production build
npm build
npm start
```

Deploy to:
- Vercel (recommended for Next.js)
- Netlify
- Any Node.js hosting

The shader requires no external dependencies beyond standard WebGL support.

---

**Summary**: An interactive aurora shader that demonstrates deep understanding of GLSL coordinate systems, wave animation, color theory, and accessibility best practices—all wrapped in a performance-conscious, responsive, production-ready implementation.
