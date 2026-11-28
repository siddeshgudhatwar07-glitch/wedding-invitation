const $ = (id) => document.getElementById(id);
const setText = (id, value) => { if ($(id)) $(id).textContent = value || ""; };
setText("brandName", `${wedding.brand} · WEDDING INVITATIONS`);
setText("footerBrand", wedding.brand);
setText("brideName", wedding.bride); setText("groomName", wedding.groom);
setText("brideName2", wedding.bride); setText("groomName2", wedding.groom);
setText("heroDate", wedding.displayDate); setText("monogram", wedding.monogram);
setText("venueName", wedding.venueName); setText("venueAddress", wedding.venueAddress);
setText("footerNames", `${wedding.bride} & ${wedding.groom}`);
$("bridePhoto").src = wedding.bridePhoto; $("groomPhoto").src = wedding.groomPhoto;
$("mapLink").href = wedding.mapUrl || "https://maps.google.com/";
const msg = encodeURIComponent(`Hello! We are delighted to invite you to the wedding of ${wedding.bride} and ${wedding.groom} on ${wedding.displayDate}. Please let us know if you can join us.`);
$("rsvpLink").href = `https://wa.me/${(wedding.whatsappNumber||"").replace(/\D/g,"")}?text=${msg}`;
$("eventList").innerHTML = (wedding.events || []).map(e => `<article class="event-card"><h3>${e.name}</h3><p>${e.date}</p><p>${e.time}</p><p>${e.venue}</p></article>`).join("");
$("openInvite").addEventListener("click", () => document.querySelector(".intro").scrollIntoView({behavior:"smooth"}));
const audio = $("bgMusic"); const musicBtn = $("musicControl");
if (wedding.musicUrl) audio.src = wedding.musicUrl;
musicBtn.addEventListener("click", async () => {
  if (!audio.src) { alert("Add a permitted music URL in config.js first."); return; }
  if (audio.paused) { try { await audio.play(); musicBtn.textContent = "Ⅱ"; } catch(e) {} }
  else { audio.pause(); musicBtn.textContent = "♫"; }
});
const target = new Date(wedding.weddingDate).getTime();
function tick(){
  let diff = Math.max(0, target - Date.now());
  const vals = [Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60];
  ["days","hours","minutes","seconds"].forEach((id,i)=>$(id).textContent=String(vals[i]).padStart(2,"0"));
}
tick(); setInterval(tick,1000);
const observer = new IntersectionObserver(entries => entries.forEach(e => {if(e.isIntersecting)e.target.classList.add("visible")}), {threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));