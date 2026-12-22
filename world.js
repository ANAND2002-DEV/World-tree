class EternalIslandWorld {
  constructor() {
    this.skyCanvas = document.getElementById("skyCanvas");
    this.sceneCanvas = document.getElementById("sceneCanvas");
    this.petalCanvas = document.getElementById("petalCanvas");

    this.skyCtx = this.skyCanvas.getContext("2d");
    this.ctx = this.sceneCanvas.getContext("2d");
    this.petalCtx = this.petalCanvas.getContext("2d");

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.theme = "sunset";
    this.signInitials = "A ♥ S";
    this.time = 0;

    this.stars = [];
    this.petals = [];
    this.blossoms = [];
    this.wishLanterns = [];
    this.shootingStars = [];

    this.themes = {
      sunset: {
        name: "Sunset Magic",
        skyTop: "#1f1548",
        skyMid: "#6b3f82",
        skyLow: "#ff9b7d",
        sunColor: "#fff0c2",
        sunGlow: "rgba(255, 190, 110, 0.55)",
        waterTop: "#3f2e6c",
        waterMid: "#683c72",
        waterBot: "#1e163f",
        shimmer: "rgba(255, 195, 130, 0.55)",
        sakuraMain: "#ff8fd1",
        sakuraLight: "#ffd6ef",
        sakuraDark: "#b5408e",
        starAlpha: 0.72,
        aurora: false
      },
      night: {
        name: "Starry Night",
        skyTop: "#06081c",
        skyMid: "#131c4a",
        skyLow: "#2e2c6b",
        sunColor: "#eef4ff",
        sunGlow: "rgba(180, 210, 255, 0.38)",
        waterTop: "#0b1433",
        waterMid: "#132350",
        waterBot: "#05091b",
        shimmer: "rgba(185, 215, 255, 0.4)",
        sakuraMain: "#ff7bc7",
        sakuraLight: "#ffd1ec",
        sakuraDark: "#7e2a6b",
        starAlpha: 1.0,
        aurora: false
      },
      dawn: {
        name: "Golden Dawn",
        skyTop: "#3b2c63",
        skyMid: "#c86d98",
        skyLow: "#ffd4a8",
        sunColor: "#fff8db",
        sunGlow: "rgba(255, 224, 150, 0.65)",
        waterTop: "#704d80",
        waterMid: "#a8698f",
        waterBot: "#3a2852",
        shimmer: "rgba(255, 225, 165, 0.6)",
        sakuraMain: "#ffa3d8",
        sakuraLight: "#ffe6f4",
        sakuraDark: "#c7569a",
        starAlpha: 0.3,
        aurora: false
      },
      aurora: {
        name: "Emerald Aurora",
        skyTop: "#05141c",
        skyMid: "#0d3540",
        skyLow: "#1e4b5a",
        sunColor: "#d9fff4",
        sunGlow: "rgba(85, 255, 195, 0.35)",
        waterTop: "#0a2a33",
        waterMid: "#0f4247",
        waterBot: "#041418",
        shimmer: "rgba(100, 255, 200, 0.4)",
        sakuraMain: "#ff90d2",
        sakuraLight: "#ffdbf0",
        sakuraDark: "#8f3272",
        starAlpha: 0.95,
        aurora: true
      }
    };

    this.resize();
    this.initParticles();
    this.initBlossoms();
    window.addEventListener("resize", () => this.resize());
    this.animate();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    [this.skyCanvas, this.sceneCanvas, this.petalCanvas].forEach((c) => {
      c.width = this.width * this.dpr;
      c.height = this.height * this.dpr;
      c.style.width = `${this.width}px`;
      c.style.height = `${this.height}px`;
    });
    this.skyCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.petalCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.initBlossoms();
  }

  setTheme(themeKey) {
    if (this.themes[themeKey]) {
      this.theme = themeKey;
    }
  }

  setSignInitials(text) {
    this.signInitials = text || "A ♥ S";
  }

  launchWishLantern(wishText = "") {
    this.wishLanterns.push({
      x: this.width * (0.42 + Math.random() * 0.16),
      y: this.height * 0.56,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -0.65 - Math.random() * 0.35,
      size: 10 + Math.random() * 6,
      wobble: Math.random() * Math.PI * 2,
      text: wishText
    });
  }

  initParticles() {
    this.stars = [];
    for (let i = 0; i < 160; i++) {
      this.stars.push({
        x: Math.random(),
        y: Math.random() * 0.58,
        r: Math.random() * 1.55 + 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.03
      });
    }

    this.petals = [];
    for (let i = 0; i < 55; i++) {
      this.petals.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: -0.45 - Math.random() * 0.75,
        vy: 0.35 + Math.random() * 0.7,
        size: 4 + Math.random() * 5.5,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.04,
        sway: Math.random() * Math.PI * 2
      });
    }
  }

  initBlossoms() {
    // Cluster rich sakura foliage around the realistic tree crown
    this.blossoms = [];
    const cx = this.width * 0.5;
    const cy = this.height * 0.34;
    const scale = Math.min(this.width / 1280, this.height / 720);
    const hubs = [
      { ox: 0, oy: -45, rx: 145, ry: 80, count: 165 },
      { ox: -135, oy: -12, rx: 115, ry: 68, count: 120 },
      { ox: 135, oy: -10, rx: 115, ry: 65, count: 120 },
      { ox: -225, oy: 28, rx: 75, ry: 48, count: 70 },
      { ox: 225, oy: 22, rx: 80, ry: 48, count: 75 },
      { ox: -55, oy: -95, rx: 105, ry: 55, count: 80 },
      { ox: 65, oy: -90, rx: 105, ry: 55, count: 80 }
    ];

    hubs.forEach((h) => {
      for (let i = 0; i < h.count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.sqrt(Math.random());
        this.blossoms.push({
          x: cx + (h.ox + Math.cos(angle) * h.rx * dist) * scale,
          y: cy + (h.oy + Math.sin(angle) * h.ry * dist) * scale,
          r: (5 + Math.random() * 11) * scale,
          tone: Math.random(),
          phase: Math.random() * Math.PI * 2
        });
      }
    });
  }

  drawSky() {
    const t = this.themes[this.theme];
    const ctx = this.skyCtx;
    const horizonY = this.height * 0.56;

    // Sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0, t.skyTop);
    skyGrad.addColorStop(0.55, t.skyMid);
    skyGrad.addColorStop(1, t.skyLow);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, this.width, horizonY + 4);

    // Optional Aurora ribbons
    if (t.aurora) {
      ctx.save();
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const baseY = this.height * (0.14 + i * 0.08);
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= this.width; x += 40) {
          const y = baseY + Math.sin(x * 0.004 + this.time * 0.015 + i) * 35;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(this.width, baseY + 120);
        ctx.lineTo(0, baseY + 120);
        ctx.closePath();
        const ag = ctx.createLinearGradient(0, baseY - 20, 0, baseY + 120);
        ag.addColorStop(0, "rgba(70, 255, 180, 0)");
        ag.addColorStop(0.45, "rgba(65, 255, 175, 0.14)");
        ag.addColorStop(1, "rgba(110, 120, 255, 0)");
        ctx.fillStyle = ag;
        ctx.fill();
      }
      ctx.restore();
    }

    // Twinkling Stars
    this.stars.forEach((s) => {
      const alpha = (0.35 + 0.65 * Math.sin(this.time * s.speed + s.phase)) * t.starAlpha;
      ctx.beginPath();
      ctx.arc(s.x * this.width, s.y * this.height, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 248, 255, ${alpha.toFixed(2)})`;
      ctx.fill();
    });

    // Sun / Moon glow on horizon left
    const sunX = this.width * 0.19;
    const sunY = horizonY - 6;
    const sunRadius = Math.min(this.width, this.height) * 0.042;
    const glow = ctx.createRadialGradient(sunX, sunY, sunRadius * 0.2, sunX, sunY, sunRadius * 7.5);
    glow.addColorStop(0, t.sunColor);
    glow.addColorStop(0.18, t.sunGlow);
    glow.addColorStop(1, "rgba(255, 180, 130, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius * 7.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
    ctx.fillStyle = t.sunColor;
    ctx.fill();

    // Distant castle silhouette mountains on right
    ctx.fillStyle = "rgba(38, 24, 64, 0.55)";
    ctx.beginPath();
    ctx.moveTo(this.width * 0.72, horizonY);
    ctx.quadraticCurveTo(this.width * 0.82, horizonY - 38, this.width * 0.89, horizonY - 58);
    ctx.lineTo(this.width * 0.94, horizonY - 40);
    ctx.lineTo(this.width, horizonY - 45);
    ctx.lineTo(this.width, horizonY);
    ctx.closePath();
    ctx.fill();

    // Distant tiny glowing lights on the far island
    ctx.fillStyle = "rgba(255, 224, 150, 0.8)";
    for (let i = 0; i < 9; i++) {
      const lx = this.width * (0.85 + i * 0.014);
      const ly = horizonY - 12 - (i % 3) * 8;
      ctx.beginPath();
      ctx.arc(lx, ly, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Realistic Animated Ocean Water
    const waterGrad = ctx.createLinearGradient(0, horizonY, 0, this.height);
    waterGrad.addColorStop(0, t.waterTop);
    waterGrad.addColorStop(0.45, t.waterMid);
    waterGrad.addColorStop(1, t.waterBot);
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, horizonY, this.width, this.height - horizonY);

    // Shimmering sunlight reflection path on ocean waves
    const rows = 54;
    for (let i = 0; i < rows; i++) {
      const p = i / rows;
      const y = horizonY + p * p * (this.height - horizonY);
      const waveW = 35 + p * 290 + Math.sin(this.time * 0.04 + i * 0.7) * (12 + p * 24);
      const offsetX = Math.sin(this.time * 0.025 + i * 1.1) * (6 + p * 16);
      const alpha = (0.14 + 0.35 * (1 - p)) * (0.7 + 0.3 * Math.sin(this.time * 0.05 + i));
      ctx.fillStyle = t.shimmer.replace(/[\d.]+\)$/, `${alpha.toFixed(2)})`);
      ctx.fillRect(sunX - waveW / 2 + offsetX, y, waveW, 2 + p * 4.5);
    }

    // Gentle ocean horizontal ripples across full width
    ctx.lineWidth = 1;
    for (let i = 0; i < 28; i++) {
      const p = i / 28;
      const y = horizonY + 8 + p * (this.height - horizonY - 10);
      const alpha = 0.06 + 0.08 * Math.sin(this.time * 0.03 + i);
      ctx.strokeStyle = `rgba(255, 220, 245, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      for (let x = 0; x <= this.width; x += 28) {
        const wy = y + Math.sin(x * 0.015 + this.time * 0.035 + i) * (1.2 + p * 2.5);
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
  }

  drawScene() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    const t = this.themes[this.theme];

    const cx = this.width * 0.5;
    const baseY = this.height * 0.67;
    const scale = Math.min(this.width / 1280, this.height / 720);

    // 1. Floating Island Base & Shoreline Foam
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, baseY + 12 * scale, 265 * scale, 48 * scale, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255, 235, 250, ${(0.25 + 0.1 * Math.sin(this.time * 0.05)).toFixed(2)})`;
    ctx.lineWidth = 3 * scale;
    ctx.stroke();

    // Sandy/Rocky Island Mound
    const islGrad = ctx.createLinearGradient(cx, baseY - 52 * scale, cx, baseY + 26 * scale);
    islGrad.addColorStop(0, "#4c5a34");
    islGrad.addColorStop(0.55, "#3d3328");
    islGrad.addColorStop(1, "#221822");
    ctx.fillStyle = islGrad;
    ctx.beginPath();
    ctx.ellipse(cx, baseY - 2 * scale, 242 * scale, 46 * scale, 0, Math.PI, Math.PI * 2);
    ctx.quadraticCurveTo(cx + 120 * scale, baseY + 34 * scale, cx, baseY + 30 * scale);
    ctx.quadraticCurveTo(cx - 120 * scale, baseY + 34 * scale, cx - 242 * scale, baseY - 2 * scale);
    ctx.fill();

    // Realistic rocks around edge
    const rocks = [
      { ox: -200, oy: 6, rx: 28, ry: 16 },
      { ox: -155, oy: 18, rx: 24, ry: 14 },
      { ox: -85, oy: 24, rx: 22, ry: 12 },
      { ox: 120, oy: 22, rx: 30, ry: 16 },
      { ox: 185, oy: 10, rx: 26, ry: 15 }
    ];
    rocks.forEach((r) => {
      ctx.fillStyle = "#2d2536";
      ctx.beginPath();
      ctx.ellipse(cx + r.ox * scale, baseY + r.oy * scale, r.rx * scale, r.ry * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 195, 220, 0.16)";
      ctx.beginPath();
      ctx.ellipse(cx + (r.ox - 4) * scale, baseY + (r.oy - 5) * scale, r.rx * 0.6 * scale, r.ry * 0.4 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // 2. Sakura Tree Trunk & Graceful Branches
    ctx.fillStyle = "#2c1b22";
    ctx.beginPath();
    ctx.moveTo(cx - 32 * scale, baseY - 14 * scale);
    ctx.quadraticCurveTo(cx - 18 * scale, baseY - 115 * scale, cx - 10 * scale, baseY - 195 * scale);
    ctx.lineTo(cx + 12 * scale, baseY - 195 * scale);
    ctx.quadraticCurveTo(cx + 22 * scale, baseY - 110 * scale, cx + 44 * scale, baseY - 14 * scale);
    ctx.closePath();
    ctx.fill();

    // Warm rim lighting on trunk from sunset/lanterns
    ctx.strokeStyle = "rgba(255, 195, 140, 0.32)";
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(cx - 26 * scale, baseY - 20 * scale);
    ctx.quadraticCurveTo(cx - 16 * scale, baseY - 115 * scale, cx - 9 * scale, baseY - 190 * scale);
    ctx.stroke();

    // Branches
    ctx.strokeStyle = "#2d1a22";
    ctx.lineCap = "round";
    const drawBranch = (x1, y1, cx1, cy1, x2, y2, w) => {
      ctx.lineWidth = w * scale;
      ctx.beginPath();
      ctx.moveTo(cx + x1 * scale, baseY + y1 * scale);
      ctx.quadraticCurveTo(cx + cx1 * scale, baseY + cy1 * scale, cx + x2 * scale, baseY + y2 * scale);
      ctx.stroke();
    };
    drawBranch(-5, -145, -75, -185, -165, -210, 14);
    drawBranch(-105, -195, -165, -205, -225, -190, 7);
    drawBranch(5, -155, 80, -185, 175, -200, 14);
    drawBranch(115, -190, 170, -195, 225, -175, 7);
    drawBranch(0, -175, -20, -230, -45, -265, 9);
    drawBranch(5, -175, 35, -230, 65, -260, 8);

    // 3. Glowing Sakura Canopy Blossoms (soft breeze sway)
    const sway = Math.sin(this.time * 0.022) * 3.5 * scale;
    this.blossoms.forEach((b) => {
      const bx = b.x + sway * (0.5 + b.tone * 0.6);
      const by = b.y + Math.sin(this.time * 0.03 + b.phase) * 1.4 * scale;
      ctx.beginPath();
      ctx.arc(bx, by, b.r, 0, Math.PI * 2);
      if (b.tone > 0.72) ctx.fillStyle = t.sakuraLight;
      else if (b.tone > 0.25) ctx.fillStyle = t.sakuraMain;
      else ctx.fillStyle = t.sakuraDark;
      ctx.globalAlpha = 0.86;
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // 4. Wooden Bench under the tree
    const benchX = cx - 58 * scale;
    const benchY = baseY - 26 * scale;
    ctx.fillStyle = "#5c3424";
    ctx.fillRect(benchX, benchY, 56 * scale, 5 * scale);
    ctx.fillRect(benchX, benchY + 9 * scale, 56 * scale, 5 * scale);
    ctx.fillStyle = "#3a2117";
    ctx.fillRect(benchX + 6 * scale, benchY - 2 * scale, 4 * scale, 24 * scale);
    ctx.fillRect(benchX + 46 * scale, benchY - 2 * scale, 4 * scale, 24 * scale);

    // 5. Glowing Hanging Tree Lantern (right branch) & Ground Lantern
    this.drawLantern(cx + 102 * scale, baseY - 122 * scale, 10 * scale, true);
    this.drawLantern(cx - 102 * scale, baseY - 16 * scale, 9 * scale, false);

    // 6. Wooden Signpost ("A ♥ S")
    const signX = cx + 188 * scale;
    const signY = baseY - 10 * scale;
    ctx.fillStyle = "#4d2f22";
    ctx.fillRect(signX - 4 * scale, signY - 22 * scale, 8 * scale, 36 * scale);
    ctx.save();
    ctx.translate(signX, signY - 24 * scale);
    ctx.rotate(-0.04);
    ctx.fillStyle = "#6e422c";
    ctx.strokeStyle = "#361e12";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-34 * scale, -14 * scale, 68 * scale, 28 * scale, 4 * scale);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffe8c6";
    ctx.font = `600 ${Math.round(13 * scale)}px Georgia, serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.signInitials, 0, 1 * scale);
    ctx.restore();

    // 7. Floating Message Bottle with Glowing Pink Heart (left ocean)
    const botX = this.width * 0.16;
    const botY = this.height * 0.80 + Math.sin(this.time * 0.045) * 4;
    ctx.save();
    ctx.translate(botX, botY);
    ctx.rotate(-0.55 + Math.sin(this.time * 0.03) * 0.06);
    // Water ripple around bottle
    ctx.strokeStyle = "rgba(255, 220, 245, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 14, 38 + Math.sin(this.time * 0.06) * 4, 8, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Bottle glass body
    ctx.fillStyle = "rgba(220, 235, 255, 0.28)";
    ctx.strokeStyle = "rgba(255, 235, 250, 0.72)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-24, -13, 44, 26, 8);
    ctx.fill();
    ctx.stroke();
    // Cork & neck
    ctx.fillRect(20, -6, 12, 12);
    ctx.fillStyle = "#9c6844";
    ctx.fillRect(30, -5, 6, 10);
    // Glowing pink heart inside bottle
    ctx.fillStyle = "#ff7cc8";
    ctx.shadowColor = "#ff7cc8";
    ctx.shadowBlur = 14;
    ctx.font = "16px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("❤", -2, 1);
    ctx.restore();

    // 8. Released Wish Sky Lanterns
    for (let i = this.wishLanterns.length - 1; i >= 0; i--) {
      const l = this.wishLanterns[i];
      l.y += l.vy;
      l.x += l.vx + Math.sin(this.time * 0.03 + l.wobble) * 0.25;
      this.drawLantern(l.x, l.y, l.size, false);
      if (l.y < -60) this.wishLanterns.splice(i, 1);
    }

    ctx.restore();
  }

  drawLantern(x, y, size, hanging) {
    const ctx = this.ctx;
    ctx.save();
    if (hanging) {
      ctx.strokeStyle = "#3a251c";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x, y - size * 2.2);
      ctx.lineTo(x, y - size * 0.6);
      ctx.stroke();
    }
    const pulse = 0.85 + 0.15 * Math.sin(this.time * 0.09 + x);
    const glow = ctx.createRadialGradient(x, y, 2, x, y, size * 4.2);
    glow.addColorStop(0, `rgba(255, 224, 130, ${(0.85 * pulse).toFixed(2)})`);
    glow.addColorStop(0.35, `rgba(255, 160, 70, ${(0.35 * pulse).toFixed(2)})`);
    glow.addColorStop(1, "rgba(255, 140, 50, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, size * 4.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffe596";
    ctx.strokeStyle = "#7a4420";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(x - size * 0.55, y - size * 0.7, size * 1.1, size * 1.4, 3);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  drawPetals() {
    const ctx = this.petalCtx;
    ctx.clearRect(0, 0, this.width, this.height);
    this.petals.forEach((p) => {
      p.x += p.vx + Math.sin(this.time * 0.02 + p.sway) * 0.35;
      p.y += p.vy;
      p.rot += p.rotSpeed;

      if (p.x < -20) p.x = this.width + 20;
      if (p.y > this.height + 20) {
        p.y = -20;
        p.x = Math.random() * this.width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = "rgba(255, 175, 225, 0.85)";
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  animate() {
    this.time++;
    this.drawSky();
    this.drawScene();
    this.drawPetals();
    requestAnimationFrame(() => this.animate());
  }
}

window.islandWorld = new EternalIslandWorld();
