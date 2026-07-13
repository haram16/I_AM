// navbar.js 파일 내용
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIcon = document.getElementById("menu-icon");
  const navLinks = document.querySelectorAll(".nav-link");

  // 모바일 햄버거 메뉴 토글
  if (menuToggle && mobileMenu && menuIcon) {
    menuToggle.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.toggle("hidden");
      if (isHidden) {
        menuIcon.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
      } else {
        menuIcon.setAttribute("d", "M6 18L18 6M6 6l12 12");
      }
    });
  }

  // 현재 페이지 활성화 표시
  function highlightActiveLink() {
    const currentPath = window.location.pathname;
    const currentHash = window.location.hash;
    const currentFilename =
      currentPath.substring(currentPath.lastIndexOf("/") + 1) || "index.html";

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (!href) return;

      const [linkFile, linkHash] = href.split("#");
      const isSameFile =
        linkFile === currentFilename ||
        (linkFile === "" && currentFilename === "index.html");
      const isSameHash = !linkHash
        ? !currentHash
        : "#" + linkHash === currentHash;

      link.classList.remove(
        "text-lime-400",
        "font-bold",
        "border-b-2",
        "border-lime-400",
      );

      if (isSameFile && isSameHash) {
        link.classList.add("text-lime-400", "font-bold");
        if (!link.closest("#mobile-menu")) {
          link.classList.add("border-b-2", "border-lime-400");
        }
      }
    });
  }

  highlightActiveLink();
  window.addEventListener("hashchange", highlightActiveLink);

  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
    });
  }
});
