(() => {
  const list = document.getElementById('menuList');
  const feedback = document.getElementById('menuFeedback');
  let items = ['Phở','Chè'];
  function render(){ list.innerHTML = items.map((x,i)=>`<span>${i+1} · ${x}</span>`).join(''); }
  document.getElementById('menuAdd').addEventListener('click',e=>{e.stopPropagation();items.push('Bánh mì');render();feedback.textContent='Phím a: món mới được thêm vào cuối.';});
  document.getElementById('menuDelete').addEventListener('click',e=>{e.stopPropagation();if(items.length)items.pop();render();feedback.textContent='Phím d: đã xóa ngăn cuối bằng kích thước danh sách.';});
  document.getElementById('menuClear').addEventListener('click',e=>{e.stopPropagation();items=[];render();feedback.textContent='Phím r: Đã dọn sạch!';});
  render();
})();