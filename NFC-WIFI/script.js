const connectBtn = document.getElementById("connectBtn");
const statusText = document.getElementById("status");

connectBtn.addEventListener("click", () => {
  statusText.textContent = "กำลังเปิดการตั้งค่า Wi-Fi...";

  window.location.href =
    "intent:#Intent;action=android.settings.WIFI_SETTINGS;end";
});
