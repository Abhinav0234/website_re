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
  const panels = all('.stage');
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
  // Smoothed outlines sampled from the alpha channel of the supplied 360 × 511 mark.
  // The two leaves keep their original proportions throughout the composition.
  const leaves = ["M0.60 110.72Q1.20 102.44 1.99 98.37Q2.78 94.30 3.78 90.27Q4.78 86.25 6.01 82.29Q7.25 78.32 8.82 74.48Q10.39 70.64 12.21 66.92Q14.04 63.19 16.11 59.60Q18.18 56.00 20.53 52.58Q22.88 49.16 25.43 45.90Q27.98 42.63 30.75 39.54Q33.52 36.45 36.51 33.58Q39.51 30.72 42.67 28.03Q45.83 25.34 49.18 22.90Q52.54 20.46 56.05 18.25Q59.55 16.04 63.21 14.08Q66.88 12.13 70.68 10.49Q74.49 8.85 78.38 7.41Q82.27 5.97 86.26 4.82Q90.24 3.67 94.30 2.79Q98.35 1.91 102.47 1.37Q106.58 0.82 112.79 0.41L119.00 0.00L178.50 0.00L238.00 0.00L238.00 59.50L238.00 119.00L237.53 127.30Q237.05 135.59 236.37 139.70Q235.69 143.80 234.70 147.85Q233.71 151.89 232.37 155.83Q231.04 159.78 229.49 163.64Q227.95 167.51 226.10 171.23Q224.25 174.96 222.17 178.56Q220.09 182.17 217.76 185.62Q215.44 189.07 212.87 192.34Q210.31 195.62 207.55 198.73Q204.79 201.84 201.79 204.73Q198.79 207.61 195.59 210.28Q192.40 212.94 189.04 215.41Q185.69 217.87 182.13 220.02Q178.57 222.18 174.90 224.14Q171.23 226.10 167.44 227.80Q163.65 229.51 159.73 230.90Q155.81 232.30 151.82 233.47Q147.83 234.65 143.75 235.44Q139.67 236.23 129.34 237.11L119.00 238.00L59.50 238.00L0.00 238.00L0.00 178.50L0.00 119.00L0.60 110.72Z","M0.00 332.50L0.00 273.00L123.50 273.00L247.00 273.00L253.43 273.30Q259.86 273.60 265.53 274.43Q271.20 275.27 276.81 276.76Q282.41 278.26 287.87 280.41Q293.34 282.55 298.66 285.25Q303.99 287.96 309.04 291.27Q314.09 294.58 318.84 298.43Q323.58 302.28 327.85 306.70Q332.12 311.11 335.97 315.98Q339.81 320.85 343.05 326.16Q346.29 331.48 349.00 337.12Q351.72 342.76 353.76 348.70Q355.81 354.63 357.11 360.78Q358.42 366.92 359.21 376.46L360.00 386.00L360.00 448.50L360.00 511.00L239.50 511.00L119.00 511.00L109.87 510.25Q100.75 509.50 95.35 508.37Q89.95 507.25 84.55 505.63Q79.14 504.01 73.81 501.85Q68.48 499.69 63.38 496.91Q58.29 494.13 53.33 490.88Q48.38 487.63 43.76 483.82Q39.14 480.02 34.90 475.71Q30.66 471.41 26.80 466.67Q22.94 461.93 19.54 456.78Q16.14 451.64 13.34 446.12Q10.54 440.59 8.28 434.79Q6.02 428.98 4.42 422.94Q2.82 416.90 1.84 410.71Q0.86 404.53 0.43 398.26L0.00 392.00L0.00 332.50Z"].map(path => new Path2D(path));
  const orange = '#ff702e';
  const canvas = $('#imprint');
  const ctx = canvas.getContext('2d');
  const method = $('#approach');
  const frame = $('.method-frame');
  const tabs = all('[role="tab"]');
  const projectCopy = $('.project>div');
  const scan = $('.scan');

  // Use the same asset for both ends of the shared image transition.
  $('.detail-image').src = scan.querySelector('img').src;
  const seal = $('.seal');
  const compact = matchMedia('(max-width: 760px)');
  const tau = Math.PI * 2;
  const between = (value, start, end) => ease(clamp((value-start)/(end-start)));
  const bounds = node => node.getBoundingClientRect();
  const anchor = selector => {
    const rect = bounds($(selector));
    return { x:rect.left + rect.width/2, y:rect.top + rect.height/2, w:rect.width, h:rect.height };
  };

  // Preserve the original accessible text and use separate glyphs for visual timing.
  function letters(el, text) {
    el.setAttribute('aria-label',text);
    el.replaceChildren(...Array.from(text, (char, index) => {
      const span = document.createElement('span');
      span.textContent = char;
      span.setAttribute('aria-hidden','true');
      span.style.setProperty('--letter', index);
      return span;
    }));
    return [...el.children];
  }
  for (const a of all('nav a,.link,.jump')) {
    const node = a.firstChild;
    const text = node.textContent.trim();
    const roll = document.createElement('span');
    roll.className='roll';
    letters(roll,text);
    a.setAttribute('aria-label',text);
    node.replaceWith(roll);
  }
  const farewell = letters($('.signoff p'),$('.signoff p').textContent);
  const statement = $('.statement');
  const words = statement.textContent.trim().split(' ');
  statement.replaceChildren();
  for (const word of words) {
    const span = document.createElement('span');
    span.textContent=word;
    statement.append(span,' ');
  }
  const introLines = all('h1 .line>span');
  function animate(el, keys, duration, delay=0) {
    if (reduced.matches) return;
    el.getAnimations().forEach(animation => animation.cancel());
    el.animate(keys,{duration,delay,easing:'cubic-bezier(.2,.75,.18,1)',fill:'backwards'});
  }
  if (scrollY===0 && !location.hash) {
    introLines.forEach((line,i) => {
      animate(line,[
        {transform:'translateY(106%) skewY(6deg) scaleX(.78)',fontWeight:260},
        {transform:'translateY(0) skewY(0deg) scaleX(1)',fontWeight:500}
      ],940,i*105);
    });
  }

  // Keep the original hash for return navigation and make #resku a deep link.
  let projectEntry=false, swap=null;
  function syncProject(useTransition=true) {
    const opening=location.hash==='#resku';
    if (opening===dialog.open && !swap) return;
    const change = () => {
      if (location.hash==='#resku') {
        if (!dialog.open) dialog.showModal();
        dialog.scrollTop=0;
      } else if(dialog.open) {
        dialog.close();
      }
      requestDraw();
    };
    if (swap) swap.skipTransition();
    if (!useTransition || reduced.matches || !document.startViewTransition) {
      change();
      if (opening && useTransition) animate(dialog,[{clipPath:'inset(100% 0 0)'},{clipPath:'inset(0)'}],550);
      return;
    }
    document.documentElement.classList.toggle('returning', !opening);
    const transition=document.startViewTransition(change);
    swap=transition;
    transition.finished.finally(() => {
      if (swap===transition) swap=null;
      requestDraw();
    });
  }
  all('.project a').forEach(a=>a.addEventListener('click',event=>{
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (dialog.open) return;
    projectEntry=true;
    history.pushState({project:true},'','#resku');
    syncProject();
  }));
  function closeProject() {
    if (projectEntry && history.state?.project) history.back();
    else {
      history.replaceState(null,'','#initiatives');
      syncProject();
      $('#initiatives').scrollIntoView({behavior:'instant'});
    }
  }
  dialog.addEventListener('cancel',event=>{event.preventDefault();closeProject()});
  all('.dialog-header button').forEach(button=>button.onclick=closeProject);
  $('.systems a').onclick=event=>{
    event.preventDefault();
    swap?.skipTransition();
    dialog.close();
    location.hash='contact';
  };
  addEventListener('hashchange',()=>syncProject());
  scan.onpointermove=event=>{
    if (event.pointerType==='touch'||reduced.matches) return;
    const rect=bounds(scan);
    scan.style.setProperty('--x',(event.clientX-rect.left)+'px');
    scan.style.setProperty('--y',(event.clientY-rect.top)+'px');
  };

  let width, height, ratio, layout, journey=0, stage=0, stageMotion=0, targetStage=0;
  let pending=false, previousTime=0, started=performance.now(), activeSection=-1;
  const pointer={x:0,y:0,tx:0,ty:0};
  let question=0,questionTarget=0;
  let frameProgress = -1;
  const stageMasks = panels.map(panel=>[...panel.querySelectorAll('.line span'), panel.querySelector('p')]);
  function selectStage(index,immediate=false) {
    if (stage===index && !immediate) return;
    const direction = index>stage ? 1 : -1;
    const old=stage;
    stage=index;
    const focused=tabs.includes(document.activeElement);
    tabs.forEach((tab,i)=>{
      tab.setAttribute('aria-selected',String(i===stage));
      tab.tabIndex=i===stage?0:-1;
      panels[i].setAttribute('aria-hidden',String(i!==stage));
    });
    if (immediate || reduced.matches) return;
    if (focused && document.activeElement===tabs[old]) tabs[index].focus({preventScroll:true});
    stageMasks[stage].forEach((el,i)=>{
      const distance=direction*(i===2 ? 30 : 110);
      animate(el,[
        {transform:'translateY('+distance+'%) skewY('+direction*4+'deg)',clipPath:direction>0?'inset(0 0 100%)':'inset(100% 0 0)'},
        {transform:'translateY(0) skewY(0)',clipPath:'inset(0 0 0)'}
      ],580,i*64);
    });
  }
  let manualTarget=null;
  function goToStage(i) {
    if (journey) {
      const y=scrollY+bounds(method).top-70+journey*i/3;
      manualTarget=i;
      scrollTo({top:y,behavior:'smooth'});
    }
    selectStage(i);
    targetStage=i;
    if (reduced.matches) stageMotion=i;
    requestDraw();
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>goToStage(i);
    tab.onkeydown=e=>{
      const keys={ArrowRight:(i+1)%4,ArrowLeft:(i+3)%4,Home:0,End:3};
      if (!(e.key in keys)) return;
      e.preventDefault();
      tabs[keys[e.key]].focus({preventScroll:true});
      goToStage(keys[e.key]);
    };
  });
  for(const type of ['wheel','touchstart','scrollend','keydown']) {
    addEventListener(type,e=>{
      if(type==='keydown' && tabs.includes(e.target))return;
      manualTarget=null;
      requestDraw();
    },{passive:true});
  }
  let touchStart=null;
  const processArt=$('#process');
  processArt.addEventListener('touchstart',event=>{touchStart=event.touches[0]}, {passive:true});
  processArt.addEventListener('touchend',event=>{
    if(!touchStart) return;
    const end=event.changedTouches[0];
    const dx=end.clientX-touchStart.clientX;
    if(Math.abs(dx)>50 && Math.abs(dx)>2*Math.abs(end.clientY-touchStart.clientY)) {
      goToStage(Math.min(3,Math.max(0,stage-Math.sign(dx))));
    }
    touchStart=null;
  },{passive:true});
  all('.questions dl>*').forEach((item,i)=>{
    item.onpointerenter=()=>{questionTarget=Math.floor(i/2);requestDraw()};
  });
  document.addEventListener('pointermove',event=>{
    if (reduced.matches || dialog.open || event.pointerType==='touch') return;
    pointer.tx=event.clientX/width-.5;
    pointer.ty=event.clientY/height-.5;
    requestDraw();
  },{passive:true});
  document.documentElement.onpointerleave=()=>{
    pointer.tx=pointer.ty=0;
    requestDraw();
  };

  function resize() {
    width=canvas.clientWidth;
    height=canvas.clientHeight;
    ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(4400000/(width*height)));
    canvas.width=Math.round(width*ratio);
    canvas.height=Math.round(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.lineJoin='round';
    const portrait=stacked.matches;
    const room=scrollLink.offsetTop-intro.offsetTop-intro.offsetHeight;
    const size=portrait ? Math.min(room*.75,width*.84) : Math.min(hero.clientHeight*.59,width*.43);
    layout={
      size, origin:width*(portrait?.122:.613),
      center:portrait?scrollLink.offsetTop-room*.48:hero.clientHeight*.5,
      reach:width*(portrait?1.08:.54),
      count:Math.round(Math.min(54,Math.max(24,width/28)))
    };
    const fits=frame.offsetHeight<=height-69;
    journey=fits && !reduced.matches ? Math.round(Math.min(1840,height*1.86)) : 0;
    method.style.setProperty('--journey',journey+'px');
    method.classList.toggle('pinned',Boolean(journey));
    manualTarget=null;
    if (reduced.matches) {
      pointer.x=pointer.y=pointer.tx=pointer.ty=0;
      question=questionTarget=0;
      targetStage=stageMotion=stage;
      document.getAnimations().forEach(anim=>anim.cancel());
    }
    requestDraw();
  }

  function updateHeader() {
    const y=Math.max(0,scrollY);
    header.classList.toggle('small',y>90);
    const active=sections.findLastIndex(s=>bounds(s).top<=height*.37 ||
      (s.id==='contact' && document.documentElement.scrollHeight-y-innerHeight<3));
    if(active===activeSection) return;
    activeSection=active;
    navLinks.forEach((link,i)=>{
      if (i===active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }

  // A pose stores the center, scale, rotation and vertical compression of one leaf.
  // Every contour keeps its index as it moves from one composition to the next.
  function blend(a,b,p) {
    if(p<=0)return a;
    if(p>=1)return b;
    return a.map((value,i)=>mix(value,b[i],p));
  }
  function original(x,y,size,j) {
    return [x+size*(j?180:119),y+size*(j?392:119),size,0,1];
  }
  function opening(u,j,time) {
    const {size,origin,reach,center}=layout;
    const expand=reduced.matches?1:between(time-started,120+u*220,1700+u*460);
    const pulse=Math.sin(expand*Math.PI);
    const spread=reach*(.31*u+.69*u*u)*(.03+.97*expand+.25*pointer.x);
    const fraction=j?1:-1;
    const wave=u*(.086*Math.sin(tau*(u+pulse*.38+pointer.x*.45))+.17*pointer.y);
    const y=center-size/2-scrollY+size*(wave+fraction*(1-expand)*.29*u);
    const pose=original(origin+spread,y,size/511,j);
    pose[3]=fraction*.88*(1-expand)*u + .14*pointer.y*u*u;
    return pose;
  }
  function questionForm(u,j,box,progress) {
    const size=Math.min(box.h*.72,box.w*.77);
    const s=j?1:-1;
    const a=(u-.5)*1.44;
    return [
      box.x+Math.sin(a)*box.w*.48,
      box.y+s*size*(.27+.13*Math.sin(u*4+progress*4)),
      size/(j?990:660),
      s*(a*.62+progress*.4-.24),1
    ];
  }
  // Four studies of the same outline: focus, opposition, assembly and feedback.
  function study(index,u,j,box) {
    const s=j?1:-1;
    const d=Math.min(box.w*.98,box.h*1.16);
    const x=box.x+pointer.x*d*.045;
    const y=box.y+pointer.y*d*.048;
    const a=u-.5;
    const size=j?360:238;
    const rhythm=frameProgress<0 ? 0 : Math.sin(tau*frameProgress)*.22;
    const phase=pointer.x*.52+pointer.y*.22+rhythm;
    switch(index) {
      case 0: {
        const angle=(u*1.62-.76)+phase*.75;
        return [x+s*d*.245*Math.cos(angle),y+s*d*.25*Math.sin(angle),
          d*(.29+u*.062)/size,angle+s*Math.PI*.24,1];
      }
      case 1: {
        const angle=a*tau*.88+phase;
        return [x+a*d*.72,y+s*d*.19*Math.sin(angle),
          d*(.24+.06*Math.cos(angle))/size,
          s*(angle*.75+.4),.8+.2*Math.sin(angle)];
      }
      case 2: {
        const scale=d*.5/511;
        const cell=original(x-scale*180+a*d*.56,y-scale*255-a*d*.22,scale,j);
        cell[3]=a*(.66+phase*1.8);
        cell[1]+=s*d*.075*Math.cos(a*5);
        return cell;
      }
      default: {
        const angle=(u+j)*Math.PI+phase;
        const radius=d*(.277+.052*Math.cos(3*angle));
        return [x+radius*Math.cos(angle),y+radius*.86*Math.sin(angle),
          d*(.235+.03*Math.cos(6*angle))/size,angle*2+phase,.95];
      }
    }
  }
  function atlas(u,j,box) {
    const index=Math.min(2,Math.floor(stageMotion));
    const t=between(stageMotion-index,.01+.15*u,.83+.17*u);
    const pose=blend(study(index,u,j,box),study(index+1,u,j,box),t);
    const turn=Math.sin(Math.PI*t);
    pose[3]+=turn*(j?1:-1)*(.9+u);
    pose[1]+=turn*box.h*.095*Math.sin(u*tau);
    return pose;
  }
  function signal(u,j,box) {
    const size=Math.min(box.w*.46,box.h*.72);
    const angle=u*tau*(.82+.28*question)+question*1.4+pointer.x;
    return [box.x+(u-.5)*(box.w-size*.68),box.y+size*.24*Math.sin(angle+j*2.8),
      size*.57/(j?360:238),angle*.55+j*.68,.78];
  }
  function conclusion(u,j,rect,t) {
    const s=j?1:-1;
    const final=original(rect.left,rect.top,rect.height/511,j);
    const travel=between(t,0,.82+.18*u);
    const radius=Math.min(width*.48,height*.56)*(1-travel);
    const angle=s*(u*2.5+travel*2.3-.65);
    final[0]+=radius*s*Math.cos(angle);
    final[1]+=radius*.55*Math.sin(angle);
    final[2]*=1+(1-travel)*(1.6+u*1.9);
    final[3]=s*(1-travel)*(3.2+u*2.5);
    return final;
  }
  function stroke(pose,j,color,weight) {
    const [x,y,scale,angle,compression]=pose;
    if (scale<.001 || x+scale*230<0 || x-scale*230>width || y+scale*230<0 || y-scale*230>height) return;
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.scale(scale,scale*compression);
    ctx.translate(j?-180:-119,j?-392:-119);
    ctx.strokeStyle=color;
    ctx.lineWidth=weight/scale;
    ctx.stroke(leaves[j]);
    ctx.restore();
  }
  function contours(makePose,light,density=1,alpha=1) {
    if(alpha<=0)return;
    const n=layout.count;
    const accent=Math.round(n*.218);
    for(let i=n;i>=0;i--){
      const u=i/n;
      const highlight=i===accent;
      const ink=light?'#0c0c0c':'#f6f5f2';
      ctx.globalAlpha=alpha*(highlight?1:(1-.58*u)*density);
      for(let j=0;j<2;j++){
        stroke(makePose(u,j),j,highlight?(light?'#e9540c':orange):ink,highlight?1.85:1);
      }
    }
    ctx.globalAlpha=1;
  }


  function cutBand(y1,y2,paint) {
    if (y2<=0||y1>=height||y2<=y1)return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0,y1,width,y2-y1);
    ctx.clip();
    paint();
    ctx.restore();
  }
  let lastMask=-1;
  function maskImage(t) {
    if (reduced.matches) t=1;
    if (lastMask===t)return;
    lastMask=t;
    // Interlocking horizontal cuts reveal the point cloud in scanning order.
    if (t>=1 || reduced.matches) {
      scan.style.clipPath='';
      return;
    }
    const points=[];
    const rows=16;
    for (let i=0;i<rows;i++) {
      const delay=(i%4)*.053+.21*(i/rows);
      const progress=between(t,delay,.60+delay);
      const edge=(progress*100).toFixed(2)+'%';
      points.push(edge+' '+i*100/rows+'%',edge+' '+(i+1)*100/rows+'%');
    }
    scan.style.clipPath='polygon(0 0,'+points.join(',')+',0 100%)';
  }
  function readStage(top) {
    if (!journey) { frameProgress=-1; return; }
    const position=clamp((70-top)/journey)*3;
    if (manualTarget!==null && Math.abs(position-manualTarget)<.025) manualTarget=null;
    if (manualTarget!==null) return;
    const index=Math.round(position);
    selectStage(index);
    // Scroll keeps the shapes in motion even while the same passage is on screen.
    targetStage = index;
    frameProgress = position;
  }
  let lastLeave=-1, lastAmount=-1, lastEnding=-1;
  function revealText(about,ending) {
    const plain=reduced.matches;
    const leave=plain?0:between(scrollY,0,hero.offsetHeight*.5);
    if (leave!==lastLeave) {
      lastLeave=leave;
      scrollLink.style.opacity=String(1-clamp(leave*3));
      introLines.forEach((line,i)=>{
        line.style.translate=plain?'':(-leave*(i?30:16))+'% '+(-leave*35)+'%';
      });
    }
    const amount=plain?1:between(about.top,height*.91,height*.19);
    if (amount!==lastAmount) {
      lastAmount=amount;
      const list=statement.children;
      for(let i=0;i<list.length;i++) {
        const focus=between(amount*1.22-i/list.length,0,.27);
        const shade=Math.round(130+focus*114);
        list[i].style.color='rgb('+shade+','+shade+','+shade+')';
        list[i].style.transform='translateY('+(1-focus)*.34+'em)';
      }
    }
    if (ending===lastEnding) return;
    lastEnding=ending;
    farewell.forEach((letter,i)=>{
      const p=plain?1:between(ending,.52+.21*i/farewell.length,.78+.22*i/farewell.length);
      letter.style.transform='translateY('+(1-p)*116+'%) rotate('+(1-p)*18+'deg)';
    });
  }
  function draw(time) {
    pending=false;
    if (dialog.open || document.hidden) return;
    const dt=Math.min(64,time-previousTime || 16);
    previousTime=time;
    const still=reduced.matches;
    updateHeader();
    const about=bounds($('#about')), boundsMethod=bounds(method);
    const studyBox=anchor('#process'), aboutBox=anchor('#transition');
    const scanBox=anchor('.scan'), signalBox=anchor('#signal');
    const rect=bounds(seal), footerTop=bounds($('footer')).top;
    const endDistance=document.documentElement.scrollHeight-scrollY-innerHeight;
    const ending=still ? 1 : between(endDistance,Math.min(height*.95,bounds($('.signoff')).height),10);
    const firstBreak=between(about.top,height*.89,height*.31);
    const secondBreak=between(boundsMethod.top,height*(compact.matches?1.05:.91),height*.16);
    const thirdBreak=between(boundsMethod.bottom,height*.9,height*.23);
    const imageTop=scanBox.y-scanBox.h*.5;
    const imageProgress=Math.max(
      between(imageTop,height*.93,height*(compact.matches?.58:.35)),
      between(boundsMethod.bottom,height*.46,71)*between(imageTop,height*.9,height*.74)
    );
    const fourthBreak=between(signalBox.y,height*1.16,height*.76);
    const questions=bounds($('.questions'));
    const mobile=compact.matches;
    const head=bounds($('.method-head'));
    const tabsRect=bounds($('.tabs'));
    readStage(boundsMethod.top);
    const smooth=(current,target,ms)=>{
      if(still || Math.abs(current-target)<.001)return target;
      requestDraw();
      return mix(current,target,1-Math.exp(-dt/ms));
    };
    stageMotion=smooth(stageMotion,targetStage,215);
    question=smooth(question,questionTarget,140);
    pointer.x=smooth(pointer.x,pointer.tx,110);
    pointer.y=smooth(pointer.y,pointer.ty,110);
    if(!still && time-started<2240 && scrollY<height) requestDraw();

    revealText(about,ending);
    seal.style.setProperty('--reveal',(100-100*between(ending,.72,.96))+'%');
    maskImage(imageProgress);
    ctx.clearRect(0,0,width,height);
    if (still) {
      if(about.top>0)contours((u,j)=>opening(u,j,time),false);
      if(about.bottom>0 && about.top<height)contours((u,j)=>questionForm(u,j,aboutBox,.5),false,.8);
      if(boundsMethod.bottom>0 && boundsMethod.top<height)contours((u,j)=>atlas(u,j,studyBox),true);
      if(signalBox.y<height+signalBox.h)contours((u,j)=>signal(u,j,signalBox),false,.83);
      return;
    }

    if(firstBreak<1) {
      const copy=bounds(statement);
      contours((u,j)=>{
        const p=between(firstBreak,u*.17,.83+.17*u);
        const start=opening(u,j,time);
        const end=questionForm(u,j,aboutBox,0);
        const pose=blend(start,end,p);
        const arc=Math.sin(Math.PI*p);
        // Slip through the gutter between the moving headline and the mission.
        const crest=Math.min(height*.21,width*(mobile?.41:.16));
        const lift=crest*(.70+.42*Math.sin(Math.PI*(u+.08)));
        pose[1]=mix(pose[1],about.top-lift+(j?1:-1)*crest*.23,arc);
        if(mobile) {
          pose[0]-=arc*width*.58;
        } else {
          // Turn into the narrow space between the section label and headline.
          const turn=between(p,.4,.66)*(1-between(p,.78,.98));
          const channel=copy.left-Math.min(width*.088,68);
          pose[0]=mix(pose[0],channel+(u-.5)*width*.033,turn);
          pose[2]*=1-.47*turn;
        }
        pose[2]*=1-(mobile?.58:.72)*arc;
        pose[3]+=(j?1:-1)*arc*1.6;
        return pose;
      },false);
    } else if(thirdBreak<1) {
      const compose=(u,j)=>{
        const atlasPose=atlas(u,j,studyBox);
        if(secondBreak<1) {
          const p=between(secondBreak,.15*u,.85+.15*u);
          const result=blend(questionForm(u,j,aboutBox,secondBreak),atlasPose,p);
          const transfer=Math.sin(p*Math.PI);
          result[3]+=transfer*1.9;
          if (mobile) {
            // Sweep the right margin while the body copy passes.
            const side=1-between(p,.23,.87);
            result[0]=mix(result[0],width+12+u*23,side*between(p,0,.16));
            result[1]=mix(result[1],boundsMethod.top+studyBox.h*.78,transfer);
            result[2]*=1-.32*transfer;
          }
          return result;
        }
        if(thirdBreak===0)return atlasPose;
        const p=between(thirdBreak,u*.14,.86+.14*u);
        const line=[scanBox.x+(u-.5)*scanBox.w*.94,scanBox.y-scanBox.h*.5+imageProgress*scanBox.h,
          scanBox.w*.12/360,0,.04];
        const pose=blend(atlasPose,line,p);
        const cross=Math.sin(p*Math.PI);
        pose[1]=mix(pose[1],boundsMethod.bottom,cross);
        pose[4]*=1-.84*cross;
        if(mobile) {
          pose[0]=mix(pose[0],width*.93,cross);
          pose[2]*=1-.79*cross;
        }
        return pose;
      };
      const paper=boundsMethod.top,ink=boundsMethod.bottom;
      cutBand(0,paper,()=>{
        if(mobile) {
          const copy=bounds($('.about>div:last-child'));
          ctx.beginPath();
          ctx.rect(0,0,width,height);
          ctx.rect(0,copy.top-6,width,copy.height+10);
          ctx.clip('evenodd');
        }
        contours(compose,false,.85);
      });
      cutBand(paper,ink,()=>{
        ctx.beginPath();
        ctx.rect(0,paper,width,ink-paper);
        ctx.rect(0,head.top-5,width,head.height+10);
        ctx.rect(0,tabsRect.top-8,width,tabsRect.height+12);
        if(mobile) {
          const text=bounds($('.stages'));
          ctx.rect(text.left-6,text.top-4,text.width+12,text.height+8);
        }
        ctx.clip('evenodd');
        contours(compose,true,.82);
      });
      cutBand(ink,height,()=>{
        const text=bounds(projectCopy);
        ctx.beginPath();
        ctx.rect(0,ink,width,height);
        ctx.rect(0,text.top-6,text.right+5,text.height+12);
        const title=bounds($('#work-title'));
        ctx.rect(0,title.top-4,190,title.height+8);
        ctx.clip('evenodd');
        contours(compose,false,.75,1-imageProgress);
      });
    }
    if(thirdBreak>0 && imageProgress>0 && imageProgress<1) {
      const top=scanBox.y-scanBox.h*.5;
      const left=scanBox.x-scanBox.w*.5;
      ctx.fillStyle=orange;
      ctx.globalAlpha=Math.sin(imageProgress*Math.PI);
      ctx.fillRect(left+imageProgress*scanBox.w,top,1.5,scanBox.h);
      ctx.globalAlpha=1;
    }
    if(thirdBreak===1 && ending<1) {
      const toSeal=between(footerTop,height*.89,height*.39);
      const text=bounds($('.questions>div:last-child'));
      const heading=bounds($('.questions h3'));
      ctx.save();
      ctx.beginPath();
      ctx.rect(0,0,width,height);
      ctx.rect(text.left-10,text.top-6,text.width+20,text.height+12);
      ctx.rect(0,heading.top-6,heading.right+4,heading.height+12);
      ctx.clip('evenodd');
      const progress=between(ending,.3,.97);
      contours((u,j)=>{
        const trace=signal(u,j,signalBox);
        if(fourthBreak<1) {
          const endOfScan=[scanBox.x+(u-.5)*scanBox.w,questions.top-12,.02,0,.12];
          const next=blend(endOfScan,trace,fourthBreak);
          next[1]=mix(next[1],questions.top,Math.sin(fourthBreak*Math.PI)*.9);
          return next;
        }
        const phase=between(toSeal,.13*u,.87+.13*u);
        const pose=blend(trace,conclusion(u,j,rect,progress),phase);
        const loop=Math.sin(phase*Math.PI);
        if (mobile) {
          pose[0]+=width*.55*loop;
          pose[1]+=height*.28*loop;
        } else {
          pose[1]+=height*.26*loop;
        }
        return pose;
      },false,.82,between(fourthBreak,0,.45)*(1-between(ending,.79,.97)));
      ctx.restore();
    }
  }
  function requestDraw() {
    if (pending) return;
    pending=true;
    requestAnimationFrame(draw);
  }
  selectStage(0,true);
  addEventListener('scroll',requestDraw,{passive:true});
  addEventListener('resize',resize);
  reduced.addEventListener('change',resize);
  document.addEventListener('visibilitychange',requestDraw);
  new ResizeObserver(resize).observe(frame);
  document.fonts.ready.then(resize);
  resize();
  syncProject(false);
})();
