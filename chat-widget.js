
(function(){
if(window.__kaamsetuChatWidgetLoaded)return;
window.__kaamsetuChatWidgetLoaded=true;

const URL="https://zkreuqtmxsuzvwquppkc.supabase.co";
const KEY="sb_publishable_LkpaVpHFimoyNAWCKMGpXg_emnMtJ6q";

function start(){
 if(!window.supabase)return;
 const db=window.supabase.createClient(URL,KEY);

 const style=document.createElement("style");
 style.textContent=`
 #ksChatButton{
 position:fixed;right:22px;bottom:22px;z-index:99999;
 background:#102c59;color:white;border:0;border-radius:50px;
 padding:13px 19px;font-weight:bold;font-size:15px;
 box-shadow:0 5px 20px #102c5940;cursor:pointer
 }
 #ksChatBadge{
 display:inline-flex;align-items:center;justify-content:center;
 background:#ef4444;color:white;border-radius:20px;
 min-width:21px;height:21px;padding:0 5px;margin-left:7px;
 font-size:11px
 }`;
 document.head.appendChild(style);

 const btn=document.createElement("button");
 btn.id="ksChatButton";
 btn.innerHTML='💬 Chats <span id="ksChatBadge" style="display:none">0</span>';
 btn.onclick=()=>location.href="./chat-inbox.html";
 document.body.appendChild(btn);

 async function updateCount(){
  const {data,error}=await db.rpc("get_my_unread_chat_count");
  if(error)return;
  const badge=document.getElementById("ksChatBadge");
  const count=Number(data||0);
  badge.textContent=count>99?"99+":count;
  badge.style.display=count>0?"inline-flex":"none";
 }

 async function checkSession(){
  const {data}=await db.auth.getSession();
  if(!data.session){
   btn.style.display="none";
   return;
  }
  btn.style.display="block";
  updateCount();
 }

 checkSession();

 db.auth.onAuthStateChange((_event,session)=>{
  btn.style.display=session?"block":"none";
  if(session)updateCount();
 });

 db.channel("ks-chat-counter")
 .on("postgres_changes",{event:"*",schema:"public",table:"booking_messages"},updateCount)
 .subscribe();

 setInterval(updateCount,15000);
}

if(document.readyState==="loading"){
 document.addEventListener("DOMContentLoaded",start);
}else{
 start();
}
})();
