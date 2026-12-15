"use strict";
(()=>{const dialog=document.getElementById("memorial-tribute"),open=document.getElementById("memorial-tribute-open");if(!dialog||!open)return;
open.addEventListener("click",()=>{if(typeof dialog.showModal!=="function"){location.href="https://munchy-bytes.github.io/#memorial";return}if(!dialog.open)dialog.showModal()});
for(const id of ["memorial-tribute-close","memorial-tribute-continue"])document.getElementById(id)?.addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener("close",()=>open.focus());
})();
