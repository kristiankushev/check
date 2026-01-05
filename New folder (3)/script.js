// === Симптоми (разширен и подобрен с клинично обосновани данни) ===
const symptoms = [
  { id:"headache", name:"Главоболие", thresholds:[
    { maxHours:24, message:"Краткотрайно главоболие често е безобидно.", color:"green", note:"Стрес, дехидратация, напрежение." },
    { maxHours:72, message:"Главоболие над 1–3 дни: наблюдавай и ако се влошава – лекар.", color:"yellow", note:"Може да е мигрена, синузит или реакция на лекарства." },
    { maxHours:Infinity, message:"Продължително или силно главоболие → медицинска оценка.", color:"red", note:"Особено ако е внезапно, с повръщане, замъглено зрение или слабост." }
  ]},

  { id:"fever", name:"Температура", thresholds:[
    { maxHours:96, message:"Температура до ~4 дни често е вирусна.", color:"yellow", note:"Честа при настинка или грип. Наблюдавай симптомите." },
    { maxHours:Infinity, message:"Температура >4 дни или влошаване → лекар.", color:"red", note:"Особено при възрастни >38.5°C или деца <2 години с висока температура." }
  ]},

  { id:"chestpain", name:"Болка в гърдите", thresholds:[
    { maxHours:0, message:"Болка в гърдите е спешен симптом. Потърси медицинска помощ веднага.", color:"red", note:"Може да е сърдечно или белодробно състояние. Не чакай!" }
  ]},

  { id:"shortnessbreath", name:"Задух / дишане с затруднение", thresholds:[
    { maxHours:0, message:"Значителен задух или затруднено дишане → спешно.", color:"red", note:"Може да е астма, пневмония, емболия или сърдечна причина." }
  ]},

  { id:"abdominalpain", name:"Болка в корема", thresholds:[
    { maxHours:24, message:"Лека коремна болка често е функционална.", color:"yellow", note:"Храносмилателни причини, газове." },
    { maxHours:Infinity, message:"Силна или нарастваща болка → лекар/спешен.", color:"red", note:"Особено твърд корем, повръщане, кръв или обилно гадене." }
  ]},

  { id:"nausea_vomiting", name:"Гадене/повръщане", thresholds:[
    { maxHours:48, message:"Краткотрайно гадене често е безобидно.", color:"yellow", note:"Може да е вирус, храна или стрес." },
    { maxHours:Infinity, message:"Продължително или обилно повръщане → лекар.", color:"red", note:"Риск от дехидратация или усложнения." }
  ]},

  { id:"cough", name:"Кашлица", thresholds:[
    { maxHours:168, message:"Кашлица до 7 дни често е вирусна.", color:"yellow", note:"Суха или с малко секрет, след настинка." },
    { maxHours:504, message:"Кашлица до 3 седмици може да е пост-вирусна.", color:"yellow", note:"Обикновено постепенно изчезва." },
    { maxHours:Infinity, message:"Кашлица >3 седмици или с тежки симптоми → лекар.", color:"red", note:"Особено ако има кръв, задух, болка в гърдите." }
  ]},

  { id:"fatigue", name:"Силна умора/отпадналост", thresholds:[
    { maxHours:72, message:"Умерена умора може да е вирусна или преумора.", color:"yellow", note:"Наблюдавай съпътстващи симптоми." },
    { maxHours:Infinity, message:"Продължителна силна отпадналост → лекар.", color:"red", note:"Особено с депресия, анемия, инфекция или метаболитно нарушение." }
  ]},

  { id:"palpitations", name:"Сърцебиене", thresholds:[
    { maxHours:1, message:"Краткотрайно сърцебиене често е безобидно.", color:"yellow", note:"Стрес, кофеин, леки физически натоварвания." },
    { maxHours:Infinity, message:"Продължително/често сърцебиене → лекар.", color:"red", note:"Може да е аритмия или сърдечно заболяване." }
  ]},

  { id:"bleeding", name:"Обилно кървене", thresholds:[
    { maxHours:0, message:"Обилно кървене е спешно → спешен център.", color:"red", note:"Може да доведе до шок или усложнения." }
  ]},

  { id:"numbness", name:"Изтръпване / слабост", thresholds:[
    { maxHours:1, message:"Краткотрайно изтръпване под 1 час може да е безобидно.", color:"yellow", note:"Често поради позиция на крайник или преумора." },
    { maxHours:Infinity, message:"Продължително изтръпване → лекар.", color:"red", note:"Особено внезапно или асиметрично, възможен неврологичен проблем." }
  ]}
];

// === Попълване на чекбоксовете ===
function populateSymptomsCheckboxes() {
  const container = document.getElementById('symptom-container');
  container.innerHTML = '';
  symptoms.forEach(s => {
    const label = document.createElement('label');
    label.innerHTML = `<input type="checkbox" value="${s.id}"> ${s.name}`;
    container.appendChild(label);
  });
}

// === Вземане на избрани симптоми ===
function getSelectedSymptoms() {
  const checked = Array.from(document.querySelectorAll('#symptom-container input[type="checkbox"]:checked'));
  return checked.map(c => ({id: c.value, name: c.parentElement.textContent.trim()}));
}

// === Проверка на симптом ===
function checkSymptom(symptomId, hours) {
  const symptom = symptoms.find(s=>s.id===symptomId);
  if(!symptom) return {message:"Симптомът не е наличен.", color:"yellow", note:""};
  for(const t of symptom.thresholds){
    if(hours<=t.maxHours) return t;
  }
  return {message:"Няма достатъчно информация.", color:"yellow", note:""};
}

// === Вземане на медицинска препоръка ===
function medicalDecision(selectedSymptoms, hours) {
  let recommendations = [];
  let emergencySymptoms = [];
  
  selectedSymptoms.forEach(opt => {
    const symptom = symptoms.find(s => s.id === opt.id);
    if (!symptom) return;

    for (const t of symptom.thresholds) {
      if (hours <= t.maxHours) {
        recommendations.push({
          name: opt.name,
          message: t.message,
          note: t.note,
          color: t.color
        });
        if (t.color === "red") emergencySymptoms.push(opt.name);
        break;
      }
    }
  });

  // Обща оценка
  let overallDecision = "Симптомите са леки до умерени, наблюдавай.";
  if (emergencySymptoms.length > 0) {
    overallDecision = "Налични са спешни симптоми: " + emergencySymptoms.join(", ") + ". Потърсете незабавно медицинска помощ!";
  } else if (recommendations.some(r => r.color === "yellow")) {
    overallDecision = "Има симптоми, които изискват наблюдение и евентуално консултация с лекар.";
  }

  return { recommendations, overallDecision };
}

// === Показване на резултатите с лекарско решение ===
function showResult() {
  const selectedOptions = getSelectedSymptoms();
  const timeVal = parseFloat(document.getElementById("time").value);
  const unit = document.getElementById("unit").value;
  const output = document.getElementById("output");
  output.innerHTML = '';

  if (selectedOptions.length === 0 || isNaN(timeVal) || timeVal <= 0) {
    output.innerHTML = '<div class="result yellow">Моля, въведете валидни данни.</div>';
    return;
  }

  const hours = unit === "days" ? timeVal * 24 : timeVal;
  const decision = medicalDecision(selectedOptions, hours);

  decision.recommendations.forEach(r => {
    const div = document.createElement('div');
    div.className = 'result ' + r.color;
    div.innerHTML = `<strong>${r.name}</strong>: ${r.message}` +
                    (r.note ? `<div style="font-weight:400; font-size:14px; margin-top:6px;">${r.note}</div>` : '');
    output.appendChild(div);
  });

  const overallDiv = document.createElement('div');
  overallDiv.className = 'note';
  overallDiv.style.marginTop = "12px";
  overallDiv.innerHTML = `💡 Препоръка: ${decision.overallDecision}`;
  output.appendChild(overallDiv);
}

// === Инициализация ===
populateSymptomsCheckboxes();
document.getElementById("checkBtn").addEventListener("click", showResult);
