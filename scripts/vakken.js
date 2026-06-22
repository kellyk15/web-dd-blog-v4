const vakken = [
    {
        titel: "Sprint 0",
        datum: "2 – 13 februari · 2 weken · onderdeel van meesterschap (10 ects)",
        beschrijving: "Placeholder",
        geleerd: "Placeholder",
        img: "../images/project/project-01.png",
        link: "https://kellyk15.github.io/web-dd-kelly/"
    },
    {
        titel: "BT",
        datum: "16 – 20 februari · 1 week · 5 ects",
        beschrijving: "Placeholder",
        geleerd: "Placeholder",
        img: "../images/project/project-02.png",
        link: "https://kellyk15.github.io/web-dd-bt-kelly/"
    },
    {
        titel: "CSS",
        datum: "16 – 20 februari · 1 week · 5 ects",
        beschrijving: "Placeholder",
        geleerd: "Placeholder",
        img: "../images/project/project-03.png",
        link: "https://kellyk15.github.io/web-dd-css-to-the-rescue/"
    },
    {
        titel: "Hackathon",
        datum: "23 – 26 maart · 1 week · onderdeel van meesterschap (10 ects)",
        beschrijving: "Placeholder",
        geleerd: "Placeholder",
        img: "../images/project/project-04.png",
        link: "https://jooosty.github.io/Space-Potatoes/"
    },
    {
        titel: "HCD",
        datum: "30 maart – 8 mei · 5 weken · 5 ects",
        beschrijving: "Placeholder",
        geleerd: "Placeholder",
        img: "../images/project/project-05.png",
        link: "https://kellyk15.github.io/web-dd-hcd/"
    },
    {
        titel: "API",
        datum: "30 maart – 8 mei · 5 weken · 5 ects",
        beschrijving: "Placeholder",
        geleerd: "Placeholder",
        img: "../images/project/project-06.png",
        link: "https://kunstvangst.onrender.com/"
    },
    {
        titel: "Meesterproef",
        datum: "18 mei – ca. 23 juni · 6 weken · onderdeel van meesterschap (10 ects)",
        beschrijving: "Placeholder",
        geleerd: "Placeholder",
        img: "../images/project/project-07.png",
        link: "https://vlekkeloos-meesterproef.onrender.com/onboarding/welkom"
    },
];

const vakkenContainer = document.getElementById('vakken-container');

if (vakkenContainer) {
    vakken.forEach(vak => {
        const section = document.createElement('section');
        section.className = 'project-item-section';
        section.innerHTML = `
            <img class="section-inline-img" src="${vak.img}" alt="${vak.titel}">
            <h2 class="works-subheading">${vak.titel}</h2>
            <p class="project-date">${vak.datum}</p>
            <div class="context-info">
                <h3 class="works-subheading-2">Beschrijving</h3>
                <p>${vak.beschrijving}</p>
                <h3 class="works-subheading-2">Wat ik heb geleerd</h3>
                <p>${vak.geleerd}</p>
            </div>
            <button class="button-v1 project-btn">
                <a href="${vak.link}" target="_blank" rel="noopener noreferrer">bekijk project</a>
            </button>
        `;
        vakkenContainer.appendChild(section);
    });
}