document.addEventListener("DOMContentLoaded", () => {
  const kaartElement = document.getElementById("kaart");
  if (!kaartElement || typeof L === "undefined") return;

  const kaart = L.map("kaart", {
    scrollWheelZoom: false,
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
  }).addTo(kaart);

  const polygon = L.polygon(
    [
      [51.316176, 4.662826],
      [51.322538, 4.688765],
      [51.326850, 4.718015],
      [51.327923, 4.717329],
      [51.343474, 4.719732],
      [51.343581, 4.720676],
      [51.357572, 4.723680],
      [51.370862, 4.719474],
      [51.370977, 4.720002],
      [51.371459, 4.719229],
      [51.382255, 4.716998],
      [51.376582, 4.677196],
      [51.376525, 4.674101],
      [51.375672, 4.670854],
      [51.374463, 4.655331],
      [51.372558, 4.654708],
      [51.371272, 4.655952],
      [51.370388, 4.655566],
      [51.370040, 4.655910],
      [51.368674, 4.657197],
      [51.368325, 4.658570],
      [51.364065, 4.664493],
      [51.362913, 4.665394],
      [51.362189, 4.666767],
      [51.360582, 4.669642],
      [51.357661, 4.670629],
      [51.355597, 4.663892],
      [51.353140, 4.664811],
      [51.353204, 4.663668],
      [51.351387, 4.661882],
      [51.350527, 4.658054],
      [51.346415, 4.653206],
      [51.344853, 4.650858],
      [51.342398, 4.654227],
      [51.340752, 4.650249],
      [51.340911, 4.649279],
      [51.340337, 4.648156],
      [51.339349, 4.647595],
      [51.325605, 4.658163],
      [51.321365, 4.659751],
      [51.318343, 4.661411],
      [51.316223, 4.662782],
    ],
    {
      color: "#B82819",
      fillColor: "#B82819",
      fillOpacity: 0.16,
      weight: 2.5,
    }
  )
    .addTo(kaart)
    .bindPopup("<strong>Regio Sint-Lenaarts</strong>");

  const hertekenKaart = () => {
    kaart.invalidateSize();
    kaart.fitBounds(polygon.getBounds(), { padding: [16, 16] });
  };

  hertekenKaart();
  window.addEventListener("load", hertekenKaart);
  setTimeout(hertekenKaart, 250);
});
