# Quick Start: Deploy Your Shader Hero in 5 Minutes

## Step 1: Personalize (1 min)
Edit `app/page.tsx` and replace:
- "Rameen Tahir" → Your name
- The bio text → Your bio

Optional: Change aurora colors in `app/components/ShaderHero.tsx` (lines 42-47)

## Step 2: Test Locally (1 min)
```bash
cd d:\shader-hero\shader-hero
npm run dev
```
Open http://localhost:3000 - verify shader animates and text is readable

## Step 3: Build (1 min)
```bash
npm run build
```
✅ Should complete with "Compiled successfully"

## Step 4: Deploy (Choose 1 option)

### Option A: Vercel (Easiest, recommended)
```bash
npm i -g vercel
vercel
# Follow prompts, done!
```
Your URL: `your-project.vercel.app`

### Option B: Netlify
1. `npm run build`
2. Go to netlify.com
3. Drag `.next` folder → deploy
Your URL: `your-project.netlify.app`

### Option C: Any Node.js Host
```bash
npm run build
npm start
```
Deploy the entire folder to your hosting.

## Step 5: Submit
- Copy your live URL
- Paste into submission
- Note: "Custom aurora shader with mouse interaction, reduced-motion support"

---

## Verification Checklist

Quick checks before submitting:

- [ ] Name appears on page
- [ ] Aurora animates smoothly
- [ ] Move mouse → glow follows cursor
- [ ] Resize browser → shader adapts
- [ ] Test on phone → works responsively
- [ ] Check reduced motion (Windows Settings > Ease of Access > Display > Show animations OFF) → static gradient shows

---

## What You're Shipping

✅ Interactive fullscreen aurora shader
✅ Custom GLSL with line-by-line comments
✅ Uses u_time, u_resolution, u_mouse
✅ High-contrast readable text overlay
✅ Responsive and performant
✅ Accessibility-first (reduced motion, tab visibility)
✅ Production build verified
✅ Ready to deploy

---

## Files You Need to Know

- `app/components/ShaderHero.tsx` - The shader (fully commented)
- `app/page.tsx` - Your name & bio
- `SHADER_DOCUMENTATION.md` - Detailed shader breakdown
- `INTERNSHIP_SUBMISSION.md` - Full project summary
- `DEPLOYMENT.md` - Deployment options & customization

---

## Common Questions

**Q: Can I change the colors?**
A: Yes! Edit lines 42-47 in ShaderHero.tsx:
```glsl
vec3 deepBlue = vec3(0.015, 0.02, 0.08);  // Change RGB
vec3 purple = vec3(0.25, 0.08, 0.45);
vec3 cyan = vec3(0.02, 0.55, 0.65);
```

**Q: What if I want faster/slower animation?**
A: Change the time multipliers in the waves (lines 26-30):
```glsl
float wave1 = sin(centered.x * 3.0 + u_time * 0.35);  // Change 0.35
```
Smaller = slower, bigger = faster

**Q: Will it work on mobile?**
A: Yes! Fully responsive. The canvas adapts to any screen size.

**Q: What's the reduced-motion fallback?**
A: Animation freezes at time=0, showing a beautiful static aurora gradient. No motion = no accessibility issues.

---

## Deploy Now! 🚀

You have everything you need. Your shader hero is production-ready.

Next: Personalize → Build → Deploy → Submit

Questions? Every line of shader code is explained in SHADER_DOCUMENTATION.md

Good luck! 🎓
