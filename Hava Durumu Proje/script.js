// 1. Şehirlerin Koordinat Listesi (API bu koordinatlara göre çalışıyor)
const cityCoordinates = {
    istanbul: { lat: 41.0082, lon: 28.9784 },
    ankara: { lat: 39.9199, lon: 32.8543 },
    izmir: { lat: 38.4189, lon: 27.1287 },
    antalya: { lat: 36.8841, lon: 30.7056 },
    erzurum: { lat: 39.9043, lon: 41.2679 }
};

// 2. Tavsiyeleri Getiren Ana Fonksiyon
async function getRecommendation() {
    // Seçilen şehri al
    const citySelect = document.getElementById("citySelector");
    const selectedCity = citySelect.value;
    
    // Şehrin koordinatlarını bul
    const coords = cityCoordinates[selectedCity];

    // API Adresi (URL) oluşturuyoruz
    // current_weather=true diyerek şu anki durumu istiyoruz
    const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;

    try {
        // İnternetten veriyi çek (Fetch)
        const response = await fetch(apiUrl);
        const data = await response.json();

        // Gelen veriden hava kodunu al (WMO kodu)
        const weatherCode = data.current_weather.weathercode;
        
        // Ekrana bas
        showResult(weatherCode);

    } catch (error) {
        console.error("Hata oluştu:", error);
        alert("Hava durumu alınamadı! İnternet bağlantını kontrol et.");
    }
}

// 3. Hava Koduna Göre Tavsiye Üreten Fonksiyon
function showResult(code) {
    const resultCard = document.getElementById("resultCard");
    const statusText = document.getElementById("weatherStatus");
    const icon = document.getElementById("weatherIcon");
    const recText = document.getElementById("recommendationText");

    // Open-Meteo Kodları: 
    // 0: Açık, 1-3: Bulutlu, 45-48: Sisli, 51-67: Yağmurlu, 71+: Karlı
    
    if (code === 0) {
        statusText.innerText = "Hava Güneşli ☀️";
        icon.innerText = "😎";
        recText.innerText = "Harika bir gün! Sahilde yürüyüş yap veya açık havada bir kahve iç.";
    } 
    else if (code >= 1 && code <= 3) {
        statusText.innerText = "Hava Parçalı Bulutlu ☁️";
        icon.innerText = "☁️";
        recText.innerText = "Fotoğraf çekmek için mükemmel ışık! Dışarı çık ama hırkanı al.";
    }
    else if (code >= 51 && code <= 67) {
        statusText.innerText = "Hava Yağmurlu 🌧️";
        icon.innerText = "☔";
        recText.innerText = "Battaniye modu! En sevdiğin filmi aç ve sıcak çikolata yap.";
    }
    else if (code >= 71) {
        statusText.innerText = "Hava Karlı ❄️";
        icon.innerText = "☃️";
        recText.innerText = "Sıkı giyin! Kardan adam yapma veya salep içme zamanı.";
    } 
    else {
        statusText.innerText = "Hava Biraz Karışık";
        icon.innerText = "🤷‍♂️";
        recText.innerText = "Evde kalıp yeni kodlar öğrenmek için güzel bir gün!";
    }

    // Sonuç kartını görünür yap
    resultCard.classList.remove("hidden");
}