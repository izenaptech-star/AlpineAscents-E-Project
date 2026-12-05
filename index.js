const cardsParent = document.getElementById("cardsParent");
const cards = [
  {
    id: 1,
    image: "./Images/safety.jpg",
    title: "Hazard & Safety",
    desc: "Hazards and Safety is playing most important Role.",
    fullDesc: "Safety in climbing relies on proper gear, solid training, constant focus, and clear communication between partners. Climbers wear well-fitted harnesses, helmets, and climbing shoes, and they inspect ropes, knots, carabiners, and anchors before every climb to catch wear or mistakes early.",
    btn: "More",
   
  },
  {
    id: 2,
    image: "./Images/orgamizations.jpg",
    title: "Organizations",
    desc: "Multiple organizations are working and practicing climbing.",
    fullDesc: "Good organization in climbing keeps you safe, saves energy, and speeds up transitions at the crag or gym. Keep your gear sorted logically—such as grouping quickdraws, cams, and nuts on your harness or gear loops by size and purpose—so you can grab the right piece without looking down.",
    btn: "More",
  },
  {
    id: 3,
    image: "./Images/world records.jpg",
    title: "World Records",
    desc: "Some peoples have their records in mountaineering.",
    fullDesc: "Mountaineering world records push human endurance to extreme heights, highlighted by Kami Rita Sherpa reaching the summit of Mount Everest a record 32 times in May 2026 and Lhakpa Sherpa leading women with 11 summits on the same day.",
    btn: "More",
  },
    {
    id: 4,
    image: "./Images/success.jpg",
    title: "Success Stories",
    desc: "Success is a journey not a destination,is a real world.",
    fullDesc: "Mountaineering success stories highlight human grit, preparation, and teamwork in extreme environments. In 1953, Sir Edmund Hillary and Tenzing Norgay became the first to confirm a summit of Mount Everest, setting a benchmark for high-altitude endurance.",
    btn: "More",
  },
  {
    id: 5,
    image: "./Images/guidelines.jpg",
    title: "Guidelines",
    desc: "Information and guidelines are strong component of every climber.",
    fullDesc: "Mountaineering requires strict adherence to safety protocols, physical preparation, and environmental stewardship to navigate unpredictable high-altitude conditions safely. Before any expedition, climbers must acclimatize gradually to prevent altitude sickness, train their cardiovascular endurance, and check weather forecasts and avalanche risks thoroughly.",
    btn: "More",
  },
  {
    id: 6,
    image: "./Images/developments.jpg",
    title: "Developments",
    desc: "Developers are working on finding the easiest way to climb on top.",
    fullDesc: "Mountaineering has evolved from a perilous, expedition-style pursuit reliant on heavy wool clothing and hemp ropes into a highly technical, data-driven discipline. Today, breakthroughs in lightweight materials.",
    btn: "More",
  },
];

cards.forEach((card) => {
  let child = `<div id="card">
                <img src="${card.image}" alt="">
                <h2>${card.title}</h2>
                <p>${card.desc}</p>
                <a href="details.html?productId=${card.id}"><button>${card.btn}</button></a>
            </div>`;
    cardsParent.innerHTML += child;
});

// Visitor Counter
let visitors = localStorage.getItem("totalVisitors") || 0;

// Check whether this browser tab has already counted this visit
if (!sessionStorage.getItem("visited")) {

    visitors++;

    localStorage.setItem("totalVisitors", visitors);

    sessionStorage.setItem("visited", "true");
}

// GeoLocation API

function getLocation() {

    let status = document.getElementById("locationStatus");

    if (navigator.geolocation) {

        status.innerHTML = "Fetching your location...";

        navigator.geolocation.getCurrentPosition(

            function (position) {

                let lat = position.coords.latitude;
                let lon = position.coords.longitude;
                let accuracy = position.coords.accuracy;

                document.getElementById("locationStatus").innerHTML =
                    "Your Location Successfully Detected!";

                document.getElementById("latitude").innerHTML =
                    "Latitude: " + lat;

                document.getElementById("longitude").innerHTML =
                    "Longitude: " + lon;

                document.getElementById("accuracy").innerHTML =
                    "Accuracy: " + Math.round(accuracy) + " meters";

                let map = document.getElementById("mapLink");

                map.href =
                    `https://www.google.com/maps?q=${lat},${lon}`;

                map.style.display = "inline-block";
            },

            function (error) {

                if (error.code === error.PERMISSION_DENIED) {
                    status.innerHTML = "Please allow location permission.";
                }
                else if (error.code === error.POSITION_UNAVAILABLE) {
                    status.innerHTML = "Location information unavailable.";
                }
                else if (error.code === error.TIMEOUT) {
                    status.innerHTML = "Location request timed out.";
                }
                else {
                    status.innerHTML = "Unable to detect location.";
                }
            }
        );

    } else {

        status.innerHTML = "Geolocation is not supported by your browser.";
    }
}

document.getElementById("visitorCount").innerText = visitors;
