// Front's three slanted bars, each built from four rounded, polished plates.
(() => {
  const stage = document.querySelector('.prism')
  if (!stage || !window.WebGLRenderingContext) return
  const canvas = stage.querySelector('canvas')
  const gl = canvas.getContext('webgl', {alpha:true, antialias:true, powerPreference:'low-power'})
  if (!gl) return

  const vertex = `
    attribute vec3 position, normal;
    attribute vec2 part;
    uniform vec3 angle;
    uniform float spread;
    varying vec3 n, p, local;
    varying float layer;
    mat2 rotate(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
    void main() {
      local = position;
      layer = part.y;
      p = position;
      p.y += part.x * (.82 + .23 * spread);
      p.x += .235 * p.y;
      p.z += part.y * (.255 + .24 * spread);
      n = normal;
      n.y -= .235 * n.x;
      p.xz = rotate(-angle.x)*p.xz;
      n.xz = rotate(-angle.x)*n.xz;
      p.yz = rotate(angle.y)*p.yz;
      n.yz = rotate(angle.y)*n.yz;
      p.xy = rotate(angle.z)*p.xy;
      n.xy = rotate(angle.z)*n.xy;
      float extent = 1.89 + .38 * spread;
      float w = 1.0 - p.z * .055;
      gl_Position = vec4(p.xy / extent, -p.z * .28, w);
    }`
  const fragment = `
    precision highp float;
    varying vec3 n, p, local;
    varying float layer;
    uniform float wire;
    float strip(float v, float width, float feather) {
      return 1.0-smoothstep(width,width+feather,abs(v));
    }
    void main() {
      vec3 N = normalize(n);
      vec3 V = normalize(vec3(0.,0.,12.)-p);
      vec3 R = reflect(-V,N);
      float facing = abs(dot(V,N));
      float fresnel = pow(1.0-facing,3.);
      float stripe = R.y + R.x*.38 + p.x*.13 + p.y*.17;
      float arc = R.x - .55*R.y + .16*p.y;
      float edge = 1.0-smoothstep(.0,.105,abs(local.z));
      float band = .5+.5*sin(p.y*3.1-p.x*1.7+N.y*3.0+layer*.75);
      // Smoked glass with bright studio reflections and a blue rim light.
      vec3 graphite = vec3(.026,.028,.032);
      vec3 silver = vec3(.96,.975,1.);
      vec3 rim = vec3(.17,.37,.92);
      vec3 color = graphite + silver * (.28*band*band + .19*max(N.y,0.));
      color *= .73+.27*cos(local.z*26.);
      color += silver * (.036 + .022*layer);
      color += silver*.28*strip(stripe+.3,.07,.29);
      color += silver*(.42*edge+.66*fresnel);
      color += silver*strip(arc-.66,.048,.21)*(.18+.64*band);
      color += rim*.64*strip(stripe-.64,.14,.12);
      color += silver*(strip(stripe-.75,.022,.035)+strip(stripe+.85,.018,.036));
      color += silver*(strip(arc+1.02,.024,.065)+.7*strip(arc-.34,.008,.028));
      color += mix(silver,rim,.52)*strip(abs(local.z)-.079,.004,.014);
      color += silver*.54*pow(1.-abs(N.z),5.);
      color += silver*pow(max(dot(R,normalize(vec3(.8,.3,.34))),0.),14.);
      if (wire > .5) color = mix(vec3(.13,.5,1.),vec3(.87,.94,1.),clamp(.52+layer*.26+p.y*.22,0.,1.));
      gl_FragColor = vec4(color,1.);
    }`

  function shader(type, source) {
    const handle = gl.createShader(type)
    gl.shaderSource(handle, source)
    gl.compileShader(handle)
    if (!gl.getShaderParameter(handle,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(handle))
    return handle
  }
  const program = gl.createProgram()
  gl.attachShader(program, shader(gl.VERTEX_SHADER,vertex))
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER,fragment))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return
  gl.useProgram(program)

  // A rounded rectangular loop at each bevel angle. The separate line index
  // draws the actual construction curves without triangulation diagonals.
  const vertices = [], faces = [], lines = []
  function plate(y, width, layer) {
    const segments = 10, count = 4*(segments+1)
    const start = vertices.length/8
    for (let ring=0;ring<14;ring++) {
      const side = ring<7 ? -1 : 1
      const angle = (ring<7 ? ring-6 : ring-7)*Math.PI/12
      const radius = .072 + .056*Math.cos(angle)
      const z = side*.054+.056*Math.sin(angle)
      for (let k=0;k<count;k++) {
        const corner = Math.floor(k/(segments+1))
        const a = (corner+(k%(segments+1))/segments)*Math.PI/2
        const x = corner===0 || corner===3 ? width-.128 : .128
        const dy = corner<2 ? .178 : -.178
        const cx = Math.cos(a), cy = Math.sin(a)
        vertices.push(x-1.10+radius*cx, dy+radius*cy,z,
          cx*Math.cos(angle),cy*Math.cos(angle),Math.sin(angle),y,layer)
        const i=start+ring*count+k, j=start+ring*count+(k+1)%count
        if (ring>0) faces.push(i-count,j-count,j,j,i,i-count)
        if ([0,3,6,7,10,13].includes(ring)) lines.push(i,j)
        if (ring && (k%(segments+1))%5===0) lines.push(i,i-count)
      }
    }
    const last=start+13*count
    for(let i=1;i<count-1;i++) faces.push(start,start+i+1,start+i,last,last+i,last+i+1)
  }
  for(const z of [-1.5,-.5,.5,1.5]) {
    plate(1,2.38,z)
    plate(0,1.92,z)
    plate(-1,.8,z)
  }

  function buffer(type,data) {
    const handle = gl.createBuffer()
    gl.bindBuffer(type,handle)
    gl.bufferData(type,data,gl.STATIC_DRAW)
    return handle
  }
  buffer(gl.ARRAY_BUFFER,new Float32Array(vertices))
  const solidIndices = buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(faces))
  const wireIndices = buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(lines))
  for (const [name,size,offset] of [['position',3,0],['normal',3,12],['part',2,24]]) {
    const index = gl.getAttribLocation(program,name)
    gl.enableVertexAttribArray(index)
    gl.vertexAttribPointer(index,size,gl.FLOAT,false,32,offset)
  }
  const angles = gl.getUniformLocation(program,'angle')
  const separation = gl.getUniformLocation(program,'spread')
  const mode = gl.getUniformLocation(program,'wire')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const solid = stage.querySelector('[data-layer]')
  const mesh = stage.querySelector('[data-mesh]')
  const home = [.47,.34,.018,0]
  const target = home.slice(), pose = home.slice()
  let wire=false, frame=0, drag=null
  function draw() {
    frame=0
    let moving=false
    pose.forEach((value,i)=>{
      const d=target[i]-value
      if(motion.matches || Math.abs(d)<.0008) pose[i]=target[i]
      else { pose[i]+=d*(drag?.pointerId != null ? .38 : .14); moving=true }
    })
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    gl.uniform3f(angles,pose[0],pose[1],pose[2])
    gl.uniform1f(separation,pose[3])
    gl.uniform1f(mode,Number(wire))
    gl.enable(gl.DEPTH_TEST)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,wire ? wireIndices : solidIndices)
    gl.drawElements(wire ? gl.LINES : gl.TRIANGLES,wire ? lines.length : faces.length,gl.UNSIGNED_SHORT,0)
    if (moving) request()
  }
  function request(){ if(!frame) frame=requestAnimationFrame(draw) }
  function resize(){
    const size = Math.min(1400,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)))
    if(!size || (canvas.width===size && canvas.height===size)) return
    canvas.width=canvas.height=size
    gl.viewport(0,0,size,size)
    if(frame) cancelAnimationFrame(frame)
    draw()
  }
  function layers() {
    target[3]=1-target[3]
    solid.setAttribute('aria-pressed',String(!!target[3]))
    request()
  }
  function reset(){
    target.splice(0,4,...home)
    wire=false
    mesh.setAttribute('aria-pressed','false')
    solid.setAttribute('aria-pressed','false')
    request()
  }
  solid.addEventListener('click',layers)
  mesh.addEventListener('click',()=>{
    wire=!wire
    mesh.setAttribute('aria-pressed',String(wire))
    request()
  })
  stage.querySelector('[data-reset]').addEventListener('click',reset)
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0) return
    canvas.setPointerCapture(e.pointerId)
    drag={pointerId:e.pointerId,x:e.clientX,y:e.clientY,yaw:pose[0],pitch:pose[1]}
  })
  canvas.addEventListener('pointermove',e=>{
    if(!drag || drag.pointerId!==e.pointerId) return
    const scale=5/canvas.clientWidth
    target[0]=drag.yaw+(e.clientX-drag.x)*scale
    target[1]=Math.max(-1.2,Math.min(1.2,drag.pitch+(e.clientY-drag.y)*scale))
    request()
  })
  canvas.addEventListener('pointerup',e=>{
    if(!drag || drag.pointerId!==e.pointerId) return
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5) layers()
    drag=null
  })
  canvas.addEventListener('lostpointercapture',()=>{drag=null})
  canvas.addEventListener('keydown',e=>{
    if(e.key==='Home') reset()
    else if(e.key==='Enter'||e.key===' ') layers()
    else if(e.key==='ArrowRight'||e.key==='ArrowLeft') target[0]+=e.key==='ArrowRight' ? .25 : -.25
    else if(e.key==='ArrowUp'||e.key==='ArrowDown') target[1]+=e.key==='ArrowDown' ? .2 : -.2
    else return
    e.preventDefault()
    request()
  })
  canvas.addEventListener('webglcontextlost',()=>stage.classList.remove('ready'))
  stage.classList.add('ready')
  resize()
  new ResizeObserver(resize).observe(canvas)
})()
