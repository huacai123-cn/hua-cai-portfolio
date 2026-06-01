(function () {
  "use strict";

  var warning = "作品仅供作品集浏览。未经 Hua Cai 书面许可，禁止保存、转载、二次上传或商用。";

  function protectMedia(el) {
    el.setAttribute("draggable", "false");
    el.setAttribute("controlslist", "nodownload noplaybackrate");
    el.setAttribute("disablepictureinpicture", "");
    el.addEventListener("dragstart", function (event) {
      event.preventDefault();
    });
  }

  document.querySelectorAll("img, video").forEach(protectMedia);

  document.addEventListener("contextmenu", function (event) {
    var target = event.target;
    if (target && target.closest && target.closest("img, video, canvas, iframe, .gi, figure")) {
      event.preventDefault();
      window.alert(warning);
    }
  });

  document.addEventListener("keydown", function (event) {
    var key = String(event.key || "").toLowerCase();
    var blocked =
      key === "f12" ||
      (event.ctrlKey && event.shiftKey && ["i", "j", "c"].indexOf(key) !== -1) ||
      (event.ctrlKey && ["s", "u"].indexOf(key) !== -1) ||
      (event.metaKey && ["s"].indexOf(key) !== -1);

    if (blocked) {
      event.preventDefault();
      window.alert(warning);
    }
  });

  document.addEventListener("copy", function (event) {
    var selection = String(window.getSelection ? window.getSelection() : "");
    if (selection.length > 80) {
      event.clipboardData.setData(
        "text/plain",
        selection + "\n\n© 2026 Hua Cai. 作品仅供作品集浏览，禁止未经许可转载或商用。"
      );
      event.preventDefault();
    }
  });
})();
