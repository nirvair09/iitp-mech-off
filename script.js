// THIS JAVASCRIPT FUNCTION IS FOR NEWS ANNOUNCEMENT

function scrollContent(containerId) {
    const containers = document.getElementById(containerId);
    const scrollContainer = containers.parentElement;
    const items = containers.querySelectorAll('.item');
    let index = 0;

    setInterval(() => {
        containers.style.transition = 'transform 1s ease-in-out';
        containers.style.transform = `translateY(-${index * items[0].offsetHeight}px)`;
        index++;

        if (index >= items.length) {
            setTimeout(() => {
                containers.style.transition = 'none';
                containers.style.transform = 'translateY(0)';
                index = 0;
            }, 2000);  // Adjust timing to match the transition duration
        }
    }, 2000);  // Scroll every 3 seconds
}

scrollContent('news-list');
scrollContent('events-list');


// FOR COUNTDOWN THE NUMBER 

document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.count');
    const speed = 1000; // The lower the slower
    let started = false;

    const updateCount = (counter) => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(() => updateCount(counter), 1);
        } else {
            counter.innerText = target;
        }
    };

    const startCounting = () => {
        counters.forEach(counter => updateCount(counter));
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !started) {
                startCounting();
                started = true;
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    observer.observe(document.querySelector('.schedule'));
});







