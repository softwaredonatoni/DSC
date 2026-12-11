// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item "><a href="it-it_d-twain_1.4.html"><strong aria-hidden="true"></strong> IT-IT D-TWAIN 1.4</a><a class="toggle"><div>❱</div></a></li><li><ol class="section"><li class="chapter-item "><a href="1_premesse.html"><strong aria-hidden="true"></strong> 1 PREMESSE</a></li><li class="chapter-item "><a href="2_il_software.html"><strong aria-hidden="true"></strong> 2 IL SOFTWARE</a><a class="toggle"><div>❱</div></a></li><li><ol class="section"><li class="chapter-item "><a href="2.1_impostazioni.html"><strong aria-hidden="true"></strong> 2.1 IMPOSTAZIONI</a><a class="toggle"><div>❱</div></a></li><li><ol class="section"><li class="chapter-item "><a href="2.1.1_aggiungi_fotocamera.html"><strong aria-hidden="true"></strong> 2.1.1 AGGIUNGI FOTOCAMERA</a></li><li class="chapter-item "><a href="2.1.2_modifica_fotocamera.html"><strong aria-hidden="true"></strong> 2.1.2 MODIFICA FOTOCAMERA</a></li><li class="chapter-item "><a href="2.1.3_aggiungi_calibrazione.html"><strong aria-hidden="true"></strong> 2.1.3 AGGIUNGI CALIBRAZIONE</a></li><li class="chapter-item "><a href="2.1.4_modifica_calibrazione.html"><strong aria-hidden="true"></strong> 2.1.4 MODIFICA CALIBRAZIONE</a></li><li class="chapter-item "><a href="2.1.5_funzione_live_view.html"><strong aria-hidden="true"></strong> 2.1.5 FUNZIONE LIVE VIEW</a></li><li class="chapter-item "><a href="2.1.6_parametri_applicativi.html"><strong aria-hidden="true"></strong> 2.1.6 PARAMETRI APPLICATIVI</a></li></ol></li><li class="chapter-item "><a href="2.2_uso_di_dtwain_dal_pc_ufficio.html"><strong aria-hidden="true"></strong> 2.2 USO DI DTWAIN DAL PC UFFICIO</a></li></ol></li></ol></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split("#")[0];
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);
