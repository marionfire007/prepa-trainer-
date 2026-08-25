const D={
maths:[
["derivees","ƒ′","Dérivées","Automatiser les dérivées",[["Dériver f(x)=x^5−3x²+4.","5x^4−6x","Règle de puissance.","Terminale"],["Dériver e^(3x+1).","3e^(3x+1)","Dérivée d'une composée.","PCSI"]]],
["primitives","∫","Primitives","Primitives usuelles",[["Primitive de 1/x ?","ln|x|","Sur R* : ln|x|.","Terminale"],["Primitive de cos(3x) ?","(1/3)sin(3x)","Composée.","PCSI"]]],
["dl","≈","Développements limités","DL essentiels",[["DL3 de e^x en 0 ?","1+x+x²/2+x³/6+o(x³)","Taylor.","PCSI"],["DL4 de cos x ?","1−x²/2+x⁴/24+o(x⁴)","Termes pairs.","PCSI"]]],
["trigo","sin","Trigonométrie","Formules et valeurs",[["cos(π/3) ?","1/2","Valeur remarquable.","Terminale"],["sin(−x) ?","−sin(x)","Sinus impair.","Terminale"],["cos(2x) avec sin x ?","1−2sin²(x)","Duplication.","PCSI"]]],
["complexes","ℂ","Complexes & racines n-ièmes","Bases → racines",[["Si z=3−4i, |z| ?","5","√(3²+4²).","Terminale"],["Racines cubiques de 1 ?","1 ; e^(2iπ/3) ; e^(4iπ/3)","Racines de l'unité.","PC"]]],
["denombrement","∑","Dénombrement","Combinatoire",[["5! ?","120","Permutations.","Terminale"],["Choisir 3 parmi 8 ?","56","C(8,3).","PCSI"]]],
["probabilites","P","Probabilités","Probabilités",[["P(A)=0,7 : P(Ā) ?","0,3","Complémentaire.","Terminale"],["P(A)=0,4 et P(B|A)=0,5 : P(A∩B) ?","0,2","Produit.","PCSI"]]],
["equadiff","y′","Équations différentielles","1er et 2nd ordre",[["Résoudre y'+3y=6.","y=2+Ce^(−3x)","Homogène + particulière.","PCSI"],["y''+4y=0 ?","y=A cos(2x)+B sin(2x)","Racines ±2i.","PC"]]]
],
chem:[
["nomenclature","🧪","Nomenclature","Fonctions et noms",[["R−OH correspond à quelle fonction ?","alcool","Fonction alcool.","PCSI"],["R−CHO ?","aldéhyde","Carbonyle terminal.","PCSI"],["R−COOH ?","acide carboxylique","Carboxyle.","PCSI"]]],
["cristallographie","◇","Cristallographie","Maille, compacité, densité",[["Nombre d'entités par maille ?","Z","Paramètre Z.","PCSI"],["Volume occupé / volume de maille ?","compacité","Définition.","PCSI"],["Masse par unité de volume ?","masse volumique","ρ=m/V.","PCSI"]]]
],
english:[
["irregular","↯","Irregular verbs","Récitation",[["Infinitive : went / gone ?","go","go—went—gone.","CPGE"],["Formes de « prendre » ?","take — took — taken","Trois formes.","CPGE"]]],
["prepositions","in","Prepositions","Structures",[["succeed ___ doing","in","succeed in + V-ing.","CPGE"],["insist ___ doing","on","insist on + V-ing.","CPGE"],["prevent someone ___ doing","from","prevent someone from + V-ing.","CPGE"]]],
["tenses","T","Conjugaison","Temps et usages",[["She has been working here for three years. Quel temps ?","present perfect continuous","Lien passé-présent.","CPGE"],["I ___ (see) him yesterday.","saw","Passé terminé : preterite.","CPGE"]]],
["fatal","☠","Fatal mistakes","Erreurs",[["Corriger : an information","some information","Information est indénombrable.","CPGE"],["Corriger : He can going.","He can go","Modal + base verbale.","CPGE"],["Corriger : the most of people","most people","Most people / most of the people.","CPGE"]]],
["comparatives","↕","Comparatifs & superlatifs","Comparaison",[["the same ___","as","the same … as.","CPGE"],["more … ___","than","Comparatif + than.","CPGE"],["Superlatif de good ?","the best","good—better—the best.","CPGE"]]],
["structures","→","Structures","Verb patterns",[["avoid ___ (do)","doing","avoid + V-ing.","CPGE"],["manage ___ (do)","to do","manage + to + base.","CPGE"],["allow someone ___ (do)","to do","allow someone to do.","CPGE"]]]
]};
let S=JSON.parse(localStorage.getItem("PT3fixed")||'{"answered":0,"correct":0,"themes":[]}'), sess=null;
const $=id=>document.getElementById(id);
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
function save(){localStorage.setItem("PT3fixed",JSON.stringify(S))}
function show(id){document.querySelectorAll(".screen").forEach(x=>x.classList.remove("active"));$(id).classList.add("active");window.scrollTo(0,0)}
function renderHome(){
 for(const s of ["maths","chem","english"]){
  $(s).innerHTML=D[s].map(x=>`<button class="tile" data-action="test" data-subject="${s}" data-key="${x[0]}"><b>${x[1]} ${x[2]}</b><small>${x[3]}</small></button>`).join("");
 }
 $("themeSummary").textContent=S.themes.length?`${S.themes.length} thème(s) · ${S.themes.reduce((n,t)=>n+t.items.length,0)} passage(s)/citation(s).`:"Aucun thème pour le moment.";
}
function start(s,k){
 let a;
 if(k==="MIX")a=D[s].flatMap(x=>x[4].map(q=>({q,cat:x[2]}))).sort(()=>Math.random()-.5).slice(0,10);
 else {const x=D[s].find(x=>x[0]===k);a=x[4].map(q=>({q,cat:x[2]})).sort(()=>Math.random()-.5)}
 sess={a,i:0,score:0,ans:[],title:k==="MIX"?`Révision mixte ${s}`:D[s].find(x=>x[0]===k)[2]};
 $("quizTitle").textContent=sess.title;show("quiz");draw();
}
function draw(){
 const q=sess.a[sess.i].q;$("counter").textContent=`${sess.i+1}/${sess.a.length}`;$("level").textContent=q[3];$("question").textContent=q[0];
 $("answer").value="";$("feedback").innerHTML="";$("check").classList.remove("hidden");$("hint").classList.remove("hidden");$("next").classList.add("hidden");
}
function check(){
 const q=sess.a[sess.i].q,g=$("answer").value.trim(),norm=x=>x.toLowerCase().replace(/\s+/g,"");
 const ok=norm(g)===norm(q[1]);sess.score+=ok?1:0;sess.ans.push({q,g,ok});S.answered++;if(ok)S.correct++;save();
 $("feedback").innerHTML=`<div class="feedback ${ok?"correct":"incorrect"}"><b>${ok?"✓ Correct !":"✗ À revoir"}</b><br>Réponse : ${esc(q[1])}<br><small>${esc(q[2])}</small></div>`;
 $("check").classList.add("hidden");$("hint").classList.add("hidden");$("next").classList.remove("hidden");
}
function finish(){
 $("score").textContent=`${sess.score}/${sess.a.length}`;
 $("resultTitle").textContent=sess.score/sess.a.length>=.8?"Excellent !":sess.score/sess.a.length>=.6?"Solide !":"À retravailler";
 $("resultSub").textContent=`${Math.round(sess.score/sess.a.length*100)} %`;
 $("details").innerHTML=sess.ans.map((a,i)=>`<div class="resultItem"><b>${i+1}. ${esc(a.q[0])}</b><p>Ta réponse : ${esc(a.g||"—")} ${a.ok?"✓":"✗"}</p><p>Réponse : ${esc(a.q[1])}</p><small>${esc(a.q[2])}</small></div>`).join("");
 show("result");
}
function renderThemes(){
 $("themes").innerHTML=S.themes.map((t,i)=>`<div class="theme" style="border-left-color:${t.color}">
<h3>${esc(t.name)}</h3><button class="secondary" data-action="addItem" data-index="${i}">+ Passage / citation</button>
${t.items.map((q,j)=>`<div class="quote"><small>${esc(q.book)}</small><blockquote>« ${esc(q.text)} »</blockquote><b>Analyse / paragraphe</b><p>${esc(q.analysis)}</p>${q.cross?`<b>Croisement</b><p>${esc(q.cross)}</p>`:""}<button class="ghost" data-action="delItem" data-index="${i}" data-item="${j}">Supprimer</button></div>`).join("")}</div>`).join("");
}
function addItem(i){
 const text=prompt("Citation / passage :");if(text===null)return;
 const book=prompt("Œuvre / livre :")||"",analysis=prompt("Analyse / paragraphe :")||"",cross=prompt("Croisement avec une autre œuvre (optionnel) :")||"";
 S.themes[i].items.push({text,book,analysis,cross});save();renderThemes();renderHome();
}
function delItem(i,j){S.themes[i].items.splice(j,1);save();renderThemes();renderHome()}

document.addEventListener("click",e=>{
 const b=e.target.closest("[data-action]");if(!b)return;
 const a=b.dataset.action;
 if(a==="home")show("home");
 else if(a==="test")start(b.dataset.subject,b.dataset.key);
 else if(a==="mix")start(b.dataset.subject,"MIX");
 else if(a==="french"){renderThemes();show("french")}
 else if(a==="addItem")addItem(Number(b.dataset.index));
 else if(a==="delItem")delItem(Number(b.dataset.index),Number(b.dataset.item));
});
$("check").addEventListener("click",check);
$("next").addEventListener("click",()=>sess.i<sess.a.length-1?(sess.i++,draw()):finish());
$("hint").addEventListener("click",()=>{$("feedback").innerHTML='<div class="feedback">💡 Identifie d’abord la règle ou la structure en jeu.</div>'});
$("addTheme").addEventListener("click",()=>{
 const n=$("themeName").value.trim();if(!n){$("themeName").focus();return}
 S.themes.push({name:n,color:$("themeColor").value,items:[]});$("themeName").value="";save();renderThemes();renderHome();
});
$("reset").addEventListener("click",()=>{if(confirm("Tout effacer ?")){localStorage.removeItem("PT3fixed");location.reload()}});
renderHome();
