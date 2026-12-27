import { films, seconds, frameAt, cueAt, timecode, site, stage } from './films.mjs';
import { attach } from './stream.mjs';

const $ = id => document.getElementById(id);
const players = new Map();
let active, frame = 0;
function showFrame(n) {
  const { film } = active;
  frame = Math.min(film.frames-1,Math.max(0,n));
  $('clock').textContent = timecode(film,frame);
  const cue = cueAt(film,frame);
  Array.from($('edits').children).forEach((button,i)=>button.setAttribute('aria-current',String(cue===i)));
  $('back').disabled = frame===0;
  $('next').disabled = frame===film.frames-1;
}
function create(film) {
  const video = document.createElement('video');
  video.poster = 'covers/'+film.id+'.webp';
  video.playsInline = video.muted = video.controls = true;
  video.preload = 'none';
  video.setAttribute('aria-label',film.title);
  const notify = text => { if (active?.video===video) $('notice').textContent=text; };
  const stream = film.id === 'summer' ? attach(video,notify) : null;
  if (!stream) video.src = site + film.id + '/' + film.id + '.mp4';
  const draw = () => {
    if (active?.video===video && !video.seeking && video.readyState)
      showFrame(frameAt(film,video.currentTime));
  };
  for (const name of ['timeupdate','seeked','loadedmetadata','pause']) video.addEventListener(name,draw);
  video.addEventListener('play',()=>{if (active?.video!==video) video.pause(); else notify('');});
  if (!stream) video.addEventListener('error',()=>notify('视频加载中断，请检查网络或打开网站原页。'));
  // A separate start button avoids an empty native player before MSE attaches.
  if (stream) {
    const start = document.createElement('button');
    start.className='start';
    start.textContent='▶　播放《按下夏天》';
    start.onclick=()=>jump(0,true);
    video.addEventListener('emptied',()=>notify(''));
    return {film,video,stream,start};
  }
  return {film,video};
}
function jump(n,play) {
  const {film,video,stream,start} = active;
  const time=seconds(film,n);
  if (stream) {
    start.remove();
    stream.move(time,play);
  } else {
    if (!play) video.pause();
    video.currentTime=time;
    if (play) video.play().catch(e=>{
      if (active.video===video && e.name!=='AbortError') $('notice').textContent='请点视频中的播放键重试。';
    });
  }
  showFrame(n);
}
function choose(film) {
  if (active) {
    active.stream?.stop();
    active.video.pause();
  }
  if (!players.has(film)) players.set(film,create(film));
  active=players.get(film);
  $('notice').textContent='';
  const {video,start}=active;
  $('screen').replaceChildren(video);
  if (start && !video.hasAttribute('src')) $('screen').append(start);
  document.querySelector('h1').textContent=film.title;
  $('meta').textContent=film.fps+' FPS　/　'+film.frames.toLocaleString('en-US')+' 帧';
  $('stage').href=stage(film);
  $('stage').textContent=film.fps===30?'去原作换机位 ↗':'看原作与手书记事 ↗';
  $('edits').replaceChildren(...film.cues.map(([n,label])=>{
    const button=document.createElement('button'), t=document.createElement('time');
    t.textContent=timecode(film,n);
    button.append(t,label);
    button.onclick=()=>jump(n,true);
    return button;
  }));
  Array.from($('reel').children).forEach((item,i)=>item.setAttribute('aria-pressed',String(film===films[i])));
  showFrame(frameAt(film,video.currentTime));
  history.replaceState(null,'','#'+film.id);
}
films.forEach(film=>{
  const button=document.createElement('button'), img=document.createElement('img');
  img.src='covers/'+film.id+'.webp';
  img.alt='';
  button.append(img,film.title);
  button.onclick=()=>choose(film);
  $('reel').append(button);
});
$('next').onclick=()=>jump(frame+1,false);
$('back').onclick=()=>jump(frame-1,false);
const route=()=>choose(films.find(f=>f.id===location.hash.slice(1)) || films[0]);
window.addEventListener('hashchange',route);
route();
