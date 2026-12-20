(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stacked = matchMedia('(max-width: 540px), (max-aspect-ratio: 1/1), (max-width: 720px) and (max-aspect-ratio: 3/2)');
  const clamp = value => Math.max(0, Math.min(1, value));
  const mix = (a,b,k) => a + (b-a)*k;
  const ease = t => t*t*(3-2*t);
  const header = $('.bar');
  const menu = $('.menu');
  const navLinks = all('nav a');
  const sections = navLinks.map(link => $(link.hash));
  const dialog = $('#resku');
  const steps = all('.steps details');
  const headline = $('h1');
  const hero = $('.hero');
  const intro = $('.intro');
  const scrollLink = $('.scroll');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.firstChild.nodeValue = open ? 'Close' : 'Menu';

  }
  menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false));
  // A hash makes the project shareable, including when opened in a new tab.
  let fromProjectLink = false;
  $('.project a').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    fromProjectLink = true;
    history.pushState({project:true}, '', '#resku');
    syncProject();
  });
  function syncProject() {
    if (location.hash === '#resku' && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    } else if (location.hash !== '#resku' && dialog.open) {
      dialog.close();
    }
    requestDraw();
  }
  function closeProject() {
    if (fromProjectLink && history.state?.project) history.back();
    else {
      history.replaceState(null, '', '#initiatives');
      dialog.close();
      $('#initiatives').scrollIntoView();
    }
  }
  dialog.addEventListener('cancel', e => {e.preventDefault(); closeProject()});
  all('.dialog-header button').forEach(button => button.onclick = closeProject);
  $('.systems a').onclick = event => {
    event.preventDefault();
    dialog.close();
    location.hash = 'contact';
  };
  addEventListener('hashchange', syncProject);


  function updateHeader() {
    const y = Math.max(0, scrollY);
    header.classList.toggle('small', y > 90);
    const active = sections.findLastIndex(s => s.getBoundingClientRect().top <= innerHeight*.37 ||
      (s.id === 'contact' && document.documentElement.scrollHeight-y-innerHeight < 3));
    navLinks.forEach((link,i) => {
      if (i === active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }

  // Smoothed outlines sampled from the alpha channel of the supplied 360 × 511 mark.
  // The two leaves keep their original proportions throughout the composition.
  const leaves = ["M0.60 110.72Q1.20 102.44 1.99 98.37Q2.78 94.30 3.78 90.27Q4.78 86.25 6.01 82.29Q7.25 78.32 8.82 74.48Q10.39 70.64 12.21 66.92Q14.04 63.19 16.11 59.60Q18.18 56.00 20.53 52.58Q22.88 49.16 25.43 45.90Q27.98 42.63 30.75 39.54Q33.52 36.45 36.51 33.58Q39.51 30.72 42.67 28.03Q45.83 25.34 49.18 22.90Q52.54 20.46 56.05 18.25Q59.55 16.04 63.21 14.08Q66.88 12.13 70.68 10.49Q74.49 8.85 78.38 7.41Q82.27 5.97 86.26 4.82Q90.24 3.67 94.30 2.79Q98.35 1.91 102.47 1.37Q106.58 0.82 112.79 0.41L119.00 0.00L178.50 0.00L238.00 0.00L238.00 59.50L238.00 119.00L237.53 127.30Q237.05 135.59 236.37 139.70Q235.69 143.80 234.70 147.85Q233.71 151.89 232.37 155.83Q231.04 159.78 229.49 163.64Q227.95 167.51 226.10 171.23Q224.25 174.96 222.17 178.56Q220.09 182.17 217.76 185.62Q215.44 189.07 212.87 192.34Q210.31 195.62 207.55 198.73Q204.79 201.84 201.79 204.73Q198.79 207.61 195.59 210.28Q192.40 212.94 189.04 215.41Q185.69 217.87 182.13 220.02Q178.57 222.18 174.90 224.14Q171.23 226.10 167.44 227.80Q163.65 229.51 159.73 230.90Q155.81 232.30 151.82 233.47Q147.83 234.65 143.75 235.44Q139.67 236.23 129.34 237.11L119.00 238.00L59.50 238.00L0.00 238.00L0.00 178.50L0.00 119.00L0.60 110.72Z","M0.00 332.50L0.00 273.00L123.50 273.00L247.00 273.00L253.43 273.30Q259.86 273.60 265.53 274.43Q271.20 275.27 276.81 276.76Q282.41 278.26 287.87 280.41Q293.34 282.55 298.66 285.25Q303.99 287.96 309.04 291.27Q314.09 294.58 318.84 298.43Q323.58 302.28 327.85 306.70Q332.12 311.11 335.97 315.98Q339.81 320.85 343.05 326.16Q346.29 331.48 349.00 337.12Q351.72 342.76 353.76 348.70Q355.81 354.63 357.11 360.78Q358.42 366.92 359.21 376.46L360.00 386.00L360.00 448.50L360.00 511.00L239.50 511.00L119.00 511.00L109.87 510.25Q100.75 509.50 95.35 508.37Q89.95 507.25 84.55 505.63Q79.14 504.01 73.81 501.85Q68.48 499.69 63.38 496.91Q58.29 494.13 53.33 490.88Q48.38 487.63 43.76 483.82Q39.14 480.02 34.90 475.71Q30.66 471.41 26.80 466.67Q22.94 461.93 19.54 456.78Q16.14 451.64 13.34 446.12Q10.54 440.59 8.28 434.79Q6.02 428.98 4.42 422.94Q2.82 416.90 1.84 410.71Q0.86 404.53 0.43 398.26L0.00 392.00L0.00 332.50Z"].map(path => new Path2D(path));
  const orange = '#ff702e';
  function surface(selector) {
    const el = $(selector);
    const ctx = el.getContext('2d');
    return {
      el, ctx,
      resize() {
        const dp = Math.min(devicePixelRatio || 1, 2);
        this.w = el.clientWidth;
        this.h = el.clientHeight;
        el.width = Math.round(this.w * dp);
        el.height = Math.round(this.h * dp);
        ctx.setTransform(dp,0,0,dp,0,0);
        ctx.lineJoin = 'round';
      }
    };
  }
  const transition = surface('#transition');
  const main = surface('#imprint'), method = surface('#process'), ending = surface('#close-mark');
  function stroke(ctx, path, x, y, scale, color, weight=1, angle=0) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(scale,scale);
    if (angle) {
      ctx.translate(119,119);
      ctx.rotate(angle);
      ctx.translate(-119,-119);
    }
    ctx.lineWidth = weight/scale;
    ctx.strokeStyle = color;
    ctx.stroke(path);
    ctx.restore();
  }
  let pointer = [0,0], target = [0,0], phase = 0, layout = {};
  function resize() {
    for (const s of [main,transition,method,ending]) s.resize();
    const m = stacked.matches;
    const room = scrollLink.offsetTop - intro.offsetTop - intro.offsetHeight;
    const height = m ? Math.min(room*.78, main.w*.84) : Math.min(main.h*.59, main.w*.43);
    layout = {
      height, origin: main.w*(m?.122:.613),
      center: m ? scrollLink.offsetTop-room*.48 : main.h*.5,
      reach: main.w*(m?1.05:.54),
      count: Math.max(25, Math.min(64, Math.round(main.w/(m?14:27))))
    };
    drawIntro();
    drawMethod(performance.now(),method.el.getBoundingClientRect());
    drawEnd({top:0,height:ending.h});
    drawTransition({top:innerHeight*.5});
    requestDraw();
  }
  function drawIntro() {
    const {height,origin,center,reach,count} = layout;
    const {ctx,w,h} = main;
    const exit = reduced.matches ? 0 : ease(clamp(scrollY/h));
    scrollLink.style.opacity = reduced.matches ? 1 : 1-clamp(scrollY/(h*.16));
    const scale = height/511;
    const breath = Math.sin(phase*Math.PI);
    const progress = phase*2*Math.PI + exit*2.7;
    const [px,py] = pointer;
    ctx.clearRect(0,0,w,h);
    // Move the two original edges apart as the page opens into the About section.
    for (let i=count; i>=0; i--) {
      const u = i/count;
      const shift = reach*(.3*u+.7*u*u)*(1-.17*breath+.17*px+.24*exit);
      const x = origin + shift - exit*.055*w;
      const wave = (.075*Math.sin(6.28*u+progress)+.09*py)*u;
      const light = Math.round(238-147*u);
      const accent = i === Math.round(count*.218);
      for (let j=0; j<2; j++) {
        const sign = j ? 1 : -1;
        const y = center - height/2 + height*(wave+sign*(.032*breath*u+.24*exit)) + exit*h*(stacked.matches ? -.045 : .16);
        stroke(ctx,leaves[j],x,y,scale,accent?orange:'rgb('+light+','+light+','+light+')',accent?1.8:1);
      }
    }
    headline.style.fontWeight = Math.round(500+breath*44);
  }

  // The two leaves echo across the gap between the mission and method.
  function drawTransition(rect) {
    const {ctx,w,h}=transition;
    if (!w) return;
    ctx.clearRect(0,0,w,h);
    const t=reduced.matches ? .6 : ease(clamp(1-rect.top/innerHeight));
    const scale=Math.min(w/410,h/830);
    const limit=18;
    for(let i=limit;i>=0;i--) {
      const u=i/limit;
      const ink=i===4?orange:'rgba(225,225,220,'+(1-u*.73)+')';
      const spread=(1-.64*t)*.17*h;
      const dx=u*(w-360*scale-2)*(.44+.5*t);
      stroke(ctx,leaves[0],1+dx,h*.5-255*scale-spread*u,scale,ink);
      stroke(ctx,leaves[1],1+dx,h*.5-255*scale+spread*u,scale,ink);
    }
  }
  let stage = 0, previous = 0, changeTime = -1000;
  const poses = [
    u => [u*.89,.55-.09*u,.77,0],
    u => [u*.85,.5-.11*Math.sin(u*6.28),.48,Math.PI*.47*u],
    u => [.07+u*.62,.66-u*.32,.51,0],
    u => [.42+.24*Math.cos(6.28*u),.5+.20*Math.sin(6.28*u),.39,u*3.14]
  ];
  function drawMethod(time,rect) {
    const {ctx,w,h} = method;
    const change = reduced.matches ? 1 : ease(clamp((time-changeTime)/650));
    const travel = reduced.matches ? .5 : clamp(1-rect.top/innerHeight);
    const n = w < 200 ? 11 : 24;
    ctx.clearRect(0,0,w,h);
    for (let i=n;i>=0;i--) {
      const u = i/n, a = poses[previous](u), b = poses[stage](u);
      const [x,y,k,angle] = a.map((v,i) => mix(v,b[i],change));
      const size = Math.min(h,w*.61)*k;
      const dx = Math.max(0,w-1.23*size);
      const marked = i === Math.round(.34*n);
      stroke(ctx,leaves[0],size*.13+x*dx,h*y-size/2 + (travel-.5)*u*h*.06,
             size/238,marked?'#ed590e':'rgba(12,12,12,.8)',marked?1.8:1,angle);
    }
    if (change<1) requestDraw();
  }
  steps.forEach((step,i) => step.addEventListener('toggle', () => {
    if (!step.open || stage===i) return;
    steps.forEach(other => { if (other!==step) other.open=false });
    previous=stage;
    stage=i;
    changeTime=performance.now();
    requestDraw();
  }));
  function drawEnd(rect) {
    const {ctx,w,h}=ending;
    const t = reduced.matches ? 1 : ease(clamp((innerHeight-rect.top)/(rect.height+innerHeight*.12)));
    ctx.clearRect(0,0,w,h);
    const fill = ease(clamp((t-.58)/.42));
    ending.el.parentElement.style.setProperty('--fill',fill);
    if (t===1) return;
    const scale=h/(1.2*511);
    ctx.globalAlpha=1-fill;
    for (let i=12;i>=0;i--) {
      const spread=(1-t)*i/12;
      for (let j=0;j<2;j++) {
        const x=(w-360*scale)/2 + (j?1:-1)*spread*w*.25;
        stroke(ctx,leaves[j],x,(h-511*scale)/2,scale,i===3?orange:'#eee');
      }
    }
    ctx.globalAlpha=1;
  }

  // Coalesce input and scroll events. No idle animation loop or scroll hijacking.
  let pending=false, started=performance.now(), introDone=false;
  function requestDraw() {
    if (!pending) {
      pending=true;
      requestAnimationFrame(draw);
    }
  }
  function draw(time) {
    pending=false;
    if (dialog.open) return;
    if (scrollY<main.h) {
      if (reduced.matches) {
        phase=0;
        target=pointer=[0,0];
        introDone=true;
      } else {
        if (!introDone) {
          phase=ease(clamp((time-started)/4300));
          introDone=phase===1;
          if (!introDone) requestDraw();
        }
        pointer=target.map((value,i) => mix(pointer[i],value,.095));
        if (target.some((value,i)=>Math.abs(value-pointer[i])>.002)) requestDraw();
      }
      drawIntro();
    }
    const about=transition.el.getBoundingClientRect();
    if (about.top<innerHeight && about.bottom>0) drawTransition(about);
    const a=method.el.getBoundingClientRect(), b=ending.el.getBoundingClientRect();
    if (a.top<innerHeight && a.bottom>0) drawMethod(time,a);
    if (b.top<innerHeight && b.bottom>0) drawEnd(b);
  }
  hero.onpointermove = e => {
    if (!reduced.matches && e.pointerType!=='touch') {
      target=[e.clientX/main.w-.5,e.clientY/main.h-.5];
      requestDraw();
    }
  };
  hero.onpointerleave = () => {target=[0,0]; requestDraw()};
  reduced.addEventListener('change',requestDraw);
  addEventListener('scroll', () => {updateHeader(); requestDraw()}, {passive:true});
  addEventListener('resize',resize);
  new ResizeObserver(resize).observe(hero);
  document.fonts.ready.then(resize);
  updateHeader();
  resize();
  syncProject();
})();
