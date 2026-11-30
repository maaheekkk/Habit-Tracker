const STORAGE_KEY = "habitBloomHabits";
let habits = loadHabits();
let calendarDate = new Date();
let editingHabitId = null;

const $ = (selector) => document.querySelector(selector);
const todayKey = () => formatDate(new Date());
function formatDate(date) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function loadHabits() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error("Could not read saved habits:", error);
    return [];
  }
}
function saveHabits() { localStorage.setItem(STORAGE_KEY, JSON.stringify(habits)); }
function isDoneToday(habit) { return (habit.completedDates || []).includes(todayKey()); }
function calculateStreak(habit) {
  const dates = [...new Set(habit.completedDates || [])].sort((a,b)=>b.localeCompare(a));
  if (!dates.length) return 0;
  const today = todayKey(), yesterday = formatDate(new Date(Date.now()-86400000));
  if (dates[0] !== today && dates[0] !== yesterday) return 0;
  let streak=0, cursor=new Date(dates[0]+"T12:00:00");
  for(const date of dates){
    if(date!==formatDate(cursor)) break;
    streak++;
    cursor.setDate(cursor.getDate()-1);
  }
  return streak;
}
function renderStats(){
  const done=habits.filter(isDoneToday).length;
  $("#total-count").textContent=habits.length;
  $("#completed-count").innerHTML=`${done} <small id="completion-percent">/ ${habits.length}</small>`;
  $("#pending-count").textContent=habits.length-done;
  $("#best-streak").textContent=habits.reduce((best,h)=>Math.max(best,calculateStreak(h)),0);
}
function renderHabits(){
  const search=$("#search-input").value.trim().toLowerCase();
  const filter=$("#filter-select").value;
  const visible=habits.filter(h=>h.name.toLowerCase().includes(search))
    .filter(h=>filter==="all"||(filter==="completed"&&isDoneToday(h))||(filter==="pending"&&!isDoneToday(h)));
  const list=$("#habit-list"); list.innerHTML="";
  $("#empty-state").style.display=habits.length===0?"block":"none";
  list.style.display=habits.length===0?"none":"grid";
  if(habits.length>0&&visible.length===0){
    list.innerHTML='<div class="empty-state" style="display:block"><p>No habits match your search or filter.</p></div>';
    return;
  }
  visible.forEach(habit=>{
    const done=isDoneToday(habit), streak=calculateStreak(habit);
    const card=document.createElement("article"); card.className="habit-card";
    card.innerHTML=`<button class="habit-check ${done?"checked":""}" aria-label="${done?"Undo":"Complete"} ${escapeHtml(habit.name)}" data-check="${habit.id}">${done?"✓":""}</button>
      <div class="habit-info"><div class="habit-name">${escapeHtml(habit.name)}</div><div class="habit-meta">${done?"Completed today · Well done!":"Ready for today's check-in"}</div></div>
      <span class="streak-badge">♨ ${streak} day${streak===1?"":"s"}</span>
      <div class="habit-actions"><button data-edit="${habit.id}" title="Edit habit" aria-label="Edit habit">✎</button><button data-delete="${habit.id}" title="Delete habit" aria-label="Delete habit">⌫</button></div>`;
    list.append(card);
  });
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderCalendar(){
  const year=calendarDate.getFullYear(), month=calendarDate.getMonth();
  $("#month-label").textContent=calendarDate.toLocaleDateString(undefined,{month:"long",year:"numeric"});
  const grid=$("#calendar-grid");grid.innerHTML="";
  ["S","M","T","W","T","F","S"].forEach(day=>{const el=document.createElement("div");el.className="calendar-cell weekday";el.textContent=day;grid.append(el);});
  const firstDay=new Date(year,month,1).getDay(),days=new Date(year,month+1,0).getDate();
  for(let i=0;i<firstDay;i++){const blank=document.createElement("div");blank.className="calendar-cell empty";grid.append(blank);}
  let monthTotal=0;
  for(let day=1;day<=days;day++){
    const date=formatDate(new Date(year,month,day));
    const count=habits.reduce((sum,h)=>sum+((h.completedDates||[]).includes(date)?1:0),0);
    monthTotal+=count;
    const cell=document.createElement("div");cell.className="calendar-cell";
    if(count)cell.classList.add("has-completion");
    if(date===todayKey())cell.classList.add("today");
    cell.textContent=day;cell.title=count?`${count} habit check-in${count===1?"":"s"}`:"No check-ins";grid.append(cell);
  }
  $("#month-completions").textContent=`${monthTotal} check-in${monthTotal===1?"":"s"}`;
}
function renderAll(){renderStats();renderHabits();renderCalendar();}
function openDialog(habit=null){
  editingHabitId=habit?habit.id:null;
  $("#dialog-title").textContent=habit?"Edit habit":"Add a habit";
  $("#habit-name").value=habit?habit.name:"";
  $("#save-habit-btn").textContent=habit?"Update habit":"Save habit";
  $("#habit-dialog").showModal();$("#habit-name").focus();
}
function closeDialog(){$("#habit-dialog").close();editingHabitId=null;}
$("#habit-form").addEventListener("submit",event=>{
  event.preventDefault();const name=$("#habit-name").value.trim();
  if(!name)return;
  const duplicate=habits.some(h=>h.name.toLowerCase()===name.toLowerCase()&&h.id!==editingHabitId);
  if(duplicate){alert("You already have a habit with that name.");return;}
  if(editingHabitId){const h=habits.find(h=>h.id===editingHabitId);if(h)h.name=name;}
  else habits.push({id:crypto.randomUUID(),name,completedDates:[]});
  saveHabits();closeDialog();renderAll();
});
$("#habit-list").addEventListener("click",event=>{
  const check=event.target.closest("[data-check]"),edit=event.target.closest("[data-edit]"),del=event.target.closest("[data-delete]");
  if(check){const habit=habits.find(h=>h.id===check.dataset.check);if(!habit)return;
    habit.completedDates=habit.completedDates||[];
    if(isDoneToday(habit))habit.completedDates=habit.completedDates.filter(d=>d!==todayKey());
    else habit.completedDates.push(todayKey());
    saveHabits();renderAll();
  }
  if(edit){const habit=habits.find(h=>h.id===edit.dataset.edit);if(habit)openDialog(habit);}
  if(del){const habit=habits.find(h=>h.id===del.dataset.delete);if(habit&&confirm(`Delete "${habit.name}" and its tracking history?`)){habits=habits.filter(h=>h.id!==habit.id);saveHabits();renderAll();}}
});
$("#add-habit-btn").addEventListener("click",()=>openDialog());
$("#empty-add-btn").addEventListener("click",()=>openDialog());
$("#close-dialog").addEventListener("click",closeDialog);
$("#cancel-dialog").addEventListener("click",closeDialog);
$("#search-input").addEventListener("input",renderHabits);
$("#filter-select").addEventListener("change",renderHabits);
$("#prev-month").addEventListener("click",()=>{calendarDate.setMonth(calendarDate.getMonth()-1);renderCalendar();});
$("#next-month").addEventListener("click",()=>{calendarDate.setMonth(calendarDate.getMonth()+1);renderCalendar();});
async function fetchQuote(){
  $("#quote-text").textContent="Finding a little inspiration...";
  $("#quote-author").textContent="";
  try{
    const response=await fetch("https://dummyjson.com/quotes/random");
    if(!response.ok)throw new Error("Quote service unavailable");
    const data=await response.json();
    $("#quote-text").textContent=data.quote;
    $("#quote-author").textContent=`— ${data.author}`;
  }catch(error){
    $("#quote-text").textContent="Small progress is still progress.";
    $("#quote-author").textContent="— Your daily reminder";
    console.warn("Quote API request failed:",error);
  }
}
$("#refresh-quote").addEventListener("click",fetchQuote);
$("#today-label").textContent=new Date().toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric",year:"numeric"});
renderAll();fetchQuote();
