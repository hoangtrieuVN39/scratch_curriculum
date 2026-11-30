(() => {
  const warmSlots = document.getElementById('warmSlots');
  const warmFeedback = document.getElementById('warmFeedback');
  let warmItems = ['An','Bình','Chi'];
  function renderWarm(){ warmSlots.innerHTML = warmItems.map((x,i)=>`<span>${i+1} · ${x}</span>`).join(''); }
  document.getElementById('warmAdd').addEventListener('click', e => { e.stopPropagation(); warmItems.push('Dũng'); renderWarm(); warmFeedback.textContent='Đã thêm Dũng vào cuối danh sách.'; });
  [document.getElementById('warmDelete'),document.getElementById('warmDelete2')].forEach(btn=>btn.addEventListener('click',e=>{e.stopPropagation(); if(warmItems.length) warmItems.shift(); renderWarm(); warmFeedback.textContent='Đã xóa ngăn 1: các ngăn sau dồn lên.';}));
  const listStage=document.getElementById('listStage'), listFeedback=document.getElementById('listFeedback'); let listItems=['Đá quý','Bản đồ','Đèn pin'];
  function renderList(){listStage.innerHTML=listItems.map((x,i)=>`<span>${i+1} · ${x}</span>`).join('');}
  document.getElementById('listAdd').addEventListener('click',e=>{e.stopPropagation();listItems.push('La bàn');renderList();listFeedback.textContent='La bàn được thêm vào cuối.';});
  document.getElementById('listRemove').addEventListener('click',e=>{e.stopPropagation();if(listItems.length)listItems.shift();renderList();listFeedback.textContent='Xóa ngăn 1: các mục còn lại dồn lên.';});
  document.getElementById('listReset').addEventListener('click',e=>{e.stopPropagation();listItems=['Đá quý','Bản đồ','Đèn pin'];renderList();listFeedback.textContent='Đã nạp lại danh sách mẫu.';});
  const drawName=document.getElementById('drawName'),drawCount=document.getElementById('drawCount'),drawFeedback=document.getElementById('drawFeedback'); let drawItems=['An','Bình','Chi','Dũng','Hà'];
  function renderDraw(){drawCount.textContent=`${drawItems.length} ngăn còn lại`;}
  document.getElementById('drawButton').addEventListener('click',e=>{e.stopPropagation();if(!drawItems.length){drawName.textContent='Đã gọi hết!';drawFeedback.textContent='Danh sách rỗng, hãy nạp lại.';return;}const index=Math.floor(Math.random()*drawItems.length);const name=drawItems[index];drawName.textContent=`🎉 ${name}`;drawItems.splice(index,1);renderDraw();drawFeedback.textContent='Đã đọc item rồi xóa đúng ngăn vừa bốc.';});
  document.getElementById('drawReset').addEventListener('click',e=>{e.stopPropagation();drawItems=['An','Bình','Chi','Dũng','Hà'];drawName.textContent='Bấm Rút thăm!';renderDraw();drawFeedback.textContent='Đã nạp lại 5 tên.';});
  renderWarm(); renderList(); renderDraw();
})();