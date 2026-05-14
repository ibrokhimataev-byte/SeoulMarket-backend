console.log("Home frontend javascript file");

(function () {
  if (typeof anime === "undefined") return;

  anime
    .timeline({
      easing: "easeOutExpo",
      duration: 900,
    })
    .add({
      targets: ".admin-nav",
      opacity: [0, 1],
      translateY: [-18, 0],
    })
    .add(
      {
        targets: ".eyebrow, .hero-copy h1, .hero-copy p, .hero-actions a",
        opacity: [0, 1],
        translateY: [28, 0],
        delay: anime.stagger(90),
      },
      "-=520"
    )
    .add(
      {
        targets: ".dashboard-preview .metric-card, .pulse-core",
        opacity: [0, 1],
        scale: [0.86, 1],
        translateY: [26, 0],
        delay: anime.stagger(120),
      },
      "-=620"
    )
    .add(
      {
        targets: ".quick-card",
        opacity: [0, 1],
        translateY: [24, 0],
        delay: anime.stagger(100),
      },
      "-=520"
    );

  anime({
    targets: ".orbit-one",
    rotate: "360deg",
    duration: 22000,
    easing: "linear",
    loop: true,
  });

  anime({
    targets: ".orbit-two",
    rotate: "-360deg",
    duration: 18000,
    easing: "linear",
    loop: true,
  });

  anime({
    targets: ".pulse-dot",
    scale: [1, 1.35],
    opacity: [0.85, 1],
    delay: anime.stagger(220),
    duration: 1100,
    direction: "alternate",
    easing: "easeInOutSine",
    loop: true,
  });

  anime({
    targets: ".metric-card",
    translateY: function (_, index) {
      return index % 2 === 0 ? [0, -10] : [0, 10];
    },
    duration: 2800,
    delay: anime.stagger(260),
    direction: "alternate",
    easing: "easeInOutSine",
    loop: true,
  });
})();
