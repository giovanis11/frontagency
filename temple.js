// A stylised reconstruction. The solid model and particles share surface coordinates.
(() => {
  const stage = document.querySelector('.temple')
  if (!stage || !window.WebGLRenderingContext) return
  const button = stage.querySelector('button')
  const canvas = button.querySelector('canvas')
  const change = stage.querySelector('.change-model')
  const label = stage.querySelector('.sculpture-name')
  const names = document.documentElement.lang === 'el'
    ? ['Παρθενώνας','Δωρικός κίονας','Αμφορέας']
    : ['Parthenon','Doric column','Amphora']
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const show = ready => {
    stage.querySelector('img').hidden = ready
    button.hidden = stage.querySelector('.sculpture-controls').hidden = stage.querySelector('.model-hint').hidden = !ready
  }

  function geometry(model) {
    const mesh = [], dust = []
    function triangle(a,b,c) {
      const [x,y,z] = b.map((v,i)=>v-a[i])
      const [u,v,w] = c.map((q,i)=>q-a[i])
      const normal = [y*w-z*v,z*u-x*w,x*v-y*u]
      const area = Math.hypot(...normal)
      if (!area) return
      const n = normal.map(q=>q/area)
      for (const point of [a,b,c]) mesh.push(...point,...n)
      // Uniform surface samples, including the flutes and the steps.
      const count = Math.floor(area*(model ? 70 : 14) + Math.random())
      for(let i=0;i<count;i++){
        const s=Math.sqrt(Math.random()), t=Math.random()
        dust.push(...a.map((q,j)=>q*(1-s)+s*((1-t)*b[j]+t*c[j])),...n)
      }
    }
    function quad(a,b,c,d){ triangle(a,b,c); triangle(a,c,d) }
    function block(x,y,z,width,height,depth) {
      const l=x-width/2,r=x+width/2,f=z+depth/2,b=z-depth/2,h=y+height
      quad([l,y,f],[r,y,f],[r,h,f],[l,h,f])
      quad([r,y,b],[l,y,b],[l,h,b],[r,h,b])
      quad([l,y,b],[l,y,f],[l,h,f],[l,h,b])
      quad([r,y,f],[r,y,b],[r,h,b],[r,h,f])
      quad([l,h,f],[r,h,f],[r,h,b],[l,h,b])
      quad([l,y,b],[r,y,b],[r,y,f],[l,y,f])
    }
    // Turn a cross-section around the vertical axis, optionally carving flutes.
    function lathe(profile) {
      const rings=profile.map(([y,r,depth=0])=>Array.from({length:120},(_,i)=>{
        const angle=i*Math.PI/60
        const radius=r-depth*Math.sqrt(Math.abs(Math.sin(angle*10)))
        return [radius*Math.cos(angle),y,radius*Math.sin(angle)]
      }))
      rings.slice(1).forEach((upper,j)=>{
        const lower=rings[j]
        for(let i=0;i<120;i++){
          const next=(i+1)%120
          quad(lower[i],upper[i],upper[next],lower[next])
        }
      })
    }
    if(model===1){
      block(0,-3.95,0,2.88,.21,2.88)
      block(0,-3.74,0,2.55,.18,2.55)
      block(0,-3.56,0,2.2,.15,2.2)
      lathe([[-3.41,.84,.05],[-1.85,.827,.05],[0,.79,.05],[1.7,.73,.046],
        [2.77,.67,.043],[2.82,.7],[2.87,.67],[2.94,.72],[2.99,.69],[3.04,.76],
        [3.1,.77],[3.16,.83],[3.24,.94],[3.36,1.02],[3.48,1.06],[3.55,1.06]])
      block(0,3.55,0,2.24,.32,2.24)
      block(0,3.87,0,2.32,.08,2.32)
    } else if(model===2){
      lathe([[-3.9,0],[-3.9,1.13],[-3.76,1.15],[-3.68,1.08],[-3.6,.89],
        [-3.48,.76],[-3.32,.72],[-3.12,.8],[-2.8,1.08],[-2.2,1.53],[-1.55,1.91],
        [-.8,2.18],[0,2.31],[.6,2.29],[1.06,2.14],[1.42,1.85],[1.68,1.45],
        [1.86,1.05],[1.91,1.08],[1.98,1.08],[2.03,1],[2.26,.91],[2.94,.89],
        [3.42,.97],[3.54,1.14],[3.62,1.23],[3.8,1.23],[3.87,1.15],[3.87,.96],
        [3.78,.87],[3.5,.84],[2.65,.76],[2.65,0]])
      // Swept round handles curve from the shoulder to the neck.
      for(const side of [-1,1]){
        const curve=t=>[side*(1.79+.96*Math.sin(t*Math.PI)-.97*t*t),1.3+1.79*t+.83*Math.sin(t*Math.PI)]
        let previous
        for(let j=0;j<=48;j++){
          const t=j/48,[x,y]=curve(t),[u,v]=curve(t+.0001)
          const tilt=Math.atan2(v-y,u-x)
          const ring=Array.from({length:16},(_,i)=>{
            const a=i*Math.PI/8,r=.145*Math.cos(a)
            return [x-r*Math.sin(tilt),y+r*Math.cos(tilt),.145*Math.sin(a)]
          })
          if(previous) ring.forEach((point,i)=>{
            const next=(i+1)%16
            quad(previous[i],point,ring[next],previous[next])
          })
          previous=ring
        }
      }
    } else {
      // Three courses of stone with a recessed joint beneath each tread.
      for(let i=0;i<3;i++){
        const y=-2.36+i*.16,w=8.9-i*.38
        block(0,y,0,w-.06,.035,w+9-.06)
        block(0,y+.035,0,w,.125,w+9)
      }
      function column(x,z) {
        // Slight swelling in the shaft, twenty flutes and a curved Doric capital.
        const profile=[
          [-1.88,.264,.015],[-.94,.258,.015],[.64,.211,.012],[.68,.22,0],
          [.71,.208,0],[.74,.226,0],[.76,.216,0],[.80,.26,0],
          [.86,.303,0],[.91,.307,0]
        ]
        const rings=profile.map(([y,r,flute])=>Array.from({length:40},(_,i)=>{
          const angle=i*Math.PI/20, radius=r-(i%2)*flute
          return [x+radius*Math.cos(angle),y,z+radius*Math.sin(angle)]
        }))
        for(let j=1;j<rings.length;j++){
          const lo=rings[j-1],hi=rings[j]
          for(let i=0;i<40;i++){
            const next=(i+1)%40
            quad(lo[i],hi[i],hi[next],lo[next])
          }
        }
        block(x,.91,z,.66,.12,.66)
      }
      for(let i=0;i<8;i++) for(let j=0;j<17;j++){
        if(i===0 || i===7 || j===0 || j===16) column(i-3.5,j-8)
      }
      block(0,-1.88,0,4.7,2.91,11.8)
      block(0,1.03,0,7.8,.26,16.8)
      block(0,1.29,0,7.96,.07,16.96)
      block(0,1.36,0,7.76,.31,16.76)
      block(0,1.67,0,8.04,.065,17.04)
      block(0,1.735,0,8.22,.075,17.24)
      // Raised triglyphs, dentils and the nested cornices of each pediment.
      for(const side of [-1,1]){
        for(let i=-7;i<=7;i++){
          for(const dx of [-.074,0,.074]) block(i/2+dx,1.36,side*8.41,.054,.31,.06)
          block(i/2,1.245,side*8.41,.24,.046,.09)
        }
        for(let i=-16;i<=16;i++){
          block(side*3.91,1.36,i/2,.06,.31,.19)
          block(side*3.91,1.245,i/2,.08,.046,.24)
        }
        for(let i=-30;i<=30;i++) block(side*4.01,1.62,i*.28,.14,.065,.13)
        for(let i=-14;i<=14;i++) block(i*.28,1.62,side*8.51,.13,.065,.14)
        const z=8.46*side
        triangle([-4,1.8,z],[4,1.8,z],[0,2.69,z])
        for(const end of [-1,1]){
          for(const [base,height,depth] of [[2.62,.075,8.54],[2.695,.115,8.66]]){
            const edge=4.14*side, front=end*depth
            quad([0,base,front],[edge,base-.91,front],[edge,base-.91+height,front],[0,base+height,front])
          }
        }
        const top=[0,2.81,8.66],eave=[side*4.14,1.90,8.66]
        quad(top,eave,[eave[0],1.90,-8.66],[0,2.81,-8.66])
        block(side*4.1,1.81,0,.09,.09,17.32)
        // Marble cover tiles along the slope of each roof plane.
        for(let i=-26;i<=26;i++){
          const z=i*.325
          for(const edge of [-.036,.036])
            quad([0,2.81,z+edge],[side*4.14,1.90,z+edge],[side*4.14,1.94,z],[0,2.85,z])
        }
      }
      block(0,2.81,0,.17,.085,17.35)
    }
    return [new Float32Array(mesh),new Float32Array(dust)]
  }

  function start(){
    const gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'})
    if(!gl) return
    const program=gl.createProgram()
    function compile(type,source){
      const shader=gl.createShader(type)
      gl.shaderSource(shader,source)
      gl.compileShader(shader)
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) return false
      gl.attachShader(program,shader)
      gl.deleteShader(shader)
      return true
    }
    // Use the same fractured boundary for the missing marble and loose chips.
    const fracture=`
      float fracture(vec2 d){
        vec2 q=vec2(d.x+.32*d.y,d.y-.16*d.x);
        vec2 cell=floor(q*vec2(23.,31.));
        float grit=fract(sin(dot(cell,vec2(5.2,3.8)))*87.);
        float edge=abs(q.x)*2.65+abs(q.y)*3.25;
        return edge+.34*(grit-.5)+.095*sin(q.y*49.+q.x*18.);
      }`
    if(!compile(gl.VERTEX_SHADER,`
      attribute vec3 position, normal;
      uniform float yaw, phase, density, direction, model, nextModel, nextYaw, morph;
      uniform mediump float points;
      varying mediump vec3 colour;
      varying mediump vec3 stone;
      varying mediump vec2 origin;
      uniform mediump vec2 hit;
      ${fracture}
      mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
      float rand(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
      vec3 projectModel(vec3 p,float angle,float shape){
        p.xz=turn(angle)*p.xz;
        p.yz=turn(.094)*p.yz;
        float width=4.5*abs(cos(angle))+9.*abs(sin(angle));
        if(shape<.5){
          p.y-=.20;
          p.xy/=max(4.85,width*.82);
        } else p.xy/=4.85;
        return p;
      }
      void main(){
        vec3 p=projectModel(position,yaw,model), n=normal;
        if(points>1.5){
          // The second attribute holds the destination sample during a change.
          vec3 endPoint=projectModel(normal,nextYaw,nextModel);
          vec3 seed=vec3(rand(position),rand(normal.zxy),rand(position.yzx));
          float t=smoothstep(.15*seed.x,.82+.18*seed.y,morph);
          float drift=sin(t*3.14159265);
          vec2 offset=(seed.xy-.5)*vec2(1.3,1.);
          p=mix(p,endPoint,t);
          p.xy+=turn(t*3.+seed.z)*offset*drift;
          p.z+=drift*seed.z*2.;
          colour=mix(vec3(.48,.68,1.),vec3(1.,.99,.96),seed.z);
          gl_Position=vec4(p.x*.75,p.y,-p.z*.065,1.);
          gl_PointSize=density*(.82+seed.y*1.52);
          return;
        }
        n.xz=turn(yaw)*n.xz;
        n.yz=turn(.094)*n.yz;
        stone=position;
        // A broad warm key and neutral skylight, with shade under projecting ledges.
        if(n.z<0.) n=-n;
        float key=max(0.,dot(n,normalize(vec3(-.54,.73,.68))));
        float light=.61+.42*key+.105*max(0.,n.y)+.08*n.z;
        float edge=max(abs(position.x)-3.5,abs(position.z)-8.);
        float shade=1.-.49*(1.-smoothstep(-1.3,-.24,edge));
        shade*=1.-.24*smoothstep(.57,1.03,position.y)*(1.-step(1.03,position.y));
        shade*=1.-.15*(1.-smoothstep(-1.9,-1.55,position.y));
        if(position.y>1.81 && position.y<2.69 && abs(position.z)<8.5 && abs(normal.z)>.99)
          shade*=.72;
        if(model>.5) shade=.82+.18*smoothstep(-4.,2.,position.y);
        if(model>1.5 && position.y>2.6 && length(position.xz)<.88) shade*=.32;
        colour=mix(vec3(.94,.955,.98),vec3(1.,.992,.965),key)*light*shade;
        // Measure the undisturbed surface in units of half the canvas height.
        origin=p.xy;
        if(points>.5){
          vec3 seed=vec3(rand(position),rand(position.yzx),rand(position.zxy));
          vec2 delta=origin-hit;
          float reach=fracture(delta);
          if(reach+seed.z*.52>1.17){
            gl_Position=vec4(2.,2.,2.,1.);
            gl_PointSize=1.;
            return;
          }
          float t=clamp((phase-.06*seed.x)/.94,0.,1.);
          float spread=(1.-pow(1.-min(t/.22,1.),3.))*(1.-smoothstep(.48,1.,t));
          vec3 offset=vec3(direction*(.36+1.66*seed.x),seed.y*2.35-.76,.4+seed.z);
          offset.xy+=delta*2.2;
          offset.y+=.58-1.42*t*t;
          p+=spread*offset*vec3(.18,.18,1.);
          colour=mix(vec3(.64,.74,.91),vec3(1.,.99,.96),seed.y);
          gl_PointSize=density*(1.15+1.1*seed.y+4.4*pow(seed.z,5.));
        } else gl_PointSize=1.;
        gl_Position=vec4(p.x*.75,p.y,-p.z*.065,1.);
      }`) || !compile(gl.FRAGMENT_SHADER,`
      precision mediump float;
      uniform float points, opacity, solid;
      varying mediump vec3 colour;
      varying mediump vec3 stone;
      varying mediump vec2 origin;
      uniform mediump vec2 hit;
      ${fracture}
      void main(){
        if(points>.5){
          vec2 chip=gl_PointCoord-.5;
          float edge=abs(chip.x+.36*chip.y)+abs(chip.y)*.78;
          float alpha=opacity*(1.-smoothstep(.33,.51,edge));
          gl_FragColor=vec4(colour*alpha,alpha);
          return;
        }
        // Fine mineral streaks stay anchored in the stone as the temple turns.
        float grain=dot(stone,vec3(3.1,4.7,1.65));
        float vein=sin(grain+.58*sin(stone.z*3.+stone.x*2.)+.14*sin(grain*3.1));
        float marble=.985+.015*sin(grain*.67)-.048*smoothstep(.92,1.,vein);
        float alpha=solid;
        if(opacity>0.){
          float reach=fracture(origin-hit);
          vec3 chip=floor(stone*10.);
          float grit=fract(sin(dot(mod(chip,17.),vec3(2.4,5.7,1.3)))*123.7);
          float missing=1.-smoothstep(.42,1.08,reach+.38*(grit-.5));
          alpha-=opacity*missing;
        }
        gl_FragColor=vec4(colour*marble*alpha,alpha);
      }`)) return
    gl.linkProgram(program)
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) return
    gl.useProgram(program)
    gl.enable(gl.DEPTH_TEST)
    const uniforms={}
    for(const key of ['yaw','phase','points','density','direction','opacity','hit','solid','model','nextModel','nextYaw','morph']) uniforms[key]=gl.getUniformLocation(program,key)
    const attrs=['position','normal'].map(name=>gl.getAttribLocation(program,name))
    attrs.forEach(attr=>gl.enableVertexAttribArray(attr))
    const upload=data=>{
      const buffer=gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
      gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW)
      return {buffer,count:data.length/6}
    }
    const models=new Map()
    function getModel(index){
      if(!models.has(index)){
        const [mesh,dust]=geometry(index)
        models.set(index,{parts:[upload(mesh),upload(dust)],dust})
      }
      return models.get(index)
    }
    let current=0, transition=null
    const initialYaw=.285
    function select(index){
      current=index
      label.textContent=names[index]
      button.setAttribute('aria-label',names[index]+' · '+instructions)
      change.removeAttribute('aria-disabled')
    }
    const instructions=button.getAttribute('aria-label')
    select(0)
    change.addEventListener('click',()=>{
      if(transition) return
      const next=(current+1)%names.length
      burst=-Infinity
      target=yaw
      drag=null
      if(motion.matches){
        select(next)
        yaw=target=initialYaw
      } else {
        const from=getModel(current).dust,to=getModel(next).dust
        const samples=new Float32Array(14000*6)
        for(let i=0;i<samples.length;i+=6){
          const a=Math.floor(Math.random()*from.length/6)*6
          const b=Math.floor(Math.random()*to.length/6)*6
          for(let j=0;j<3;j++){
            samples[i+j]=from[a+j]
            samples[i+3+j]=to[b+j]
          }
        }
        transition={next,start:performance.now(),cloud:upload(samples)}
        change.setAttribute('aria-disabled','true')
      }
      schedule()
    })
    let hit=[0,0]
    let yaw=initialYaw,target=yaw,burst=-Infinity,direction=1,frame=0,visible=true
    function schedule(){
      if(visible && !frame) frame=requestAnimationFrame(draw)
    }
    function draw(now){
      frame=0
      const width=button.clientWidth
      if(!width) return
      const pixels=Math.round(width*Math.min(devicePixelRatio,2))
      if(canvas.width!==pixels){
        canvas.width=pixels
        canvas.height=Math.round(pixels*.75)
        gl.viewport(0,0,canvas.width,canvas.height)
      }
      const progress=transition && !motion.matches ? Math.max(0,(now-transition.start)/1650) : 1
      if(transition && progress>=1){
        select(transition.next)
        gl.deleteBuffer(transition.cloud.buffer)
        transition=null
        target=yaw=initialYaw
      }
      yaw+=motion.matches?target-yaw:(target-yaw)*.16
      const phase=motion.matches?1:Math.min(1,(now-burst)/2200)
      const scatterAmount=Math.max(0,Math.min(1,phase*10,(1-phase)*4))
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
      gl.uniform1f(uniforms.yaw,yaw)
      gl.uniform1f(uniforms.phase,phase)
      gl.uniform1f(uniforms.direction,direction)
      gl.uniform1f(uniforms.density,Math.max(1,pixels/640))
      gl.uniform2fv(uniforms.hit,hit)
      const fade=Math.min(1,progress*6,(1-progress)*5)
      const arriving=transition && progress>.5
      const index=arriving ? transition.next : current
      gl.uniform1f(uniforms.model,index)
      gl.uniform1f(uniforms.solid,1-fade)
      gl.uniform1f(uniforms.opacity,scatterAmount)
      if(arriving) gl.uniform1f(uniforms.yaw,initialYaw)
      const parts=getModel(index).parts
      // Keep the depth of the marble so the rear columns cannot bleed through.
      parts.forEach(({buffer,count},points)=>{
        if(fade>=1 || (points && !scatterAmount)) return
        gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
        attrs.forEach((attr,i)=>{
          gl.vertexAttribPointer(attr,3,gl.FLOAT,false,24,i*12)
        })
        if(points){
          gl.depthMask(false)
          gl.enable(gl.BLEND)
          gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
        }
        gl.uniform1f(uniforms.points,points)
        gl.drawArrays(points ? gl.POINTS : gl.TRIANGLES,0,count)
        gl.depthMask(true)
        gl.disable(gl.BLEND)
      })
      if(transition){
        gl.uniform1f(uniforms.yaw,yaw)
        gl.uniform1f(uniforms.model,current)
        gl.uniform1f(uniforms.nextModel,transition.next)
        gl.uniform1f(uniforms.nextYaw,initialYaw)
        gl.uniform1f(uniforms.morph,progress)
        gl.uniform1f(uniforms.points,2)
        gl.uniform1f(uniforms.opacity,fade)
        gl.bindBuffer(gl.ARRAY_BUFFER,transition.cloud.buffer)
        attrs.forEach((attr,i)=>gl.vertexAttribPointer(attr,3,gl.FLOAT,false,24,i*12))
        gl.disable(gl.DEPTH_TEST)
        gl.enable(gl.BLEND)
        gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
        gl.drawArrays(gl.POINTS,0,transition.cloud.count)
        gl.disable(gl.BLEND)
        gl.enable(gl.DEPTH_TEST)
      }
      if(transition || phase<1 || Math.abs(target-yaw)>.001) schedule()
    }
    let drag=null, swiped=false
    function scatter(sign,event){
      if(transition) return
      const box=button.getBoundingClientRect()
      hit=event ? [
        2*(event.clientX-box.left-box.width/2)/box.height,
        1-2*(event.clientY-box.top)/box.height
      ] : [0,0]
      direction=sign
      if(motion.matches) target+=sign*.32
      else burst=performance.now()
      schedule()
    }
    button.addEventListener('pointerdown',e=>{
      if(transition || !e.isPrimary || e.button!==0) return
      swiped=false
      drag={id:e.pointerId,x:e.clientX,from:target,start:e}
      button.setPointerCapture(e.pointerId)
    })
    button.addEventListener('pointermove',e=>{
      if(drag?.id!==e.pointerId) return
      const dx=e.clientX-drag.x
      if(Math.abs(dx)>7) swiped=true
      if(swiped){
        target=drag.from-dx/button.clientWidth*2.7
        schedule()
      }
    })
    button.addEventListener('pointerup',e=>{
      if(drag?.id!==e.pointerId) return
      if(swiped) scatter(e.clientX<drag.x?-1:1,drag.start)
      drag=null
    })
    button.addEventListener('lostpointercapture',()=>{ drag=null })
    button.addEventListener('click',e=>{
      if(!swiped || e.detail===0) scatter(1,e.detail ? e : null)
      swiped=false
    })
    button.addEventListener('keydown',e=>{
      if(transition || !['ArrowLeft','ArrowRight','Home'].includes(e.key)) return
      e.preventDefault()
      target=e.key==='Home' ? initialYaw : target+(e.key==='ArrowLeft' ? .18 : -.18)
      schedule()
    })
    show(true)
    new ResizeObserver(schedule).observe(button)
    const visibility=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting
      if(visible) schedule()
    })
    visibility.observe(stage)
    canvas.addEventListener('webglcontextlost',()=>{
      visibility.disconnect()
      visible=false
      cancelAnimationFrame(frame)
      show(false)
    })
    schedule()
  }

  if(!window.IntersectionObserver || !window.ResizeObserver) return
  const lazy=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting) return
    lazy.disconnect()
    start()
  },{rootMargin:'500px'})
  lazy.observe(stage)
})()
