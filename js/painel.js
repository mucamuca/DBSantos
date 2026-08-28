/* Painel Santos FC — logica de render.
   Depende de js/dados.js, que precisa vir antes no HTML. */

let VISTA = 2025;
const ehTodos = () => VISTA === "todos";
const corDe = v => META[v].cor;

const $ = s => document.querySelector(s);
const el = (t,c) => { const n=document.createElement(t); if(c) n.className=c; return n; };
const nb = n => String(n).replace(".",",");
const pc = n => nb(Number(n).toFixed(1))+"%";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
const dm = d => { const p=d.split("-"); return p[2]+"/"+p[1]; };
function iniciais(nome){
  const p = nome.split(/\s+/).filter(Boolean);
  return (p[0][0] + (p[1] ? p[1][0] : "")).toUpperCase();
}
function barH(x,y,w,h,r){
  r = Math.max(0, Math.min(r, w, h/2));
  if(w<=0.5) return "";
  return "M"+x+","+y+" H"+(x+w-r)+" A"+r+","+r+" 0 0 1 "+(x+w)+","+(y+r)+
         " V"+(y+h-r)+" A"+r+","+r+" 0 0 1 "+(x+w-r)+","+(y+h)+" H"+x+" Z";
}
function barV(x,y,w,h,r){
  r = Math.max(0, Math.min(r, w/2, h));
  if(h<=0.5) return "";
  return "M"+x+","+(y+h)+" V"+(y+r)+" A"+r+","+r+" 0 0 1 "+(x+r)+","+y+
         " H"+(x+w-r)+" A"+r+","+r+" 0 0 1 "+(x+w)+","+(y+r)+" V"+(y+h)+" Z";
}
const SVG = (w,h,inner,label) =>
  '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(label||"")+'" preserveAspectRatio="xMidYMid meet">'+inner+'</svg>';

const ICONES = {
 "jogos": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path fill=\"currentColor\" opacity=\".22\" d=\"M5 8h22a2 2 0 0 1 2 2v17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z\"/><path fill=\"currentColor\" d=\"M5 8h22a2 2 0 0 1 2 2v3H3v-3a2 2 0 0 1 2-2z\"/><rect x=\"8\" y=\"3\" width=\"2.4\" height=\"7\" rx=\"1.2\" fill=\"currentColor\"/><rect x=\"21.6\" y=\"3\" width=\"2.4\" height=\"7\" rx=\"1.2\" fill=\"currentColor\"/><path fill=\"currentColor\" opacity=\".7\" d=\"M8 17h4v4H8zM14 17h4v4h-4zM20 17h4v4h-4zM8 23h4v4H8zM14 23h4v4h-4z\"/></svg>",
 "vitorias": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path fill=\"currentColor\" opacity=\".28\" d=\"M7 5h18v6a9 9 0 0 1-18 0V5z\"/><path fill=\"currentColor\" d=\"M8 5h16v5a8 8 0 0 1-16 0V5zM10 3h12v3H10z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" d=\"M8 7H4v3a4 4 0 0 0 4 4M24 7h4v3a4 4 0 0 1-4 4\"/><path fill=\"currentColor\" d=\"M14 18h4v5h-4z\"/><path fill=\"currentColor\" d=\"M10 23h12v3H10zM8 26h16v3H8z\"/><path fill=\"currentColor\" opacity=\".55\" d=\"M13 8l1.5 3H11l1-3z\"/></svg>",
 "empates": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path fill=\"currentColor\" opacity=\".28\" d=\"M2 12l7-4 3 2 8 4-2 6-3-1-6 4-7-11z\"/><path fill=\"currentColor\" d=\"M15 12l3-2 5 2 7 4-3 8-5-1-7-11z\"/><path fill=\"currentColor\" opacity=\".7\" d=\"M11 13l4 3-2 3-4-3z\"/><path fill=\"currentColor\" d=\"M16 15l6 4-1.5 2-6-4z\"/><circle cx=\"6\" cy=\"10\" r=\"2\" fill=\"currentColor\"/><circle cx=\"26\" cy=\"10\" r=\"2\" fill=\"currentColor\"/></svg>",
 "derrotas": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path fill=\"currentColor\" opacity=\".28\" d=\"M16 3l11 3v10c0 7-4.5 11-11 13-6.5-2-11-6-11-13V6l11-3z\"/><path fill=\"currentColor\" d=\"M16 5l9 2.5v9c0 5.6-3.4 8.8-9 10.5-5.6-1.7-9-4.9-9-10.5v-9L16 5z\"/><path fill=\"none\" stroke=\"#0a0c0f\" stroke-width=\"3\" stroke-linecap=\"round\" d=\"M12 12l8 8M20 12l-8 8\"/></svg>",
 "marcados": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"13\" fill=\"currentColor\" opacity=\".22\"/><circle cx=\"16\" cy=\"16\" r=\"11\" fill=\"currentColor\"/><path fill=\"#0a0c0f\" d=\"M16 7l3.5 2.6-1.3 4.4h-4.4l-1.3-4.4L16 7zM5 15l4.5 1.5L11 21l-3.5 2L5.6 20 5 15zm22 0-.6 5-1.9 3L21 21l1.5-4.5L27 15zm-8.5 10L17 21.5h-2L13.5 25l2.5 1 2.5-1z\"/><path fill=\"none\" stroke=\"#0a0c0f\" stroke-width=\"1.1\" d=\"M16 11v3M11 16l3-1M21 16l-3-1M13.2 19l1.8-1.5M18.8 19l-1.8-1.5\"/></svg>",
 "sofridos": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path fill=\"currentColor\" opacity=\".28\" d=\"M7 12c0-2 1-3 3-3h1V6a2 2 0 0 1 4 0v3h1a2 2 0 0 1 2 2v1h1a2 2 0 0 1 2 2v2h1a2 2 0 0 1 2 2v6a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5V12z\"/><path fill=\"currentColor\" d=\"M8 13c0-1.5 1-2.5 2.5-2.5H12V7.5a2 2 0 0 1 4 0v3h1.5a2 2 0 0 1 2 2v1.5H21a2 2 0 0 1 2 2V18h1a2 2 0 0 1 2 2v4a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5V13z\"/><path fill=\"#0a0c0f\" opacity=\".35\" d=\"M11 15h2v6h-2zM15 15h2v6h-2zM19 17h2v4h-2z\"/><circle cx=\"17\" cy=\"24.5\" r=\"1.5\" fill=\"#0a0c0f\" opacity=\".35\"/></svg>",
 "saldo": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><rect x=\"15\" y=\"5\" width=\"2\" height=\"22\" fill=\"currentColor\"/><rect x=\"10\" y=\"26\" width=\"12\" height=\"2\" rx=\"1\" fill=\"currentColor\"/><rect x=\"14\" y=\"27\" width=\"4\" height=\"2\" fill=\"currentColor\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" d=\"M16 7 6 12M16 7l10 5\"/><path fill=\"currentColor\" opacity=\".28\" d=\"M2 12h8l-4 7-4-7zM22 12h8l-4 7-4-7z\"/><path fill=\"currentColor\" d=\"M3 12h6l-3 6-3-6zM23 12h6l-3 6-3-6z\"/><circle cx=\"16\" cy=\"6\" r=\"2\" fill=\"currentColor\"/></svg>",
 "aproveit": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><circle cx=\"14\" cy=\"18\" r=\"12\" fill=\"currentColor\" opacity=\".22\"/><circle cx=\"14\" cy=\"18\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/><circle cx=\"14\" cy=\"18\" r=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/><circle cx=\"14\" cy=\"18\" r=\"2.5\" fill=\"currentColor\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" d=\"M20 12 30 2\"/><path fill=\"currentColor\" d=\"M27 1l4 0 0 4-2 1-3-3 1-2zM17 15l3-3 2 2-3 3-2-2z\"/></svg>"
};

/* ---------------- KPIs ---------------- */
function kpis(){
  const g = D[VISTA].geral, s = D[VISTA];
  const items = [
    [ICONES.jogos,    "Jogos", g.j, ehTodos() ? "3 temporadas" : META[VISTA].ato],
    [ICONES.vitorias, "Vitórias", g.v, pc(g.v/g.j*100)],
    [ICONES.empates,  "Empates", g.e, pc(g.e/g.j*100)],
    [ICONES.derrotas, "Derrotas", g.d, pc(g.d/g.j*100)],
    [ICONES.marcados, "Gols marcados", g.gp, nb(g.gpj)+" por jogo"],
    [ICONES.sofridos, "Gols sofridos", g.gc, nb(g.gcj)+" por jogo"],
    [ICONES.saldo,    "Saldo de gols", (g.sg>0?"+":"")+g.sg, s.cs+" jogos sem sofrer"],
    [ICONES.aproveit, "Aproveitamento", pc(g.ap), g.pts+" de "+(g.j*3)+" pontos"]
  ];
  const box = $("#kpis"); box.innerHTML="";
  items.forEach(function(it,i){
    const d = el("div","kpi"+(i===7?" hero":""));
    d.innerHTML = '<span class="ico" aria-hidden="true">'+it[0]+'</span>'+
      '<span class="txt"><span class="k">'+esc(it[1])+'</span><span class="v">'+esc(String(it[2]))+
      '</span><span class="n">'+esc(it[3])+'</span></span>';
    box.append(d);
  });
}

/* ---------------- competições ---------------- */
function comps(){
  const box = $("#comps"); box.innerHTML="";
  $("#compTit").textContent = ehTodos() ? "Competições do ciclo" : "Competições";
  $("#compHint").textContent = ehTodos()
    ? D[VISTA].comps.length+" competições no ciclo"
    : D[VISTA].comps.length+" competições disputadas em "+VISTA;
  D[VISTA].comps.forEach(function(c){
    const camp = (CAMP[VISTA]||{})[c.nome] || ["",""];
    const it = el("div","it");
    it.innerHTML =
      '<div class="l1"><span class="nm">'+esc(c.nome)+'</span><span class="ap">'+pc(c.ap)+'</span></div>'+
      '<div class="track"><i style="width:'+c.ap+'%"></i></div>'+
      '<div class="l2"><span>'+c.j+'J · '+c.v+'V '+c.e+'E '+c.d+'D · '+c.gp+'x'+c.gc+'</span>'+
      '<span class="camp '+camp[1]+'">'+esc(camp[0])+'</span></div>';
    box.append(it);
  });
}

/* ---------------- curva ---------------- */
function curva(){
  const series = ehTodos() ? ANOS : [VISTA];
  $("#curvaTit").textContent = ehTodos()
    ? "Evolução do aproveitamento" : "Evolução do aproveitamento em "+VISTA;
  $("#curvaHint").textContent = ehTodos()
    ? "Aproveitamento acumulado jogo a jogo, as três temporadas sobrepostas. Toda temporada parte de 100% após vitória na estreia."
    : "Aproveitamento acumulado, jogo a jogo. Parte de 100% após a vitória na estreia e estabiliza por volta do 10º jogo.";

  const W=620,H=136,L=32,R=50,T=7,B=23;
  const iw=W-L-R, ih=H-T-B;
  const maxN = Math.max.apply(null, series.map(function(y){ return D[y].curva.length; }));
  const yMax = 100;
  const X = i => L + (i-1)/(maxN-1)*iw;
  const Y = v => T + ih - (v/yMax)*ih;
  let g = '<defs><clipPath id="cvClip"><rect x="'+(L-2)+'" y="'+(T-5)+'" width="'+(iw+4)+'" height="'+(ih+7)+'"/></clipPath></defs>';
  [0,25,50,75,100].forEach(function(t){
    g += '<line class="gl" x1="'+L+'" y1="'+Y(t)+'" x2="'+(L+iw)+'" y2="'+Y(t)+'"/>'+
         '<text class="tick" x="'+(L-6)+'" y="'+(Y(t)+3.5)+'" text-anchor="end">'+t+'%</text>';
  });
  [1,10,20,30,40,50,60].forEach(function(t){
    if(t>maxN) return;
    g += '<text class="tick" x="'+X(t)+'" y="'+(T+ih+13)+'" text-anchor="middle">'+t+'</text>';
  });
  g += '<text class="tick" x="'+(L+iw/2)+'" y="'+(T+ih+24)+'" text-anchor="middle">Jogo nº da temporada</text>'+
       '<line class="axis" x1="'+L+'" y1="'+(T+ih)+'" x2="'+(L+iw)+'" y2="'+(T+ih)+'"/>';

  g += '<g clip-path="url(#cvClip)">';
  series.forEach(function(y){
    const pts = D[y].curva.map(function(v,i){ return X(i+1).toFixed(1)+","+Y(v).toFixed(1); }).join(" ");
    g += '<polyline points="'+pts+'" fill="none" stroke="'+META[y].cor+'" stroke-width="2.2" '+
         'stroke-linejoin="round" stroke-linecap="round"/>';
  });
  g += '</g>';
  series.forEach(function(y){
    const c=D[y].curva, n=c.length;
    g += '<circle cx="'+X(n)+'" cy="'+Y(c[n-1])+'" r="4" fill="'+META[y].cor+
         '" stroke="#141920" stroke-width="1.6"/>'+
         '<text class="val" x="'+(X(n)+8)+'" y="'+(Y(c[n-1])+3.5)+'" fill="'+META[y].cor+'">'+pc(c[n-1])+'</text>';
  });
  g += '<g id="cvHov" opacity="0"><line y1="'+T+'" y2="'+(T+ih)+'" stroke="rgba(255,255,255,.35)" stroke-width="1"/></g>'+
       '<rect id="cvHit" x="'+L+'" y="'+T+'" width="'+iw+'" height="'+ih+'" fill="transparent" style="cursor:crosshair"/>';

  const host = $("#cCurva");
  host.innerHTML = SVG(W,H,g,"Aproveitamento acumulado jogo a jogo") + '<div class="tip" id="cvTip"></div>';
  $("#legCurva").innerHTML = series.map(function(y){
    const c=D[y].curva;
    return '<span><i class="dot" style="background:'+META[y].cor+'"></i>'+
      '<span style="color:#fff;font-weight:600">'+y+" — "+esc(META[y].ato)+'</span>'+
      '<b style="color:'+META[y].cor+'">'+pc(c[c.length-1])+'</b></span>';
  }).join("");

  const svg = host.querySelector("svg"), tip=$("#cvTip"), hov=host.querySelector("#cvHov");
  const line = hov.querySelector("line"), hit = host.querySelector("#cvHit");
  hit.addEventListener("mousemove", function(ev){
    const r = svg.getBoundingClientRect();
    const px = (ev.clientX-r.left)/r.width*W;
    let i = Math.round((px-L)/iw*(maxN-1))+1;
    i = Math.max(1, Math.min(maxN, i));
    line.setAttribute("x1",X(i)); line.setAttribute("x2",X(i));
    hov.setAttribute("opacity","1");
    tip.innerHTML = '<div class="th">Jogo '+i+'</div>' + series.map(function(y){
      const v = D[y].curva[i-1];
      return '<div class="tr"><span><i style="background:'+META[y].cor+'"></i>'+y+'</span><b>'+
             (v==null?"—":pc(v))+'</b></div>';
    }).join("");
    tip.classList.add("on");
    const lp = (X(i)/W)*r.width;
    tip.style.left = Math.min(Math.max(lp-62, 0), Math.max(0, r.width-136))+"px";
    tip.style.top  = "4px";
  });
  hit.addEventListener("mouseleave", function(){
    hov.setAttribute("opacity","0"); tip.classList.remove("on");
  });

  let rows="";
  for(let i=6;i<=maxN;i+=6){
    rows += "<tr><td>"+i+"</td>"+series.map(function(y){
      const v=D[y].curva[i-1]; return "<td>"+(v==null?"—":pc(v))+"</td>"; }).join("")+"</tr>";
  }
  rows += "<tr><td>Final</td>"+series.map(function(y){
      const c=D[y].curva; return "<td>"+pc(c[c.length-1])+"</td>"; }).join("")+"</tr>";
  $("#tCurva").innerHTML =
    "<table><thead><tr><th>Jogo nº</th>"+series.map(function(y){return "<th>"+y+"</th>";}).join("")+
    "</tr></thead><tbody>"+rows+"</tbody></table>";
}

/* ---------------- mandante x visitante ---------------- */
function mando(){
  $("#legMando").innerHTML =
    '<span><i class="dot" style="background:var(--casa)"></i>Mandante</span>'+
    '<span><i class="dot" style="background:var(--fora)"></i>Visitante</span>';
  const c = D[VISTA].casa, f = D[VISTA].fora;
  const W=330,H=78,L=6,R=40,T=12, iw=W-L-R;
  const sc = v => v/80*iw;
  let g = "";
  [0,20,40,60,80].forEach(function(t){
    g += '<line class="gl" x1="'+(L+sc(t))+'" y1="'+(T-7)+'" x2="'+(L+sc(t))+'" y2="'+(T+45)+'"/>'+
         '<text class="tick" x="'+(L+sc(t))+'" y="'+(T+57)+'" text-anchor="middle">'+t+'%</text>';
  });
  [[c,"var(--casa)","Mandante",0],[f,"var(--fora)","Visitante",25]].forEach(function(a){
    const d=a[0], col=a[1], lab=a[2], off=a[3];
    g += '<text class="tick" x="'+L+'" y="'+(T+off-3)+'" style="font-size:8px;letter-spacing:.1em">'+
         lab.toUpperCase()+' · '+d.j+' JOGOS</text>'+
         '<path d="'+barH(L,T+off,sc(d.ap),14,3.5)+'" fill="'+col+'"/>'+
         '<text class="val" x="'+(L+sc(d.ap)+6)+'" y="'+(T+off+10.5)+'">'+pc(d.ap)+'</text>';
  });
  $("#cMandoAp").innerHTML = SVG(W,H,g,"Aproveitamento como mandante e como visitante");
  $("#mtab").innerHTML =
    '<span></span><span class="hd">Vitórias</span><span class="hd">Empates</span><span class="hd">Derrotas</span>'+
    '<span class="rl"><i style="background:var(--casa)"></i>Casa</span>'+
    '<span class="n">'+c.v+'</span><span class="n">'+c.e+'</span><span class="n">'+c.d+'</span>'+
    '<span class="rl"><i style="background:var(--fora)"></i>Fora</span>'+
    '<span class="n">'+f.v+'</span><span class="n">'+f.e+'</span><span class="n">'+f.d+'</span>';
}

/* ---------------- gols por competição ---------------- */
function gols(){
  $("#legGols").innerHTML =
    '<span><i class="dot" style="background:var(--casa)"></i>Marcados</span>'+
    '<span><i class="dot" style="background:var(--fora)"></i>Sofridos</span>';
  const cs = D[VISTA].comps;
  const W=330, L=6, VX=W-3, T=3, rowH=28, H=T+cs.length*rowH, iw=W-L-34;
  let mx=1; cs.forEach(function(c){ mx=Math.max(mx,c.gp,c.gc); });
  const s = v => v/mx*iw;
  let g="";
  cs.forEach(function(c,i){
    const y = T+i*rowH;
    const short = c.nome.replace("Brasileirão ","").replace("Campeonato ","");
    g += '<text class="tick" x="'+L+'" y="'+(y+7)+'" style="letter-spacing:.09em;font-size:8.5px">'+
         esc(short.toUpperCase())+'</text>'+
         '<text class="val" x="'+(VX-20)+'" y="'+(y+7)+'" text-anchor="end" fill="var(--casa)" '+
         'style="font-size:10px">'+c.gp+'</text>'+
         '<text class="val" x="'+VX+'" y="'+(y+7)+'" text-anchor="end" fill="var(--fora)" '+
         'style="font-size:10px">'+c.gc+'</text>'+
         '<path d="'+barH(L,y+11,s(c.gp),7,2.5)+'" fill="var(--casa)"/>'+
         '<path d="'+barH(L,y+20,s(c.gc),7,2.5)+'" fill="var(--fora)"/>';
  });
  $("#cGols").innerHTML = SVG(W,H,g,"Gols marcados e sofridos em cada competição");
}

/* ---------------- carrascos ---------------- */
function carr(){
  const data = D[VISTA].carrascos;
  const box = $("#carr"); box.innerHTML="";
  let mx=1; data.forEach(function(d){ mx=Math.max(mx,d[1]); });
  data.forEach(function(d,i){
    const r = el("div","r");
    r.innerHTML =
      '<span class="pos">'+(i+1)+'</span>'+
      '<span class="who"><b>'+esc(d[0])+'</b>'+
      '<span class="bar"><i style="width:'+(d[1]/mx*100)+'%"></i></span></span>'+
      '<span class="num">'+d[1]+'</span>';
    box.append(r);
  });
}

/* ---------------- artilheiros (faixa grande) ---------------- */
function art(){
  const lista = ART[VISTA];
  const soma = lista.reduce(function(a,d){ return a+d[1]; },0);
  $("#artTit").firstChild.nodeValue = ehTodos() ? "Artilheiros do ciclo" : "Artilheiros da temporada";
  $("#artHint").textContent = soma+" de "+D[VISTA].geral.gp+" gols do time";
  const strip = $("#art");
  strip.style.gridTemplateColumns = "repeat("+lista.length+",1fr)";
  strip.style.maxWidth = Math.min(1023, lista.length*158)+"px";
  strip.innerHTML = lista.map(function(d){
    const foto = FOTOS[d[3]] || null;
    const ft = foto
      ? '<span class="ft"><img src="'+foto+'" alt="'+esc(d[0])+'"></span>'
      : '<span class="ft mono"><b>'+esc(iniciais(d[0]))+'</b></span>';
    return '<div class="arte"><span class="g">'+d[1]+'</span>'+ft+
           '<span class="nm">'+esc(d[0])+'</span><span class="sb">'+esc(d[2])+'</span></div>';
  }).join("");
}

/* ---------------- ciclo ---------------- */
function ciclo(){
  const W=340,H=138,L=30,R=8,T=10,B=54, iw=W-L-R, ih=H-T-B;
  const yMax=70, Y=v=>T+ih-(v/yMax)*ih;
  let g="";
  [0,35,70].forEach(function(t){
    g += '<line class="gl" x1="'+L+'" y1="'+Y(t)+'" x2="'+(L+iw)+'" y2="'+Y(t)+'"/>'+
         '<text class="tick" x="'+(L-6)+'" y="'+(Y(t)+3.5)+'" text-anchor="end">'+t+'%</text>';
  });
  const bw=48, gap=(iw-3*bw)/4;
  ANOS.forEach(function(y,i){
    const d=D[y].geral, x=L+gap+i*(bw+gap);
    g += '<path d="'+barV(x,Y(d.ap),bw,T+ih-Y(d.ap),4)+'" fill="'+META[y].cor+'"/>'+
         '<text class="val" x="'+(x+bw/2)+'" y="'+(Y(d.ap)-5)+'" text-anchor="middle" fill="#fff" '+
         'style="font-size:11px">'+pc(d.ap)+'</text>'+
         '<text class="tickb" x="'+(x+bw/2)+'" y="'+(T+ih+14)+'" text-anchor="middle" '+
         'style="font-weight:600;fill:#fff">'+y+'</text>'+
         '<text class="tick" x="'+(x+bw/2)+'" y="'+(T+ih+26)+'" text-anchor="middle" style="font-size:8.5px">'+
         esc(META[y].ato.toUpperCase())+'</text>'+
         '<text x="'+(x+bw/2)+'" y="'+(T+ih+47)+'" text-anchor="middle" fill="'+
         (d.sg>0?"var(--good)":(d.sg<0?"var(--crit)":"var(--ink-2)"))+
         '" style="font-family:var(--disp);font-weight:700;font-size:15px">'+(d.sg>0?"+":"")+d.sg+'</text>';
  });
  g += '<line class="axis" x1="'+L+'" y1="'+(T+ih)+'" x2="'+(L+iw)+'" y2="'+(T+ih)+'"/>'+
       '<line class="gl" x1="'+L+'" y1="'+(T+ih+32)+'" x2="'+(L+iw)+'" y2="'+(T+ih+32)+'"/>';
  $("#cCiclo").innerHTML = SVG(W,H,g,"Aproveitamento e saldo de gols por temporada");
}

/* ---------------- dumbbell casa x fora ---------------- */
function dumbbell(){
  $("#legDum").innerHTML =
    '<span><i class="dot" style="background:var(--ink-2)"></i>Mandante</span>'+
    '<span><i class="ring"></i>Visitante</span>';
  const W=340,H=124,L=36,R=36,T=13,B=24, iw=W-L-R, ih=H-T-B;
  const X=v=>L+v/80*iw;
  let g="";
  [0,20,40,60,80].forEach(function(t){
    g += '<line class="gl" x1="'+X(t)+'" y1="'+(T-8)+'" x2="'+X(t)+'" y2="'+(T+ih)+'"/>'+
         '<text class="tick" x="'+X(t)+'" y="'+(T+ih+13)+'" text-anchor="middle">'+t+'%</text>';
  });
  ANOS.forEach(function(y,i){
    const d=D[y], yy=T+14+i*((ih-26)/2), c=META[y].cor;
    g += '<line x1="'+X(d.fora.ap)+'" y1="'+yy+'" x2="'+X(d.casa.ap)+'" y2="'+yy+'" stroke="'+c+
         '" stroke-width="2.5" opacity=".6"/>'+
         '<circle cx="'+X(d.fora.ap)+'" cy="'+yy+'" r="5" fill="#141920" stroke="'+c+'" stroke-width="2.4"/>'+
         '<circle cx="'+X(d.casa.ap)+'" cy="'+yy+'" r="5" fill="'+c+'" stroke="#141920" stroke-width="1.4"/>'+
         '<text class="tickb" x="'+(L-10)+'" y="'+(yy+4)+'" text-anchor="end" '+
         'style="font-weight:600;fill:#fff">'+y+'</text>'+
         '<text class="val" x="'+(X(d.casa.ap)+10)+'" y="'+(yy+4)+'" fill="#fff" style="font-size:9.5px">'+
         pc(d.casa.ap)+'</text>'+
         '<text class="tick" x="'+(X(d.fora.ap)-9)+'" y="'+(yy+4)+'" text-anchor="end">'+pc(d.fora.ap)+'</text>'+
         '<text class="tick" x="'+((X(d.casa.ap)+X(d.fora.ap))/2)+'" y="'+(yy-9)+'" text-anchor="middle" '+
         'style="font-size:8.5px">'+nb((d.casa.ap-d.fora.ap).toFixed(1))+' p.p.</text>';
  });
  g += '';
  $("#cDum").innerHTML = SVG(W,H,g,"Diferença de aproveitamento entre mandante e visitante por temporada");
}

/* ---------------- melhores e piores ---------------- */
function res(){
  $("#resTit").textContent = ehTodos() ? "Melhores e piores do ciclo" : "Melhores e piores";
  const box=$("#res"); box.innerHTML="";
  function bloco(titulo, cor, lista){
    const wrap = el("div");
    const h = el("h3"); h.innerHTML = '<em style="background:'+cor+'"></em>'+titulo;
    const s = el("div","g");
    lista.forEach(function(m){
      const nome = m.casa ? ("Santos x "+m.adv) : (m.adv+" x Santos");
      const placar = m.casa ? m.pl.split("-").join("x") : m.pl.split("-").reverse().join("x");
      const ctx = esc(m.comp.replace("Brasileirão ","").replace("Campeonato ",""))+
                  ' · '+(m.casa?"Vila":"Fora")+' · '+dm(m.data);
      const r = el("div","m");
      r.innerHTML = '<b>'+esc(nome)+'<i>'+ctx+'</i></b>'+
        '<span class="sc" style="color:'+cor+'">'+placar+'</span>';
      s.append(r);
    });
    wrap.append(h,s);
    return wrap;
  }
  box.append(bloco("Maiores vitórias","var(--good)", D[VISTA].melhores));
  box.append(bloco("Maiores derrotas","var(--crit)", D[VISTA].piores));
}

/* ---------------- Vila ---------------- */
function vila(){
  const c=D[VISTA].casa, g=D[VISTA].geral, p=PUB[VISTA];
  $("#vilaHint").textContent = ehTodos()
    ? "Jogos como mandante no ciclo 2023–2025" : "Jogos como mandante em "+VISTA;
  $("#vila").innerHTML =
    '<div class="vrow">'+
      '<div><b>'+c.j+'</b><span>jogos como mandante</span></div>'+
      '<div><b>'+pc(c.ap)+'</b><span>aproveitamento · '+c.pts+' pts</span></div>'+
    '</div>'+
    '<div class="vg">'+
      '<div><b style="color:var(--good)">'+c.v+'</b><span>Vitórias</span></div>'+
      '<div><b>'+c.e+'</b><span>Empates</span></div>'+
      '<div><b style="color:var(--crit)">'+c.d+'</b><span>Derrotas</span></div>'+
    '</div>'+
    '<div class="vg">'+
      '<div><b style="color:var(--casa)">'+c.gp+'</b><span>Gols pró</span></div>'+
      '<div><b style="color:var(--fora)">'+c.gc+'</b><span>Gols contra</span></div>'+
      '<div><b>'+(c.sg>0?"+":"")+c.sg+'</b><span>Saldo</span></div>'+
    '</div>'+
    '<p class="vnote">'+Math.round(c.pts/g.pts*100)+'% dos pontos saíram da Vila.'+
    (p?' Público médio: <b>'+p+'</b>.':'')+'</p>';
}

/* ---------------- resumo ---------------- */
function sum(){
  $("#sumTit").textContent = ehTodos() ? "Resumo do ciclo" : "Resumo da temporada";
  $("#sumHint").textContent = META[VISTA].linha;
  const box=$("#sum"); box.innerHTML="";
  SUM[VISTA].forEach(function(a){
    const li=el("li");
    li.innerHTML = '<em style="background:'+corDe(VISTA)+'"></em><span><b>'+esc(a[0])+'</b> — '+a[1]+'</span>';
    box.append(li);
  });
}

/* ---------------- modal do elenco ---------------- */
const POSICOES = [
  ["goleiro","Goleiros"],["zagueiro","Zagueiros"],
  ["lateral-esquerdo","Laterais Esquerdos"],["lateral-direito","Laterais Direitos"],
  ["meio-campista","Meio-campistas"],["volante","Volantes"],["atacante","Atacantes"]
];
let ABA = "todos";
function elencoGrid(){
  const lista = ABA==="todos" ? ELENCO : ELENCO.filter(function(j){ return j.pos===ABA; });
  const grid = $("#mGrid");
  const cols = Math.max(1, Math.min(11, lista.length));
  const largura = lista.length<=3 ? 250 : lista.length<=6 ? 208 : 168;
  grid.style.gridTemplateColumns = "repeat("+cols+",1fr)";
  grid.style.maxWidth = Math.min(1540, cols*largura)+"px";
  grid.innerHTML = lista.map(function(j){
    const ft = j.busto
      ? '<span class="ft" style="background-image:url('+j.busto+')" role="img" aria-label="'+esc(j.nome)+'"></span>'
      : '<span class="ft"><b>'+esc(iniciais(j.nome))+'</b></span>';
    return '<div class="jog">'+ft+'<span class="nm"><b>'+esc(j.nome)+'</b><span>'+
           esc(j.rotulo)+'</span></span></div>';
  }).join("");
  $("#mSub").textContent = lista.length+(lista.length===1?" jogador":" jogadores")+
    (ABA==="todos" ? " no elenco masculino" : " · "+(POSICOES.find(function(p){return p[0]===ABA;})||["",""])[1]);
}
function elencoTabs(){
  const conta = function(slug){ return ELENCO.filter(function(j){ return j.pos===slug; }).length; };
  const abas = [["todos","Todos ("+ELENCO.length+")"]].concat(
    POSICOES.filter(function(p){ return conta(p[0])>0; })
            .map(function(p){ return [p[0], p[1]+" ("+conta(p[0])+")"]; }));
  $("#mTabs").innerHTML = abas.map(function(a){
    return '<button type="button" role="tab" data-pos="'+a[0]+'" aria-selected="'+
           (a[0]===ABA)+'">'+esc(a[1])+'</button>';
  }).join("");
  $("#mTabs").querySelectorAll("button").forEach(function(b){
    b.addEventListener("click", function(){
      ABA = b.dataset.pos;
      $("#mTabs").querySelectorAll("button").forEach(function(x){
        x.setAttribute("aria-selected", String(x.dataset.pos===ABA)); });
      elencoGrid();
      $(".mbody").scrollTop = 0;
    });
  });
}
function abrirElenco(){
  if(!ELENCO.length) return;
  $("#modalElenco").hidden = false;
  $("#btnElenco").setAttribute("aria-expanded","true");
  elencoTabs(); elencoGrid();
  $("#btnFechar").focus();
}
function fecharElenco(){
  $("#modalElenco").hidden = true;
  $("#btnElenco").setAttribute("aria-expanded","false");
  $("#btnElenco").focus();
}
$("#btnElenco").addEventListener("click", abrirElenco);
$("#btnFechar").addEventListener("click", fecharElenco);
document.addEventListener("keydown", function(e){
  if(e.key==="Escape" && !$("#modalElenco").hidden) fecharElenco();
});
if(!ELENCO.length) $("#btnElenco").style.display = "none";

/* ---------------- render ---------------- */
function render(){
  document.documentElement.style.setProperty("--sc", corDe(VISTA));
  document.querySelectorAll(".seasons button[data-v]").forEach(function(b){
    b.setAttribute("aria-pressed", String(b.dataset.v === String(VISTA)));
  });
  document.querySelectorAll("[data-vista]").forEach(function(p){
    const so = p.dataset.vista;
    p.hidden = (so === "ano" && ehTodos()) || (so === "todos" && !ehTodos());
  });
  kpis(); comps(); curva(); vila(); carr(); art(); res(); sum();
  if(ehTodos()){ ciclo(); dumbbell(); } else { mando(); gols(); }
}
document.querySelectorAll(".seasons button[data-v]").forEach(function(b){
  b.addEventListener("click", function(){
    VISTA = b.dataset.v === "todos" ? "todos" : Number(b.dataset.v);
    render();
  });
});

/* escala o canvas para caber inteiro em uma tela */
function fit(){
  if(window.innerWidth<=900){ document.documentElement.style.setProperty("--k",1); return; }
  const k = Math.min(window.innerWidth/1600, window.innerHeight/900);
  document.documentElement.style.setProperty("--k", k);
}
window.addEventListener("resize", fit);
window.addEventListener("orientationchange", fit);
if(window.ResizeObserver) new ResizeObserver(fit).observe(document.documentElement);
fit();
render();
window.addEventListener("load", fit);
