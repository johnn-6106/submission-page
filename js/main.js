// List of photos. Add more here to cycle through more than two.
const photos=[
  {src:"images/photo1.jpg",alt:"Photo 1 of John Hendry Shangali",pos:"50% 30%"},
  {src:"images/photo2.jpg",alt:"Photo 2 of John Hendry Shangali",pos:"50% 20%"}
];
let i=0;
const img=document.getElementById("photo"),count=document.getElementById("count");

function show(n){
  i=(n+photos.length)%photos.length;       // wrap around at both ends
  img.classList.add("fade");
  setTimeout(()=>{
    img.src=photos[i].src;
    img.alt=photos[i].alt;
    img.style.objectPosition=photos[i].pos;
    count.textContent=i+1;
    img.classList.remove("fade");
  },200);
}
document.getElementById("nextBtn").addEventListener("click",()=>show(i+1));
document.getElementById("prevBtn").addEventListener("click",()=>show(i-1));
img.addEventListener("click",()=>show(i+1));          // clicking the photo also changes it
img.style.objectPosition=photos[0].pos;
document.addEventListener("keydown",e=>{if(e.key==="ArrowRight")show(i+1);if(e.key==="ArrowLeft")show(i-1)});
