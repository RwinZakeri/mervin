// Colors are authored directly in display space for the transparent canvas.
export const surfaceVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vLocal;
  void main() {
    vNormal = normalMatrix * normal;
    vLocal = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`

export const oceanFragment = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vLocal;
  void main() {
    vec3 n = normalize(vNormal);
    float daylight = max(dot(n, normalize(vec3(-.45, .82, .52))), 0.);
    float rim = 1. - max(0., n.z);
    vec3 ocean = mix(vec3(.005, .014, .045), vec3(.065, .17, .38), daylight);
    vec2 grid = vec2(atan(vLocal.x, vLocal.z), asin(clamp(vLocal.y, -.9999, .9999))) * 3.81972;
    vec2 lines = abs(fract(grid + .5) - .5) / max(fwidth(grid), vec2(.001));
    float mesh = (1. - smoothstep(0., 1., min(lines.x, lines.y))) * n.z;
    ocean += vec3(.03, .07, .135) * mesh;
    ocean += vec3(.09, .29, .66) * pow(rim, 3.) * (.4 + daylight);
    ocean += vec3(.34, .52, .75) * pow(rim, 15.);
    gl_FragColor = vec4(ocean, 1.);
  }
`

export const landVertex = /* glsl */ `
  uniform float uDot;
  varying vec3 vColor;
  void main() {
    vec3 n = normalize(normalMatrix * position);
    float light = max(dot(n, normalize(vec3(-.5, .85, .7))), 0.);
    float variation = fract(sin(dot(position, vec3(14.21, 78.2, 35.4))) * 654.7);
    vColor = mix(vec3(.105, .255, .61), vec3(.58, .82, 1.), light) * (.78 + .25 * variation);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position * 1.001, 1.);
    gl_PointSize = max(1., uDot * (.53 + .47 * smoothstep(0., .65, n.z)));
  }
`

export const landFragment = /* glsl */ `
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - .5) * 2.;
    gl_FragColor = vec4(vColor, 1. - smoothstep(.56, 1., d));
  }
`

// A screen-space ribbon keeps each arc thin as the sphere turns edge-on.
export const pathVertex = /* glsl */ `
  attribute vec3 tangentDir;
  attribute vec3 pathInfo;
  varying vec3 vPath;
  varying float vDistance;
  void main() {
    vec2 dir = (normalMatrix * tangentDir).xy;
    vec2 across = vec2(-dir.y, dir.x) / max(length(dir), .00001);
    vec4 p = modelViewMatrix * vec4(position, 1.);
    vDistance = length(p.xy) / length(modelViewMatrix[0].xyz);
    p.xy += across * pathInfo.x * 3.;
    vPath = pathInfo;
    gl_Position = projectionMatrix * p;
  }
`

export const pathFragment = /* glsl */ `
  uniform float uTime;
  uniform float uLight;
  varying vec3 vPath;
  varying float vDistance;
  void main() {
    float d = abs(vPath.x);
    // Wrap both the head and its tail, with no dead interval at an endpoint.
    float head = uTime * (.27 + .14 * vPath.z) + vPath.z;
    float gap = fract(head - vPath.y + .5) - .5;
    float trail = smoothstep(-.022, .012, gap) * (1. - smoothstep(.0, .34, gap));
    float pulse = 1. - smoothstep(.0, .045, abs(gap));
    float core = 1. - smoothstep(.055, .34 + trail * .13 + pulse * .18, d);
    float soft = 1. - smoothstep(.0, 1., d);
    float alpha = core * (.8 + .2 * trail) + soft * (.12 + .49 * trail + .25 * pulse);
    vec3 color = mix(vec3(.21, .5, 1.), vec3(.65, .93, 1.), trail);
    // Preserve the light pulse's contrast where an arc crosses onto white.
    float outside = uLight * smoothstep(.98, 1.02, vDistance);
    vec3 blue = mix(vec3(.23, .52, .97), vec3(.01, .19, .87), max(trail, pulse));
    gl_FragColor = vec4(mix(color + vec3(.58 * pulse), blue, outside), min(1., alpha));
  }
`

export const anchorVertex = /* glsl */ `
  uniform float uDpr;
  varying float vPhase;
  void main() {
    vec3 n = normalize(normalMatrix * position);
    vPhase = position.x + 3. * position.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position * 1.007, 1.);
    gl_PointSize = uDpr * mix(10., 30., smoothstep(0., .65, n.z));
  }
`

export const anchorFragment = /* glsl */ `
  uniform float uTime;
  varying float vPhase;
  void main() {
    float d = length(gl_PointCoord - .5) * 2.;
    float t = fract(.48 * uTime + vPhase);
    float ring = 1. - smoothstep(.0, .07, abs(d - .2 - t * .75));
    float core = 1. - smoothstep(.13, .21, d);
    float halo = pow(max(1. - d, 0.), 3.);
    float alpha = min(1., halo * 1.4 + core + ring * .75 * (1. - t));
    gl_FragColor = vec4(mix(vec3(.12, .48, 1.), vec3(.92, .99, 1.), core), alpha);
  }
`
