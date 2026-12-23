const i={now:{title:"现代地图",note:"这一区域的经典现代地图尚未放入。图片确定后替换此处。"},then:{title:"近代地图",note:"这一区域的经典近代地图尚未放入。图片确定后替换此处。"}};function a(e,n,l){const t=i[n];e.classList.toggle("is-then",n==="then"),e.innerHTML=`
    <figure class="map-slot">
      <p class="plan-kicker">${t.title}</p>
      <div class="map-frame" role="img" aria-label="${t.title}">
        <p>经典地图待放入</p>
      </div>
      <figcaption class="plan-note">${t.note}</figcaption>
    </figure>
  `}export{a as renderPlan};
