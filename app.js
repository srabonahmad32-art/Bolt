function view(id){
 document.querySelectorAll('.page').forEach(p=>p.classList.add('hidden'));
 document.getElementById(id).classList.remove('hidden');
}

async function send(){
 const box=document.getElementById('messages');
 const p=document.getElementById('prompt');
 if(!p.value) return;
 box.innerHTML+=`<p><b>You:</b> ${p.value}</p>`;
 box.innerHTML+=`<p><b>Bolting:</b> Thinking…</p>`;
 p.value='';
 box.scrollTop=box.scrollHeight;
}

async function pay(method){
 await fetch('/api/payment',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({method})});
 alert('Payment processed (demo). Confirmation sent.');
}