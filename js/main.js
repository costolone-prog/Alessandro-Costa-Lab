(function(){
  var overlay=document.getElementById('lb-overlay');
  var lbImg=document.getElementById('lb-img');
  var lbCap=document.getElementById('lb-caption');
  function open(src,alt,caption){
    lbImg.src=src;lbImg.alt=alt||'';
    lbCap.textContent=caption||'';
    overlay.classList.add('open');
    document.body.style.overflow='hidden';
  }
  function close(){
    overlay.classList.remove('open');
    lbImg.src='';
    document.body.style.overflow='';
  }
  document.getElementById('lb-close').onclick=close;
  overlay.addEventListener('click',function(e){if(e.target===overlay)close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});

  // People portraits
  document.querySelectorAll('.ph img').forEach(function(img){
    img.style.cursor='zoom-in';
    img.addEventListener('click',function(e){
      e.stopPropagation();
      var name=img.closest('.person').querySelector('h3').textContent;
      open(img.src,img.alt,name);
    });
  });

  // Lab life polaroids
  document.querySelectorAll('.polaroid img').forEach(function(img){
    img.style.cursor='zoom-in';
    img.addEventListener('click',function(e){
      e.stopPropagation();
      var cap=img.closest('.polaroid').querySelector('.caption');
      open(img.src,img.alt,cap?cap.textContent:'');
    });
  });
})();
