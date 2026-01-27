(function () {
  "use strict";

  /* ==============================
   * 1. Disable Right Click
   * ============================== */
  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  });

  /* ==============================
   * 2. Disable DevTools Shortcuts
   * ============================== */
  document.addEventListener("keydown", function (e) {
    if (
      e.key === "F12" ||
      (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(e.key)) ||
      (e.ctrlKey && e.key === "U")
    ) {
      e.preventDefault();
      return false;
    }
  });

  /* ==============================
   * 3. Detect DevTools Opened
   * ============================== */
  const DEVTOOLS_THRESHOLD = 160;

  setInterval(() => {
    const widthDiff = window.outerWidth - window.innerWidth;
    const heightDiff = window.outerHeight - window.innerHeight;

    if (widthDiff > DEVTOOLS_THRESHOLD || heightDiff > DEVTOOLS_THRESHOLD) {
      document.body.innerHTML = `
        <div style="
          display:flex;
          justify-content:center;
          align-items:center;
          height:100vh;
          font-family:Arial;
          background:#111;
          color:#fff;
          text-align:center;
        ">
          <div>
            <h2>⚠️ Developer Tools Detected</h2>
            <p>Vui lòng tắt DevTools để tiếp tục sử dụng.</p>
          </div>
        </div>
      `;
    }
  }, 1000);

  /* ==============================
   * 4. Anti Debugger (DevTools Lag)
   * ============================== */
  setInterval(() => {
    debugger;
  }, 500);

})();
