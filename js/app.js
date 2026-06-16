document.addEventListener("DOMContentLoaded", function() {
    const fadersLeft = document.querySelectorAll('.fade-in-left');
    const fadersRight = document.querySelectorAll('.fade-in-right');

    const appearOptions = {
        threshold: 0.5,  // Adjust this value based on when you want the animation to trigger
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadersLeft.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    fadersRight.forEach(fader => {
        appearOnScroll.observe(fader);
    });
});