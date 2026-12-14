import {filmSource} from "../source";
import {filmClock} from "../clock";
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const narrow=matchMedia("(max-width: 700px)");
const clamp=(x:number)=>Math.max(0,Math.min(x,1));
const controllers = [...document.querySelectorAll<HTMLElement>("[data-film]")].map(root=>{
  const film=root.querySelector("video")!;
  const load=filmSource(film);
  const canvas=root.querySelector("canvas")!;
  const ctx=canvas.getContext("2d",{alpha:false});
  const deck=root.querySelector<HTMLElement>(".deck")!;
  const button=deck.querySelector("button")!;
  const range=deck.querySelector("input")!;
  const chapter=root.closest<HTMLElement>("[data-scroll-film]");
  let last=-1, target=0, raf=0, playing=false, source="";
  function indicate(value:number){
    range.value=String(Math.round(value*1000));
    range.setAttribute("aria-valuetext",Math.round(value*100)+"%");
  }
  function draw(){
    if(!ctx || film.readyState<2 || film.error)return;
    if(canvas.width!==film.videoWidth || canvas.height!==film.videoHeight){
      canvas.width=film.videoWidth;
      canvas.height=film.videoHeight;
    }
    ctx.drawImage(film,0,0);
    canvas.classList.add("drawn");
    deck.hidden=false;
  }
  function tick(){
    if(!playing)return;
    draw();
    indicate(film.currentTime/film.duration);
    raf=requestAnimationFrame(tick);
  }
  function pause(){
    playing=false;
    cancelAnimationFrame(raf);
    film.pause();
    button.textContent="▶";
    button.setAttribute("aria-label","Play "+button.dataset.title);
  }
  let manual=false;
  const clock=filmClock(film,seconds=>position(seconds/(film.duration-.05)));
  function takeControl(){
    manual=true;
    clock.cancel();
  }
  function seek(){
    if(playing || !film.readyState || film.seeking || film.error)return;
    const time=target*(film.duration-.05);
    if(Math.abs(time-film.currentTime)>.022)film.currentTime=time;
    else draw();
  }
  function position(progress:number){
    if(playing)pause();
    target=progress;
    indicate(progress);
    seek();
  }
  film.onloadeddata=()=>{
    const duration=film.duration-.05;
    const goal=target*duration;
    if(chapter && !reduce.matches && goal>0 && goal<duration){
      clock.jump(0);
      clock.follow(goal);
    }else clock.jump(goal);
  };
  film.onseeked=()=>{draw();seek();};
  film.onended=()=>{pause();position(1);};
  film.onerror=()=>{clock.cancel();pause();canvas.classList.remove("drawn");deck.hidden=true;chapter?.classList.remove("scrub")};
  range.oninput=()=>{takeControl();position(Number(range.value)/1000);};
  button.onclick=async()=>{
    takeControl();
    if(playing){pause();return;}
    document.dispatchEvent(new Event("pause-studies"));
    if(film.ended || film.currentTime>film.duration-.12)film.currentTime=0;
    playing=true;
    button.textContent="Ⅱ";
    button.setAttribute("aria-label","Pause "+button.dataset.title);
    try{await film.play();tick();}catch{pause();}
  };
  document.addEventListener("pause-studies",pause);
  if(ctx)chapter?.classList.add("scrub");
  return ()=>{
    if(!ctx)return;
    const rect=root.getBoundingClientRect();
    const inView=rect.height>0 && rect.bottom>0 && rect.top<innerHeight;
    if(!inView){if(playing)pause();clock.cancel();manual=false;last=-1;}
    if(!rect.height || rect.top>innerHeight*1.6 || rect.bottom<-innerHeight*.6)return;
    const src=(narrow.matches && film.dataset.phone)||film.dataset.src!;
    if(src!==source){
      manual=false;clock.cancel();
      pause();
      canvas.classList.remove("drawn");
      deck.hidden=true;
      void load(source=src);
      last=-1;
    }
    const distance=chapter ? chapter.offsetHeight-chapter.firstElementChild!.clientHeight : 0;
    const progress=reduce.matches ? .8 : !chapter ? 0 : distance>2 ?
      clamp(-chapter.getBoundingClientRect().top/distance) :
      clamp((innerHeight*.68-rect.top)/(innerHeight*.65));
    if(manual || last===progress)return;
    const snap=last<0 || reduce.matches || !Number.isFinite(film.duration);
    last=progress;
    if(!Number.isFinite(film.duration)) position(progress);
    else if(snap) clock.jump(progress*(film.duration-.05));
    else clock.follow(progress*(film.duration-.05));
  };
});
function sync(){controllers.forEach(f=>f());}
window.addEventListener("scroll",sync,{passive:true});
window.addEventListener("resize",sync);
window.addEventListener("load",sync);
document.addEventListener("study-change",sync);
reduce.addEventListener("change",sync);
sync();
