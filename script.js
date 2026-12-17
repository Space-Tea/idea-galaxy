
// =================================
// IDEA GALAXY - MAIN JAVASCRIPT
// =================================


// 1. Galaxy data

const galaxies = {
    science: {
        name: "Science",
        description: "Explore the natural world.",
        planets: ["Biology", "Medicine", "Physics", "Chemistry"]
    },

    technology: {
        name: "Technology",
        description: "Discover human innovation.",
        planets: ["Artificial Intelligence", "Engineering", "Computer Science"]
    },

    business: {
        name: "Business",
        description: "Explore ideas and enterprises.",
        planets: ["Entrepreneurship", "Management", "Strategy"]
    },

    finance: {
        name: "Finance",
        description: "Understand money and markets.",
        planets: ["Investing", "Banking", "Economics"]
    }
};


// 2. Select HTML elements

const galaxyCards = document.querySelectorAll(".galaxy-card");
const mainSection = document.querySelector("#universe");


// 3. Open a galaxy

function openGalaxy(galaxyId) {

    const galaxy = galaxies[galaxyId];

    if (!galaxy) return;

    const planetList = galaxy.planets
        .map(planet => `<li class="planet-card">${planet}</li>`)
        .join("");

    mainSection.innerHTML = `
        <button id="back-button">← Back to Universe</button>

        <h2>${galaxy.name}</h2>

        <p>${galaxy.description}</p>

        <h3>Planets</h3>

        <ul class="planet-list">
            ${planetList}
        </ul>
    `;

    document
        .querySelector("#back-button")
        .addEventListener("click", returnToUniverse);
}


// 4. Return to the Universe

function returnToUniverse() {

    mainSection.innerHTML = `
        <h2>Your Universe</h2>

        <p>
            Every idea has a place.
            Every connection has a meaning.
        </p>

        <div id="galaxy-grid">

            <article class="galaxy-card" data-galaxy="science">
                <h3>Science</h3>
                <p>Explore the natural world.</p>
            </article>

            <article class="galaxy-card" data-galaxy="technology">
                <h3>Technology</h3>
                <p>Discover human innovation.</p>
            </article>

            <article class="galaxy-card" data-galaxy="business">
                <h3>Business</h3>
                <p>Explore ideas and enterprises.</p>
            </article>

            <article class="galaxy-card" data-galaxy="finance">
                <h3>Finance</h3>
                <p>Understand money and markets.</p>
            </article>

        </div>
    `;

    activateGalaxyCards();
}


// 5. Activate galaxy cards

function activateGalaxyCards() {

    const cards = document.querySelectorAll(".galaxy-card");

    cards.forEach(card => {

        card.addEventListener("click", () => {

            const galaxyId = card.dataset.galaxy;

            openGalaxy(galaxyId);

        });

    });
}


// 6. Start the application

activateGalaxyCards();
