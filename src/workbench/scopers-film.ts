export {};
const story = document.querySelector<HTMLElement>("#story")!;
const stage = story.querySelector<HTMLElement>(".stage")!;
const buttons = [...stage.querySelectorAll<HTMLButtonElement>("nav button")];
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const phone = matchMedia("(max-width: 760px) and (orientation: portrait)");
const clamp = (n:number) => Math.min(1, Math.max(0,n));
const scenes = [...stage.querySelectorAll<HTMLElement>(".scene")].map((scene,i)=>{
  const frames = [...scene.querySelectorAll("article")];
  const video = scene.querySelector("video")!;
  // Some embedded browsers advance currentTime without repainting a paused
  // video. Present each decoded frame explicitly, retaining the poster on error.
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", {alpha:false});
  const display = context ? canvas : video;
  if(context) video.after(canvas);
  let target = 0;
  let source = "";
  let current = -1;
  function seek(){
    if(video.readyState && !video.seeking && !video.error && Math.abs(video.currentTime-target) > .022)
      video.currentTime = target;
  }
  video.addEventListener("loadedmetadata",seek);
  video.addEventListener("seeked",()=>{
    if(video.error || video.readyState < 2) return;
    if(context){
      if(canvas.width!==video.videoWidth || canvas.height!==video.videoHeight){
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }
      context.drawImage(video,0,0);
    }
    display.classList.add("ready");
    seek();
  });
  video.addEventListener("error",()=>display.classList.remove("ready"));
  return (position:number)=>{
    const delta = position-i;
    const active = delta>=0 && (delta<1 || i===buttons.length-1);
    const progress = clamp(delta/.87);
    // CSS finishes the picture dissolve even when scrolling stops on a boundary.
    scene.inert = !active;
    const button = buttons[i];
    button.style.setProperty("--progress",clamp(delta)*100+"%");
    if(active) {
      button.setAttribute("aria-current","step");
      stage.style.setProperty("--tone",scene.style.getPropertyValue("--accent"));
    } else button.removeAttribute("aria-current");
    const step = progress*(frames.length-1);
    const index = Math.round(step);
    if(current!==index){
      frames.forEach((frame,j)=>frame.hidden = j!==index);
      current=index;
    }
    if(delta<-.38 || delta>1.1) return;
    const time = (j:number)=>Number((phone.matches && frames[j].dataset.phone)||frames[j].dataset.time);
    const n = Math.floor(step);
    target = reduce.matches ? time(index) : time(n)+(step-n)*(time(Math.min(n+1,frames.length-1))-time(n));
    const src = (phone.matches && video.dataset.phone)||video.dataset.src!;
    if(src!==source){
      display.classList.remove("ready");
      video.src = source = src;
      video.load();
    }
    seek();
  };
});
const distance = ()=> (story.offsetHeight-stage.offsetHeight)/scenes.length;
function update(){
  const position = clamp(-story.getBoundingClientRect().top / (distance()*scenes.length))*scenes.length;
  scenes.forEach(render=>render(position));
}
buttons.forEach((button,i)=>button.onclick=()=>{
  window.scrollTo({top:story.offsetTop+(i ? i+.08 : 0)*distance(),behavior:"instant"});
});
story.classList.add("interactive");
document.querySelector(".compose")!.classList.add("enabled");
window.addEventListener("scroll",update,{passive:true});
window.addEventListener("resize",update);
reduce.addEventListener("change",update);
update();

const panel = document.querySelector<HTMLElement>(".compose")!;
const guests = panel.querySelector("select")!;
const note = panel.querySelector("input")!;
const message = panel.querySelector("textarea")!;
const statusLine = panel.querySelector("p")!;
const instruction = statusLine.textContent;
function draft(){
  const party = guests.value==="1" ? "one person" : guests.value+" people";
  message.value = ("Hi Scopers, when is your next supper club and do you have space for "+party+"? "+note.value.trim()).trim();
  statusLine.textContent = instruction;
}
panel.addEventListener("input",draft);
draft();
panel.querySelector("button")!.onclick=async()=>{
  try{
    await navigator.clipboard.writeText(message.value);
    statusLine.textContent = "Copied. "+instruction;
  }catch{
    message.focus();
    message.select();
    statusLine.textContent = "Copy the selected text, then paste it into Instagram or Facebook.";
  }
};
