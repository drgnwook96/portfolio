/* 화면 모드: 기본은 밝은 화면(light). 사용자가 버튼으로 바꾸면 그 선택을 기억함 */
(function () {
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") document.documentElement.setAttribute("data-theme", saved);
  } catch (e) { /* 저장소를 쓸 수 없는 환경은 기본값 유지 */ }
})();
