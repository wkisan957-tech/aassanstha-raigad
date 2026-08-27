function toggleMenu(){
  document.querySelector('.nav').classList.toggle('open');
}
document.querySelectorAll('#mainNav a').forEach(a=>{
  a.addEventListener('click',()=>document.querySelector('.nav').classList.remove('open'));
});
function copyUPI(){
  const upi='bom250601313195@mahb';
  navigator.clipboard?.writeText(upi).then(()=>alert('UPI ID कॉपी झाला: '+upi)).catch(()=>alert('UPI ID: '+upi));
}
document.getElementById('memberForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name=document.getElementById('name').value.trim();
  const mobile=document.getElementById('mobile').value.trim();
  const email=document.getElementById('email').value.trim();
  const city=document.getElementById('city').value.trim();
  const interest=document.getElementById('interest').value;
  const message=document.getElementById('message').value.trim();
  if(!/^[0-9]{10}$/.test(mobile)){alert('कृपया 10 अंकी मोबाईल क्रमांक भरा.');return;}
  const text =
`आस संस्था – रायगड सदस्यत्वासाठी माहिती
नाव: ${name}
मोबाईल: ${mobile}
ई-मेल: ${email || '-'}
तालुका/गाव: ${city}
सहकार्याचा प्रकार: ${interest}
अतिरिक्त माहिती: ${message || '-'}`;
  const url='https://wa.me/919545665828?text='+encodeURIComponent(text);
  window.open(url,'_blank');
});


function openLightbox(src, alt){
  const box=document.getElementById('lightbox');
  if(!box) return;
  document.getElementById('lightboxImg').src=src;
  document.getElementById('lightboxImg').alt=alt||'';
  document.getElementById('lightboxCaption').textContent=alt||'';
  box.classList.add('show');
  document.body.style.overflow='hidden';
}
function closeLightbox(){
  const box=document.getElementById('lightbox');
  if(!box) return;
  box.classList.remove('show');
  document.body.style.overflow='';
}
document.addEventListener('keydown',e=>{if(e.key==='Escape') closeLightbox();});
