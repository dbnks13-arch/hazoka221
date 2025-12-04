// ======== الدخول بعبارة الله أكبر ========
const loginPage = document.getElementById('loginPage');
const mainPage = document.getElementById('mainPage');
const secretInput = document.getElementById('secretInput');
const enterBtn = document.getElementById('enterBtn');
const logoutBtn = document.getElementById('logoutBtn');

enterBtn.addEventListener('click', () => {
  const value = secretInput.value.trim();
  if(value === "الله أكبر") {
    loginPage.classList.add('hidden');
    mainPage.classList.remove('hidden');
  } else {
    alert("العبارة غير صحيحة");
  }
});

logoutBtn.addEventListener('click', () => {
  secretInput.value = "";
  mainPage.classList.add('hidden');
  loginPage.classList.remove('hidden');
});

// ======== أوقات الصلاة ========
const prayerTimesByCity = {
  "مسقط": ["05:00", "12:30", "15:45", "18:15", "19:45"],
  "صلالة": ["04:50", "12:20", "15:35", "18:05", "19:35"],
  "صحار": ["04:55", "12:25", "15:40", "18:10", "19:40"]
};
const prayers = ["الفجر", "الظهر", "العصر", "المغرب", "العشاء"];

const prayerList = document.getElementById("prayerList");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const citySelect = document.getElementById("citySelect");
const saveCityBtn = document.getElementById("saveCity");

let completedPrayers = JSON.parse(localStorage.getItem("completedPrayers")) || {};
let selectedCity = localStorage.getItem("selectedCity") || "مسقط";

// حفظ المدينة
saveCityBtn.addEventListener("click", () => {
  selectedCity = citySelect.value;
  localStorage.setItem("selectedCity", selectedCity);
  renderPrayers();
});

// عرض أوقات الصلاة
function renderPrayers() {
  prayerList.innerHTML = "";
  const times = prayerTimesByCity[selectedCity];

  prayers.forEach((prayer, index) => {
    const li = document.createElement("li");
    const done = completedPrayers[selectedCity]?.includes(prayer) || false;
    li.innerHTML = `
      <span>${prayer} - ${times[index]}</span>
      <button class="${done ? 'done' : ''}" onclick="markDone('${prayer}')">
        ${done ? 'تم' : 'تم أداء الصلاة'}
      </button>
    `;
    prayerList.appendChild(li);
  });
  updateProgress();
}

// تأكيد أداء الصلاة
function markDone(prayerName) {
  if(!completedPrayers[selectedCity]) completedPrayers[selectedCity] = [];
  if(!completedPrayers[selectedCity].includes(prayerName)) {
    completedPrayers[selectedCity].push(prayerName);
    localStorage.setItem("completedPrayers", JSON.stringify(completedPrayers));
    renderPrayers();
    updateMonthlyChart();
  }
}

// تحديث النسبة اليومية
function updateProgress() {
  const total = prayers.length;
  const done = completedPrayers[selectedCity]?.length || 0;
  const percentage = Math.round((done / total) * 100);
  progressBar.style.width = percentage + "%";
  progressText.textContent = percentage + "%";
}

// ======== الرسم البياني الشهري باستخدام Chart.js ========
const ctx = document.getElementById('monthlyChart').getContext('2d');
let monthlyChart;

function updateMonthlyChart() {
  const monthDays = 30;
  const data = Array(monthDays).fill(0);

  for(let day=1; day<=monthDays; day++) {
    data[day-1] = Math.floor(Math.random()*101);
  }

  if(monthlyChart) monthlyChart.destroy();

  monthlyChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Array.from({length: monthDays}, (_, i)=> i+1),
      datasets: [{
        label: 'نسبة المحافظة على الصلاة (%)',
        data: data,
        backgroundColor: '#28a745'
      }]
    },
    options: {
      responsive:true,
      plugins: { legend: { display:false } },
      scales: { y: { beginAtZero:true, max:100 } }
    }
  });
}

citySelect.value = selectedCity;
renderPrayers();
updateMonthlyChart();
