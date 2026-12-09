// HISTORIC F1 DRIVERS SCROLL EFFECT

document.addEventListener("DOMContentLoaded", function () {

    const historyFeature = document.querySelector(".history-feature");

    if (!historyFeature) {
        return;
    }

    const historyObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                historyFeature.classList.add("is-visible");
            } else {
                historyFeature.classList.remove("is-visible");
            }

        });

    }, {
        threshold: 0.4
    });

    historyObserver.observe(historyFeature);

});

