
(function () {
  "use strict";

  /* ---------- 移动端导航折叠 ---------- */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  navToggle.addEventListener("click", function () {
    var open = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
  });
  // 点击锚点后收起菜单
  var navLinks = mainNav.querySelectorAll("a");
  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function () {
      if (window.innerWidth < 1024) {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "打开导航菜单");
      }
    });
  }

  /* ---------- Toast ---------- */
  var toast = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    if (toastTimer) { clearTimeout(toastTimer); }
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  /* ---------- 搜索 + 分类筛选 ---------- */
  var searchInput = document.getElementById("searchInput");
  var filterBtns = document.getElementById("filterBtns");
  var seriesGrid = document.getElementById("seriesGrid");
  var items = seriesGrid.querySelectorAll(".series-item");
  var emptyTip = document.getElementById("emptyTip");
  var currentCat = "all";

  function applyFilter() {
    var keyword = (searchInput.value || "").trim().toLowerCase();
    var shown = 0;
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var catMatch = (currentCat === "all") || item.getAttribute("data-cat").indexOf(currentCat) > -1;
      var text = (item.getAttribute("data-key") + " " + item.textContent).toLowerCase();
      var keyMatch = keyword === "" || text.indexOf(keyword) > -1;
      if (catMatch && keyMatch) {
        item.style.display = "";
        shown++;
      } else {
        item.style.display = "none";
      }
    }
    emptyTip.classList.toggle("show", shown === 0);
  }

  filterBtns.addEventListener("click", function (e) {
    var btn = e.target.closest(".tag-btn");
    if (!btn) { return; }
    var all = filterBtns.querySelectorAll(".tag-btn");
    for (var i = 0; i < all.length; i++) { all[i].classList.remove("active"); }
    btn.classList.add("active");
    currentCat = btn.getAttribute("data-cat");
    applyFilter();
  });

  searchInput.addEventListener("input", function () {
    applyFilter();
  });

  /* ---------- 点赞 ---------- */
  var likeBtn = document.getElementById("likeBtn");
  var likeLabel = document.getElementById("likeLabel");
  var likeCount = 128;
  var liked = false;
  likeBtn.addEventListener("click", function () {
    liked = !liked;
    likeCount = liked ? likeCount + 1 : likeCount - 1;
    likeLabel.textContent = "有用 " + likeCount;
    likeBtn.classList.toggle("liked", liked);
    likeBtn.setAttribute("aria-pressed", liked ? "true" : "false");
    showToast(liked ? "感谢你的反馈，已记录" : "已取消点赞");
  });

  /* ---------- 收藏 ---------- */
  var saveBtn = document.getElementById("saveBtn");
  var saveLabel = document.getElementById("saveLabel");
  var saved = false;
  saveBtn.addEventListener("click", function () {
    saved = !saved;
    saveLabel.textContent = saved ? "已收藏" : "收藏本页";
    saveBtn.classList.toggle("saved", saved);
    saveBtn.setAttribute("aria-pressed", saved ? "true" : "false");
    showToast(saved ? "已收藏本页，可稍后查看" : "已取消收藏");
  });

  /* ---------- 复制链接 ---------- */
  function copyLink() {
    var url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast("链接已复制到剪贴板");
      }, function () {
        showToast("复制失败，请手动复制地址栏链接");
      });
    } else {
      var ta = document.createElement("textarea");
      ta.value = url;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast("链接已复制到剪贴板");
      } catch (err) {
        showToast("复制失败，请手动复制地址栏链接");
      }
      document.body.removeChild(ta);
    }
  }
  document.getElementById("copyBtn").addEventListener("click", copyLink);
  document.getElementById("copyBtn2").addEventListener("click", copyLink);

  /* ---------- 分享提示 ---------- */
  var shareBtn = document.getElementById("shareBtn");
  shareBtn.addEventListener("click", function () {
    if (navigator.share) {
      navigator.share({
        title: "国精a一二 官网",
        text: "国精a一二产品系列与选型要点",
        url: window.location.href
      }).then(function () {
        showToast("分享已完成");
      }, function () {
        showToast("已取消分享");
      });
    } else {
      copyLink();
    }
  });

  /* ---------- FAQ 展开折叠 ---------- */
  var faqButtons = document.querySelectorAll(".faq-q");
  for (var j = 0; j < faqButtons.length; j++) {
    faqButtons[j].addEventListener("click", function () {
      var item = this.closest(".faq-item");
      var isOpen = item.classList.toggle("open");
      this.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  /* ---------- 需求入口弹窗 ---------- */
  var modal = document.getElementById("modal");
  var openModal = document.getElementById("openModal");
  var modalClose = document.getElementById("modalClose");
  openModal.addEventListener("click", function () {
    modal.classList.add("show");
    modalClose.focus();
  });
  modalClose.addEventListener("click", function () {
    modal.classList.remove("show");
    openModal.focus();
  });
  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.classList.remove("show");
      openModal.focus();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("show")) {
      modal.classList.remove("show");
      openModal.focus();
    }
  });

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById("toTop");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 420) {
      toTop.classList.add("show");
    } else {
      toTop.classList.remove("show");
    }
  }, { passive: true });
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
