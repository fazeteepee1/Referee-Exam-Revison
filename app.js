const $ = s => document.querySelector(s);
const app = $("#app");
const STORE = "referee-revision-v1";
let saved = JSON.parse(localStorage.getItem(STORE) || '{"answered":{},"bestMock":0,"theme":"light"}');
let session = null;
let toastTimer;
function persist(){localStorage.setItem(STORE,JSON.stringify(saved));}
function notify(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2100)}
function stats(){
 const vals=Object.values(saved.answered), correct=vals.filter(x=>x.correct).length;
 const accuracy=vals.length?Math.round(correct/vals.length*100):null;
 $("#statAccuracy").textContent=accuracy===null?"—":accuracy+"%";
 $("#statAnswered").textContent=vals.length;
 $("#statBest").textContent=saved.bestMock+"%";
 const coverage=Math.round(vals.length/QUESTIONS.length*100);
 $("#progressRing").textContent=coverage+"%";$("#progressBar").style.width=coverage+"%";
 $("#progressText").textContent=vals.length?`${vals.length} of ${QUESTIONS.length} questions attempted. Keep practising to improve your coverage.`:"Answer questions to start building your progress.";
 const by={}; vals.forEach(v=>{by[v.topic]??={n:0,c:0};by[v.topic].n++;if(v.correct)by[v.topic].c++});
 const weak=Object.entries(by).filter(([,v])=>v.n>=1).sort((a,b)=>(a[1].c/a[1].n)-(b[1].c/b[1].n))[0];
 $("#weakTopic").textContent=weak?`${weak[0]} (${Math.round(weak[1].c/weak[1].n*100)}%)`:"Not enough data yet";
}
function setNav(active){document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.nav===active))}
function home(){session=null;setNav("home");app.innerHTML=document.querySelector(".shell").innerHTML;location.reload()}
function head(title,sub=""){return `<div class="screen-head"><button class="back-btn" data-action="home">‹</button><div><h2>${title}</h2><p>${sub}</p></div></div>`}
function startQuiz(mode, subset=QUESTIONS){
 let list=[...subset].sort(()=>Math.random()-.5);
 if(mode==="mock")list=list.slice(0,20);
 else list=list.slice(0,10);
 session={mode,list,index:0,correct:0,answers:[],locked:false,started:Date.now()};
 renderQuestion();
}
function renderQuestion(){
 const q=session.list[session.index],total=session.list.length;
 setNav("practice");
 app.innerHTML=head(session.mode==="mock"?"Mock exam":"Quick practice",session.mode==="mock"?"20 questions • Work at your own pace":"10 questions • Learn as you go")+`
 <div class="quiz-card">
 <div class="quiz-top"><span>QUESTION ${session.index+1} OF ${total}</span><span>${session.mode==="mock"?"MOCK EXAM":"PRACTICE"}</span></div>
 <div class="quiz-progress"><span style="width:${(session.index/total)*100}%"></span></div>
 <span class="tag">${q.topic}</span><div class="question">${q.question}</div>
 <div class="answers">${q.options.map((o,i)=>`<button class="answer" data-answer="${i}"><span class="letter">${"ABCD"[i]}</span><span>${o}</span></button>`).join("")}</div>
 <div id="feedback"></div><button id="nextBtn" class="primary-btn" hidden>${session.index===total-1?"Finish session":"Next question"} →</button>
 </div>`;
}
function chooseAnswer(i){
 if(session.locked)return;
 const q=session.list[session.index],ok=i===q.answer;session.locked=true;
 if(ok)session.correct++;
 session.answers.push({q,chosen:i,correct:ok});
 saved.answered[q.id]={correct:ok,topic:q.topic};persist();
 document.querySelectorAll(".answer").forEach((b,n)=>{b.disabled=true;if(n===q.answer)b.classList.add("correct");if(n===i&&!ok)b.classList.add("wrong")});
 $("#feedback").innerHTML=`<div class="feedback ${ok?"good":"bad"}"><strong>${ok?"Correct!":"Not quite."}</strong> ${q.explanation}</div>`;
 $("#nextBtn").hidden=false;$("#nextBtn").textContent=session.index===session.list.length-1?"Finish session":"Next question →";
 stats();
}
function finish(){
 const total=session.list.length,score=Math.round(session.correct/total*100);
 if(session.mode==="mock")saved.bestMock=Math.max(saved.bestMock,score);
 persist();stats();
 app.innerHTML=head("Session complete","Here's how you got on")+`<div class="result-card"><div class="eyebrow">YOUR SCORE</div><div class="result-score">${score}%</div><h3>${score>=80?"Good work — keep it up!":"Keep practising — you can improve this."}</h3><p>You answered ${session.correct} out of ${total} questions correctly. This is a practice score, not an official pass result.</p><div style="text-align:left;margin-top:18px"><div class="eyebrow">QUESTION REVIEW</div>${session.answers.map(a=>`<div class="review-row"><strong>${a.correct?"✓":"✕"} ${a.q.question}</strong><span>Your answer: ${a.q.options[a.chosen]}<br>Correct answer: ${a.q.options[a.q.answer]}</span></div>`).join("")}</div><button class="primary-btn" data-action="practice">Practise again</button><button class="secondary-btn" data-action="home">Back to dashboard</button></div>`;
 setNav("practice");stats();
}
const TOPICS=[
["Law 1","The Field of Play","Field markings, dimensions, goal area and penalty area."],
["Law 2","The Ball","Ball specifications and replacement of a defective ball."],
["Law 3","The Players","Number of players, substitutions and team officials."],
["Law 4","Players' Equipment","Compulsory equipment, colours and safety."],
["Law 5","The Referee","Authority, powers, decisions and responsibilities."],
["Law 6","Other Match Officials","Assistant referees and other appointed officials."],
["Law 7","Duration of the Match","Playing time, half-time and allowance for time lost."],
["Law 8","Start and Restart of Play","Kick-offs and dropped balls."],
["Law 9","Ball In and Out of Play","When the ball is in or out of play."],
["Law 10","Determining the Outcome","Goals, winning team and kicks from the penalty mark."],
["Law 11","Offside","Offside position, involvement and exceptions."],
["Law 12","Fouls and Misconduct","Direct/indirect free kicks, cautions and sendings-off."],
["Law 13","Free Kicks","Direct and indirect free kicks and procedures."],
["Law 14","The Penalty Kick","Award, procedure and infringements."],
["Law 15","The Throw-in","Procedure and infringements."],
["Law 16","The Goal Kick","Procedure and infringements."],
["Law 17","The Corner Kick","Procedure and infringements."]
];
function topics(){
 setNav("topics");app.innerHTML=head("Study topics","The 17 Laws of the Game")+
 `<div class="topic-list">${TOPICS.map((t,i)=>`<button class="topic-card" data-topic="${i}"><span class="topic-num">${i+1}</span><span class="topic-copy"><strong>${t[1]}</strong><small>${t[2]}</small></span><span class="chev">›</span></button>`).join("")}</div>
 <div class="topic-detail"><h3>Beyond the 17 Laws</h3><p>The Scottish PDA in Scottish Football Association: Refereeing also covers formal controls, misconduct, match reports, referee fitness standards and bringing this knowledge together when refereeing a match. These areas are included in the practice bank where appropriate.</p></div>`;
}
function showTopic(i){
 const t=TOPICS[i],qs=QUESTIONS.filter(q=>q.topic.startsWith(t[0]));
 app.innerHTML=head(t[1],t[0])+`<div class="topic-detail"><span class="tag">${t[0]}</span><h3>${t[1]}</h3><p>${t[2]}</p><p>Use the questions below to check your understanding. Read the explanation after each answer and check the current IFAB wording for full detail.</p><button class="primary-btn" id="topicPractice">Practise ${t[0]} questions (${qs.length}) →</button><a href="https://www.theifab.com/laws/" target="_blank" rel="noopener">Read the official Law ↗</a></div>`;
 $("#topicPractice").onclick=()=>startQuiz("practice",qs);
}
function review(){
 const missed=QUESTIONS.filter(q=>saved.answered[q.id]&&!saved.answered[q.id].correct);
 setNav("practice");
 app.innerHTML=head("Review mistakes","Questions you have previously answered incorrectly");
 if(!missed.length){app.innerHTML+=`<div class="result-card"><div class="result-score">✓</div><h3>No mistakes to review</h3><p>Either you haven't answered any questions yet, or you've got them all right. Try a practice session.</p><button class="primary-btn" data-action="practice">Start practice</button></div>`;return}
 app.innerHTML+=`<div class="topic-detail"><h3>${missed.length} question${missed.length===1?"":"s"} to revisit</h3><p>Try these again. Your saved result updates when you answer.</p><button class="primary-btn" id="retryBtn">Retry mistakes →</button></div>`;
 $("#retryBtn").onclick=()=>startQuiz("practice",missed);
}
function progress(){
 setNav("progress");const vals=Object.values(saved.answered),correct=vals.filter(v=>v.correct).length;
 const by={};vals.forEach(v=>{by[v.topic]??={n:0,c:0};by[v.topic].n++;if(v.correct)by[v.topic].c++});
 app.innerHTML=head("Your progress","A personal record stored on this device")+`<div class="progress-detail"><div class="stats-grid"><article class="stat-card"><strong>${vals.length}</strong><small>Answered</small></article><article class="stat-card"><strong>${vals.length?Math.round(correct/vals.length*100):0}%</strong><small>Accuracy</small></article><article class="stat-card"><strong>${saved.bestMock}%</strong><small>Best mock</small></article></div><h3>Topic breakdown</h3>${Object.keys(by).length?Object.entries(by).map(([k,v])=>`<div class="weak-row" style="padding:12px 0"><span>${k}</span><strong>${Math.round(v.c/v.n*100)}% (${v.c}/${v.n})</strong></div>`).join(""):"<p>Complete some questions to see your topic breakdown.</p>"}<button class="secondary-btn" id="resetBtn">Reset saved progress</button></div>`;
 $("#resetBtn").onclick=()=>{if(confirm("Reset all your saved answers and mock exam score on this device?")){saved={answered:{},bestMock:0,theme:saved.theme};persist();stats();progress();notify("Progress reset")}};
}
function renderHome(){location.reload()}
document.addEventListener("click",e=>{
 const a=e.target.closest("[data-action]");if(a){const act=a.dataset.action;if(act==="home")renderHome();if(act==="practice")startQuiz("practice");if(act==="mock")startQuiz("mock");if(act==="topics")topics();if(act==="review")review();return}
 const nav=e.target.closest("[data-nav]");if(nav){const n=nav.dataset.nav;if(n==="home")renderHome();if(n==="practice")startQuiz("practice");if(n==="topics")topics();if(n==="progress")progress();return}
 const ans=e.target.closest("[data-answer]");if(ans){chooseAnswer(Number(ans.dataset.answer));return}
 const tp=e.target.closest("[data-topic]");if(tp){showTopic(Number(tp.dataset.topic));return}
 if(e.target.id==="nextBtn"){if(session.index===session.list.length-1)finish();else{session.index++;session.locked=false;renderQuestion()}}
});
$("#themeBtn").onclick=()=>{document.body.classList.toggle("dark");saved.theme=document.body.classList.contains("dark")?"dark":"light";persist()};
if(saved.theme==="dark")document.body.classList.add("dark");
stats();
