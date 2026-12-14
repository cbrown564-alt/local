import {filmClock} from "../../films/clock";
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const header = document.querySelector("header")!;
const plates = [...document.querySelectorAll<HTMLElement>(".study")];
const renders = plates.map(section=>{
  const plate = section.querySelector<HTMLElement>(".plate")!;
  const film = section.querySelector("video")!;
  const frame = section.querySelector<HTMLElement>(".frame")!;
  const canvas = section.querySelector("canvas")!;
  const ctx = canvas.getContext("2d",{alpha:false});
  const controls = section.querySelector<HTMLElement>(".controls")!;
  const play = controls.querySelector("button")!;
  const zoom = controls.querySelector<HTMLButtonElement>(".zoom")!;
  const slider = controls.querySelector("input")!;
  const labels = section.querySelectorAll(".labels span");
  const title = section.querySelector("h2")!.textContent;
  const fallback = section.querySelector<HTMLElement>(".fallback")!;
  let target=0, playing=false, loaded=false, failed=false, last=-1, raf=0;
  function show(progress:number){
    slider.value=String(Math.round(progress*1000));
    slider.setAttribute("aria-valuetext",Math.round(progress*100)+"%");
    labels.forEach((s,i)=>s.classList.toggle("current",Math.round(progress*2)===i));
  }
  function draw(){
    if(!ctx || failed) return;
    if(playing) raf=requestAnimationFrame(draw);
    if(film.readyState<2) return;
    ctx.drawImage(film,0,0,canvas.width,canvas.height);
    canvas.style.opacity="1";
    controls.hidden=false;
    fallback.hidden=true;
    if(playing){
      show(film.currentTime/film.duration);
    }
  }
  function stop(){
    playing=false;
    cancelAnimationFrame(raf);
    film.pause();
    play.textContent="▶";
    play.setAttribute("aria-label","Play "+title);
  }
  let manual=false;
  const clock=filmClock(film,seconds=>set(seconds/(film.duration-.05)));
  function takeControl(){
    manual=true;
    clock.cancel();
  }
  function seek(){
    if(!film.readyState || film.seeking || playing || failed) return;
    const time=target*(film.duration-.05);
    if(Math.abs(time-film.currentTime)>.021) film.currentTime=time;
    else draw();
  }
  function set(progress:number){
    if(playing) stop();
    target=progress;
    show(progress);
    seek();
  }
  function fail(){
    failed=true;
    stop();
    canvas.style.opacity="0";
    controls.hidden=true;
    fallback.hidden=false;
    fallback.textContent="Film unavailable · Still study";
    section.classList.remove("motion");
  }
  film.addEventListener("error",fail);
  film.addEventListener("loadeddata",()=>clock.jump(target*(film.duration-.05)));
  film.addEventListener("seeked",seek);
  film.addEventListener("ended",()=>{stop();set(1);});
  play.onclick=async()=>{
    takeControl();
    if(playing){stop();return;}
    if(film.ended || film.currentTime>=film.duration-.12) film.currentTime=0;
    playing=true;
    play.textContent="Ⅱ";
    play.setAttribute("aria-label","Pause "+title);
    try{await film.play();if(playing)draw();}
    catch{if(playing){stop();fallback.hidden=false;fallback.textContent="Drag the slider to explore.";}}
  };
  slider.oninput=()=>{takeControl();set(Number(slider.value)/1000);};
  zoom.onclick=()=>{
    const active=frame.classList.toggle("magnified");
    zoom.setAttribute("aria-pressed",String(active));
    zoom.textContent=active?"1×":"2×";
  };
  frame.onpointerdown=frame.onpointermove=e=>{
    if(!frame.classList.contains("magnified")) return;
    const rect=frame.getBoundingClientRect();
    canvas.style.transformOrigin=((e.clientX-rect.left)/rect.width*100)+"% "+((e.clientY-rect.top)/rect.height*100)+"%";
  };
  if(!ctx || film.error) fail();
  else section.classList.add("motion");
  return ()=>{
    if(failed)return;
    const bounds=section.getBoundingClientRect();
    const inView=bounds.bottom>header.offsetHeight && bounds.top<innerHeight;
    if(!inView){stop();clock.cancel();manual=false;last=-1;return;}
    if(bounds.top>innerHeight*1.6 || bounds.bottom<-innerHeight*.6)return;
    if(!loaded){
      loaded=true;
      film.preload="auto";
      film.load();
    }
    const distance=bounds.height-plate.offsetHeight;
    // On short screens the plate scrolls normally. Let the visitor scrub
    // across the visible portion without pinning the text below the fold.
    const start=distance>1 ? header.offsetHeight : innerHeight*.57;
    const span=distance>1 ? distance : innerHeight*.62;
    const progress=reduce.matches ? 1 : Math.max(0,Math.min(1,(start-bounds.top)/span));
    if(manual || last===progress)return;
    const snap=last<0 || reduce.matches || !Number.isFinite(film.duration);
    last=progress;
    if(!Number.isFinite(film.duration)) set(progress);
    else if(snap) clock.jump(progress*(film.duration-.05));
    else clock.follow(progress*(film.duration-.05));
  };
});
const update=()=>renders.forEach(render=>render());
window.addEventListener("scroll",update,{passive:true});
window.addEventListener("resize",update);
reduce.addEventListener("change",update);
update();

const brief=document.querySelector<HTMLElement>(".brief")!;
const scope=brief.querySelector("select")!;
const location=brief.querySelector("input")!;
const notes=brief.querySelector("textarea")!;
const manual=brief.querySelector<HTMLTextAreaElement>(".manual")!;
const status=brief.querySelector("p")!;
const initial=status.textContent;
const email=brief.querySelector("a")!;
function draft(){
  const subject=[scope.value,location.value.trim()].filter(Boolean).join(" — ");
  const body=["Hello Hugh Anthony,","I’d like to discuss the following project.",subject,notes.value.trim(),"Could we arrange a conversation?"].filter(Boolean).join("\n\n");
  email.href="mailto:info@hughanthony.co.uk?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
  manual.value=body;
  manual.hidden=true;
  status.textContent=initial;
}
brief.hidden=false;
brief.addEventListener("input",draft);
draft();
brief.querySelector("button")!.onclick=async()=>{
  try{
    await navigator.clipboard.writeText(manual.value);
    status.textContent="Brief copied. Paste it into your email to info@hughanthony.co.uk.";
  }catch{
    manual.hidden=false;
    manual.select();
    status.textContent="Copy the selected brief into your email.";
  }
};
