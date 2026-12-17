let questions=[
 {q:"Tell me about yourself?",key:"gangadevi"},
 {q:"What is Java? Why do you like Java?",key:"java"},
 {q:"What is HTML and CSS? What did you build with it?",key:"html"},
 {q:"What is your biggest strength?",key:"strength"},
 {q:"What is SQL? What is a Table?",key:"sql"},
 {q:"Tell me about your Major Project?",key:"project"},
 {q:"What is OOPs? Name any one concept.",key:"oops"},
 {q:"Why should we hire you?",key:"hire"},
 {q:"Where do you see yourself in 5 years?",key:"years"},
 {q:"Do you have any questions for us?",key:"question"},
 {q:"What is JavaScript? What is it used for?",key:"javascript"},
 {q:"What is DBMS? Why do we use it?",key:"dbms"},
 {q:"What is Python? Where is Python used?",key:"python"},
 {q:"What is your favourite subject and why?",key:"favourite"},
 {q:"How do you handle pressure and deadlines?",key:"pressure"}
];
let current=0; let score=0; let started=false;

function robotSpeak(text, lang="en-IN"){
  document.getElementById("heroSay").innerText='"'+text+'"';
  if('speechSynthesis' in window){
    speechSynthesis.cancel();
    let v=new SpeechSynthesisUtterance(text);
    v.lang=lang; v.rate=0.95; v.pitch=1;
    speechSynthesis.speak(v);
  }
}
function startInterview(){
  current=0; score=0; started=true;
  document.getElementById("liveScore").innerText=score;
  document.getElementById("progressBar").style.width="0%";
  document.getElementById("finalResult").style.display="none";
  document.getElementById("feedback").innerText="";
  showQuestion();
  document.getElementById("interview").scrollIntoView({behavior:"smooth"});
}
function showQuestion(){
  if(current>=questions.length){ finishInterview(); return; }
  document.getElementById("qNum").innerText=current+1;
  document.getElementById("robotQuestion").innerText=questions[current].q;
  document.getElementById("youAnswerShow").innerText="Your answer will appear here!";
  document.getElementById("answerInput").value="";
  document.getElementById("progressBar").style.width=(current*6.6)+"%";
  robotSpeak(questions[current].q);
}
function submitAnswer(){
  if(!started){ alert("Please click Start Interview first!"); return; }
  let ans=document.getElementById("answerInput").value.trim();
  if(ans===""){ alert("Please type your answer or speak with mic!"); return; }
  document.getElementById("youAnswerShow").innerText=ans;
  let key=questions[current].key.toLowerCase();
  let marks=5;
  if(ans.toLowerCase().includes(key)) marks=10;
  else if(ans.length>30) marks=8;
  else if(ans.length>15) marks=6;
  score+=marks;
  document.getElementById("liveScore").innerText=score;
  document.getElementById("feedback").innerText="Good! +"+marks+" Marks! Next Question...";
  robotSpeak("Good! Next Question!");
  current++;
  setTimeout(showQuestion,1200);
}
function startListening(){
  if(!('webkitSpeechRecognition' in window)){ alert("Mic works only in Google Chrome!"); return; }
  let mic=new webkitSpeechRecognition(); mic.lang='en-IN';
  mic.onresult=function(e){
    let said=e.results[0][0].transcript;
    document.getElementById("answerInput").value=said;
    document.getElementById("youAnswerShow").innerText=said;
    robotSpeak("Got it! Please click Submit!");
  };
  mic.onerror=function(){ alert("Please allow microphone!"); };
  mic.start();
  document.getElementById("feedback").innerText="Listening... Please speak now!";
}
function repeatQuestion(){ if(!started){ alert("Please click Start Interview first!"); return; } robotSpeak(questions[current].q); }
function finishInterview(){
  let result=document.getElementById("finalResult");
  result.style.display="block";
  document.getElementById("progressBar").style.width="100%";
  let msg="";
  if(score>=120) msg="Selected! Excellent! You are ready for a real interview!";
  else if(score>=90) msg="Good! With a little more practice, you will be selected!";
  else msg="Don't worry! Practice again - Next time you will be selected!";
  result.innerHTML=`Interview Completed!<br>Your Score: ${score} / 150<br>${msg}<br><br><button onclick="startInterview()" style="background:#020617;color:#a3e635;border:none;padding:10px 20px;border-radius:10px;font-weight:bold;cursor:pointer">Try Again</button>`;
  robotSpeak("Interview Completed! Your Score is "+score+" out of 150. "+msg);
  document.getElementById("robotQuestion").innerText="Interview Completed! Check your score!";
}
function addQuestion(){
  let q=document.getElementById("newQuestion").value.trim();
  let k=document.getElementById("newKeyword").value.trim()||"general";
  if(q===""){ alert("Please type a question!"); return; }
  questions.push({q:q,key:k.toLowerCase()});
  document.getElementById("addResult").innerText="Question Added! Total Questions: "+questions.length;
  document.getElementById("newQuestion").value=""; document.getElementById("newKeyword").value="";
  robotSpeak("New Question Added Successfully!");
}

function detectLanguage(q, original){
  if(/[అ-హ]/.test(original)) return "te";
  if(/[अ-ह]/.test(original)) return "hi";
  if(/[ا-ی]/.test(original)) return "ur";
  if(q.includes("ela unnav")||q.includes("nuvvu")||q.includes("nee peru")||q.includes("bagunnava")||q.includes("enti")) return "te-roman";
  if(q.includes("kaise ho")||q.includes("kya haal")||q.includes("tum kaun")||q.includes("tumhara")) return "hi-roman";
  if(q.includes("kya haal hai")||q.includes("aap kaise")) return "ur-roman";
  return "en";
}

async function askRobotFree(){
  let input=document.getElementById("freeQuestion").value.trim();
  let q=input.toLowerCase().replace(/[?.!]/g,"");
  let box=document.getElementById("freeAnswer");
  if(q===""){ alert("Please type a question!"); return; }
  box.style.display="block";
  box.innerHTML="🤖 Bujji is searching in Internet... Please wait...";
  let lang = detectLanguage(q, input);
  let ans=""; let speakLang="en-IN";

  if(lang==="te"||lang==="te-roman"){
    speakLang="te-IN";
    if(q.includes("ela unnav")||input.includes("ఎలా")) ans="Nenu chala bagunnanu! Full battery! Nuvvu ela unnav Bujji tho interview ki ready aa?";
    else if(q.includes("nuvvu evaru")||q.includes("nee peru")||input.includes("ఎవరు")) ans="Nenu Bujji! Nee Cute Friend! Nee Interviewer! Nee Interview nene chesthanu!";
  }
  if(lang==="hi"||lang==="hi-roman"){
    speakLang="hi-IN";
    if(q.includes("kaise ho")||q.includes("kya haal")||input.includes("कैसे")) ans="Main bahut accha hoon! Tum kaise ho? Bujji ke saath interview ke liye ready ho?";
    else if(q.includes("tum kaun")||input.includes("कौन")) ans="Main Bujji hoon! Tumhara cute dost aur tumhara Interviewer!";
  }
  if(lang==="ur"||lang==="ur-roman"){
    speakLang="ur-PK";
    if(q.includes("kya haal")||q.includes("kaise ho")) ans="Main bilkul theek hoon! Shukriya! Aap kaise hain? Bujji ke saath interview ke liye ready hain?";
    else if(q.includes("tum kaun")||q.includes("aap kaun")) ans="Main Bujji hoon! Aapka cute dost aur aapka Interviewer!";
  }
  if(ans!==""){
    box.innerHTML="<b>🤖 Bujji:</b> "+ans;
    robotSpeak(ans, speakLang);
    document.getElementById("freeQuestion").value="";
    return;
  }

  if(q.includes("joke")||q.includes("comedy")||q.includes("funny")){
    let jokes=["Why did the computer go to the doctor? Because it had a virus! Hahaha!","What do you call a fish without eyes? A FSH! Hahaha!","Why did Java developer go broke? Because he used up all his cache!","Teacher: Homework enduku cheyaledu? Student: Sir, naa laptop ki Sunday holiday!"];
    ans=jokes[Math.floor(Math.random()*jokes.length)];
  }
  else if(q.includes("sad")||q.includes("tension")||q.includes("stress")||q.includes("depress")||q.includes("fear")||q.includes("nervous")){
    ans="Don't worry! Tension comes to everyone! Take a deep breath. You are studying so hard. Take a small break, drink water, start again! You can do it! Nuvvu chala strong!";
  }
  else if(q.includes("love")||q.includes("prema")||q.includes("crush")){
    ans="Love means - Respect, Care and Trust! First - Focus on your career! Love will come seeing your success! You are great!";
  }
  else if(q==="hi"||q==="hello"||q.includes("hi bujji")||q.includes("hello bujji")){
    ans="Hi! Hello! I am Bujji! How are you? Are you ready for your interview? Or shall we chat comedy?";
  }
  else if(q.includes("how are you")) ans="I am doing great! Full charging! Full energy! How are you? Interview ki ready aa? Or do you want a joke?";
  else if(q.includes("who are you")||q.includes("your name")) ans="I am Bujji! Your cute best friend and your Interviewer! I take interviews, tell jokes and give serious advice also!";
  else if(q.includes("thank")) ans="You are most welcome! Nuvvu smile cheste chalu! All the best!";
  else if(q.includes("bye")) ans="Bye! All the best! Come back again! Next time I will come with a bigger joke!";

  if(ans!==""){
    box.innerHTML="<b>🤖 Bujji:</b> "+ans;
    robotSpeak(ans, speakLang);
    document.getElementById("freeQuestion").value="";
    return;
  }

  ans = await getUniversalAnswer(input);
  box.innerHTML="<b>🤖 Bujji:</b> "+ans+"<br><small style='color:#94a3b8'>Source: Bujji Brain + Internet Search</small>";
  robotSpeak(ans, speakLang);
  document.getElementById("freeQuestion").value="";
}

async function getUniversalAnswer(question){
  let cleanQ = question.trim();
  try{
    let res = await fetch(`https://api.duckduckgo.com/?q=${encodeURIComponent(cleanQ)}&format=json&no_html=1&skip_disambig=1`);
    let data = await res.json();
    if(data.AbstractText && data.AbstractText.length > 20) return data.AbstractText + " (Source: Internet)";
    if(data.Answer && data.Answer.length > 5) return data.Answer;
    if(data.RelatedTopics && data.RelatedTopics.length > 0 && data.RelatedTopics[0].Text) return data.RelatedTopics[0].Text + " (Source: Internet)";
  }catch(e){}
  try{
    let topic = cleanQ.replace(/what is|who is|tell me about|what is the|who was|explain|please|tell me|why|how|when|where/gi,"").replace(/[?.!]/g,"").trim();
    if(topic==="") topic=cleanQ;
    let res2 = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(topic)}&format=json&origin=*`);
    let data2 = await res2.json();
    if(data2.query && data2.query.search && data2.query.search.length>0){
      let first = data2.query.search[0];
      return first.snippet.replace(/<[^>]*>/g,"")+" ... (Source: Wikipedia)";
    }
  }catch(e){}
  let q = cleanQ.toLowerCase();
  if(q.includes("what is")){
    let topic = q.replace("what is","").trim();
    return `${topic} is a very interesting topic! In simple words, ${topic} means - Something we use in our daily life, study and work. If you learn ${topic} clearly with examples, you can easily explain it in an interview. Do you want me to explain ${topic} with an example?`;
  }
  if(q.includes("who is")){
    let topic = q.replace("who is","").trim();
    return `${topic} is a famous person! Many people know about ${topic} for their great work and achievements. They inspired many students like you.`;
  }
  if(q.includes("why")) return `Good question! Why ${cleanQ.replace(/why/gi,"")} - Because every thing has a reason! In simple words - It happens because of science, human need and nature. If you think deeply, you will understand the reason! What do you think is the reason?`;
  if(q.includes("how")) return `How to do ${cleanQ.replace(/how/gi,"")} - First - Understand the basics, second - Practice step by step, third - Ask doubts and learn from mistakes! If you practice daily, you can do it easily!`;
  let generics=[
    `Wow! Super question adigav! "${cleanQ}" - Naa opinion lo - Prathi vishayam lo - Manchi and chedu - Rendu untayi! Manchidi theesuko, positive ga alochinchu! Nuvvu em anukuntunnav?`,
    `Interesting! "${cleanQ}" gurinchi - Nenu cheppalante - Daanini - Simple ga - Ardham chesukovali! Oka example tho - Alochisthe - Easy ga - Ardham avuthundi!`,
    `Manchi question! "${cleanQ}" - Ante - Nee alochana batti - Maruthundi! Nenu - Nee alochana - Vinalani - Anukuntunna! Nee answer enti? Cheppu!`
  ];
  return generics[Math.floor(Math.random()*generics.length)];
}

function startListeningFree(){
  if(!('webkitSpeechRecognition' in window)){ alert("Mic works only in Google Chrome!"); return; }
  let mic = new webkitSpeechRecognition(); mic.lang='en-IN'; mic.continuous=false; mic.interimResults=false;
  mic.onresult=function(e){
    let said=e.results[0][0].transcript;
    document.getElementById("freeQuestion").value=said;
    askRobotFree();
  };
  mic.onerror=function(){ alert("Please Allow Microphone!"); };
  mic.start();
  document.getElementById("freeAnswer").style.display="block";
  document.getElementById("freeAnswer").innerHTML="🎤 Listening... Please speak now!";
}
document.getElementById("themeBtn").addEventListener("click",function(){
  document.body.classList.toggle("light");
  this.innerText=document.body.classList.contains("light")?"🌙 Dark":"☀️ Light";
});