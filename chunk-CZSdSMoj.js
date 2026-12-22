import{r as a}from"./chunk-DNSeTzRq.js";import{$ as uu,C as Wt,E as aa,I as hl,K as ra,L as il,M as dl,P as fa,c as Hi,d as Mn,et as vl,g as Rl,i as D,it as yl,j as cl,k as be,l as Ln,n as Be,nt as xl,o as El,s as Ge$1,t as Al,x as Us,y as Ty}from"./chunk-23vErqzu.js";var Z=[{t:0,sky:new Wt(10412287),fog:new Wt(12381183),fogDensity:.012,hemiSky:new Wt(16252159),hemiGround:new Wt(10405768),hemiIntensity:1.25,sunColor:new Wt(16775142),sunIntensity:1.95,fillColor:new Wt(10148095),fillIntensity:.55,starsOpacity:0,exposure:1.08,windowGlow:0,waterShallow:new Wt(4973559),waterDeep:new Wt(1474744),waterCrest:new Wt(15137791)},{t:.35,sky:new Wt(16757888),fog:new Wt(16763294),fogDensity:.016,hemiSky:new Wt(16765606),hemiGround:new Wt(6047544),hemiIntensity:.88,sunColor:new Wt(16751186),sunIntensity:1.55,fillColor:new Wt(8942776),fillIntensity:.42,starsOpacity:.32,exposure:1,windowGlow:.72,waterShallow:new Wt(4896201),waterDeep:new Wt(2056074),waterCrest:new Wt(16769474)},{t:.65,sky:new Wt(792883),fog:new Wt(1057088),fogDensity:.02,hemiSky:new Wt(3758228),hemiGround:new Wt(1319214),hemiIntensity:.48,sunColor:new Wt(11454719),sunIntensity:.92,fillColor:new Wt(2967674),fillIntensity:.32,starsOpacity:.95,exposure:.95,windowGlow:1,waterShallow:new Wt(1795727),waterDeep:new Wt(599106),waterCrest:new Wt(9222376)},{t:1,sky:new Wt(10412287),fog:new Wt(12381183),fogDensity:.012,hemiSky:new Wt(16252159),hemiGround:new Wt(10405768),hemiIntensity:1.25,sunColor:new Wt(16775142),sunIntensity:1.95,fillColor:new Wt(10148095),fillIntensity:.55,starsOpacity:0,exposure:1.08,windowGlow:0,waterShallow:new Wt(4973559),waterDeep:new Wt(1474744),waterCrest:new Wt(15137791)}];function j(t,e,o){return{t:t.t,sky:e?.sky!==void 0?new Wt(e.sky):t.sky.clone(),fog:e?.fog!==void 0?new Wt(e.fog):t.fog.clone(),fogDensity:e?.fogDensity??t.fogDensity,hemiSky:e?.hemiSky!==void 0?new Wt(e.hemiSky):t.hemiSky.clone(),hemiGround:e?.hemiGround!==void 0?new Wt(e.hemiGround):t.hemiGround.clone(),hemiIntensity:e?.hemiIntensity??t.hemiIntensity,sunColor:e?.sunColor!==void 0?new Wt(e.sunColor):t.sunColor.clone(),sunIntensity:e?.sunIntensity??t.sunIntensity,fillColor:e?.fillColor!==void 0?new Wt(e.fillColor):t.fillColor.clone(),fillIntensity:e?.fillIntensity??t.fillIntensity,starsOpacity:e?.starsOpacity??t.starsOpacity,exposure:e?.exposure??t.exposure,windowGlow:e?.windowGlow??t.windowGlow,waterShallow:e?.waterShallow!==void 0?new Wt(e.waterShallow):o?.useDayNightTint===!1?new Wt(o.shallowColor):t.waterShallow.clone(),waterDeep:e?.waterDeep!==void 0?new Wt(e.waterDeep):o?.useDayNightTint===!1?new Wt(o.deepColor):t.waterDeep.clone(),waterCrest:e?.waterCrest!==void 0?new Wt(e.waterCrest):o?.useDayNightTint===!1?new Wt(o.crestColor):t.waterCrest.clone()}}function pe(t){let e=t.atmosphere;return[j(Z[0],e?.day,t.surface),j(Z[1],e?.sunset,t.surface),j(Z[2],e?.night,t.surface),j(Z[3],e?.day,t.surface)]}var we={day:0,sunset:.35,night:.65};var Se=90;var me=class{get windowGlow(){return this._windowGlow}get sunColor(){return this._sunLight.color}constructor(e,o,r,a$1=a,s={}){this._scene=e,this._renderer=o,this._waterUniforms=r,this._options=s,this._backgroundColor=new Wt(10412287),this._mode=`day`,this._cycleT=0,this._windowGlow=0,this._needsApply=!0,this._keyframes=pe(a$1),this._scene.background=this._backgroundColor,this._hemiLight=new El(16252159,10405768,1.25),this._hemiLight.position.set(0,25,0),this._scene.add(this._hemiLight),this._sunLight=new Rl(16775142,1.95),this._sunLight.position.set(14,22,12),this._sunLight.castShadow=!0;let i=this._options.shadowMapSize??1024;this._sunLight.shadow.mapSize.set(i,i),this._sunLight.shadow.camera.near=2,this._sunLight.shadow.camera.far=65;let d=this._options.shadowBounds??18;this._sunLight.shadow.camera.left=-d,this._sunLight.shadow.camera.right=d,this._sunLight.shadow.camera.top=d,this._sunLight.shadow.camera.bottom=-d,this._sunLight.shadow.bias=-5e-4,this._scene.add(this._sunLight),this._fillLight=new Rl(10148095,.55),this._fillLight.position.set(-14,10,-10),this._scene.add(this._fillLight);let{points:u,material:l}=this.createStarDome();this._stars=u,this._starsMaterial=l,this._scene.add(this._stars),this.applyAt(this._cycleT)}setSkin(e){this._keyframes=pe(e),this._needsApply=!0,this.applyAt(this._cycleT)}setMode(e,o=!1){if(!(this._mode===e&&!o)){if(this._mode=e,o&&e!==`auto`){this._cycleT=we[e],this.applyAt(this._cycleT),this._needsApply=!1;return}this._needsApply=!0}}update(e){if(this._mode===`auto`)return this._cycleT=(this._cycleT+e/Se)%1,this.applyAt(this._cycleT),this._needsApply=!1,!0;let o=we[this._mode],r=o-this._cycleT;if(r>.5&&(r-=1),r<-.5&&(r+=1),Math.abs(r)<5e-4)return!this._needsApply&&this._cycleT===o?!1:(this._cycleT=o,this.applyAt(this._cycleT),this._needsApply=!1,!0);let a=Math.min(e*1.6,1);return this._cycleT=(this._cycleT+r*a+1)%1,this.applyAt(this._cycleT),this._needsApply=!1,!0}applyAt(e){let o=this._keyframes[0],r=this._keyframes[this._keyframes.length-1];for(let i=0;i<this._keyframes.length-1;i++)if(e>=this._keyframes[i].t&&e<=this._keyframes[i+1].t){o=this._keyframes[i],r=this._keyframes[i+1];break}let a=Math.max(r.t-o.t,1e-4),s=(e-o.t)/a;if(this._backgroundColor.copy(o.sky).lerp(r.sky,s),this._scene.fog instanceof il&&(this._scene.fog.color.copy(o.fog).lerp(r.fog,s),this._scene.fog.density=uu.lerp(o.fogDensity,r.fogDensity,s)),this._hemiLight.color.copy(o.hemiSky).lerp(r.hemiSky,s),this._hemiLight.groundColor.copy(o.hemiGround).lerp(r.hemiGround,s),this._hemiLight.intensity=uu.lerp(o.hemiIntensity,r.hemiIntensity,s),this._sunLight.color.copy(o.sunColor).lerp(r.sunColor,s),this._sunLight.intensity=uu.lerp(o.sunIntensity,r.sunIntensity,s),this._options.sunPosition)this._options.sunPosition(e,this._sunLight.position);else{let i=e*Math.PI*2+.65;this._sunLight.position.set(Math.cos(i)*18,11+Math.abs(Math.sin(i))*13,Math.sin(i)*14)}this._fillLight.color.copy(o.fillColor).lerp(r.fillColor,s),this._fillLight.intensity=uu.lerp(o.fillIntensity,r.fillIntensity,s),this._starsMaterial.opacity=uu.lerp(o.starsOpacity,r.starsOpacity,s),this._stars.visible=this._starsMaterial.opacity>.02,this._renderer.toneMappingExposure=uu.lerp(o.exposure,r.exposure,s),this._windowGlow=uu.lerp(o.windowGlow,r.windowGlow,s),this._waterUniforms.uShallowColor.value.copy(o.waterShallow).lerp(r.waterShallow,s),this._waterUniforms.uDeepColor.value.copy(o.waterDeep).lerp(r.waterDeep,s),this._waterUniforms.uCrestColor.value.copy(o.waterCrest).lerp(r.waterCrest,s),this._waterUniforms.uSkyColor.value.copy(this._backgroundColor),this._waterUniforms.uSunColor.value.copy(this._sunLight.color),this._waterUniforms.uSunDir.value.copy(this._sunLight.position).normalize(),this._scene.fog instanceof il&&(this._waterUniforms.uFogColor.value.copy(this._scene.fog.color),this._waterUniforms.uFogDensity.value=this._scene.fog.density)}createStarDome(){let o=/* @__PURE__ */ new Float32Array(1260),r=42,a=()=>(r=r*1664525+1013904223>>>0,r/4294967295);for(let u=0;u<420;u++){let l=52+a()*24,c=a()*Math.PI*2,p=a()*Math.PI*.42;o[u*3]=Math.cos(c)*Math.sin(p)*l,o[u*3+1]=Math.cos(p)*l,o[u*3+2]=Math.sin(c)*Math.sin(p)*l}let s=new be;s.setAttribute(`position`,new Ge$1(o,3));let i=new ra({color:16777215,size:.45,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),d=new cl(s,i);return d.name=`star-dome`,d.visible=!1,{points:d,material:i}}dispose(){this._scene.remove(this._hemiLight,this._sunLight,this._fillLight,this._stars),this._stars.geometry.dispose(),this._starsMaterial.dispose()}};var Oe=10412287;a.palette.tileSides;a.palette.desertTop;a.palette.tileTops;function C(t,e=.85,o=.04){return new Al({color:t,flatShading:!0,roughness:e,metalness:o})}function qe(t=a){let e=t.palette,o={wood:C(e.tileTops.wood),stone:C(e.tileTops.stone,.9),bricks:C(e.tileTops.bricks,.88),wool:C(e.tileTops.wool),straw:C(e.tileTops.straw,.8)},r=C(e.tileSides,.92),a$2=C(e.desertTop,.95),s=C(e.cactus,.88),i=C(e.dockWood,.92),d=C(e.boatHull,.86),u=C(e.sail,.72),l=C(e.trunk,.95),c=C(e.pineLight),p=C(e.pineDark),R=C(e.rock,.9),f=C(e.snow,.65),x=C(e.clay,.9),g=C(e.clayDark,.92),y=C(e.sheepWool,.95),T=C(e.sheepHead,.9),S=C(e.wheat,.82),F=C(e.wheatDark,.85),H=C(e.chipRim,.78),M=/* @__PURE__ */ new Map,G=[r,a$2,s,i,d,u,...Object.values(o),l,c,p,R,f,x,g,y,T,S,F,H];return{skin:t,tileSides:r,desertTop:a$2,cactus:s,dockWood:i,boatHull:d,sail:u,tileTops:o,trunk:l,pineLight:c,pineDark:p,rock:R,snow:f,clay:x,clayDark:g,sheepWool:y,sheepHead:T,wheat:S,wheatDark:F,chipRim:H,extraMaterials:M,getSharedMaterial(D,b){let w=M.get(D);if(w)return w;let m=b();return m.userData.shared=!0,M.set(D,m),m},dispose(){G.forEach(D=>D.dispose()),M.forEach(D=>D.dispose()),M.clear()}}}var ye=`
  // Evaluates 4 directional Gerstner-inspired waves and their analytical slopes.
  float evalWave(vec2 p, float t, out vec2 slope) {
    vec2 dirs[4];
    dirs[0] = normalize(vec2(0.86, 0.51));
    dirs[1] = normalize(vec2(-0.62, 0.78));
    dirs[2] = normalize(vec2(0.28, -0.96));
    dirs[3] = normalize(vec2(0.95, -0.31));

    float freqs[4];
    freqs[0] = 0.62;
    freqs[1] = 0.94;
    freqs[2] = 1.48;
    freqs[3] = 2.05;

    float amps[4];
    amps[0] = 0.055;
    amps[1] = 0.036;
    amps[2] = 0.022;
    amps[3] = 0.011;

    float speeds[4];
    speeds[0] = 1.05;
    speeds[1] = 1.42;
    speeds[2] = 1.9;
    speeds[3] = 2.35;

    float h = 0.0;
    slope = vec2(0.0);

    for (int i = 0; i < 4; i++) {
      float phase = dot(p, dirs[i]) * freqs[i] + t * speeds[i];
      float s = sin(phase);
      float c = cos(phase);
      // Sharpen crests slightly for natural chop instead of pure sine hills.
      float k = 0.5 + 0.5 * s;
      h += amps[i] * (k * k * 2.0 - 1.0);
      float dh = amps[i] * freqs[i] * 2.0 * k * c;
      slope += dirs[i] * dh;
    }

    return h;
  }
`;var Me=`
  uniform float uTime;
  uniform float uHalfSize;

  varying vec3 vWorldPos;
  varying float vEdgeWaveFade;
  varying float vFogDepth;

  ${ye}

  void main() {
    vec4 baseWorld = modelMatrix * vec4(position, 1.0);
    vec2 slope;
    float waveHeight = evalWave(baseWorld.xz, uTime, slope);

    // Flatten waves toward the outer boundary so the horizon silhouette stays smooth.
    float distFromCenter = length(baseWorld.xz);
    float edgeWaveFade = 1.0 - smoothstep(uHalfSize * 0.52, uHalfSize * 0.90, distFromCenter);

    vec3 localPos = position;
    localPos.y += waveHeight * edgeWaveFade;

    vEdgeWaveFade = edgeWaveFade;

    vec4 worldPos = modelMatrix * vec4(localPos, 1.0);
    vWorldPos = worldPos.xyz;

    vec4 mvPosition = viewMatrix * worldPos;
    vFogDepth = -mvPosition.z;
    gl_Position = projectionMatrix * mvPosition;
  }
`;var ge=`
  uniform float uTime;
  uniform vec3 uShallowColor;
  uniform vec3 uDeepColor;
  uniform vec3 uSkyColor;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uIslandRadius;
  uniform float uHalfSize;
  uniform vec3 uCrestColor;
  uniform float uGlowStrength;
  uniform float uOpacityMin;
  uniform float uOpacityMax;

  varying vec3 vWorldPos;
  varying float vEdgeWaveFade;
  varying float vFogDepth;

  ${ye}

  // Stable GPU hash with no periodic banding or sin() precision artifacts.
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  // C2-smooth 2D value noise returning vec3(value, dValue/dx, dValue/dy).
  vec3 valueNoiseDeriv(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    float k1 = b - a;
    float k2 = c - a;
    float k3 = a - b - c + d;

    float val = a + k1 * u.x + k2 * u.y + k3 * u.x * u.y;
    vec2 deriv = du * vec2(k1 + k3 * u.y, k2 + k3 * u.x);
    return vec3(val, deriv);
  }

  // Two rotated, counter-scrolling noise octaves for organic ripple perturbation.
  vec2 microRipple(vec2 p, float t) {
    mat2 rot1 = mat2(0.8, 0.6, -0.6, 0.8);
    mat2 rot2 = mat2(-0.55, 0.835, -0.835, -0.55);

    vec2 d1 = valueNoiseDeriv(rot1 * p * 1.15 + vec2(t * 0.24, -t * 0.17)).yz;
    vec2 d2 = valueNoiseDeriv(rot2 * p * 2.35 + vec2(-t * 0.31, t * 0.22)).yz;

    // Transform gradients back from rotated sampling space to world XZ.
    vec2 g1 = (d1 * rot1) * 1.15;
    vec2 g2 = (d2 * rot2) * 2.35;
    return g1 * 0.014 + g2 * 0.006;
  }

  // Organic warped caustic shimmer without regular grid dots.
  float causticPattern(vec2 p, float t) {
    vec2 warp = vec2(
      sin(p.y * 0.9 + t * 0.65) + cos((p.x + p.y) * 0.55 - t * 0.45),
      cos(p.x * 0.85 - t * 0.6) + sin((p.x - p.y) * 0.6 + t * 0.5)
    ) * 0.55;
    vec2 q = p + warp;
    float w1 = sin(dot(q, vec2(1.7, 1.1)) + t * 0.9);
    float w2 = sin(dot(q, vec2(-1.3, 1.85)) - t * 0.75);
    float w3 = sin(dot(q, vec2(0.45, -2.1)) + t * 0.6);
    float net = 1.0 - abs(w1 + w2 + w3) / 3.0;
    return pow(clamp(net, 0.0, 1.0), 5.0);
  }

  void main() {
    float distFromCenter = length(vWorldPos.xz);
    float fadeEnd = uHalfSize * 0.94;
    float fadeStart = min(max(uHalfSize * 0.36, uIslandRadius * 2.0), fadeEnd - 1.0);
    float horizonFade = smoothstep(fadeStart, fadeEnd, distFromCenter);

    vec3 color = uSkyColor;
    float alpha = 0.0;

    if (horizonFade < 0.995) {
      // Evaluate wave height and analytical slope per pixel to avoid vertex-grid aliasing.
      vec2 waveSlope;
      float waveHeight = evalWave(vWorldPos.xz, uTime, waveSlope) * vEdgeWaveFade;

      float rippleFade = 1.0 - smoothstep(14.0, 42.0, vFogDepth);
      vec2 ripple = microRipple(vWorldPos.xz, uTime) * rippleFade * vEdgeWaveFade;

      vec3 N = normalize(vec3(
        -waveSlope.x * vEdgeWaveFade + ripple.x,
        1.0,
        -waveSlope.y * vEdgeWaveFade + ripple.y
      ));
      vec3 V = normalize(cameraPosition - vWorldPos);
      vec3 L = normalize(uSunDir);
      vec3 H = normalize(L + V);

      float depthFactor = smoothstep(uIslandRadius * 0.55, uIslandRadius * 2.1, distFromCenter);
      vec3 waterBase = mix(uShallowColor, uDeepColor, depthFactor);

      // Subtle organic caustic shimmer only inside the shallow coastal ring.
      if (depthFactor < 0.99) {
        float caustic = causticPattern(vWorldPos.xz, uTime);
        waterBase += uCrestColor * caustic * (1.0 - depthFactor) * 0.2;
      }

      // Gentle crest highlight on higher waves.
      float crest = smoothstep(0.035, 0.095, waveHeight);
      waterBase = mix(waterBase, uCrestColor, crest * 0.34);

      // Fresnel blends clear water into sky reflection at grazing angles.
      float ndotv = max(dot(N, V), 0.0);
      float fresnel = pow(1.0 - ndotv, 3.0);
      color = mix(waterBase, uSkyColor, fresnel * 0.62);

      // Crisp sun/moon specular sparkle on wave slopes.
      float spec = pow(max(dot(N, H), 0.0), 110.0);
      float softSpec = pow(max(dot(N, H), 0.0), 22.0);
      color += uSunColor * (spec * 1.35 + softSpec * 0.18);

      // Clear turquoise transparency near the island, fuller depth further out.
      alpha = mix(uOpacityMin, uOpacityMax, depthFactor);
      alpha = clamp(alpha + fresnel * 0.22 + crest * 0.1, 0.45, 0.98);

      // Match scene FogExp2 and fade smoothly into the sky background before the mesh edge.
      float fogFactor = clamp(1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth), 0.0, 1.0);
      color = mix(color, uFogColor, fogFactor);
      color = mix(color, uSkyColor, horizonFade);
      alpha = mix(alpha, 1.0, fogFactor) * (1.0 - horizonFade);
    }

    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;var ke={water:ge,lava:`
  uniform float uTime;
  uniform vec3 uShallowColor;
  uniform vec3 uDeepColor;
  uniform vec3 uSkyColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uIslandRadius;
  uniform float uHalfSize;
  uniform vec3 uCrestColor;
  uniform float uGlowStrength;

  varying vec3 vWorldPos;
  varying float vEdgeWaveFade;
  varying float vFogDepth;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += amp * valueNoise(p);
      p = rot * p * 2.02;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    float distFromCenter = length(vWorldPos.xz);
    float fadeEnd = uHalfSize * 0.94;
    float fadeStart = min(max(uHalfSize * 0.42, uIslandRadius * 2.2), fadeEnd - 1.0);
    float horizonFade = smoothstep(fadeStart, fadeEnd, distFromCenter);

    vec3 color = uSkyColor;
    float alpha = 0.0;

    if (horizonFade < 0.995) {
      vec2 p = vWorldPos.xz * 0.52;
      vec2 flow = vec2(uTime * 0.18, -uTime * 0.13);
      vec2 warp = vec2(
        fbm(p + flow),
        fbm(p - flow * 0.8 + vec2(5.2, 1.3))
      );
      float n = fbm(p + warp * 1.4 + flow * 0.5);

      // Sharp glowing magma cracks separating dark cooling basalt crust plates.
      float vein = 1.0 - abs(n * 2.0 - 1.0);
      float crack = smoothstep(0.68, 0.94, vein);
      float hotCore = smoothstep(0.86, 0.99, vein);

      // Slow pulsing molten glow.
      float pulse = 0.88 + 0.16 * sin(uTime * 1.6 + warp.x * 6.0);

      // Brighter churning lava rim near the volcanic island coast.
      float coastHeat = 1.0 - smoothstep(uIslandRadius * 0.62, uIslandRadius * 1.38, distFromCenter);
      float magmaFactor = clamp(crack * pulse + coastHeat * 0.42, 0.0, 1.0);

      vec3 crustColor = uDeepColor * (0.48 + 0.38 * n);
      vec3 darkRed = vec3(0.58, 0.08, 0.02);
      vec3 midLava = mix(darkRed, uShallowColor, smoothstep(0.25, 0.85, magmaFactor));
      color = mix(crustColor, midLava, smoothstep(0.22, 0.72, magmaFactor));
      color = mix(color, uCrestColor, clamp(hotCore * 0.85 + coastHeat * 0.18, 0.0, 1.0));
      color *= mix(0.88, uGlowStrength, magmaFactor);

      float fogFactor = clamp(1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth), 0.0, 1.0);
      color = mix(color, uFogColor, fogFactor * 0.88);
      color = mix(color, uSkyColor, horizonFade);
      alpha = 1.0 - horizonFade;
    }

    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`,neon:`
  uniform float uTime;
  uniform vec3 uShallowColor;
  uniform vec3 uDeepColor;
  uniform vec3 uSkyColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uIslandRadius;
  uniform float uHalfSize;
  uniform vec3 uCrestColor;
  uniform float uGlowStrength;

  varying vec3 vWorldPos;
  varying float vFogDepth;

  void main() {
    float distFromCenter = length(vWorldPos.xz);
    float fadeEnd = uHalfSize * 0.94;
    float fadeStart = min(max(uHalfSize * 0.42, uIslandRadius * 2.2), fadeEnd - 1.0);
    float horizonFade = smoothstep(fadeStart, fadeEnd, distFromCenter);

    vec3 color = uSkyColor;
    float alpha = 0.0;

    if (horizonFade < 0.995) {
      vec2 gridUv = vWorldPos.xz * 1.05;
      vec2 cell = abs(fract(gridUv - 0.5) - 0.5);
      float edgeWidth = mix(0.055, 0.14, clamp(vFogDepth / 45.0, 0.0, 1.0));
      float line = 1.0 - smoothstep(0.0, edgeWidth, min(cell.x, cell.y));

      // Travelling cyber pulse rings radiating outward from the island.
      float ringWave = 0.5 + 0.5 * sin(distFromCenter * 0.9 - uTime * 2.2);
      float pulse = pow(ringWave, 5.0);

      float coastGlow = 1.0 - smoothstep(uIslandRadius * 0.65, uIslandRadius * 1.75, distFromCenter);
      vec3 lineColor = mix(uShallowColor, uCrestColor, clamp(pulse + coastGlow * 0.4, 0.0, 1.0));
      vec3 base = mix(uDeepColor, uDeepColor * 1.5, coastGlow * 0.5);

      color = base + lineColor * line * (0.72 + pulse * 0.9) * uGlowStrength;
      color += uShallowColor * coastGlow * 0.16;

      float fogFactor = clamp(1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth), 0.0, 1.0);
      color = mix(color, uFogColor, fogFactor * 0.85);
      color = mix(color, uSkyColor, horizonFade);
      alpha = 1.0 - horizonFade;
    }

    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`,syrup:`
  uniform float uTime;
  uniform vec3 uShallowColor;
  uniform vec3 uDeepColor;
  uniform vec3 uSkyColor;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uIslandRadius;
  uniform float uHalfSize;
  uniform vec3 uCrestColor;

  varying vec3 vWorldPos;
  varying float vFogDepth;

  void main() {
    float distFromCenter = length(vWorldPos.xz);
    float fadeEnd = uHalfSize * 0.94;
    float fadeStart = min(max(uHalfSize * 0.40, uIslandRadius * 2.1), fadeEnd - 1.0);
    float horizonFade = smoothstep(fadeStart, fadeEnd, distFromCenter);

    vec3 color = uSkyColor;
    float alpha = 0.0;

    if (horizonFade < 0.995) {
      vec2 p = vWorldPos.xz * 0.48;
      float swirl = sin(p.x * 1.7 + sin(p.y * 1.3 + uTime * 0.7)) * 0.5 +
                    cos(p.y * 1.5 - cos(p.x * 1.2 - uTime * 0.55)) * 0.5;
      float ribbon = smoothstep(-0.25, 0.72, swirl);

      float depthFactor = smoothstep(uIslandRadius * 0.6, uIslandRadius * 2.0, distFromCenter);
      vec3 base = mix(uShallowColor, uDeepColor, depthFactor * 0.72);
      color = mix(base, uCrestColor, ribbon * 0.42);

      // Glossy sugar-glaze highlight.
      vec3 N = normalize(vec3(cos(p.x + uTime * 0.6) * 0.14, 1.0, sin(p.y + uTime * 0.5) * 0.14));
      vec3 V = normalize(cameraPosition - vWorldPos);
      vec3 H = normalize(normalize(uSunDir) + V);
      float spec = pow(max(dot(N, H), 0.0), 64.0);
      color += uSunColor * spec * 0.78;

      float fogFactor = clamp(1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth), 0.0, 1.0);
      color = mix(color, uFogColor, fogFactor * 0.85);
      color = mix(color, uSkyColor, horizonFade);
      alpha = (0.94) * (1.0 - horizonFade);
    }

    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`,sand:`
  uniform float uTime;
  uniform vec3 uShallowColor;
  uniform vec3 uDeepColor;
  uniform vec3 uSkyColor;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uIslandRadius;
  uniform float uHalfSize;
  uniform vec3 uCrestColor;

  varying vec3 vWorldPos;
  varying float vFogDepth;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    float distFromCenter = length(vWorldPos.xz);
    float fadeEnd = uHalfSize * 0.94;
    float fadeStart = min(max(uHalfSize * 0.42, uIslandRadius * 2.2), fadeEnd - 1.0);
    float horizonFade = smoothstep(fadeStart, fadeEnd, distFromCenter);

    vec3 color = uSkyColor;
    float alpha = 0.0;

    if (horizonFade < 0.995) {
      vec2 p = vWorldPos.xz;
      // Sculpted wind-blown desert dunes drifting slowly across the sea of sand.
      float duneWave = sin(p.x * 0.72 + sin(p.y * 0.45) * 1.4 + uTime * 0.25) * 0.5 + 0.5;
      float ripple = sin(dot(p, vec2(3.6, 1.9)) + uTime * 0.65) * 0.5 + 0.5;
      float depthFactor = smoothstep(uIslandRadius * 0.65, uIslandRadius * 2.2, distFromCenter);

      vec3 duneColor = mix(uDeepColor, uShallowColor, duneWave * 0.78 + ripple * 0.22);
      color = mix(duneColor, uCrestColor, smoothstep(0.68, 1.0, duneWave) * 0.45);
      color = mix(color, uDeepColor * 0.94, depthFactor * 0.25);

      // Subtle warm quartz sparkle under the desert sun.
      float sparkle = step(0.993, hash12(floor(p * 14.0) + floor(uTime * 2.0)));
      color += uSunColor * sparkle * 0.65;

      float fogFactor = clamp(1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth), 0.0, 1.0);
      color = mix(color, uFogColor, fogFactor * 0.9);
      color = mix(color, uSkyColor, horizonFade);
      alpha = 1.0 - horizonFade;
    }

    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`};function Ee(t){return ke[t]??ge}function Ke(t,e=-.26,o=a.surface){let a$3=new Us(t,t,96,96);a$3.rotateX(-Math.PI/2);let s=o.mode,i=o.speed??1,d={uTime:{value:0},uShallowColor:{value:new Wt(o.shallowColor)},uDeepColor:{value:new Wt(o.deepColor)},uSkyColor:{value:new Wt(10412287)},uSunDir:{value:new D(14,22,12).normalize()},uSunColor:{value:new Wt(16775142)},uFogColor:{value:new Wt(12381183)},uFogDensity:{value:.012},uIslandRadius:{value:7.5},uHalfSize:{value:t*.5},uCrestColor:{value:new Wt(o.crestColor)},uGlowStrength:{value:o.glowStrength??1},uOpacityMin:{value:o.opacityMin??.52},uOpacityMax:{value:o.opacityMax??.82}},u=new Mn({uniforms:d,vertexShader:Me,fragmentShader:Ee(s),transparent:!0,depthWrite:!1}),l=new Be(a$3,u);return l.position.y=e,l.renderOrder=1,{mesh:l,uniforms:d,setIslandRadius(c){d.uIslandRadius.value=Math.max(c,3)},setSurface(c){i=c.speed??1,d.uShallowColor.value.setHex(c.shallowColor),d.uDeepColor.value.setHex(c.deepColor),d.uCrestColor.value.setHex(c.crestColor),d.uGlowStrength.value=c.glowStrength??1,d.uOpacityMin.value=c.opacityMin??.52,d.uOpacityMax.value=c.opacityMax??.82,c.mode!==s&&(s=c.mode,u.fragmentShader=Ee(s),u.needsUpdate=!0)},update(c){d.uTime.value=c*i},dispose(){a$3.dispose(),u.dispose()}}}function J(t,e,o){let r=e/2,a=t.createRadialGradient(r,r,0,r,r,r);o?(a.addColorStop(0,`rgba(255,255,255,1.0)`),a.addColorStop(.3,`rgba(255,245,200,0.9)`),a.addColorStop(.7,`rgba(255,140,40,0.35)`),a.addColorStop(1,`rgba(255,80,0,0.0)`)):(a.addColorStop(0,`rgba(255,255,255,1.0)`),a.addColorStop(.45,`rgba(245,250,255,0.85)`),a.addColorStop(1,`rgba(255,255,255,0.0)`)),t.fillStyle=a,t.fillRect(0,0,e,e)}function Ge(t,e){let o=e/2;t.translate(o,o),t.rotate(-.45),t.fillStyle=`#ffffff`,t.beginPath(),t.ellipse(0,0,e*.28,e*.16,0,0,Math.PI*2),t.fill()}function ze(t,e){let o=e/2;t.translate(o,o),t.rotate(.5),t.fillStyle=`#ffffff`,t.beginPath(),t.moveTo(0,-e*.36),t.quadraticCurveTo(e*.26,0,0,e*.36),t.quadraticCurveTo(-e*.26,0,0,-e*.36),t.fill()}function Ie(t,e){let o=e/2,r=t.createLinearGradient(o,0,o,e);r.addColorStop(0,`rgba(255,255,255,0.0)`),r.addColorStop(.5,`rgba(255,255,255,0.95)`),r.addColorStop(1,`rgba(255,255,255,0.2)`),t.fillStyle=r,t.fillRect(o-e*.045,e*.08,e*.09,e*.84)}var ve={snow:{blending:1,fog:!0,windX:.12,drawTexture:(t,e)=>J(t,e,!1)},ash:{blending:1,fog:!0,windX:.45,drawTexture:(t,e)=>J(t,e,!1)},embers:{blending:2,fog:!1,windX:.18,drawTexture:(t,e)=>J(t,e,!0)},wisps:{blending:2,fog:!1,windX:.05,drawTexture:(t,e)=>J(t,e,!0)},petals:{blending:1,fog:!0,windX:.42,drawTexture:Ge},leaves:{blending:1,fog:!0,windX:.55,drawTexture:ze},rain:{blending:2,fog:!0,windX:.08,drawTexture:Ie}};function Pe(t){if(typeof document>`u`)return null;let e=64,o=document.createElement(`canvas`);o.width=e,o.height=e;let r=o.getContext(`2d`);if(!r)return null;ve[t].drawTexture(r,e);let a=new hl(o);return a.needsUpdate=!0,a}function Ze(t){let e=new Ln;e.name=`weather-particles`;let o=null,r=null,a=null,s=null,i,d=null,u=/* @__PURE__ */ new Float32Array(0),l=/* @__PURE__ */ new Float32Array(0),c=``,p=()=>{o&&(e.remove(o),o=null),r?.dispose(),r=null,a?.dispose(),a=null,s?.dispose(),s=null,d=null,u=/* @__PURE__ */ new Float32Array(0),l=/* @__PURE__ */ new Float32Array(0)},R=f=>{let x=!f||f.type===`none`?`none`:`${f.type}|${f.color}|${f.secondaryColor??``}|${f.count}|${f.size}|${f.speed}|${f.drift}|${f.opacity}`;if(x===c||(c=x,p(),i=f,!f||f.type===`none`||f.count<=0))return;let g=ve[f.type];d=g;let y=f.count,T=f.spread??32,S=f.height??16,F=f.speed<0?-.4:.05,H=new Float32Array(y*3),M=new Float32Array(y*3);u=new Float32Array(y*2),l=new Float32Array(y);let G=new Wt(f.color),D=new Wt(f.secondaryColor??f.color),b=new Wt,w=1337,m=()=>(w=w*1664525+1013904223>>>0,w/4294967295);for(let v=0;v<y;v++)H[v*3]=(m()-.5)*T,H[v*3+1]=F+m()*S,H[v*3+2]=(m()-.5)*T,u[v*2]=m()*Math.PI*2,u[v*2+1]=.5+m()*.9,l[v]=f.speed*(.65+m()*.7),b.copy(G).lerp(D,m()),M[v*3]=b.r,M[v*3+1]=b.g,M[v*3+2]=b.b;r=new be,r.setAttribute(`position`,new Ge$1(H,3)),r.setAttribute(`color`,new Ge$1(M,3)),s=Pe(f.type),a=new ra({size:f.size,map:s??void 0,vertexColors:!0,transparent:!0,opacity:f.opacity,depthWrite:!1,blending:g.blending,sizeAttenuation:!0,fog:g.fog}),o=new cl(r,a),o.frustumCulled=!1,e.add(o)};return R(t),{object:e,setConfig:R,update(f,x){if(!o||!r||!i||!d||i.type===`none`)return;let g=Math.min(f,.08),y=i.spread??32,T=y*.5,S=i.height??16,F=i.speed<0,H=F?-.4:.02,M=H+S,G=i.drift,D=d.windX,b=r.getAttribute(`position`),w=b.array,m=l.length;for(let v=0;v<m;v++){let _=v*3,O=u[v*2],re=u[v*2+1];w[_+1]-=l[v]*g,w[_]+=(D+Math.sin(x*re+O)*G)*g,w[_+2]+=Math.cos(x*re*.8+O)*G*.85*g,!F&&w[_+1]<H?w[_+1]=M:F&&w[_+1]>M&&(w[_+1]=H),w[_]<-T&&(w[_]+=y),w[_]>T&&(w[_]-=y),w[_+2]<-T&&(w[_+2]+=y),w[_+2]>T&&(w[_+2]-=y)}b.needsUpdate=!0},dispose(){p(),c=``}}}var Je=new D(.38,0,.24);function oe(t,e,o=.78){return new Al({color:t,flatShading:!0,roughness:o,metalness:.14,transparent:e,opacity:e?.52:1,depthWrite:!e})}function Qe(t){let e=t?.ghost??!1,o=t?.skin?.builders?.createRobber;if(o)return o(e);let r=new Ln;r.name=e?`robber-ghost`:`robber`;let a=oe(e?14242639:2500912,e,.82),s=oe(e?16753566:4541271,e,.7),i=oe(16119285,e,.4),d=new Be(new aa(.18,.22,.08,7),s);d.position.y=.04,d.castShadow=!e,d.receiveShadow=!e,r.add(d);let u=new Be(new aa(.09,.17,.4,7),a);u.position.y=.28,u.castShadow=!e,u.receiveShadow=!e,r.add(u);let l=new Be(new aa(.13,.11,.06,7),s);l.position.y=.49,l.castShadow=!e,r.add(l);let c=new Be(new vl(.11,0),a);c.position.y=.61,c.castShadow=!e,r.add(c);let p=new Be(new aa(.17,.18,.03,7),s);p.position.y=.7,p.castShadow=!e,r.add(p);let R=new Be(new aa(.095,.12,.12,6),a);if(R.position.y=.77,R.castShadow=!e,r.add(R),!e){let f=new Hi(.028,.022,.02),x=new Be(f,i);x.position.set(-.038,.62,.098);let g=new Be(f,i);g.position.set(.038,.62,.098),r.add(x,g)}return r}var Ae=new D(0,0,1);var Ce=/* @__PURE__ */ new Map;var Te=/* @__PURE__ */ new Map;var Re=/* @__PURE__ */ new Map;function ae(t,e){if(!e){let a=Ce.get(t);if(a)return a}let o=new Wt;try{o.set(t)}catch(a){o.setHex(16777215)}let r=new Al({color:o,flatShading:!0,roughness:e?.5:.62,metalness:.06,transparent:e,opacity:e?.5:1,depthWrite:!e});return e||(r.userData.shared=!0,Ce.set(t,r)),r}function xe(t,e){if(!e){let a=Te.get(t);if(a)return a}let o=new Wt;try{o.set(t)}catch(a){o.setHex(16777215)}o.multiplyScalar(.86);let r=new Al({color:o,flatShading:!0,roughness:e?.5:.62,metalness:.06,transparent:e,opacity:e?.5:1,depthWrite:!e});return e||(r.userData.shared=!0,Te.set(t,r)),r}function k(t,e,o=.88){if(!e){let r=`${t}|${o}`,a=Re.get(r);if(a)return a;let s=new Al({color:t,flatShading:!0,roughness:o,metalness:.04});return s.userData.shared=!0,Re.set(r,s),s}return new Al({color:t,flatShading:!0,roughness:o,metalness:.04,transparent:!0,opacity:.45,depthWrite:!1})}function z(t,e,o,r,a,s,i,d,u){let l=new Ln,c=new Be(new Hi(s+.022,i+.022,.012),u),p=new Be(new Hi(s,i,.016),d);p.position.z=.002,l.add(c,p),l.position.set(e,o,r),l.rotation.y=a,t.add(l)}function te(t,e,o,r,a,s){let i=new Ln,d=new fa;d.moveTo(-t/2,0),d.lineTo(0,e),d.lineTo(t/2,0),d.closePath();let u=new xl(d,{depth:o,bevelEnabled:!1});u.translate(0,0,-o/2);let l=new Be(u,r);l.castShadow=s,l.receiveShadow=s,i.add(l);let c=new Be(new Hi(.026,.022,o+.02),a);return c.position.y=e,c.castShadow=s,i.add(c),i}function to(t,e){let o=e?.ghost??!1,r=e?.skin?.builders?.createTown;if(r)return r(t,{ghost:o,windowMaterial:e?.windowMaterial,lanternMaterial:e?.lanternMaterial});let a=new Ln,s=xe(t,o),i=ae(t,o),d=k(o?16771496:16050903,o,.9),u=k(9341312,o,.94),l=k(7227179,o,.92),c=o?i:e?.windowMaterial??k(3820126,!1,.25),p=new Be(new Hi(.32,.17,.28),u);p.position.y=-.035,p.castShadow=!o,p.receiveShadow=!o,a.add(p);let R=new Be(new Hi(.27,.19,.23),d);R.position.y=.145,R.castShadow=!o,R.receiveShadow=!o,a.add(R);let f=te(.34,.17,.29,s,i,!o);f.position.y=.235,a.add(f);let x=new Be(new Hi(.05,.14,.05),u);x.position.set(.08,.34,-.05),x.castShadow=!o,a.add(x);let g=new Be(new Hi(.068,.018,.068),u);if(g.position.set(.08,.415,-.05),a.add(g),!o){let y=new Be(new Hi(.06,.105,.014),l);y.position.set(-.045,.1,.118),a.add(y);let T=new Be(new Hi(.085,.02,.045),u);T.position.set(-.045,.035,.14),a.add(T),z(a,.055,.145,.118,0,.052,.055,c,l),z(a,-.04,.145,-.118,Math.PI,.052,.055,c,l),z(a,.055,.145,-.118,Math.PI,.052,.055,c,l),z(a,.138,.15,0,Math.PI/2,.052,.055,c,l),z(a,-.138,.15,0,-Math.PI/2,.052,.055,c,l);let S=new Be(new Hi(.28,.018,.24),l);S.position.y=.235,a.add(S),Ty(a)}return a}function ao(t,e){let o=e?.ghost??!1,r=e?.skin?.builders?.createCity;if(r)return r(t,{ghost:o,windowMaterial:e?.windowMaterial,lanternMaterial:e?.lanternMaterial});let a=new Ln,s=xe(t,o),i=ae(t,o),d=k(o?16771496:15919314,o,.88),u=k(8617848,o,.94),l=k(6512731,o,.95),c=k(6175780,o,.92),p=o?i:e?.windowMaterial??k(3820126,!1,.25),R=new Be(new Hi(.5,.18,.36),l);R.position.y=-.03,R.castShadow=!o,R.receiveShadow=!o,a.add(R);let f=new Be(new Hi(.32,.28,.27),d);f.position.set(-.07,.2,0),f.castShadow=!o,f.receiveShadow=!o,a.add(f);let x=new Be(new Hi(.332,.02,.282),c);x.position.set(-.07,.205,0),a.add(x);let g=te(.38,.19,.33,s,i,!o);g.position.set(-.07,.338,0),a.add(g);let y=new Be(new Hi(.19,.18,.19),l);y.position.set(-.14,-.03,.15),y.castShadow=!o,y.receiveShadow=!o,a.add(y);let T=new Be(new Hi(.16,.14,.16),u);T.position.set(-.14,.13,.15),T.castShadow=!o,a.add(T);let S=te(.2,.09,.2,s,i,!o);S.position.set(-.14,.2,.15),a.add(S);let F=new Be(new Hi(.18,.44,.18),u);F.position.set(.14,.28,-.04),F.castShadow=!o,F.receiveShadow=!o,a.add(F);let H=new Be(new Hi(.215,.04,.215),l);H.position.set(.14,.51,-.04),H.castShadow=!o,a.add(H);let M=new Hi(.042,.042,.042);for(let[w,m]of[[-.085,-.085],[.085,-.085],[-.085,.085],[.085,.085]]){let v=new Be(M,u);v.position.set(.14+w,.55,-.04+m),a.add(v)}let G=new Be(new dl(.135,.23,4),s);G.rotation.y=Math.PI/4,G.position.set(.14,.64,-.04),G.castShadow=!o,a.add(G);let D=new Be(new aa(.008,.01,.16,4),c);D.position.set(.14,.81,-.04),a.add(D);let b=new Be(new Hi(.09,.05,.01),i);if(b.position.set(.185,.86,-.04),a.add(b),!o){let w=new Be(new Hi(.075,.115,.016),c);w.position.set(.14,.115,.052),a.add(w);for(let m of[.14,.27])z(a,-.15,m,.138,0,.048,.052,p,c),z(a,-.02,m,.138,0,.048,.052,p,c),z(a,-.15,m,-.138,Math.PI,.048,.052,p,c),z(a,-.02,m,-.138,Math.PI,.048,.052,p,c);z(a,-.233,.27,0,-Math.PI/2,.052,.055,p,c),z(a,.14,.34,.053,0,.042,.072,p,l),z(a,.14,.34,-.133,Math.PI,.042,.072,p,l),z(a,.233,.34,-.04,Math.PI/2,.042,.072,p,l),Ty(a)}return a}function ro(t,e,o,r){let a=r?.ghost??!1,s=r?.skin?.builders?.createRoad;if(s)return s(t,e,o,{ghost:a,windowMaterial:r?.windowMaterial,lanternMaterial:r?.lanternMaterial});let i=new Ln,d=new D().subVectors(e,t),u=d.length(),l=Math.max(u*.78,.24);d.normalize();let c=new D().addVectors(t,e).multiplyScalar(.5);i.position.set(c.x,0,c.z),i.quaternion.setFromUnitVectors(Ae,d);let p=ae(o,a),R=k(a?16771496:10194814,a,.95),f=k(12892582,a,.92),x=k(8287851,a,.94),g=new Be(new Hi(.15,.032,l),R);g.position.y=.016,g.castShadow=!a,g.receiveShadow=!a,i.add(g);let y=new Hi(.028,.048,l*.96),T=new Be(y,p);T.position.set(-.078,.024,0),T.castShadow=!a,T.receiveShadow=!a,i.add(T);let S=new Be(y,p);if(S.position.set(.078,.024,0),S.castShadow=!a,S.receiveShadow=!a,i.add(S),!a){let F=Math.max(3,Math.floor(l/.12)),H=l*.84/F,M=-(l*.42)+H/2;for(let m=0;m<F;m++){let v=m%2===0?.075:.058,_=m%2===0?-.012:.018,O=new Be(new Hi(v,.022,H*.78),m%3===0?x:f);O.position.set(_,.035,M+m*H),O.receiveShadow=!0,i.add(O)}let G=r?.lanternMaterial??k(16769172,!1,.3),D=k(5190944,!1,.92),b=new Be(new aa(.011,.014,.16,5),D);b.position.set(.095,.09,0),b.castShadow=!0,i.add(b);let w=new Be(new yl(.026,0),G);w.position.set(.095,.185,0),i.add(w),Ty(i)}return i}function no(t,e){return t<e?`${t}|${e}`:`${e}|${t}`}export{Ze as a,no as c,to as d,Qe as i,qe as l,Ke as n,ao as o,Oe as r,me as s,Je as t,ro as u};