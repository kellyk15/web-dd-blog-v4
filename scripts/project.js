// https://claude.ai/chat/e93c6d49-c98e-47a8-bd96-41126a36563c
// const projectImage = document.querySelector('.project-image-container img');
// const sections = document.querySelectorAll('.project-item-section');

// if (projectImage && sections.length > 0) {
//     const images = [
//         '../images/project/project-01.png',
//         '../images/project/project-02.png',
//         '../images/project/project-03.png',
//         '../images/project/project-04.png',
//         '../images/project/project-05.png',
//         '../images/project/project-06.png',
//         '../images/project/project-07.png',
//         '../images/project/project-08.png',
//         '../images/project/project-09.png',
//         '../images/project/project-10.png',
//     ];

//     const observer = new IntersectionObserver((entries) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 const index = Array.from(sections).indexOf(entry.target);
//                 projectImage.style.opacity = '0';

//                 setTimeout(() => {
//                     projectImage.src = images[index];
//                     projectImage.style.opacity = '1';
//                 }, 200);
//             }
//         });
//     }, {
//         threshold: 0.5,
//         rootMargin: '0px 0px -300px 0px' // wacht tot section 200px in beeld is
//     });

//     sections.forEach(section => observer.observe(section));
// }

// https://claude.ai/chat/eb81ce01-6174-4646-8315-fa2b6f8f33e7
const projectImage = document.querySelector('.project-image-container img');
const sections = document.querySelectorAll('.project-item-section');
const scrollContainer = document.getElementById('vakken-container');

if (projectImage && sections.length > 0) {
    let currentIndex = -1;

    function getActiveSection() {
        const middle = window.innerHeight / 2;
        let closest = null;
        let closestDistance = Infinity;

        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            const sectionMiddle = rect.top + rect.height / 2;
            const distance = Math.abs(sectionMiddle - middle);

            if (distance < closestDistance) {
                closestDistance = distance;
                closest = index;
            }
        });

        return closest;
    }

    function updateImage(index) {
        if (index === currentIndex) return;
        currentIndex = index;

        projectImage.style.opacity = '0';
        setTimeout(() => {
            projectImage.src = sections[index].querySelector('.section-inline-img').src;
            projectImage.style.opacity = '1';
        }, 200);
    }

    scrollContainer.addEventListener('scroll', () => {
        const active = getActiveSection();
        if (active !== null) updateImage(active);
    });

    updateImage(getActiveSection());
}