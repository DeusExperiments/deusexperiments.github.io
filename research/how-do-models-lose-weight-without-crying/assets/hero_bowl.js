/* Chantless Flagship Interactive 3D Extraction Bowl (Hybrid WebGL 1 + Canvas 2D)
 * Plots 100% real coordinates parsed from masks/inkling2-mini-clsbench-apprentice-mask.json:
 * - 24 concentric layers (blk.0 .. blk.23, with middle 12 looped 3x)
 * - 3,072 MoE expert slots (1,152 kept + 1,920 pruned)
 * - 424 up_row_zero tail switches across blk.18 .. blk.23 (+0 bytes)
 * Multiplicative watercolor WebGL points + optical bokeh blur + quaternion 3D bowl.
 */
(function () {
  "use strict";

  const MASK_DATA = {"layers":24,"total_experts":128,"kept_per_layer":48,"loop_layers":[6,17],"experts":[[2,3,5,6,7,8,13,14,15,16,18,19,21,23,25,30,32,34,35,42,43,44,45,51,52,55,56,58,64,66,70,74,75,78,86,87,93,99,102,108,112,115,116,117,119,121,123,124],[5,7,10,12,13,16,23,27,34,36,37,38,43,45,49,50,51,56,57,62,63,65,73,74,75,76,77,78,79,83,87,89,90,92,97,99,103,106,110,111,112,115,117,118,123,125,126,127],[0,6,7,13,15,19,21,22,24,28,34,37,38,40,41,42,44,46,48,49,50,56,58,61,62,66,72,73,74,75,79,82,84,85,88,97,98,101,103,107,112,116,118,119,121,125,126,127],[2,4,5,6,9,10,13,16,17,18,25,26,29,30,31,32,40,42,43,48,50,56,60,61,63,68,72,75,77,78,80,82,86,88,91,92,94,95,97,100,101,105,112,115,117,118,120,126],[0,3,4,6,10,11,12,13,14,19,22,27,29,30,38,39,41,42,46,50,53,55,60,63,68,70,72,73,76,77,78,82,84,85,86,89,95,97,101,102,104,105,108,110,115,117,118,122],[1,2,5,12,14,18,19,20,23,24,29,33,36,37,40,42,48,49,53,55,59,61,65,72,75,78,79,80,82,85,89,90,94,96,97,98,103,105,107,110,111,112,114,118,119,120,122,124],[4,5,10,11,15,16,19,20,22,23,24,28,31,33,34,43,49,50,55,57,60,64,66,67,73,75,76,80,82,85,91,92,93,96,97,98,99,104,105,106,107,112,113,118,119,123,124,125],[2,4,6,8,12,13,15,16,20,22,23,26,30,31,39,40,51,53,56,57,58,62,63,64,66,67,71,74,78,79,80,88,89,90,95,97,98,99,101,103,107,109,111,112,117,124,126,127],[4,6,9,10,11,13,14,16,21,23,27,29,33,34,41,42,48,49,50,51,61,62,73,74,75,78,80,82,86,89,90,92,95,96,97,98,100,102,103,106,107,111,113,114,115,118,124,125],[3,5,7,10,13,15,16,19,20,21,26,29,31,33,36,37,39,40,43,45,46,49,54,61,66,68,70,71,72,74,76,78,80,82,85,92,96,97,98,101,104,105,106,107,110,120,125,126],[0,1,7,9,11,15,16,19,20,25,29,30,32,35,39,42,45,47,49,54,55,59,60,61,62,65,66,68,70,71,74,88,91,92,96,98,99,102,105,111,114,118,119,120,121,125,126,127],[0,3,4,8,9,13,14,15,16,18,22,24,25,26,27,29,34,38,43,44,45,50,53,55,58,71,72,77,78,79,83,84,87,90,92,95,98,101,105,108,110,111,113,114,115,116,124,127],[4,7,8,9,10,12,15,16,17,18,24,31,37,38,41,50,54,55,63,65,66,67,68,70,71,78,81,82,83,88,91,92,94,95,100,101,104,107,108,109,110,111,112,116,119,121,125,126],[0,2,3,4,5,10,12,15,23,26,27,28,31,32,40,42,43,46,47,50,53,54,55,57,58,65,68,71,72,73,74,76,77,78,80,81,88,90,92,97,98,111,115,117,120,122,123,124],[0,2,4,13,15,16,17,18,23,25,26,29,31,32,33,34,36,37,39,40,41,48,50,52,53,55,56,59,61,64,66,67,69,71,77,81,89,92,98,99,100,102,106,117,119,121,122,125],[1,3,5,14,15,16,18,25,32,33,34,35,37,39,41,42,44,46,47,49,50,51,52,54,58,64,67,69,70,76,78,80,81,82,86,87,93,97,98,104,105,107,109,111,113,114,116,124],[0,7,9,10,11,23,24,27,28,29,30,32,33,43,44,49,55,56,59,62,64,66,67,68,69,70,71,72,74,75,84,85,87,88,90,92,93,100,101,106,110,112,115,116,117,118,122,126],[0,2,3,7,8,12,16,21,22,27,28,35,36,38,41,43,44,47,48,50,53,60,63,65,67,69,71,72,79,83,85,87,94,95,99,100,104,105,106,108,109,110,111,113,115,118,124,125],[2,5,7,10,13,14,16,23,25,27,34,37,40,44,48,51,53,54,56,57,59,61,65,69,72,76,80,82,84,85,86,88,89,90,93,95,97,101,104,108,112,114,115,116,117,123,125,126],[0,3,6,12,14,21,22,23,24,27,28,29,30,31,35,37,41,47,48,50,56,59,60,61,62,63,67,68,69,70,75,77,78,79,80,84,85,88,92,93,98,100,101,103,108,117,124,125],[1,8,10,19,21,22,23,26,27,30,34,35,40,41,42,44,46,51,55,56,57,62,66,67,69,71,72,75,78,82,86,87,89,90,91,97,99,102,105,107,108,112,113,116,119,120,122,126],[1,3,6,7,10,11,16,21,22,24,25,27,29,30,31,34,35,38,42,43,44,48,52,53,60,64,65,71,72,73,78,79,81,84,86,91,92,95,96,102,109,112,118,120,121,124,126,127],[1,2,3,5,10,11,12,15,17,18,20,22,23,25,27,28,36,40,42,50,52,56,57,58,60,63,73,75,77,81,82,84,88,89,90,93,96,97,98,101,102,112,114,120,122,123,126,127],[0,1,4,9,10,22,24,27,28,29,31,33,35,39,41,42,45,46,48,51,52,55,56,57,58,59,65,67,69,72,75,80,82,84,85,88,91,94,96,97,99,101,117,119,121,122,124,125]],"switches":{"18":[4,6,16,17,19,31,32,36,55,62,80,90,94,109,112,114,141,150,179,180,191,195,199,200,213,221,224,231,241,253,261,269,284,286,362,372,377,378,383,385,388,421,425,429,440,454,501,506,534,551,568,572,578,597,600,609,621,669,682,690,722,734,745,753,756,769,771,779,782,786,793,813,815,823,826,832,833,898,924,933,934,937,961,962,964,973,977,989,1008],"19":[13,22,26,30,47,53,71,86,90,92,114,115,119,121,122,125,132,140,142,170,174,200,263,291,292,307,313,319,336,349,374,394,396,398,456,465,467,476,491,498,502,509,522,528,534,565,571,579,610,613,619,638,643,655,667,677,693,697,713,727,767,773,782,785,788,799,807,832,836,837,866,869,871,873,880,889,913,916,922,950,958,962,981,993,1005,1007],"20":[10,13,34,38,57,68,77,80,88,96,111,119,137,165,173,178,195,209,242,246,266,277,295,317,318,338,360,363,404,421,443,447,465,475,477,495,508,513,518,519,553,594,601,612,632,647,648,669,670,688,699,732,739,780,803,812,828,830,837,845,853,887,897,899,921,928,933,939,946,950,951,975,981,984,991,1015],"21":[23,37,48,68,78,80,94,101,163,198,219,223,232,235,243,244,262,269,277,279,282,284,309,370,390,428,451,462,467,488,515,536,577,578,617,629,637,641,645,689,690,724,726,789,805,830,864,867,869,918,921,922,932,936,948,954,1005,1018,1021],"22":[22,34,93,102,103,120,121,140,148,208,221,251,254,274,280,294,303,308,314,331,335,341,371,399,406,418,419,428,436,444,451,519,532,550,598,601,613,637,640,670,680,692,716,719,728,768,773,792,811,844,856,857,880,900,923,974,1021],"23":[28,53,57,82,99,107,110,123,134,172,187,253,272,317,373,384,401,402,441,462,511,524,527,559,569,579,611,623,655,665,667,694,698,742,755,756,762,772,776,786,789,807,825,830,839,860,880,884,909,910,926,933,951,952,978,993,1002]}};
  const BG_HEX = "#fcfaf5";
  const BG_RGB = [252 / 255, 250 / 255, 245 / 255];

  // Deeper concave 3D bowl profile: radial cross-section curves smoothly upward like a porcelain dish
  function bowlCoords(t) {
    const tc = Math.max(0, Math.min(1.08, t));
    const rFlat = 0.175 + 0.825 * tc;
    const depth = 0.64 * Math.pow(tc, 1.78);
    const elev = Math.atan2(depth, rFlat);
    const r = rFlat * Math.cos(elev * 0.42);
    const z = depth - 0.18; // recessed center well sits below pivot, outer rim rises high
    return { r, z };
  }

  const STAGE_META = {
    base: {
      label: "Base BF16",
      hubMain: "52.23 GB",
      hubSub: "128 experts · BF16",
      extract: 0.0,
      queries: 0.0,
      switches: 0.0,
      tiltX: -0.90,
      tiltY: 0.10,
      spin: 0.0,
      summary: "Frozen BF16 base: all 3,072 expert slots across 24 floors active at full 16-bit weight."
    },
    probing: {
      label: "Probing",
      hubMain: "1 → 1,000q",
      hubSub: "rack-focusing",
      extract: 0.62,
      queries: 0.55,
      switches: 0.0,
      tiltX: -0.94,
      tiltY: 0.14,
      spin: 0.35,
      summary: "Task queries (1 to 1,000) + sanity floors separate consistent experts (sharp teal) from unused capacity (blurring out)."
    },
    specialist: {
      label: "Specialist",
      hubMain: "4.17 GiB",
      hubSub: "8.58% · 48/128 MoE",
      extract: 1.0,
      queries: 1.0,
      switches: 0.0,
      tiltX: -0.92,
      tiltY: 0.08,
      spin: 0.72,
      summary: "Stage 1 Extract complete: 27.9 KB JSON blueprint keeps 48/128 experts per floor, Q8_0 attn, Q3_K FFN, width 1,024, 32k vocab."
    },
    apprentice: {
      label: "+0 B Apprentice",
      hubMain: "4.17 GiB",
      hubSub: "+0 B · 424 switches",
      extract: 1.0,
      queries: 1.0,
      switches: 1.0,
      tiltX: -0.95,
      tiltY: -0.06,
      spin: 1.05,
      summary: "Stage 2 Switch Apprentice: 424 tail rows in blk.18–23 set scale d = 0.0 in-place (+0 bytes), lifting sealed recall to 98.67%."
    }
  };

  const PALETTE_HEX = [
    "#0f766e", "#1aa0b8", "#2f6fa8", "#c88a2e",
    "#c4652d", "#2ea38f", "#7b52bb", "#1e5f74"
  ];

  function hexToRgb01(hex) {
    const v = parseInt(hex.slice(1), 16);
    return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
  }

  function smoothAngles(angs, passes) {
    let a = angs.slice();
    for (let p = 0; p < passes; p++) {
      const b = a.slice();
      for (let i = 1; i < a.length - 1; i++) {
        const p0 = a[Math.max(0, i - 2)];
        const p1 = a[i - 1];
        const p2 = a[i];
        const p3 = a[i + 1];
        const p4 = a[Math.min(a.length - 1, i + 2)];
        b[i] = (p0 + 4 * p1 + 6 * p2 + 4 * p3 + p4) / 16;
      }
      a = b;
    }
    return a;
  }

  // Build deterministic geometry buffers from real mask JSON
  function buildGeometry() {
    const experts = []; // 3072 real experts
    const keptSets = MASK_DATA.experts.map((arr) => new Set(arr));

    for (let l = 0; l < 24; l++) {
      const t = l / 23;
      const { r, z } = bowlCoords(t);
      const twist = 0.62 * Math.pow(t, 1.35);
      const isLoop = l >= 6 && l <= 17;
      for (let e = 0; e < 128; e++) {
        const kept = keptSets[l].has(e);
        const th = (e / 128) * Math.PI * 2 + twist;
        // Deterministic per-expert discovery threshold so scrubbing queries reveals experts progressively!
        const hash = Math.abs(Math.sin(l * 127.1 + e * 311.7) * 43758.5453) % 1;
        const discoverAt = kept ? (0.04 + 0.82 * hash) : (0.12 + 0.72 * hash);
        const colHex = kept
          ? (isLoop ? "#0f766e" : (e % 3 === 0 ? "#1aa0b8" : "#1e5f74"))
          : (hash > 0.76 ? "#c88a2e" : "#7c786e");
        const rgb = hexToRgb01(colHex);
        experts.push({
          layer: l,
          expert: e,
          kept: kept ? 1 : 0,
          isLoop: isLoop ? 1 : 0,
          x: r * Math.cos(th),
          y: r * Math.sin(th),
          z: z,
          theta: th,
          r: r,
          discoverAt: discoverAt,
          rgb: rgb,
          kind: 0
        });
      }
    }

    // 424 real up_row_zero switch coordinates across blk.18 .. blk.23
    const switches = [];
    Object.keys(MASK_DATA.switches).forEach((lk) => {
      const l = parseInt(lk, 10);
      const rows = MASK_DATA.switches[lk];
      const t = (l + 0.22) / 23;
      const { r, z } = bowlCoords(Math.min(1.01, t));
      const twist = 0.62 * Math.pow(l / 23, 1.35);
      const swRgb = hexToRgb01("#c4452b");
      rows.forEach((rowIdx, idx) => {
        const th = (rowIdx / 1024) * Math.PI * 2 + twist;
        switches.push({
          layer: l,
          row: rowIdx,
          kept: 1,
          x: r * Math.cos(th),
          y: r * Math.sin(th),
          z: z + 0.012,
          theta: th,
          r: r,
          discoverAt: idx / Math.max(1, rows.length),
          rgb: swRgb,
          kind: 1
        });
      });
    });

    // 26 smooth calligraphic query ribbons anchored to real kept expert clusters
    const threads = [];
    const nThreads = 26;
    for (let ti = 0; ti < nThreads; ti++) {
      const baseE = ti * (128 / nThreads);
      const rawAngs = [];
      for (let l = 0; l < 24; l++) {
        const ks = MASK_DATA.experts[l];
        let bestE = ks[0];
        let bestD = 999;
        for (let k = 0; k < ks.length; k++) {
          const d = Math.min((ks[k] - baseE + 128) % 128, (baseE - ks[k] + 128) % 128);
          if (d < bestD) { bestD = d; bestE = ks[k]; }
        }
        const diff = ((bestE - baseE + 64) % 128) - 64;
        const twist = 0.62 * Math.pow(l / 23, 1.35);
        rawAngs.push(((baseE + diff * 0.6) / 128) * Math.PI * 2 + twist);
      }
      const sm = smoothAngles(rawAngs, 7);
      const pts = [];
      for (let l = 0; l < 24; l++) {
        const t = l / 23;
        const { r, z } = bowlCoords(t);
        pts.push([r * Math.cos(sm[l]), r * Math.sin(sm[l]), z, l]);
      }
      threads.push({
        id: ti,
        color: PALETTE_HEX[ti % PALETTE_HEX.length],
        appearAt: (ti * 0.6180339) % 1,
        pts: pts,
        endAngle: sm[23]
      });
    }

    return { experts, switches, threads, allPoints: experts.concat(switches) };
  }

  // Simple rotation matrix R = Ry(ty) * Rx(tx) * Rz(spin)
  function makeRotMatrix(tx, ty, spin) {
    const cx = Math.cos(tx), sx = Math.sin(tx);
    const cy = Math.cos(ty), sy = Math.sin(ty);
    const cz = Math.cos(spin), sz = Math.sin(spin);
    // Rz then Rx then Ry
    const m00 = cy * cz + sy * sx * sz;
    const m01 = -cy * sz + sy * sx * cz;
    const m02 = sy * cx;
    const m10 = cx * sz;
    const m11 = cx * cz;
    const m12 = -sx;
    const m20 = -sy * cz + cy * sx * sz;
    const m21 = sy * sz + cy * sx * cz;
    const m22 = cy * cx;
    return [m00, m01, m02, m10, m11, m12, m20, m21, m22];
  }

  function projectPoint(x, y, z, M, cx, cy, Rpx) {
    const rx = M[0] * x + M[1] * y + M[2] * z;
    const ry = M[3] * x + M[4] * y + M[5] * z;
    const rz = M[6] * x + M[7] * y + M[8] * z;
    const F = 2.95;
    const s = F / (F - rz);
    return { px: cx + rx * Rpx * s, py: cy - ry * Rpx * s, rz: rz, s: s };
  }

  function initWebGL(canvas, points) {
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: true,
      premultipliedAlpha: false,
      preserveDrawingBuffer: true
    });
    if (!gl) return null;

    const vsSrc = `
      attribute vec3 aPos;
      attribute vec3 aCol;
      attribute vec4 aMeta; // x=kept, y=kind(0=exp,1=sw), z=discoverAt, w=layerNorm
      uniform mat3 uRot;
      uniform vec2 uRes;
      uniform vec2 uCenter;
      uniform float uRpx;
      uniform float uDpr;
      uniform float uExtract;   // 0=base -> 1=extracted
      uniform float uQueries;   // 0..1 query progression
      uniform float uSwitches;  // 0..1 apprentice switches
      uniform float uHoverLayer;// -1 or 0..23
      uniform vec2 uPtr;        // pointer CSS coords (-9999 if idle)
      varying vec3 vCol;
      varying float vAlpha;
      varying float vSoft;      // 0=crisp watercolor, 1=soft optical bokeh blur
      varying float vSize;

      void main() {
        vec3 rot = uRot * aPos;
        float F = 2.95;
        float s = F / (F - rot.z);
        vec2 css = vec2(uCenter.x + rot.x * uRpx * s, uCenter.y - rot.y * uRpx * s);
        vec2 ndc = vec2((css.x / uRes.x) * 2.0 - 1.0, 1.0 - (css.y / uRes.y) * 2.0);
        gl_Position = vec4(ndc, 0.0, 1.0);

        float kept = aMeta.x;
        float kind = aMeta.y;
        float discAt = aMeta.z;
        float layerIdx = aMeta.w * 23.0;

        float nearPtr = exp(-dot(css - uPtr, css - uPtr) / (58.0 * 58.0));
        float onHoverRing = (uHoverLayer >= 0.0) ? (1.0 - smoothstep(0.0, 1.2, abs(layerIdx - uHoverLayer))) : 0.0;

        float baseSize = 3.6 * s;
        float alpha = 0.0;
        float soft = 0.0;
        vec3 col = aCol;

        if (kind < 0.5) {
          // MoE expert slot
          float revealed = smoothstep(discAt - 0.14, discAt + 0.14, uQueries);
          if (kept > 0.5) {
            // Kept expert: starts slate-muted in Base, locks razor-sharp teal as queries pass
            vec3 baseTone = vec3(0.36, 0.40, 0.44);
            col = mix(baseTone, aCol, clamp(uExtract * 0.55 + revealed * 0.85, 0.0, 1.0));
            alpha = mix(0.44, 0.84, clamp(uExtract * 0.5 + revealed * 0.65, 0.0, 1.0));
            baseSize = mix(3.4, 4.7, clamp(uExtract * 0.45 + revealed * 0.55, 0.0, 1.0)) * s;
            soft = 0.0;
            // Subtle dim if switches mode is active to let coral outer switches sing
            alpha *= mix(1.0, 0.78, uSwitches);
          } else {
            // Pruned background expert: starts visible in Base, optically BLURS and fades out as queries/extract rise!
            float blurAmt = clamp(uExtract * 0.72 + uQueries * 0.42, 0.0, 1.0);
            vec3 noiseTone = vec3(0.82, 0.54, 0.14);
            // Brief warm transient-noise flash during early probing!
            float transientFlash = sin(clamp(uQueries, 0.0, 1.0) * 3.14159) * (1.0 - uExtract * 0.5) * step(0.66, discAt);
            col = mix(vec3(0.46, 0.47, 0.48), noiseTone, transientFlash * 0.75);
            baseSize = mix(3.3, 12.5, blurAmt) * s;
            alpha = mix(0.40, 0.095, blurAmt) + transientFlash * 0.18;
            soft = blurAmt;
          }
        } else {
          // Real up_row_zero switch in blk.18..23
          float showSw = smoothstep(discAt * 0.45, discAt * 0.45 + 0.45, uSwitches);
          col = aCol;
          baseSize = (5.4 + 1.4 * showSw) * s;
          alpha = 0.92 * showSw;
          soft = 0.0;
        }

        // Hover ring & cursor magnification
        if (uHoverLayer >= 0.0) {
          alpha *= mix(0.32, 1.25, onHoverRing);
          baseSize *= mix(0.92, 1.38, onHoverRing);
        }
        baseSize *= (1.0 + 0.55 * nearPtr * (1.0 - soft * 0.7));
        alpha = clamp(alpha * (1.0 + 0.35 * nearPtr), 0.0, 0.96);

        gl_PointSize = max(1.0, baseSize * uDpr);
        vCol = col;
        vAlpha = alpha;
        vSoft = soft;
        vSize = baseSize;
      }
    `;

    const fsSrc = `
      precision mediump float;
      varying vec3 vCol;
      varying float vAlpha;
      varying float vSoft;
      varying float vSize;

      void main() {
        vec2 p = gl_PointCoord * 2.0 - 1.0;
        float d = length(p);
        if (d > 1.0) discard;

        // Crisp watercolor pigment pooling vs. silky Gaussian optical blur!
        float sharpCover = 1.0 - smoothstep(0.68, 1.0, d);
        float pool = (vSize > 3.2) ? mix(0.62, 1.0, smoothstep(0.18, 0.92, d)) : 1.0;
        float blurCover = exp(-3.6 * d * d) * (1.0 - d * d);

        float cover = mix(sharpCover * pool, blurCover, vSoft);
        float a = clamp(cover * vAlpha, 0.0, 1.0);
        // Multiplicative blending against parchment: (1,1,1) = invisible, vCol = pigmented
        vec3 multCol = mix(vec3(1.0), vCol, a);
        gl_FragColor = vec4(multCol, 1.0);
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
      return sh;
    }
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    const n = points.length;
    const posArr = new Float32Array(n * 3);
    const colArr = new Float32Array(n * 3);
    const metaArr = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const pt = points[i];
      posArr[i * 3] = pt.x; posArr[i * 3 + 1] = pt.y; posArr[i * 3 + 2] = pt.z;
      colArr[i * 3] = pt.rgb[0]; colArr[i * 3 + 1] = pt.rgb[1]; colArr[i * 3 + 2] = pt.rgb[2];
      metaArr[i * 4] = pt.kept;
      metaArr[i * 4 + 1] = pt.kind;
      metaArr[i * 4 + 2] = pt.discoverAt;
      metaArr[i * 4 + 3] = pt.layer / 23;
    }

    function mkBuf(data) {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return b;
    }
    const bufs = { pos: mkBuf(posArr), col: mkBuf(colArr), meta: mkBuf(metaArr) };
    const locs = {
      aPos: gl.getAttribLocation(prog, "aPos"),
      aCol: gl.getAttribLocation(prog, "aCol"),
      aMeta: gl.getAttribLocation(prog, "aMeta"),
      uRot: gl.getUniformLocation(prog, "uRot"),
      uRes: gl.getUniformLocation(prog, "uRes"),
      uCenter: gl.getUniformLocation(prog, "uCenter"),
      uRpx: gl.getUniformLocation(prog, "uRpx"),
      uDpr: gl.getUniformLocation(prog, "uDpr"),
      uExtract: gl.getUniformLocation(prog, "uExtract"),
      uQueries: gl.getUniformLocation(prog, "uQueries"),
      uSwitches: gl.getUniformLocation(prog, "uSwitches"),
      uHoverLayer: gl.getUniformLocation(prog, "uHoverLayer"),
      uPtr: gl.getUniformLocation(prog, "uPtr")
    };

    gl.useProgram(prog);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.DST_COLOR, gl.ZERO);

    return {
      gl, n,
      render(st) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(BG_RGB[0], BG_RGB[1], BG_RGB[2], 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(prog);

        gl.bindBuffer(gl.ARRAY_BUFFER, bufs.pos);
        gl.enableVertexAttribArray(locs.aPos);
        gl.vertexAttribPointer(locs.aPos, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, bufs.col);
        gl.enableVertexAttribArray(locs.aCol);
        gl.vertexAttribPointer(locs.aCol, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, bufs.meta);
        gl.enableVertexAttribArray(locs.aMeta);
        gl.vertexAttribPointer(locs.aMeta, 4, gl.FLOAT, false, 0, 0);

        // Column-major mat3 for GLSL
        const M = st.M;
        gl.uniformMatrix3fv(locs.uRot, false, new Float32Array([
          M[0], M[3], M[6],
          M[1], M[4], M[7],
          M[2], M[5], M[8]
        ]));
        gl.uniform2f(locs.uRes, st.cssW, st.cssH);
        gl.uniform2f(locs.uCenter, st.cx, st.cy);
        gl.uniform1f(locs.uRpx, st.Rpx);
        gl.uniform1f(locs.uDpr, st.dpr);
        gl.uniform1f(locs.uExtract, st.extract);
        gl.uniform1f(locs.uQueries, st.queries);
        gl.uniform1f(locs.uSwitches, st.switches);
        gl.uniform1f(locs.uHoverLayer, st.hoverLayer);
        gl.uniform2f(locs.uPtr, st.ptrX, st.ptrY);

        gl.drawArrays(gl.POINTS, 0, n);
      }
    };
  }

  function mountHeroBowl() {
    const root = document.getElementById("chantless-hero-bowl");
    if (!root) return;

    const dustCanvas = root.querySelector("#hero-bowl-dust");
    const ringCanvas = root.querySelector("#hero-bowl-rings");
    const readoutEl  = document.getElementById("hero-bowl-readout");
    const sliderWrap = document.getElementById("hero-query-slider-wrap");
    const sliderEl   = document.getElementById("hero-query-slider");
    const sliderVal  = document.getElementById("hero-query-val");
    const stageBtns  = Array.from(document.querySelectorAll("[data-bowl-stage]"));
    const phraseLinks = Array.from(document.querySelectorAll("[data-bowl-trigger]"));
    if (!dustCanvas || !ringCanvas) return;

    const geom = buildGeometry();
    const glRenderer = initWebGL(dustCanvas, geom.allPoints);
    const ctx = ringCanvas.getContext("2d");
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Smooth animation state — starts in Apprentice or gently settles from Probing -> Apprentice
    let activeStage = "apprentice";
    const cur = {
      extract: reducedMotion ? 1.0 : 0.15,
      queries: reducedMotion ? 1.0 : 0.15,
      switches: reducedMotion ? 1.0 : 0.0,
      tiltX: -0.92,
      tiltY: 0.08,
      spin: reducedMotion ? 1.05 : 0.55
    };
    const tgt = {
      extract: STAGE_META.apprentice.extract,
      queries: STAGE_META.apprentice.queries,
      switches: STAGE_META.apprentice.switches,
      tiltX: STAGE_META.apprentice.tiltX,
      tiltY: STAGE_META.apprentice.tiltY,
      spin: STAGE_META.apprentice.spin
    };

    let cssW = 760, cssH = 490, dpr = 1;
    let ptrX = -9999, ptrY = -9999;
    let dragActive = false, dragLastX = 0, dragLastY = 0;
    let pointerInside = false;
    let userTiltX = 0, userTiltY = 0, userSpin = 0;
    let ambientSpin = 0;
    let hoverLayer = -1;
    let needsRender = true;
    let lastTs = performance.now();

    function resize() {
      const rect = root.getBoundingClientRect();
      // Match the layout box so narrow hero columns cannot paint over the controls.
      cssW = Math.max(1, rect.width);
      cssH = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      [dustCanvas, ringCanvas].forEach((c) => {
        c.width = Math.round(cssW * dpr);
        c.height = Math.round(cssH * dpr);
        c.style.width = cssW + "px";
        c.style.height = cssH + "px";
      });
      needsRender = true;
    }

    function queriesFromNorm(qNorm) {
      return Math.max(1, Math.round(Math.pow(1000, Math.max(0, Math.min(1, qNorm)))));
    }

    function setStage(name, customQueryVal) {
      const meta = STAGE_META[name];
      if (!meta) return;
      activeStage = name;
      tgt.extract = meta.extract;
      tgt.queries = (typeof customQueryVal === "number") ? customQueryVal : meta.queries;
      tgt.switches = meta.switches;
      tgt.tiltX = meta.tiltX;
      tgt.tiltY = meta.tiltY;
      tgt.spin = meta.spin;
      userTiltX *= 0.25;
      userTiltY *= 0.25;

      stageBtns.forEach((b) => {
        const on = b.getAttribute("data-bowl-stage") === name;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (sliderWrap) {
        sliderWrap.hidden = (name !== "probing");
      }
      if (sliderEl && name === "probing" && typeof customQueryVal === "number") {
        const qCount = queriesFromNorm(customQueryVal);
        if (sliderVal) sliderVal.textContent = qCount.toLocaleString() + (qCount === 1 ? " query" : " queries");
      }
      if (readoutEl) readoutEl.textContent = meta.summary;
      needsRender = true;
    }

    stageBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const st = btn.getAttribute("data-bowl-stage");
        if (st === "probing" && sliderEl) {
          const qNorm = parseFloat(sliderEl.value) / 100;
          setStage("probing", qNorm);
        } else {
          setStage(st);
        }
      });
    });

    if (sliderEl) {
      sliderEl.addEventListener("input", () => {
        const qNorm = parseFloat(sliderEl.value) / 100;
        const qCount = queriesFromNorm(qNorm);
        if (sliderVal) sliderVal.textContent = qCount.toLocaleString() + (qCount === 1 ? " query" : " queries");
        tgt.queries = qNorm;
        tgt.extract = 0.15 + 0.85 * qNorm;
        tgt.switches = 0.0;
        if (readoutEl) {
          readoutEl.textContent = qCount <= 5
            ? `At ${qCount.toLocaleString()} ${qCount === 1 ? "query" : "queries"}: coincidental bystanders still sharp alongside true experts.`
            : qCount < 150
              ? `At ${qCount.toLocaleString()} queries: recurring task experts sharpen into teal while unused experts blur out.`
              : `At ${qCount.toLocaleString()} queries: all 1,152 kept experts lock sharp; 1,920 pruned experts blur into background haze.`;
        }
        needsRender = true;
      });
    }

    // Headline/deck phrase hover triggers (Goodfire-style editorial link)
    phraseLinks.forEach((el) => {
      const st = el.getAttribute("data-bowl-trigger");
      el.addEventListener("mouseenter", () => {
        if (document.body.classList.contains("free-edit-mode")) return;
        setStage(st);
      });
      el.addEventListener("focus", () => {
        if (document.body.classList.contains("free-edit-mode")) return;
        setStage(st);
      });
    });

    // Pointer hover ring detection + gentle drag-to-tilt
    ringCanvas.addEventListener("pointerdown", (e) => {
      dragActive = true;
      dragLastX = e.clientX;
      dragLastY = e.clientY;
      ringCanvas.setPointerCapture(e.pointerId);
    });
    ringCanvas.addEventListener("pointerup", () => { dragActive = false; });
    ringCanvas.addEventListener("pointercancel", () => { dragActive = false; });
    ringCanvas.addEventListener("pointerleave", () => {
      dragActive = false;
      pointerInside = false;
      ptrX = -9999; ptrY = -9999;
      hoverLayer = -1;
      needsRender = true;
    });
    ringCanvas.addEventListener("pointermove", (e) => {
      pointerInside = true;
      const rect = ringCanvas.getBoundingClientRect();
      ptrX = e.clientX - rect.left;
      ptrY = e.clientY - rect.top;
      if (dragActive) {
        const dx = e.clientX - dragLastX;
        const dy = e.clientY - dragLastY;
        dragLastX = e.clientX; dragLastY = e.clientY;
        userSpin += dx * 0.008;
        userTiltX = Math.max(-0.36, Math.min(0.45, userTiltX + dy * 0.005));
      }
      // Estimate closest concentric ring under pointer
      const cx = cssW * 0.5;
      const cy = cssH * 0.55;
      const Rpx = Math.min(cssW * 0.41, cssH * 0.54);
      const M = makeRotMatrix(cur.tiltX + userTiltX, cur.tiltY + userTiltY, cur.spin + userSpin + ambientSpin);
      let bestL = -1, bestDist = 18;
      for (let l = 0; l < 24; l++) {
        const { r, z } = bowlCoords(l / 23);
        for (let k = 0; k < 24; k++) {
          const th = (k / 24) * Math.PI * 2;
          const p = projectPoint(r * Math.cos(th), r * Math.sin(th), z, M, cx, cy, Rpx);
          const d = Math.hypot(p.px - ptrX, p.py - ptrY);
          if (d < bestDist) { bestDist = d; bestL = l; }
        }
      }
      hoverLayer = bestL;
      needsRender = true;
    });

    function drawHaloText(text, x, y, font, fill, align, haloW) {
      ctx.save();
      ctx.font = font;
      ctx.textAlign = align || "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.lineWidth = haloW || 4.0;
      ctx.strokeStyle = BG_HEX;
      ctx.strokeText(text, x, y);
      ctx.fillStyle = fill;
      ctx.fillText(text, x, y);
      ctx.restore();
    }

    function draw2D(st) {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      const { cx, cy, Rpx, M } = st;
      const rim = bowlCoords(1.045);
      const rimR = rim.r;
      const rimZ = rim.z;
      const hubBase = bowlCoords(0);

      // 1. Concave porcelain bowl exterior underside silhouette + interior radial basin shading
      // Compute outer bowl lower belly curve (bottom silhouette from hub well curving up to rim)
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const th = (i / 140) * Math.PI * 2;
        const p = projectPoint(rimR * Math.cos(th), rimR * Math.sin(th), rimZ, M, cx, cy, Rpx);
        if (i === 0) ctx.moveTo(p.px, p.py); else ctx.lineTo(p.px, p.py);
      }
      ctx.closePath();
      const hubScreen = projectPoint(0, 0, hubBase.z, M, cx, cy, Rpx);
      // Offset concave basin shading: deeper warm shadow in the recessed well, lighter sunlit rim
      const grad = ctx.createRadialGradient(
        hubScreen.px, hubScreen.py + Rpx * 0.08, Rpx * 0.08,
        cx, cy - Rpx * 0.06, Rpx * 1.06
      );
      grad.addColorStop(0, "rgba(196, 174, 140, 0.34)");
      grad.addColorStop(0.45, "rgba(220, 202, 174, 0.18)");
      grad.addColorStop(0.82, "rgba(236, 224, 204, 0.10)");
      grad.addColorStop(1, "rgba(205, 185, 154, 0.28)");
      ctx.globalCompositeOperation = "multiply";
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      // Subtle bowl underside shadow arc beneath the front belly for unmistakable 3D bowl volume
      ctx.save();
      const footP = projectPoint(0, 0, hubBase.z - 0.14, M, cx, cy, Rpx);
      const shadowGrad = ctx.createRadialGradient(
        footP.px, footP.py + Rpx * 0.18, Rpx * 0.05,
        footP.px, footP.py + Rpx * 0.18, Rpx * 0.72
      );
      shadowGrad.addColorStop(0, "rgba(29, 39, 42, 0.09)");
      shadowGrad.addColorStop(0.6, "rgba(29, 39, 42, 0.03)");
      shadowGrad.addColorStop(1, "rgba(29, 39, 42, 0)");
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(footP.px, footP.py + Rpx * 0.20, Rpx * 0.68, Rpx * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. 256 Swiss-instrument outer rim ticks in 3 length tiers
      ctx.save();
      for (let i = 0; i < 256; i++) {
        const th = (i / 256) * Math.PI * 2;
        const lenScale = (i % 16 === 0) ? 1.036 : (i % 4 === 0 ? 1.021 : 1.012);
        const p1 = projectPoint(rimR * Math.cos(th), rimR * Math.sin(th), rimZ, M, cx, cy, Rpx);
        const p2 = projectPoint(rimR * lenScale * Math.cos(th), rimR * lenScale * Math.sin(th), rimZ + 0.02, M, cx, cy, Rpx);
        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.strokeStyle = i % 16 === 0 ? "rgba(29,39,42,0.52)" : (i % 4 === 0 ? "rgba(29,39,42,0.26)" : "rgba(29,39,42,0.13)");
        ctx.lineWidth = i % 16 === 0 ? 0.9 : 0.6;
        ctx.stroke();
      }
      ctx.restore();

      // 3. 24 concentric concave bowl rings (middle 12 looped layers tinted faint teal)
      for (let l = 0; l < 24; l++) {
        const { r, z } = bowlCoords(l / 23);
        const isHover = (l === hoverLayer);
        const isBound = (l === 0 || l === 6 || l === 17 || l === 23);
        const isTail = (l >= 18 && cur.switches > 0.35);

        ctx.beginPath();
        for (let i = 0; i <= 108; i++) {
          const th = (i / 108) * Math.PI * 2;
          const p = projectPoint(r * Math.cos(th), r * Math.sin(th), z, M, cx, cy, Rpx);
          if (i === 0) ctx.moveTo(p.px, p.py); else ctx.lineTo(p.px, p.py);
        }
        if (isHover) {
          ctx.strokeStyle = isTail ? "rgba(196,69,43,0.88)" : "rgba(15,118,110,0.88)";
          ctx.lineWidth = 1.65;
        } else if (isBound) {
          ctx.strokeStyle = (l === 6 || l === 17) ? "rgba(15,118,110,0.34)" : "rgba(29,39,42,0.38)";
          ctx.lineWidth = 0.95;
        } else if (l % 3 === 0) {
          ctx.strokeStyle = isTail ? "rgba(196,69,43,0.24)" : "rgba(29,39,42,0.14)";
          ctx.lineWidth = 0.65;
        } else {
          ctx.strokeStyle = "rgba(29,39,42,0.06)";
          ctx.lineWidth = 0.5;
        }
        ctx.stroke();
      }

      // 4. Outer bowl rim split front lip (crisp 1.8px) vs back lip (delicate 0.65px)
      for (let seg = 0; seg < 140; seg++) {
        const th1 = (seg / 140) * Math.PI * 2;
        const th2 = ((seg + 1) / 140) * Math.PI * 2;
        const p1 = projectPoint(rimR * Math.cos(th1), rimR * Math.sin(th1), rimZ, M, cx, cy, Rpx);
        const p2 = projectPoint(rimR * Math.cos(th2), rimR * Math.sin(th2), rimZ, M, cx, cy, Rpx);
        const front = (p1.rz + p2.rz) > 0.08;
        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.strokeStyle = front ? "rgba(29,39,42,0.78)" : "rgba(29,39,42,0.28)";
        ctx.lineWidth = front ? 1.75 : 0.65;
        ctx.stroke();
      }

      // 5. Fallback 2D dots if WebGL unavailable
      if (!glRenderer) {
        ctx.save();
        ctx.globalCompositeOperation = "multiply";
        for (let i = 0; i < geom.experts.length; i++) {
          const pt = geom.experts[i];
          const p = projectPoint(pt.x, pt.y, pt.z, M, cx, cy, Rpx);
          if (!pt.kept && cur.extract > 0.7) continue;
          ctx.beginPath();
          ctx.arc(p.px, p.py, (pt.kept ? 1.9 : 1.5) * p.s, 0, Math.PI * 2);
          ctx.fillStyle = pt.kept ? "rgba(15,118,110,0.68)" : "rgba(130,126,118,0.22)";
          ctx.fill();
        }
        if (cur.switches > 0.1) {
          for (let i = 0; i < geom.switches.length; i++) {
            const sw = geom.switches[i];
            const p = projectPoint(sw.x, sw.y, sw.z, M, cx, cy, Rpx);
            ctx.beginPath();
            ctx.arc(p.px, p.py, 2.0 * p.s, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(196,69,43," + (0.85 * cur.switches).toFixed(2) + ")";
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // 6. Smooth calligraphic multiplicative query ribbons
      const ribbonVis = Math.max(0.08, cur.queries * 0.92);
      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      for (let ti = 0; ti < geom.threads.length; ti++) {
        const th = geom.threads[ti];
        const show = Math.max(0, Math.min(1, (cur.queries - th.appearAt * 0.65) * 2.4));
        const a = (0.06 + 0.34 * show) * ribbonVis * (hoverLayer >= 0 ? 0.45 : 1.0);
        if (a < 0.02) continue;
        const pts = th.pts.map((q) => projectPoint(q[0], q[1], q[2], M, cx, cy, Rpx));
        ctx.beginPath();
        ctx.moveTo(pts[0].px, pts[0].py);
        for (let i = 1; i < pts.length - 1; i++) {
          const mx = (pts[i].px + pts[i + 1].px) * 0.5;
          const my = (pts[i].py + pts[i + 1].py) * 0.5;
          ctx.quadraticCurveTo(pts[i].px, pts[i].py, mx, my);
        }
        ctx.lineTo(pts[pts.length - 1].px, pts[pts.length - 1].py);
        ctx.strokeStyle = th.color;
        ctx.globalAlpha = a;
        ctx.lineWidth = 0.95;
        ctx.stroke();
      }
      ctx.restore();

      // 7. Open parchment hub sitting physically down in the recessed center well of the bowl
      const hubR = cssW < 480 ? 0.215 : 0.195;
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const th = (i / 72) * Math.PI * 2;
        const p = projectPoint(hubR * Math.cos(th), hubR * Math.sin(th), hubBase.z, M, cx, cy, Rpx);
        if (i === 0) ctx.moveTo(p.px, p.py); else ctx.lineTo(p.px, p.py);
      }
      ctx.closePath();
      ctx.fillStyle = BG_HEX;
      ctx.fill();
      ctx.strokeStyle = "rgba(29,39,42,0.44)";
      ctx.lineWidth = 1.0;
      ctx.stroke();

      const hubP = projectPoint(0, 0, hubBase.z, M, cx, cy, Rpx);
      const meta = STAGE_META[activeStage];
      let mainTxt = meta.hubMain;
      let subTxt = meta.hubSub;
      if (activeStage === "probing") {
        const qCount = queriesFromNorm(tgt.queries);
        mainTxt = qCount.toLocaleString() + (qCount === 1 ? " query" : " queries");
        subTxt = qCount < 150 ? "blurring noise" : "circuit sharp";
      }
      const mainFs = cssW < 480 ? 11.5 : 13.5;
      const subFs = cssW < 480 ? 8.2 : 9.0;
      drawHaloText(mainTxt, hubP.px, hubP.py - 5, `600 ${mainFs}px Georgia, serif`, "#1d272a", "center", 4.5);
      drawHaloText(subTxt, hubP.px, hubP.py + 9, `500 ${subFs}px -apple-system, sans-serif`, "#525866", "center", 3.5);
      ctx.restore();

      // 8. Radial layer tick ruler curving up the concave bowl wall (fixed world-left angle so it stays readable while bowl rotates!)
      const totalSpin = cur.spin + userSpin + ambientSpin;
      const rulerTh = 2.15 - totalSpin;
      const rp0 = projectPoint(hubR * Math.cos(rulerTh), hubR * Math.sin(rulerTh), hubBase.z, M, cx, cy, Rpx);
      const rpEnd = bowlCoords(1.0);
      ctx.beginPath();
      ctx.moveTo(rp0.px, rp0.py);
      for (let l = 1; l <= 23; l++) {
        const bc = bowlCoords(l / 23);
        const p = projectPoint(bc.r * Math.cos(rulerTh), bc.r * Math.sin(rulerTh), bc.z, M, cx, cy, Rpx);
        ctx.lineTo(p.px, p.py);
      }
      ctx.strokeStyle = "rgba(29,39,42,0.32)";
      ctx.lineWidth = 0.75;
      ctx.stroke();
      [6, 12, 18, 23].forEach((l) => {
        const bc = bowlCoords(l / 23);
        const p = projectPoint(bc.r * Math.cos(rulerTh), bc.r * Math.sin(rulerTh), bc.z, M, cx, cy, Rpx);
        drawHaloText("L" + l, p.px, p.py, "600 9.5px ui-monospace, Menlo, monospace", "#1d272a", "center", 4.2);
      });

      // 9. Delicate rim semantic labels (fixed gently around the bowl rim so they stay legible while the bowl spins slowly)
      const isCompact = cssW < 480;
      const rimLabels = isCompact ? [
        { th: 0.45 - totalSpin,  txt: "Q8_0 · Q3_K", col: "#1e5f74" },
        { th: 2.65 - totalSpin,  txt: "3× loop", col: "#2f6fa8" },
        { th: -0.55 - totalSpin, txt: "48/128 MoE", col: "#0f766e" },
        { th: -2.20 - totalSpin, txt: "424 switches", col: cur.switches > 0.35 ? "#b91c1c" : "#7b786e" }
      ] : [
        { th: -0.42 - totalSpin, txt: "48 / 128 MoE kept", col: "#0f766e" },
        { th: 0.62 - totalSpin,  txt: "Q8_0 attn · Q3_K ffn", col: "#1e5f74" },
        { th: 2.75 - totalSpin,  txt: "middle 12 floors × 3 loop", col: "#2f6fa8" },
        { th: -2.30 - totalSpin, txt: "blk.18–23 · 424 switches off", col: cur.switches > 0.35 ? "#b91c1c" : "#7b786e" }
      ];
      const lblFont = isCompact ? "500 9.8px Georgia, serif" : "500 11px Georgia, serif";
      ctx.save();
      ctx.font = lblFont;
      rimLabels.forEach((lbl) => {
        const p = projectPoint(rimR * 1.09 * Math.cos(lbl.th), rimR * 1.09 * Math.sin(lbl.th), rimZ + 0.03, M, cx, cy, Rpx);
        const tw = ctx.measureText(lbl.txt).width;
        const pad = 12;
        let x = p.px;
        let align = "center";
        if (x - tw / 2 < pad) { x = pad; align = "left"; }
        else if (x + tw / 2 > cssW - pad) { x = cssW - pad; align = "right"; }
        const y = Math.max(16, Math.min(cssH - 14, p.py));
        drawHaloText(lbl.txt, x, y, lblFont, lbl.col, align, 4.5);
      });
      ctx.restore();

      // 10. Tier-1 Leader Callout for hovered ring OR Apprentice row 4 spotlight
      if (hoverLayer >= 0) {
        const bc = bowlCoords(hoverLayer / 23);
        const swCount = (MASK_DATA.switches[String(hoverLayer)] || []).length;
        const tag = swCount > 0
          ? `blk.${hoverLayer} · Q8_0 / Q3_K · 48/128 experts · ${swCount} switches off`
          : `blk.${hoverLayer} · Q8_0 attn / Q3_K ffn · 48/128 experts` + (hoverLayer >= 6 && hoverLayer <= 17 ? " · 3× loop" : "");
        const anchor = projectPoint(bc.r * Math.cos(-0.2 - totalSpin), bc.r * Math.sin(-0.2 - totalSpin), bc.z, M, cx, cy, Rpx);
        drawHaloText(tag, Math.min(cssW - 14, Math.max(14, cssW * 0.5)), 18, "600 11.5px -apple-system, sans-serif", swCount > 0 ? "#991b1b" : "#0f766e", "center", 5.0);
        ctx.beginPath();
        ctx.arc(anchor.px, anchor.py, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = swCount > 0 ? "#c4452b" : "#0f766e";
        ctx.fill();
        ctx.strokeStyle = BG_HEX;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      } else if (cur.switches > 0.72) {
        const bc = bowlCoords(18.22 / 23);
        const th = (4 / 1024) * Math.PI * 2 + 0.62 * Math.pow(18 / 23, 1.35);
        const pt = projectPoint(bc.r * Math.cos(th), bc.r * Math.sin(th), bc.z + 0.012, M, cx, cy, Rpx);
        const lx = Math.max(18, Math.min(cssW - 18, pt.px + (pt.px > cssW * 0.5 ? -26 : 26)));
        const ly = Math.max(24, Math.min(cssH - 20, pt.py - 24));
        ctx.beginPath();
        ctx.moveTo(pt.px, pt.py);
        ctx.lineTo(lx, ly + 3);
        ctx.strokeStyle = "rgba(196,69,43,0.68)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, 4.4, 0, Math.PI * 2);
        ctx.fillStyle = "#c4452b";
        ctx.fill();
        ctx.strokeStyle = BG_HEX;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        drawHaloText("row 4 · blk.18 · d = 0.0 (+0 B)", lx, ly, "600 10.5px -apple-system, sans-serif", "#991b1b", lx > cssW * 0.5 ? "right" : "left", 4.5);
      }

      ctx.restore();
    }

    function frame(ts) {
      const dt = Math.min(64, Math.max(1, ts - lastTs));
      lastTs = ts;
      const k = reducedMotion ? 1.0 : (1 - Math.exp(-dt / 240));
      let moving = false;

      // Gentle slow continuous rotation (~1 revolution / 70s); pauses automatically while hovering or dragging
      if (!reducedMotion && !dragActive && !pointerInside) {
        ambientSpin += (dt / 1000) * 0.09;
        moving = true;
      }

      ["extract", "queries", "switches", "tiltX", "tiltY", "spin"].forEach((prop) => {
        const diff = tgt[prop] - cur[prop];
        if (Math.abs(diff) > 0.0008) {
          cur[prop] += diff * k;
          moving = true;
        } else {
          cur[prop] = tgt[prop];
        }
      });

      if (moving || needsRender) {
        needsRender = false;
        const cx = cssW * 0.5;
        const cy = cssH * 0.55;
        const Rpx = Math.min(cssW * 0.40, cssH * 0.53);
        const M = makeRotMatrix(cur.tiltX + userTiltX, cur.tiltY + userTiltY, cur.spin + userSpin + ambientSpin);
        const st = {
          M, cssW, cssH, cx, cy, Rpx, dpr,
          extract: cur.extract,
          queries: cur.queries,
          switches: cur.switches,
          hoverLayer, ptrX, ptrY
        };
        if (glRenderer) glRenderer.render(st);
        draw2D(st);
      }
      requestAnimationFrame(frame);
    }

    resize();
    setStage("apprentice");
    window.addEventListener("resize", resize);
    requestAnimationFrame(frame);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountHeroBowl);
  } else {
    mountHeroBowl();
  }
})();
