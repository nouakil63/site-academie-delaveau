(()=>{
const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
document.body.append(host);
root.innerHTML=`<style>
button{cursor:pointer;color:white;background:#091828eb;border:1px solid #ffffff70;display:flex;align-items:center;gap:10px;font:600 11px Arial;letter-spacing:1px;text-transform:uppercase;border-radius:30px;padding:5px 16px 5px 5px;box-shadow:0 3px 20px #0002}
.open{position:fixed;bottom:max(18px,env(safe-area-inset-bottom));right:18px;z-index:999}
i{border-radius:50%;background:linear-gradient(#0003,#0003),url(/v0/assets/jump.jpeg) center/cover;width:38px;height:38px;display:grid;place-items:center;font-style:normal;text-shadow:0 1px 5px black}
dialog{background:#07101b;border:none;padding:0;color:white;width:min(94vw,115vh);max-height:94dvh}
dialog::backdrop{background:#030b14ed}
header{display:flex;align-items:center;justify-content:space-between;font:14px Georgia;padding:12px 18px}
header button{padding:9px 13px}video{display:block;width:100%;max-height:76dvh}
@media(max-width:680px){video{width:100%;height:auto;object-fit:contain}dialog{width:min(94vw,43dvh)}header{font-size:12px}.open{right:10px;bottom:12px;font-size:9px}i{width:30px;height:30px}}
</style><button class="open"><i>▶</i> En piste</button><dialog aria-label="Patrice Delaveau en concours"><header>Patrice Delaveau · JEM 2014<button>Fermer ×</button></header><video playsinline muted controls loop preload="none" src="/piste.mp4"></video></dialog>`;
const d=root.querySelector('dialog'),v=root.querySelector('video');
root.querySelector('.open').onclick=()=>{v.src=matchMedia('(max-width:680px)').matches?'piste.mp4':'piste.mp4';d.showModal();v.currentTime=0;v.play().catch(()=>{})};
root.querySelector('header button').onclick=()=>d.close();
d.onclose=()=>v.pause();
})();
