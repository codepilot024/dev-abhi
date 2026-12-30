{
for(const b of document.querySelectorAll('.cmd button'))b.onclick=async()=>{const c=b.previousElementSibling;try{await navigator.clipboard.writeText(c.textContent);b.textContent='Copied'}catch{getSelection().selectAllChildren(c);b.textContent='Selected'}setTimeout(()=>b.textContent='Copy',1600)};
// Folder links need an explicit file name when the site is opened straight from disk.
if(location.protocol==='file:')for(const a of document.querySelectorAll('a[data-page]'))a.href+='index.html';
}
