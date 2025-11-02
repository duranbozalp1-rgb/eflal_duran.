// Hedef Tarih: Sevgilinin 18. Yaþ Günü (26 Mart 2026 - Gece 00:00)
// JavaScript'te aylar 0'dan baþlar (Mart = 2)
const targetDate = new Date("2026-03-26T00:00:00").getTime();

const countdownDisplay = document.getElementById("countdown-display");

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Eðer geri sayým bittiyse (Doðum Günü geldiyse)
    if (distance < 0) {
        // CSS'i atlayýp direkt doðum günü mesajýný göster
        countdownDisplay.style.display = 'block'; 
        countdownDisplay.innerHTML = "<h3 style='color: #c95d63; font-size: 2em; margin: 0;'>DOÐUM GÜNÜN KUTLU OLSUN SEVGÝLÝM! ??</h3>";
        clearInterval(interval);
        return;
    }

    // Zaman hesaplamalarý
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // HTML'deki span'leri güncelle (Baþa 0 eklemek için padStart kullandýk)
    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
}

// Geri sayýmý hemen baþlat
updateCountdown();

// Her saniye güncelle
const interval = setInterval(updateCountdown, 1000);