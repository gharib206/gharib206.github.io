/* Route-based language selection. Native anchors work without JS. When
   JavaScript is active, use the actual fragment at activation instead of
   React state/hydration timing. No language detection or redirect. */
(function(){
 function switchLink(event){
  const node=event.target;
  const link=node instanceof Element?node.closest('a[data-language-path]'):null;
  if(!link)return;
  const base=link.getAttribute('data-language-path');
  if(!base||!base.startsWith('/')||base.startsWith('//'))return;
  const destination=new URL(base,window.location.origin);
  if(destination.origin!==window.location.origin)return;
  destination.hash=window.location.hash;
  link.href=destination.href;
  // Keep the native modified/middle-click/context-menu behavior intact.
  if(event.type==='click'&&event.button===0&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
   event.preventDefault();
   window.location.assign(destination.href);
  }
 }
 document.addEventListener('click',switchLink,true);
 document.addEventListener('auxclick',switchLink,true);
 document.addEventListener('contextmenu',switchLink,true);
})();

