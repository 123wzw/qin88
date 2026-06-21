export const atmosphereVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vWorldPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const atmosphereFragmentShader = /* glsl */ `
  uniform vec3 uAtmosphereColor;
  uniform float uIntensity;
  uniform vec3 uCameraPosition;

  varying vec3 vNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 viewDirection = normalize(uCameraPosition - vWorldPosition);
    vec3 normal = normalize(vNormal);

    float fresnel = pow(1.0 - max(dot(viewDirection, normal), 0.0), 3.0);
    float rimLight = pow(1.0 - max(dot(viewDirection, normal), 0.0), 2.0);

    vec3 atmosphere = uAtmosphereColor * fresnel * uIntensity;
    atmosphere += uAtmosphereColor * rimLight * uIntensity * 0.5;

    float alpha = smoothstep(0.0, 0.6, fresnel);

    gl_FragColor = vec4(atmosphere, alpha);
  }
`;

export const terrainVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying float vElevation;
  varying float vBiomeIndex;

  uniform sampler2D uHeightMap;
  uniform float uHeightScale;
  uniform sampler2D uBiomeMap;

  void main() {
    vUv = uv;
    vNormal = normal;
    vPosition = position;

    vec4 heightData = texture2D(uHeightMap, uv);
    float elevation = heightData.r * 2.0 - 1.0;
    vElevation = elevation;

    vec4 biomeData = texture2D(uBiomeMap, uv);
    vBiomeIndex = floor(biomeData.r * 255.0 + 0.5);

    vec3 newPosition = position + normal * elevation * uHeightScale;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  }
`;

export const terrainFragmentShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying float vElevation;
  varying float vBiomeIndex;

  uniform float uSeaLevel;
  uniform vec3 uLightDirection;
  uniform float uTime;
  uniform sampler2D uCloudTexture;

  const int BIOME_OCEAN = 0;
  const int BIOME_DESERT = 1;
  const int BIOME_FOREST = 2;
  const int BIOME_ICE = 3;
  const int BIOME_GRASSLAND = 4;
  const int BIOME_MOUNTAIN = 5;
  const int BIOME_TUNDRA = 6;
  const int BIOME_JUNGLE = 7;
  const int BIOME_VOLCANIC = 8;

  vec3 getBiomeColor(float biomeIdx, float elevation) {
    int idx = int(floor(biomeIdx + 0.5));

    vec3 color;

    if (idx == BIOME_OCEAN) {
      float depth = smoothstep(uSeaLevel, uSeaLevel - 0.5, elevation);
      color = mix(vec3(0.0, 0.2, 0.5), vec3(0.0, 0.5, 0.8), depth);
    } else if (idx == BIOME_DESERT) {
      color = mix(vec3(0.76, 0.70, 0.50), vec3(0.86, 0.80, 0.55), elevation * 0.5 + 0.5);
    } else if (idx == BIOME_FOREST) {
      color = mix(vec3(0.1, 0.4, 0.15), vec3(0.2, 0.55, 0.2), elevation * 0.5 + 0.5);
    } else if (idx == BIOME_ICE) {
      color = mix(vec3(0.85, 0.92, 0.98), vec3(0.95, 0.98, 1.0), elevation * 0.5 + 0.5);
    } else if (idx == BIOME_GRASSLAND) {
      color = mix(vec3(0.4, 0.6, 0.2), vec3(0.55, 0.7, 0.3), elevation * 0.5 + 0.5);
    } else if (idx == BIOME_MOUNTAIN) {
      float snow = smoothstep(0.5, 0.8, elevation);
      vec3 rock = vec3(0.4, 0.35, 0.32);
      vec3 snowColor = vec3(0.95, 0.95, 0.97);
      color = mix(rock, snowColor, snow);
    } else if (idx == BIOME_TUNDRA) {
      color = mix(vec3(0.5, 0.55, 0.45), vec3(0.7, 0.75, 0.7), elevation * 0.5 + 0.5);
    } else if (idx == BIOME_JUNGLE) {
      color = mix(vec3(0.05, 0.35, 0.1), vec3(0.15, 0.5, 0.2), elevation * 0.5 + 0.5);
    } else if (idx == BIOME_VOLCANIC) {
      float lava = smoothstep(0.0, 0.1, abs(elevation - 0.3));
      vec3 rock = vec3(0.15, 0.12, 0.1);
      vec3 lavaColor = vec3(1.0, 0.3, 0.0);
      color = mix(rock, lavaColor, 1.0 - lava);
    } else {
      color = vec3(0.5, 0.5, 0.5);
    }

    return color;
  }

  void main() {
    vec3 lightDir = normalize(uLightDirection);
    vec3 normal = normalize(vNormal);
    float diffuse = max(dot(normal, lightDir), 0.0);
    float ambient = 0.15;
    float lighting = ambient + diffuse * 0.85;

    vec3 biomeColor = getBiomeColor(vBiomeIndex, vElevation);

    if (vElevation < uSeaLevel && int(floor(vBiomeIndex + 0.5)) != BIOME_OCEAN) {
      float waterDepth = smoothstep(uSeaLevel, uSeaLevel - 0.2, vElevation);
      vec3 waterColor = mix(vec3(0.0, 0.3, 0.6), vec3(0.0, 0.5, 0.8), waterDepth);
      biomeColor = mix(biomeColor, waterColor, waterDepth);
    }

    vec2 cloudUv = vUv + vec2(uTime * 0.00002, uTime * 0.00001);
    float cloudMask = 0.0;
    vec3 finalColor = biomeColor * lighting;

    if (vElevation >= uSeaLevel) {
      cloudMask = texture2D(uCloudTexture, cloudUv).r * 0.3;
      finalColor = mix(finalColor, vec3(1.0, 1.0, 1.0), cloudMask);
    } else {
      vec2 waveOffset = vec2(sin(vUv.x * 100.0 + uTime * 0.001) * 0.001, cos(vUv.y * 100.0 + uTime * 0.001) * 0.001);
      float waveSpec = pow(max(dot(reflect(-lightDir, normal), normalize(vec3(0.0, 1.0, 0.0))), 0.0), 32.0);
      finalColor += vec3(0.4, 0.6, 0.8) * waveSpec * 0.3;
    }

    float fresnel = pow(1.0 - max(dot(normalize(-vPosition), normal), 0.0), 2.0);
    finalColor += vec3(0.2, 0.4, 0.6) * fresnel * 0.15;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export const starSpriteVertexShader = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vSize;

  void main() {
    vColor = aColor;
    vSize = aSize;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const starSpriteFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vSize;

  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);

    if (dist > 0.5) {
      discard;
    }

    float core = smoothstep(0.5, 0.0, dist);
    float glow = smoothstep(0.5, 0.15, dist);
    float outerGlow = smoothstep(0.5, 0.3, dist);

    vec3 coreColor = vec3(1.0, 1.0, 1.0) * core * 1.5;
    vec3 starColor = vColor * glow;
    vec3 glowColor = vColor * outerGlow * 0.5;

    vec3 finalColor = coreColor + starColor + glowColor;

    float alpha = smoothstep(0.5, 0.0, dist);

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export const billboardVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;

  uniform float uSize;

  void main() {
    vUv = uv;
    vNormal = normal;

    vec3 scale = position * uSize;

    vec4 mvPosition = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mvPosition.xyz += scale.x * vec3(modelViewMatrix[0].x, modelViewMatrix[1].x, modelViewMatrix[2].x);
    mvPosition.xyz += scale.y * vec3(modelViewMatrix[0].y, modelViewMatrix[1].y, modelViewMatrix[2].y);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const billboardFragmentShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;

  uniform vec3 uColor;
  uniform float uIntensity;

  void main() {
    vec2 center = vUv - vec2(0.5);
    float dist = length(center);

    if (dist > 0.5) {
      discard;
    }

    float core = smoothstep(0.5, 0.0, dist);
    float glow = exp(-dist * 6.0);

    vec3 coreColor = vec3(1.0, 1.0, 1.0) * pow(core, 2.0) * 2.0;
    vec3 starColor = uColor * glow * uIntensity;
    vec3 outerGlow = uColor * smoothstep(0.5, 0.2, dist) * 0.3;

    vec3 finalColor = coreColor + starColor + outerGlow;
    float alpha = smoothstep(0.5, 0.0, dist);

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export const engineFlameVertexShader = /* glsl */ `
  attribute float aRandom;

  varying float vRandom;
  varying float vAlpha;

  uniform float uTime;
  uniform float uIntensity;

  void main() {
    vRandom = aRandom;

    vec3 pos = position;

    float t = (uTime * 0.01 + aRandom) * 2.0;
    float noise = sin(t * 3.0) * 0.2 + cos(t * 5.0 + aRandom * 10.0) * 0.1;

    pos.x += (aRandom - 0.5) * noise * 2.0;
    pos.z += (aRandom - 0.5) * noise * 2.0;

    float stretch = uIntensity * (1.0 + noise * 0.3);
    pos.y *= stretch;

    vAlpha = 1.0 - smoothstep(0.0, 1.0, position.y / stretch);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const engineFlameFragmentShader = /* glsl */ `
  varying float vRandom;
  varying float vAlpha;

  uniform float uIntensity;

  void main() {
    float t = vAlpha;

    vec3 innerColor = vec3(1.0, 1.0, 0.8);
    vec3 midColor = vec3(1.0, 0.6, 0.1);
    vec3 outerColor = vec3(0.8, 0.2, 0.0);

    vec3 color;
    if (t > 0.7) {
      color = mix(midColor, innerColor, (t - 0.7) / 0.3);
    } else if (t > 0.3) {
      color = mix(outerColor, midColor, (t - 0.3) / 0.4);
    } else {
      color = outerColor * t / 0.3;
    }

    color *= uIntensity;

    float alpha = vAlpha * (0.5 + 0.5 * sin(vRandom * 20.0));

    gl_FragColor = vec4(color, alpha);
  }
`;

export const gasGiantVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying vec3 vWorldPosition;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const gasGiantFragmentShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying vec3 vWorldPosition;

  uniform vec3 uLightDirection;
  uniform float uTime;
  uniform vec3 uBandColor1;
  uniform vec3 uBandColor2;
  uniform vec3 uBandColor3;
  uniform float uBandFrequency;
  uniform float uBandSharpness;
  uniform float uStormIntensity;
  uniform vec2 uStormCenter;
  uniform float uStormSize;
  uniform float uRotationOffset;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));

    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;

    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p * frequency);
      amplitude *= 0.5;
      frequency *= 2.0;
    }

    return value;
  }

  void main() {
    vec2 uv = vUv;
    uv.y += uRotationOffset * 0.00001;

    float lat = (uv.y - 0.5) * 3.14159;
    float latFactor = cos(lat);

    float bandTime = uTime * 0.00002;

    vec2 noiseUV1 = vec2(uv.x * 8.0 + bandTime * latFactor, uv.y * uBandFrequency);
    vec2 noiseUV2 = vec2(uv.x * 20.0 + bandTime * latFactor * 1.5, uv.y * uBandFrequency * 3.0);

    float bands1 = sin(uv.y * uBandFrequency * 3.14159 * 2.0 + fbm(noiseUV1) * 0.8);
    float bands2 = sin(uv.y * uBandFrequency * 7.0 + fbm(noiseUV2) * 0.5);

    float bandPattern = mix(bands1, bands2, 0.3);
    bandPattern = pow(abs(bandPattern), uBandSharpness);
    bandPattern = bandPattern * 0.5 + 0.5;

    float turbulence = fbm(vec2(uv.x * 15.0 + bandTime, uv.y * 8.0)) * 0.5 - 0.25;
    bandPattern = clamp(bandPattern + turbulence * 0.3, 0.0, 1.0);

    vec3 baseColor;
    if (bandPattern < 0.33) {
      baseColor = mix(uBandColor1, uBandColor2, bandPattern / 0.33);
    } else if (bandPattern < 0.66) {
      baseColor = mix(uBandColor2, uBandColor3, (bandPattern - 0.33) / 0.33);
    } else {
      baseColor = mix(uBandColor3, uBandColor1, (bandPattern - 0.66) / 0.34);
    }

    vec2 stormUV = uv - uStormCenter;
    stormUV.x *= 1.8;
    float stormDist = length(stormUV);

    float stormShape = 0.0;
    if (stormDist < uStormSize) {
      float normalizedDist = stormDist / uStormSize;
      float spiralAngle = atan(stormUV.y, stormUV.x) + normalizedDist * 8.0 - uTime * 0.0003;
      float spiral = sin(spiralAngle * 3.0) * 0.5 + 0.5;
      float edge = smoothstep(uStormSize, uStormSize * 0.3, stormDist);
      float center = smoothstep(uStormSize * 0.4, 0.0, stormDist);
      stormShape = (spiral * 0.6 + center * 0.4) * edge * uStormIntensity;
    }

    vec3 stormColor = mix(vec3(0.9, 0.3, 0.1), vec3(0.6, 0.1, 0.0), stormShape);
    baseColor = mix(baseColor, stormColor, stormShape);

    float swirlNoise = fbm(vec2(uv.x * 25.0 + bandTime * 2.0, uv.y * 12.0)) * 0.15;
    baseColor += vec3(swirlNoise * 0.3);

    vec3 lightDir = normalize(uLightDirection);
    vec3 normal = normalize(vNormal);
    float diffuse = max(dot(normal, lightDir), 0.0);
    float ambient = 0.1;
    float lighting = ambient + diffuse * 0.9;

    float lambert = dot(normal, lightDir);
    float terminator = smoothstep(-0.1, 0.1, lambert);
    vec3 twilightColor = mix(vec3(0.3, 0.1, 0.2), baseColor, terminator);

    vec3 finalColor = mix(twilightColor, baseColor, diffuse) * lighting;

    float fresnel = pow(1.0 - max(dot(normalize(-vPosition), normal), 0.0), 3.0);
    finalColor += uBandColor2 * fresnel * 0.2;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export const gasGiantAtmosphereShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vWorldPosition;

  uniform vec3 uAtmosphereColor;
  uniform float uIntensity;
  uniform vec3 uCameraPosition;
  uniform float uTime;

  void main() {
    vec3 viewDirection = normalize(uCameraPosition - vWorldPosition);
    vec3 normal = normalize(vNormal);

    float fresnel = pow(1.0 - max(dot(viewDirection, normal), 0.0), 2.5);
    float rimLight = pow(1.0 - max(dot(viewDirection, normal), 0.0), 1.5);

    float scanline = sin(vPosition.y * 20.0 + uTime * 0.001) * 0.5 + 0.5;
    float turbulence = scanline * 0.1;

    vec3 atmosphere = uAtmosphereColor * fresnel * (uIntensity + turbulence);
    atmosphere += uAtmosphereColor * rimLight * uIntensity * 0.4;

    float alpha = smoothstep(0.0, 0.5, fresnel) * uIntensity;

    gl_FragColor = vec4(atmosphere, alpha);
  }
`;
