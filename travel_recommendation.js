const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const resultsContainer = document.getElementById("results");

// Fetch travel recommendation data
async function getTravelData() {
  try {
    const response = await fetch("travel_recommendation_api.json");

    if (!response.ok) {
      throw new Error("Unable to load travel recommendation data.");
    }

    const data = await response.json();
    console.log("Travel data loaded:", data);
    return data;

  } catch (error) {
    console.error("Error fetching travel data:", error);

    resultsContainer.innerHTML = `
      <div class="message">
        Unable to load recommendation data.
      </div>
    `;

    return null;
  }
}

// Create recommendation card
function createCard(place) {
  return `
    <div class="result-card">
      <img
        src="${place.imageUrl}"
        alt="${place.name}"
        onerror="this.src='https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80'"
      >

      <div class="result-info">
        <h3>${place.name}</h3>
        <p>${place.description}</p>
        <button class="visit-btn">Visit</button>
      </div>
    </div>
  `;
}

// Display recommendations
function displayRecommendations(places) {
  resultsContainer.innerHTML = "";

  places.forEach(place => {
    resultsContainer.innerHTML += createCard(place);
  });
}

// Search logic
async function searchRecommendations() {
  const keyword = searchInput.value
    .trim()
    .toLowerCase();

  resultsContainer.innerHTML = "";

  if (keyword === "") {
    resultsContainer.innerHTML = `
      <div class="message">
        Please enter beach, temple, or country.
      </div>
    `;
    return;
  }

  const data = await getTravelData();

  if (!data) {
    return;
  }

  // BEACH / BEACHES
  if (
    keyword === "beach" ||
    keyword === "beaches" ||
    keyword.includes("beach")
  ) {
    displayRecommendations(data.beaches);
    return;
  }

  // TEMPLE / TEMPLES
  if (
    keyword === "temple" ||
    keyword === "temples" ||
    keyword.includes("temple")
  ) {
    displayRecommendations(data.temples);
    return;
  }

  // COUNTRY / COUNTRIES
  if (
    keyword === "country" ||
    keyword === "countries" ||
    keyword.includes("countr")
  ) {
    const countryResults = [];

    data.countries.forEach(country => {
      country.cities.forEach(city => {
        countryResults.push(city);
      });
    });

    displayRecommendations(countryResults);
    return;
  }

  // Search by actual country name, e.g. Japan, Australia, Brazil
  const matchingCountry = data.countries.find(
    country => country.name.toLowerCase() === keyword
  );

  if (matchingCountry) {
    displayRecommendations(matchingCountry.cities);
    return;
  }

  resultsContainer.innerHTML = `
    <div class="message">
      No recommendations found for "<strong>${keyword}</strong>".
      Try beach, temple, or country.
    </div>
  `;
}

// Clear search and results
function clearResults() {
  searchInput.value = "";
  resultsContainer.innerHTML = "";
  searchInput.focus();
}

// Button events
searchBtn.addEventListener("click", searchRecommendations);
clearBtn.addEventListener("click", clearResults);

// Allow Enter key to search
searchInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    searchRecommendations();
  }
});

// Contact form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  alert("Thank you! Your message has been submitted.");

  contactForm.reset();
});
