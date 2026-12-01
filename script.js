const $=id=>document.getElementById(id);
const menuBtn=$("menuBtn"),mobileMenu=$("mobileMenu"),modal=$("settingsModal");
menuBtn.addEventListener("click",()=>mobileMenu.classList.toggle("open"));
mobileMenu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>mobileMenu.classList.remove("open")));
function openSettings(){modal.classList.add("open");modal.setAttribute("aria-hidden","false")}
function closeSettings(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}
$("settingsBtn").addEventListener("click",openSettings);$("settingsMobile").addEventListener("click",openSettings);$("closeSettings").addEventListener("click",closeSettings);
modal.addEventListener("click",e=>{if(e.target===modal)closeSettings()});
const audio=$("audio"),playBtn=$("playBtn");
playBtn.addEventListener("click",async()=>{if(audio.paused){try{await audio.play();playBtn.textContent="Ⅱ"}catch(e){alert("Hãy chọn file nhạc trong mục Tùy chỉnh trước nhé!")}}else{audio.pause();playBtn.textContent="▶"}});
audio.addEventListener("ended",()=>playBtn.textContent="▶");
const storageKey="ihax-bio-settings-v2";
const fields={discordUrl:"https://discord.com/",tiktokUrl:"https://www.tiktok.com/",robloxUrl:"https://www.roblox.com/",telegramUrl:"https://t.me/"};
function safeUrl(value,fallback){try{const u=new URL(value);return ["http:","https:"].includes(u.protocol)?u.href:fallback}catch{return fallback}}
function setSocialLinks(){const links=$("contact").querySelectorAll("a");links[0].href=safeUrl($( "discordUrl").value,fields.discordUrl);links[1].href=safeUrl($("tiktokUrl").value,fields.tiktokUrl);links[2].href=safeUrl($("robloxUrl").value,fields.robloxUrl);links[3].href=safeUrl($("telegramUrl").value,fields.telegramUrl)}
function loadSettings(){try{const s=JSON.parse(localStorage.getItem(storageKey)||"{}");if(s.font){$("fontSelect").value=s.font;document.body.style.fontFamily=`"${s.font}",sans-serif`}for(const id of Object.keys(fields))$(id).value=s[id]||"";if(s.songTitle){$("songTitle").value=s.songTitle;$("trackName").textContent=s.songTitle}if(s.images){if(s.images.background)document.body.style.backgroundImage=`linear-gradient(#08070bce,#08070bce),url("${s.images.background}")`;if(s.images.cover)$("coverLayer").style.backgroundImage=`linear-gradient(180deg,rgba(9,7,13,.35),rgba(9,7,13,.75)),url("${s.images.cover}")`;if(s.images.avatar){$("avatarImage").src=s.images.avatar;$("avatarImage").style.display="block";$("avatarFallback").style.display="none"}if(s.images.musicCover){$("musicCover").src=s.images.musicCover;$("musicCover").style.display="block"}}}catch(e){console.warn("Could not load saved preferences",e)}setSocialLinks()}
$("fontSelect").addEventListener("change",()=>document.body.style.fontFamily=`"${$("fontSelect").value}",sans-serif`);
const pending={images:{}};
function previewImage(inputId,key){$(inputId).addEventListener("change",e=>{const file=e.target.files[0];if(!file)return;if(!file.type.startsWith("image/"))return alert("Vui lòng chọn một file ảnh.");const reader=new FileReader();reader.onload=()=>{pending.images[key]=reader.result;if(key==="background")document.body.style.backgroundImage=`linear-gradient(#08070bce,#08070bce),url("${reader.result}")`;if(key==="cover")$("coverLayer").style.backgroundImage=`linear-gradient(180deg,rgba(9,7,13,.35),rgba(9,7,13,.75)),url("${reader.result}")`;if(key==="avatar"){$("avatarImage").src=reader.result;$("avatarImage").style.display="block";$("avatarFallback").style.display="none"}if(key==="musicCover"){$("musicCover").src=reader.result;$("musicCover").style.display="block"}};reader.readAsDataURL(file)})}
previewImage("backgroundUpload","background");previewImage("coverUpload","cover");previewImage("avatarUpload","avatar");previewImage("musicCoverUpload","musicCover");
$("musicUpload").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;if(!f.type.startsWith("audio/"))return alert("Vui lòng chọn file âm thanh.");audio.src=URL.createObjectURL(f);audio.load();$("trackName").textContent=f.name.replace(/\.[^.]+$/,"");$("songTitle").value=$("trackName").textContent;playBtn.textContent="▶";alert("Đã nạp nhạc để nghe thử. Hãy dùng file MP3 gọn nhẹ và thêm vào thư mục website khi đăng công khai.")});
$("saveSettings").addEventListener("click",()=>{const s={font:$("fontSelect").value,songTitle:$("songTitle").value.trim(),images:{},...Object.fromEntries(Object.keys(fields).map(id=>[id,$(id).value.trim()]))};$("trackName").textContent=s.songTitle||"Your favorite song";try{const old=JSON.parse(localStorage.getItem(storageKey)||"{}");s.images={...(old.images||{}),...pending.images};localStorage.setItem(storageKey,JSON.stringify(s));setSocialLinks();closeSettings();alert("Đã lưu tùy chỉnh trên trình duyệt này!")}catch(e){alert("Ảnh bạn chọn có thể quá lớn để lưu trong trình duyệt. Hãy dùng ảnh dung lượng nhỏ hơn (khoảng 1–2 MB) rồi thử lại.")}});
$("resetSettings").addEventListener("click",()=>{if(!confirm("Khôi phục giao diện mặc định?"))return;localStorage.removeItem(storageKey);location.reload()});
loadSettings();

// Online profile sync (Supabase). Admin changes are visible to every visitor.
(async function loadOnlineProfile(){
  const cfg=window.IHAX_CONFIG||{};
  if(!window.supabase||!cfg.supabaseUrl||cfg.supabaseUrl.startsWith("YOUR_"))return;
  try{
    const client=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);
    const {data,error}=await client.from("ihax_profile").select("content").eq("id",1).maybeSingle();
    if(error||!data?.content)return;
    const c=data.content;
    if(c.displayName){document.querySelector("h1").innerHTML=`${escapeHtml(c.displayName)} <span class="diamond">◇</span>`;document.title=c.displayName+" — Bio Profile";}
    if(c.handle)document.querySelector(".handle").textContent=c.handle;
    if(c.bio)document.querySelector(".bio").innerHTML=escapeHtml(c.bio).replace(/\n/g,"<br>");
    if(c.gameStatus)document.querySelector(".status-copy em").textContent="🎮 "+c.gameStatus;
    if(c.songTitle)$("trackName").textContent=c.songTitle;
    if(c.font)document.body.style.fontFamily=`"${c.font}",sans-serif`;
    if(c.backgroundUrl)document.body.style.backgroundImage=`linear-gradient(#08070bce,#08070bce),url("${c.backgroundUrl}")`;
    if(c.coverUrl)$("coverLayer").style.backgroundImage=`linear-gradient(180deg,rgba(9,7,13,.35),rgba(9,7,13,.75)),url("${c.coverUrl}")`;
    if(c.avatarUrl){$("avatarImage").src=c.avatarUrl;$("avatarImage").style.display="block";$("avatarFallback").style.display="none";}
    if(c.musicCoverUrl){$("musicCover").src=c.musicCoverUrl;$("musicCover").style.display="block";}
    if(c.musicUrl){audio.src=c.musicUrl;audio.load();}
    const urls=[c.discordUrl,c.tiktokUrl,c.robloxUrl,c.telegramUrl];
    $("contact").querySelectorAll("a").forEach((a,i)=>{if(urls[i])a.href=urls[i]});
  }catch(e){console.warn("IHAX online profile could not load",e)}
})();
function escapeHtml(v){return String(v).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
