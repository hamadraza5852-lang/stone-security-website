var URL1="https://ferbmxwqnawvhkhegjso.supabase.co";
var KEY="sb_publishable_IT4STBhn5HDDPcfKHbOilQ_dFHnsoQn";
var SERVER="https://stone-security-server.vercel.app/check";
var mode="signup",USER=null,TOKEN="",LAST=null;
var PLATFORMS=["WordPress","cPanel","Vercel","Netlify","GitHub Pages"," 【entity-Shopify¦canonical_name=Shopify】"," 【entity-Wix¦canonical_name=Wix】","Blogger","HestiaCP","aaPanel","Webmin","ISPConfig","CloudPanel","RunCloud","React","Next.js","Vue.js","Nuxt.js","Angular","Svelte","SvelteKit","Astro","Laravel","Django","Flask","Ruby on Rails","Express.js","NestJS","ASP.NET Core","Other"];
function $(id){return document.getElementById(id);}
function show(id){
 ["auth","home","profile","scan","reports"].forEach(function(x){$(x).classList.add("hide");});
 $(id).classList.remove("hide");
 document.body.style.background=id==="profile"?"#fff":"#0a1e3a";
 window.scrollTo(0,0);
}
function eye(id,b){var i=$(id);i.type=i.type==="password"?"text":"password";b.textContent=i.type==="password"?"👁️":"🙈";}
function bad(p){var l=[];if(p.length<8)l.push("8+ characters");if(!/[A-Z]/.test(p))l.push("CAPITAL letter");if(!/[a-z]/.test(p))l.push("small letter");if(!/[0-9]/.test(p))l.push("number");if(!/[^A-Za-z0-9]/.test(p))l.push("symbol @ # $ !");return l;}
function rules(){
 var p=$("pass").value;
 var r=[["8+ characters",p.length>=8],["CAPITAL letter A-Z",/[A-Z]/.test(p)],["small letter a-z",/[a-z]/.test(p)],["number 0-9",/[0-9]/.test(p)],["symbol @ # $ !",/[^A-Za-z0-9]/.test(p)]];
 $("rules").innerHTML=r.map(function(x){return '<span class="'+(x[1]?"ok":"")+'">'+(x[1]?"✅ ":"❌ ")+x[0]+"</span>";}).join("<br>");
}
function switchMode(){
 mode=mode==="signup"?"login":"signup";
 $("title").textContent=mode==="signup"?"✍️ Create Account":"🔑 Login";
 $("mainBtn").textContent=mode==="signup"?"✍️ CREATE ACCOUNT":"🔑 LOGIN";
 $("switchBtn").textContent=mode==="signup"?"🔑 I already have an account - LOGIN":"✍️ Create new account";
 $("confirmBox").className=mode==="signup"?"":"hide";
 $("msg").textContent="";rules();
}
async function main(){
 var email=$("email").value.trim(),p=$("pass").value;
 $("msg").textContent="⏳ Please wait...";
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){$("msg").textContent="⚠️ Enter a valid email.";return;}
 if(bad(p).length){$("msg").textContent="⚠️ Weak password. Add: "+bad(p).join(", ");return;}
 if(mode==="signup"&&p!==$("pass2").value){$("msg").textContent="⚠️ The two passwords do not match.";return;}
 try{
  var path=mode==="signup"?"/auth/v1/signup":"/auth/v1/token?grant_type=password";
  var r=await fetch(URL1+path,{method:"POST",headers:{"apikey":KEY,"Content-Type":"application/json"},body:JSON.stringify({email:email,password:p})});
  var j=await r.json();
  if(!r.ok){$("msg").textContent="⚠️ "+(j.msg||j.message||j.error_description||"Something went wrong");return;}
  if(mode==="signup"&&j.user&&j.user.identities&&j.user.identities.length===0){
   $("msg").textContent="⚠️ This email is already registered. Tap LOGIN below.";return;
  }
  if(j.access_token){
   localStorage.setItem("stone_session",JSON.stringify(j));
   localStorage.setItem("stone_has_account","1");
   USER=j.user;TOKEN=j.access_token;openHome();
  }else{
   $("msg").textContent="📧 Account created. Check your email, then LOGIN.";
   switchMode();
  }
 }catch(e){$("msg").textContent="⚠️ "+e.message;}
}
function openHome(){showPhoto();show("home");}
function showPhoto(){
 var s=localStorage.getItem("stone_photo_"+USER.id);
 ["avatar","bigAvatar"].forEach(function(id){
  $(id).innerHTML=s?'<img src="'+s+'">':USER.email.charAt(0).toUpperCase();
 });
}
function openProfile(){$("profileEmail").textContent=USER.email;showPhoto();show("profile");}
function savePhoto(inp){
 var f=inp.files[0];if(!f)return;
 var r=new FileReader();
 r.onload=function(){
  var img=new Image();
  img.onload=function(){
   var c=document.createElement("canvas");c.width=300;c.height=300;
   var side=Math.min(img.width,img.height);
   c.getContext("2d").drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,300,300);
   localStorage.setItem("stone_photo_"+USER.id,c.toDataURL("image/jpeg",.88));
   showPhoto();
  };
  img.src=r.result;
 };
 r.readAsDataURL(f);
}
function logout(){localStorage.removeItem("stone_session");location.reload();}
function dbHeaders(){return{"apikey":KEY,"Authorization":"Bearer "+(TOKEN||KEY),"Content-Type":"application/json","Prefer":"return=representation"};}
function kind(p){
 if(p==="WordPress")return"wp";
 if(["cPanel","HestiaCP","aaPanel","Webmin","ISPConfig","CloudPanel","RunCloud"].indexOf(p)>-1)return"panel";
 if(p==="Django"||p==="Flask")return"py";
 return"js";
}
function showConnect(){
 var p=$("connectPlatform").value;
 if(!p||!USER){$("connectBox").classList.add("hide");return;}
 var k=kind(p),uid=USER.id,code,file,steps;
 if(k==="wp"){
  file="stone-security.php";
  steps="1️⃣ Tap COPY CODE\n2️⃣ WordPress > Plugins > Add New > Upload\n3️⃣ Or paste in a plugin file\n✅ Done";
  code="<?php\n/**\n * Plugin Name: STONE SECURITY Login Protection\n * Version: 1.0\n */\nif(!defined('ABSPATH'))exit;\nfunction stone_alert($e,$d){wp_remote_post('"+URL1+"/rest/v1/alerts',array('headers'=>array('apikey'=>'"+KEY+"','Authorization'=>'Bearer "+KEY+"','Content-Type'=>'application/json'),'body'=>wp_json_encode(array('user_id'=>'"+uid+"','website'=>get_site_url(),'event'=>$e,'detail'=>$d)),'timeout'=>5));}\nadd_action('wp_login_failed',function($u){stone_alert('Wrong password tried','Username: '.$u);});\nadd_action('wp_login',function($u,$user){if(in_array('administrator',(array)$user->roles))stone_alert('Admin login','Admin: '.$u);},10,2);\n";
 }else if(k==="panel"){
  file="stone-security.php";
  steps="1️⃣ Tap COPY CODE\n2️⃣ "+p+" > File Manager > public_html\n3️⃣ New file stone-security.php, paste, save\n4️⃣ Open yourwebsite.com/stone-security.php\n✅ Done";
  code="<?php\n$data=json_encode(array('user_id'=>'"+uid+"','website'=>$_SERVER['HTTP_HOST'],'event'=>'Website connected','detail'=>'Connected'));\n$ch=curl_init('"+URL1+"/rest/v1/alerts');\ncurl_setopt_array($ch,array(CURLOPT_POST=>true,CURLOPT_POSTFIELDS=>$data,CURLOPT_RETURNTRANSFER=>true,CURLOPT_HTTPHEADER=>array('apikey: "+KEY+"','Authorization: Bearer "+KEY+"','Content-Type: application/json')));\ncurl_exec($ch);echo 'STONE SECURITY connected.';\n";
 }else if(k==="py"){
  file="stone_security.py";
  steps="1️⃣ Tap COPY CODE\n2️⃣ New file stone_security.py, paste\n3️⃣ Call stone_alert on wrong password\n✅ Done";
  code="import urllib.request,json\ndef stone_alert(website,event,detail):\n data=json.dumps({'user_id':'"+uid+"','website':website,'event':event,'detail':detail}).encode()\n req=urllib.request.Request('"+URL1+"/rest/v1/alerts',data=data,headers={'apikey':'"+KEY+"','Authorization':'Bearer "+KEY+"','Content-Type':'application/json'})\n urllib.request.urlopen(req,timeout=5)\n";
 }else{
  file="stone-security.js";
  steps="1️⃣ Tap COPY CODE\n2️⃣ New file public/stone-security.js, paste\n3️⃣ Add script tag for /stone-security.js in main page\n4️⃣ Deploy\n✅ Done";
  code="(function(){function a(e,d){fetch('"+URL1+"/rest/v1/alerts',{method:'POST',headers:{'apikey':'"+KEY+"','Authorization':'Bearer "+KEY+"','Content-Type':'application/json'},body:JSON.stringify({user_id:'"+uid+"',website:location.origin,event:e,detail:d})}).catch(function(){});}window.stoneSecurityAlert=a;document.addEventListener('submit',function(ev){if(ev.target.querySelector('input[type=password]'))setTimeout(function(){if(/wrong|invalid|incorrect|failed/i.test(document.body.innerText))a('Wrong password tried',location.href);},1500);},true);})();\n";
 }
 $("connectFile").textContent="📄 File name: "+file;
 $("connectCode").value=code;
 $("connectSteps").textContent=steps;
 $("connectBox").classList.remove("hide");
}
async function copyCode(){
 var b=$("connectCode");b.select();
 try{await navigator.clipboard.writeText(b.value);}
 catch(e){document.execCommand("copy");}
 $("connectMsg").textContent="✅ COPIED! Now paste where steps say.";
 alert("✅ Code copied!");
}
async function openReports(){
 show("reports");$("reportsMsg").textContent="⏳ Loading...";
 try{
  var r=await fetch(URL1+"/rest/v1/reports?select=*&order=created_at.desc&limit=50",{headers:dbHeaders()});
  var j=await r.json();
  if(!r.ok)throw new Error(j.message||"Could not load");
  $("reportsMsg").textContent="";
  $("reportsList").innerHTML=j.length?j.map(function(x){
   return '<div class="box"><b>🌐 '+x.website+"</b><br>🏆 Grade: "+x.grade+
    " | 📊 Score: "+x.score+"/100<br>✅ Secure: "+x.secure_count+
    " | ⚠️ Risk: "+x.risk_count+"<br>📅 "+new Date(x.created_at).toLocaleString()+"</div>";
  }).join(""):'<p class="sub">No saved reports yet.</p>';
 }catch(e){$("reportsMsg").textContent="⚠️ "+e.message;}
}
function fixFor(name){
 var n=name.toLowerCase();
 if(n.indexOf("hsts")>-1)return"Add header: Strict-Transport-Security: max-age=31536000";
 if(n.indexOf("x-frame")>-1||n.indexOf("clickjacking")>-1)return"Add header: X-Frame-Options: SAMEORIGIN";
 if(n.indexOf("x-content")>-1)return"Add header: X-Content-Type-Options: nosniff";
 if(n.indexOf("referrer")>-1)return"Add header: Referrer-Policy: strict-origin-when-cross-origin";
 if(n.indexOf("permissions")>-1)return"Add header: Permissions-Policy: camera=(), microphone=(), geolocation=()";
 if(n.indexOf("content security")>-1||n.indexOf("xss")>-1)return"Add header: Content-Security-Policy: default-src 'self'";
 if(n.indexOf("spf")>-1)return"Open DNS, add TXT name @, value: v=spf1 include:_spf.google.com ~all";
 if(n.indexOf("dkim")>-1)return"Turn on DKIM in email company, add TXT record in DNS.";
 if(n.indexOf("dmarc")>-1||n.indexOf("spoofing")>-1)return"Open DNS, add TXT name _dmarc, value: v=DMARC1; p=quarantine";
 if(n.indexOf("dnssec")>-1)return"Turn on DNSSEC where domain was bought, or in Cloudflare.";
 if(n.indexOf("ssl")>-1||n.indexOf("tls")>-1)return"Install or renew Let's Encrypt certificate.";
 if(n.indexOf("mixed")>-1)return"Change http:// to https:// in code.";
 if(n.indexOf("cookie")>-1)return"Add Secure, HttpOnly, SameSite=Lax on cookie.";
 if(/\.env|git|backup|config|database|log file|ds store|source map/.test(n))return"Delete this file now. Change every password/key inside it.";
 if(n.indexOf("listing")>-1)return"Turn off directory listing.";
 if(n.indexOf("wordpress")>-1)return"Update WordPress and plugins, delete unused plugins.";
 if(n.indexOf("cors")>-1)return"Write only your domain in CORS instead of *.";
 if(n.indexOf("api key")>-1||n.indexOf("private key")>-1)return"Delete key now, make new key, keep on server.";
 if(n.indexOf("robots")>-1)return"Make robots.txt without secret folder names.";
 if(n.indexOf("sitemap")>-1)return"Make sitemap.xml.";
 if(n.indexOf("privacy")>-1)return"Make Privacy Policy page.";
 if(n.indexOf("terms")>-1)return"Make Terms page.";
 if(n.indexOf("contact")>-1)return"Make Contact page.";
 if(n.indexOf("jquery")>-1)return"Update jQuery.";
 if(n.indexOf("https")>-1)return"Install SSL, send http to https.";
 return"Send this line to developer, fix it, run check again.";
}
function fmtDate(s){
 if(!s)return"";
 var d=new Date(s),m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 return d.getDate()+" "+m[d.getMonth()]+" "+d.getFullYear();
}
async function dns(name,type){
 try{
  var r=await fetch("https://dns.google/resolve?name="+encodeURIComponent(name)+"&type="+type);
  var j=await r.json();
  return(j.Answer||[]).map(function(a){return String(a.data||"").replace(/"/g,"");});
 }catch(e){return[];}
}
async function extras(domain){
 var html="",start=Date.now();
 try{
  await fetch(LAST.url,{mode:"no-cors",cache:"no-store"});
  var ms=Date.now()-start;
  html+='<div class="box"><b>⏱️ UPTIME</b><br>'+(ms>3000?"🟠 UP but SLOW: ":"🟢 Website is UP: ")+ms+" ms</div>";
 }catch(e){html+='<div class="box"><b>⏱️ UPTIME</b><br>🔴 Website may be DOWN</div>';}
 var res=await Promise.all([dns(domain,"TXT"),dns("_dmarc."+domain,"TXT"),dns(domain,"MX")]);
 var spf=res[0].some(function(t){return t.toLowerCase().indexOf("v=spf1")===0;});
 var dmarc=res[1].some(function(t){return t.toLowerCase().indexOf("v=dmarc1")===0;});
 html+='<div class="box"><b>📧 EMAIL SECURITY</b><br>'+
  (spf?"✅ SPF ON":"⚠️ SPF MISSING")+"<br>"+
  (dmarc?"✅ DMARC ON":"⚠️ DMARC MISSING")+"<br>"+
  (res[2].length?"✅ MX found":"⚠️ No MX")+"</div>";
 $("extra").innerHTML=html;
 try{
  var r=await fetch("https://crt.sh/?q="+encodeURIComponent("%."+domain)+"&output=json");
  var j=await r.json(),seen={};
  j.forEach(function(c){
   String(c.name_value||"").split("\n").forEach(function(s){
    s=s.trim().toLowerCase().replace(/^\*\./,"");
    if(s&&s!==domain&&s.endsWith("."+domain))seen[s]=1;
   });
  });
  var list=Object.keys(seen).sort();
  $("extra").innerHTML+='<div class="box"><b>🔎 SUBDOMAINS: '+list.length+"</b><br>"+
   list.slice(0,30).map(function(s){return"🌐 "+s;}).join("<br>")+"</div>";
 }catch(e){}
 try{
  var h=await fetch(URL1+"/rest/v1/reports?select=score,grade,created_at&website=eq."+
   encodeURIComponent(LAST.url)+"&order=created_at.desc&limit=6",{headers:dbHeaders()});
  var hj=await h.json();
  if(hj.length>1)$("extra").innerHTML+='<div class="box"><b>📊 SCORE HISTORY</b><br>'+
   hj.map(function(x){return fmtDate(x.created_at)+" — "+x.score+"/100 ("+x.grade+")";}).join("<br>")+"</div>";
 }catch(e){}
}
async function scanSite(){
 var t=$("url").value.trim();
 if(!t){alert("🌐 Enter your website.");return;}
 if(!/^https?:\/\//i.test(t))t="https://"+t;
 var u;try{u=new URL(t);}catch(e){alert("⚠️ Invalid website address.");return;}
 var platform=$("platform").value;
 if(!platform){alert("🧩 Select Platform");return;}
 var host=u.hostname.toLowerCase(),det="";
 if(host.endsWith(".netlify.app"))det="Netlify";
 else if(host.endsWith(".vercel.app"))det="Vercel";
 else if(host.endsWith(".github.io"))det="GitHub Pages";
 else if(host.endsWith(".myshopify.com"))det=" Shopify";
 else if(host.endsWith(".wixsite.com"))det=" Wix";
 else if(host.endsWith(".blogspot.com"))det="Blogger";
 if(det&&det!==platform){alert("⚠️ Your selected platform doesn't match.\nThis website is on "+det+", you selected "+platform+".");return;}
 if(!$("consent").checked){alert("✋ Confirm you own this website or have permission.");return;}
 $("scanBtn").disabled=true;$("scanBtn").textContent="⏳ SCANNING...";
 $("scanMsg").textContent="🔍 Running 100 checks...";
 try{
  var domain=host.replace(/^www\./,"").split(".").slice(-2).join(".");
  var both=await Promise.all([
   fetch(SERVER+"?url="+encodeURIComponent(u.href)+"&consent=1").then(function(r){return r.json();}),
   fetch("https://rdap.org/domain/"+domain).then(function(r){return r.json();}).catch(function(){return null;})
  ]);
  var j=both[0];
  if(!j.checks||!j.checks.length)throw new Error("Scan could not finish.");
  var checks=j.checks.map(function(c,i){
   return[(i+1)+". "+String(c.name||"Check").replace(/^\s*\d+\s*[.)-]?\s*/,""),
          String(c.status||"").toUpperCase()==="SECURE"?"SECURE":"RISK"];
  });
  var secure=checks.filter(function(c){return c[1]==="SECURE";}).length;
  var risk=checks.length-secure;
  var grade=secure>=90?"A":secure>=80?"B":secure>=70?"C":secure>=50?"D":"F";
  var ev={};
  if(both[1])(both[1].events||[]).forEach(function(e){ev[e.eventAction]=e.eventDate;});
  var who="🌐 Domain: "+domain+"\n📅 Created: "+fmtDate(ev.registration)+
   "\n⏳ Expires: "+fmtDate(ev.expiration);
  LAST={url:u.href,platform:platform,checks:checks,secure:secure,risk:risk,grade:grade,who:who};
  $("meta").textContent="🌐 Website: "+u.href+"\n🧩 Platform: "+platform+
   "\n🏆 Grade: "+grade+" | 📊 Score: "+secure+"/"+checks.length+
   " | ✅ Secure: "+secure+" ⚠️ Risk: "+risk;
  $("list").innerHTML=checks.map(function(c){
   return '<div class="row"><span>'+(c[1]==="SECURE"?"✅ ":"⚠️ ")+c[0]+
    '</span><span class="tag '+c[1]+'">'+c[1]+"</span></div>"+
    (c[1]==="RISK"?'<div class="fix"><b>🔧 FIX - HOW TO FIX THIS:</b>\n'+fixFor(c[0])+"</div>":"");
  }).join("");
  $("who").textContent=who;
  $("report").classList.remove("hide");
  $("pdfBtns").style.display="block";
  $("scanMsg").textContent="";
  if(risk>0)fetch(URL1+"/rest/v1/alerts",{method:"POST",headers:dbHeaders(),
   body:JSON.stringify({user_id:USER.id,website:u.href,event:"Danger found in scan",
    detail:"Score "+secure+"/100, Risk "+risk})});
  var s=await fetch(URL1+"/rest/v1/reports",{method:"POST",headers:dbHeaders(),
   body:JSON.stringify({user_id:USER.id,website:u.href,grade:grade,score:secure,
    secure_count:secure,risk_count:risk,checks:checks})});
  $("saveMsg").textContent=s.ok?"✅ Report saved in MY REPORTS.":"⚠️ Report not saved";
  extras(domain);
 }catch(e){$("scanMsg").textContent="⚠️ "+e.message;}
 $("scanBtn").disabled=false;$("scanBtn").textContent="🔍 SCAN NOW - 100 CHECKS";
}
function makePDF(){
 var doc=new window.jspdf.jsPDF(),page=1,y;
 function head(){
  doc.setFillColor(10,30,58);doc.rect(0,0,210,30,"F");
  doc.setTextColor(255,255,255);doc.setFontSize(20);doc.text("STONE SECURITY",12,14);
  doc.setFontSize(10);doc.setTextColor(250,204,21);doc.text("SECURE | DETECT | PROTECT",12,21);
  doc.setTextColor(255,255,255);doc.text("Website Security Report",145,14);
  doc.setFillColor(10,30,58);doc.rect(0,282,210,15,"F");
  doc.setFontSize(9);doc.text("STONE SECURITY",12,291);doc.text("Page "+page,188,291);
 }
 head();
 doc.setTextColor(10,30,58);doc.setFontSize(15);doc.text("Is Your Website Really Secure?",12,44);
 doc.setFontSize(11);
 doc.text("Website: "+LAST.url.slice(0,62),12,52);
 doc.text("Platform: "+LAST.platform,12,59);
 doc.text("Score: "+LAST.secure+"/"+LAST.checks.length+" Grade: "+LAST.grade+" Secure: "+LAST.secure+" Risk: "+LAST.risk,12,66);
 y=80;doc.setFontSize(14);doc.text("100 Security Checks",12,y);y+=10;
 LAST.checks.forEach(function(c){
  if(y>272){doc.addPage();page++;head();y=48;}
  doc.setFontSize(9.5);doc.setTextColor(15,23,42);doc.text(c[0].slice(0,58),12,y);
  doc.setFillColor(c[1]==="SECURE"?34:239,c[1]==="SECURE"?197:68,c[1]==="SECURE"?94:68);
  doc.roundedRect(172,y-4.5,26,6.5,1,1,"F");
  doc.setFontSize(8);doc.setTextColor(255,255,255);doc.text(c[1],185,y,{align:"center"});
  y+=7.5;
  if(c[1]==="RISK"){
   var lines=doc.splitTextToSize("FIX: "+fixFor(c[0]),182);
   if(y+lines.length*4.5>272){doc.addPage();page++;head();y=48;}
   doc.setFontSize(8.5);doc.setTextColor(146,64,14);doc.text(lines,14,y);
   y+=lines.length*4.5+2;
  }
 });
 if(y>240){doc.addPage();page++;head();y=50;}
 y+=8;doc.setTextColor(10,30,58);doc.setFontSize(14);
 doc.text("Domain Information (WHOIS)",12,y);y+=8;
 doc.setFontSize(9.5);
 doc.text(doc.splitTextToSize(LAST.who.replace(/[^\x00-\x7F]/g,""),186),12,y);
 return doc.output("blob");
}
async function sharePDF(){
 if(!LAST){alert("🔍 Run a check first.");return;}
 var file=new File([makePDF()],"STONE-SECURITY-Report.pdf",{type:"application/pdf"});
 if(navigator.canShare&&navigator.canShare({files:[file]})){
  try{await navigator.share({files:[file],title:"STONE SECURITY Report"});return;}
  catch(e){if(e.name==="AbortError")return;}
 }
 savePDF();
}
function savePDF(){
 if(!LAST){alert("🔍 Run a check first.");return;}
 var a=document.createElement("a");
 a.href=URL.createObjectURL(makePDF());
 a.download="STONE-SECURITY-Report.pdf";
 document.body.appendChild(a);a.click();a.remove();
}
["platform","connectPlatform"].forEach(function(id){
 $(id).innerHTML='<option value="">Select Platform</option>'+
  PLATFORMS.map(function(p){return '<option value="'+p+'">'+p+"</option>";}).join("");
});
rules();
try{
 var s=JSON.parse(localStorage.getItem("stone_session")||"null");
 if(s&&s.user){USER=s.user;TOKEN=s.access_token;openHome();}
 else if(localStorage.getItem("stone_has_account")==="1"){show("auth");switchMode();}
 else show("auth");
}catch(e){show("auth");}
