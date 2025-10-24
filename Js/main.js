
// Calendario sólo Octubre 2025 (fijo)
document.addEventListener('DOMContentLoaded',()=>{
  const cells=document.getElementById('calCells');
  if(!cells) return;
  const daysInMonth=31;
  const startOffset=2; // 0=Lun -> Octubre 2025 inicia Miércoles => 2
  const eventos={3:true,12:true,20:true,30:true}; // marcar días con evento
  let html='';
  for(let i=0;i<startOffset;i++){ html+='<div></div>'; }
  for(let d=1; d<=daysInMonth; d++){
    const dot = eventos[d] ? '<span class="dot"></span>' : '';
    html+=`<div><span>${d}</span>${dot}</div>`;
  }
  cells.innerHTML=html;
});

function reservaExitosa(){
  alert('Tu reserva se realizó con éxito');
}
