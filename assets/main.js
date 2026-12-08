/* 周转房点餐系统原型 — 公共交互 */
/* 注意：原型为静态演示，所有数据为示意，不连接后端 */

function toast(msg, type) {
  var t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.className = type === "err" ? "err" : "";
  t.style.display = "block";
  clearTimeout(t._timer);
  t._timer = setTimeout(function () { t.style.display = "none"; }, 2200);
}

function showModal(id) {
  var m = document.getElementById(id);
  if (m) m.classList.add("show");
}
function hideModal(id) {
  var m = document.getElementById(id);
  if (m) m.classList.remove("show");
}

/* 打开遮罩弹窗（接收元素或 id） */
document.addEventListener("click", function (e) {
  var opener = e.target.closest("[data-modal]");
  if (opener) {
    var m = document.getElementById(opener.getAttribute("data-modal"));
    if (m) m.classList.add("show");
  }
  var closer = e.target.closest("[data-close]");
  if (closer) {
    var mm = document.getElementById(closer.getAttribute("data-close"));
    if (mm) mm.classList.remove("show");
  }
});

/* 数量步进器 */
document.addEventListener("click", function (e) {
  var minus = e.target.closest(".stepper .st-minus");
  var plus = e.target.closest(".stepper .st-plus");
  if (minus || plus) {
    var box = (minus || plus).closest(".stepper");
    var numEl = box.querySelector(".st-num");
    var n = parseInt(numEl.textContent, 10) || 0;
    if (minus) n = Math.max(0, n - 1);
    if (plus) n = Math.min(99, n + 1);
    numEl.textContent = n;
    var card = box.closest("[data-max]");
    if (card) {
      var max = parseInt(card.getAttribute("data-max"), 10);
      if (n >= max) { plus.setAttribute("disabled", "disabled"); } else { plus.removeAttribute("disabled"); }
    }
    if (typeof window._afterStepper === "function") window._afterStepper();
  }
});
