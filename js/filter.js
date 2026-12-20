/*
 * filter.js
 *
 * Author:      WenyanLiu, Frank Lee (Jiang Li)
 * Website:     https://lijfrank.github.io/
 * Repository:  https://github.com/lijfrank-open/CAAI-Rank-Display/
 * License:     MIT License
*/

const filter = {
  currentFilter: "ALL",
  processedEntries: new Set(),

  init() {
    if (!window.location.hostname.startsWith("dblp")) {
      return;
    }

    this.createFilterButtons();
    this.bindEvents();
    this.setupInfiniteScrollHandler();
  },

  createFilterButtons() {
    const filterDiv = document.createElement("div");
    filterDiv.className = "caai-filter";
    filterDiv.innerHTML = `
      <button data-rank="ALL" class="active">ALL</button>
      <button data-rank="T1">CAAI-T1</button>
      <button data-rank="T2">CAAI-T2</button>
      <button data-rank="T3">CAAI-T3</button>
    `;
    document.body.appendChild(filterDiv);
  },

  setupInfiniteScrollHandler() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.applyFilter(true);
        }
      });
    });

    const trigger = document.querySelector("#completesearch-publs");
    if (trigger) {
      observer.observe(trigger);
    }

    window.addEventListener(
      "scroll",
      this.debounce(() => {
        this.applyFilter(true);
      }, 200),
    );
  },

  applyFilter(preserveExisting = false) {
    const entries = document.querySelectorAll(
      "#completesearch-publs > div > ul > li",
    );
    entries.forEach((entry) => {
      const entryId = entry.querySelector("a")?.href || entry.innerHTML;
      if (this.processedEntries.has(entryId) && preserveExisting) {
        return;
      }

      this.processedEntries.add(entryId);

      const hasCAAIT1 = entry.textContent.includes("CAAI-T1");
      const hasCAAIT2 = entry.textContent.includes("CAAI-T2");
      const hasCAAIT3 = entry.textContent.includes("CAAI-T3");

      let shouldShow = false;

      if (this.currentFilter === "ALL") {
        shouldShow = true;
      } else if (this.currentFilter === "T3" && hasCAAIT3) {
        shouldShow = true;
      } else if (this.currentFilter === "T2" && hasCAAIT2) {
        shouldShow = true;
      } else if (this.currentFilter === "T1" && hasCAAIT1) {
        shouldShow = true;
      }

      const currentlyVisible = entry.style.display !== "none";
      if (currentlyVisible !== shouldShow || !preserveExisting) {
        entry.style.display = shouldShow ? "" : "none";
      }
    });
  },

  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  bindEvents() {
    document.querySelector(".caai-filter").addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") {
        document.querySelectorAll(".caai-filter button").forEach((btn) => {
          btn.classList.remove("active");
        });
        e.target.classList.add("active");

        this.currentFilter = e.target.dataset.rank;
        this.applyFilter(false);
      }
    });
  },
};
