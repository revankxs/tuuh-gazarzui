
const map = L.map('map').setView([25, 10], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Historical information (starter examples)
const historyData = {
    "United Kingdom": {
        1492: {
            title: "Kingdom of England",
            description: "In 1492, England was ruled by Henry VII, the first Tudor monarch. The Wars of the Roses had recently ended."
        },
        1800: {
            title: "Kingdom of Great Britain",
            description: "Britain was experiencing the Industrial Revolution and expanding its global empire."
        },
        2026: {
            title: "United Kingdom",
            description: "The United Kingdom is a modern constitutional monarchy."
        }
    },

    "France": {
        1492: {
            title: "Kingdom of France",
            description: "France was ruled by Charles VIII and was expanding its influence in Europe."
        },
        1800: {
            title: "French Republic",
            description: "France was under Napoleon Bonaparte following the French Revolution."
        },
        2026: {
            title: "France",
            description: "France is a modern republic and a member of the European Union."
        }
    }
};

// Load country boundaries
let countriesLayer;

fetch('https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson')
    .then(response => response.json())
    .then(data => {

        countriesLayer = L.geoJSON(data, {
            style: {
                color: '#d7bd82',
                weight: 1,
                fillColor: '#526b66',
                fillOpacity: 0.6
            },

            onEachFeature: function(feature, layer) {

                layer.on('click', function() {
                    const country = feature.properties.name;

                    showHistory(country);
                });

                layer.on('mouseover', function() {
                    layer.setStyle({
                        fillColor: '#d7bd82',
                        fillOpacity: 0.9
                    });
                });

                layer.on('mouseout', function() {
                    countriesLayer.resetStyle(layer);
                });
            }
        }).addTo(map);

    });

// Selected year
let selectedYear = 1492;

const slider = document.getElementById('yearSlider');
const yearDisplay = document.getElementById('year');

slider.addEventListener('input', function() {
    selectedYear = Number(this.value);
    yearDisplay.textContent = selectedYear;
});

// Country history
function showHistory(country) {

    const panel = document.getElementById('historyPanel');

    const countryHistory = historyData[country];

    if (!countryHistory) {
        panel.innerHTML = `
            <button onclick="closeHistory()">✕</button>
            <h2>${country}</h2>
            <p>No historical information has been added yet.</p>
            <p>Selected year: ${selectedYear}</p>
        `;
        return;
    }

    const availableYears = Object.keys(countryHistory)
        .map(Number)
        .sort((a, b) => a - b);

    const closestYear = availableYears.reduce((prev, curr) =>
        Math.abs(curr - selectedYear) < Math.abs(prev - selectedYear)
        ? curr : prev
    );

    const history = countryHistory[closestYear];

    panel.innerHTML = `
        <button onclick="closeHistory()">✕</button>
        <h2>${history.title}</h2>
        <p><strong>Selected year:</strong> ${selectedYear}</p>
        <p><strong>Historical record:</strong> ${closestYear}</p>
        <p>${history.description}</p>
    `;
}

function closeHistory() {
    document.getElementById('historyPanel').innerHTML = `
        <button onclick="closeHistory()">✕</button>
        <h2>Select a country</h2>
        <p>Click on a country to discover its history.</p>
    `;
}

// Timeline buttons
document.getElementById('back').onclick = () => {
    slider.value = Math.max(1000, Number(slider.value) - 100);
    slider.dispatchEvent(new Event('input'));
};

document.getElementById('forward').onclick = () => {
    slider.value = Math.min(2026, Number(slider.value) + 100);
    slider.dispatchEvent(new Event('input'));
};

document.getElementById('closePanel').onclick = closeHistory;
