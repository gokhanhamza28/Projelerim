const countdownDisplay = document.getElementById("countdown");
const resultDisplay = document.getElementById("result");
const historyList = document.getElementById("history");
const music = document.getElementById("music");

const evrenMesajlari = [
  "Evren seni duydu.",
  "Zaman senin lehine çalışıyor.",
  "Dileğin yola çıktı.",
  "Enerji seninle.",
  "Beklenmedik bir mucize yaklaşıyor."
];

function startCountdown(type) {
  const wish = document.getElementById("wish").value.trim();
  if (!wish) {
    alert("Lütfen bir dilek yaz!");
    return;
  }

  resultDisplay.textContent = "";
  let time = Math.floor(Math.random() * 10) + 5; // 5–15 saniye
  countdownDisplay.textContent = `Geri sayım başlıyor: ${time} saniye`;

  // Müzik başlat
  music.currentTime = 0;
  music.play();

  // Dilek geçmişine ekle
  const li = document.createElement("li");
  li.textContent = `"${wish}" (${type === 'sansli' ? 'Şanslıyım' : 'Kadere Bırak'})`;
  historyList.appendChild(li);

  const interval = setInterval(() => {
    time--;
    countdownDisplay.textContent = `Kalan süre: ${time} saniye`;

    if (time <= 0) {
      clearInterval(interval);
      countdownDisplay.textContent = "";
      music.pause();
      const mesaj = evrenMesajlari[Math.floor(Math.random() * evrenMesajlari.length)];
      resultDisplay.textContent = `Dileğin "${wish}" ${type === 'sansli' ? 'şans enerjisiyle' : 'evrenin akışına'} gönderildi. 🌌 ${mesaj}`;
    }
  }, 1000);
}
