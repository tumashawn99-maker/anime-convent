// Countdown timer to March 7, 2026
(function () {
  var countdownEls = document.querySelectorAll(".countdown .value");
  if (!countdownEls.length) return;

  var target = new Date("2026-03-07T09:00:00+01:00"); // Approx. local time in Douala

  function updateCountdown() {
    var now = new Date();
    var diff = target.getTime() - now.getTime();

    if (diff <= 0) {
      document.querySelectorAll(".countdown .value").forEach(function (el) {
        el.textContent = "00";
      });
      return;
    }

    var totalSeconds = Math.floor(diff / 1000);
    var days = Math.floor(totalSeconds / (60 * 60 * 24));
    var hours = Math.floor((totalSeconds / (60 * 60)) % 24);
    var minutes = Math.floor((totalSeconds / 60) % 60);
    var seconds = Math.floor(totalSeconds % 60);

    var map = {
      days: days,
      hours: hours,
      minutes: minutes,
      seconds: seconds,
    };

    Object.keys(map).forEach(function (unit) {
      var el = document.querySelector('.countdown .value[data-unit="' + unit + '"]');
      if (!el) return;
      var value = map[unit];
      el.textContent = value < 10 ? "0" + value : String(value);
    });
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
})();

// Image fullscreen viewer
(function () {
  var viewer = document.getElementById("image-viewer");
  var viewerImg = document.getElementById("viewer-img");
  var closeBtn = document.getElementById("viewer-close");

  if (!viewer || !viewerImg || !closeBtn) return;

  function openViewer(src, alt) {
    viewerImg.src = src;
    viewerImg.alt = alt || "Fullscreen preview";
    viewer.classList.add("is-open");
    viewer.setAttribute("aria-hidden", "false");
  }

  function closeViewer() {
    viewer.classList.remove("is-open");
    viewer.setAttribute("aria-hidden", "true");
    viewerImg.src = "";
  }

  document.querySelectorAll(".click-fullscreen").forEach(function (img) {
    img.addEventListener("click", function () {
      openViewer(img.src, img.alt);
    });
  });

  closeBtn.addEventListener("click", closeViewer);

  viewer.addEventListener("click", function (evt) {
    if (evt.target === viewer) {
      closeViewer();
    }
  });

  document.addEventListener("keydown", function (evt) {
    if (evt.key === "Escape" && viewer.classList.contains("is-open")) {
      closeViewer();
    }
  });
})();


