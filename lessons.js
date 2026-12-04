/* =====================================
   KRUSHIYO - LESSONS PAGE
   Complete JavaScript
===================================== */

const lessons = [
    {
        id: 1,
        title: "ශ්‍රී ලංකාවේ කෘෂි සංවර්ධනය",
        category: "foundation",
        categoryName: "මූලික පාඩම්",
        icon: "🌱",
        description: "කෘෂිකර්මයේ අර්ථය, වැදගත්කම සහ ප්‍රධාන අංශ පිළිබඳව අධ්‍යයනය කරමු.",
        topics: ["කෘෂිකර්මයේ අර්ථ දැක්වීම", "කෘෂිකර්මයේ වැදගත්කම", "කෘෂිකර්මයේ ප්‍රධාන අංශ", "ශ්‍රී ලංකාවේ කෘෂිකර්මාන්තය"],
        pdf: ""
    },
    {
        id: 2,
        title: "‌බෝග වගාවට දේශගුණයේ බලපෑම",
        category: "foundation",
        categoryName: "මූලික පාඩම්",
        icon: "🌍",
        description: "කෘෂිකර්මාන්තයට බලපාන පාරිසරික සාධක හඳුනාගනිමු.",
        topics: ["දේශගුණය සාදක", "කාලගුණය සාදක", "උපකරණ", "පාරිසරික බලපෑම්"],
        pdf: ""
    },
    {
        id: 3,
        title: "බෝග වගාවට පාංශු පරිසරයේ බලපැම",
        category: "soil",
        categoryName: "පාංශු විද්‍යාව",
        icon: "⛰️",
        description: "පසෙහි සංයුතිය සහ ශාක වර්ධනය සඳහා එහි වැදගත්කම අධ්‍යයනය කරමු.",
        topics: ["පසෙහි අර්ථ දැක්වීම", "ඛනිජ ද්‍රව්‍ය", "කාබනික ද්‍රව්‍ය", "පාංශු ජලය හා වාතය"],
        pdf: ""
    },
    {
        id: 4,
        title: "ශාක පෝෂණය",
        category: "soil",
        categoryName: "පාංශු විද්‍යාව",
        icon: "🏞️",
        description: "පාංශු වයනය, ව්‍යුහය සහ අනෙකුත් භෞතික ගුණාංග හඳුනාගනිමු.",
        topics: ["ශාක පෝෂණය හැදින වීම", "ශාක පෝෂණය නිදසුන් සහිතව විස්තර කිරීම"],
        pdf: ""
    },
    {
        id: 5,
        title: "බිම් සැකසීම",
        category: "crops",
        categoryName: "බෝග විද්‍යාව",
        icon: "🌾",
        description: "සාර්ථක බෝග වගාවක් සඳහා අවශ්‍ය මූලික කරුණු අධ්‍යයනය කරමු.",
        topics: ["මුලික බිම් සැකසීම හා අතුරු යාදගේම අර්ථ දක්වයි", "බිම් සැකසීම අදියර පෑහැදිලි කරයි", "වී වගාව සදහා බිම්සකන ආකාරය විස්තර කරන්න",],
        pdf: ""
    },
    {
        id: 6,
        title: "ජල සම්පාදනය සහ ජල වහනය",
        category: "crops",
        categoryName: "බෝග විද්‍යාව",
        icon: "🌧",
        description: "ශාක වර්ධනයට බලපාන සාධක සහ සංවර්ධන අවධි අධ්‍යයනය කරමු.",
        topics: ["ශාක වර්ධනය", "ශාක සංවර්ධනය", "වර්ධනයට බලපාන සාධක", "වර්ධන අවධි"],
        pdf: "c:\Users\dilank\Desktop\kushiyo\project 1\Grade 12 reference book (2).pdf"
    },
    {
        id: 7,
        title:"ශාක කායික විද්‍යාව",
        category: "technology",
        categoryName: "කෘෂි තාක්ෂණය",
        icon: "🥭",
        description: "ශාක ක්‍රියාවලි ප්‍රශස්ථාව පවත්වාගනිමින් උසස් අස්වෙන්නක් ලේබිමේ සුදන්ම ප්‍රදර්ශනය කරයි",
        topics: ["ප්‍රභාසංලේෂණය හදුන්වයි", "ශාක ශ්වසනය හදුන්වයි", "උත්සවේදන ක්‍රියාවලිය හදුන්වයි", ""],
        pdf: ""
    },
    {
        id: 8,
        title: "ශාක ප්‍රචාරණ",
        category: "technology",
        categoryName: "කෘෂි තාක්ෂණය",
        icon: "🌺",
        description: "කෘෂිකාර්මික කටයුතු සඳහා භාවිත කරන යන්ත්‍ර හා උපකරණ හඳුනාගනිමු.",
        topics: ["කෘෂිකාර්මික උපකරණ", "බිම් සකස් කිරීමේ යන්ත්‍ර", "බීජ වැපිරීමේ උපකරණ", "යන්ත්‍ර නඩත්තුව"],
        pdf: ""
    },
    {
        id: 9,
        title: "ශාක අභිජනනයs",
        category: "technology",
        categoryName: "කෘෂි තාක්ෂණය",
        icon: "🌶",
        description: "බෝග වගාවේ ජල භාවිතය සහ ජල කළමනාකරණ ක්‍රම අධ්‍යයනය කරමු.",
        topics: ["ශාක සඳහා ජලයේ වැදගත්කම", "වාරිමාර්ග ක්‍රම", "ජල සංරක්ෂණය", "ජල කළමනාකරණය"],
        pdf: ""
    },
    {   
        id: 10,
        title: "පිලිතතත්වයාටතේ බෝග වගාව",
        category: "technolgy",
        categoryName: "කෘෂි තාක්ෂණය",
        icon: "🍒",
        description: "සාර්ථක බෝග නිෂ්පාදනයක් ලබාගෑනීමට පාලිතපරිසර තත්ව සෙලසුම් කරයි",
        topics: ["බෝග වගාවේදී පරිසරත්ත්ව පලය වෑදගත්කම", "පරිසර තත්ව පාලනයට යොදාගන්න ආරක්‍ෂිත ව්‍යුහ", "සාර්ථක බෝග නිෂ්පාදනයක් සදහා පාලනය කර යුතු පාංශු හා පාරිසරික තත්ව"],
        pdf: ""
    },
    {
        id: 11,
        title: "නිර්පාංශු වගාව",
         category: "technolgy",
        categoryName: "කෘෂි තාක්ෂණය",
        icon: "🍄",
        description: "ප්‍රමාණාත්මක හා ගුණාත්මක අස්වනු සඳහා නිර්පාංශු වගා ක්‍රම සැලසුම් කරයි",
        topics: ["නිර්පාංශු වගාවේ වැදගත්කම පැහැදිලි කරයි.", "නිර්පාංශු වගා ක්‍රම.", "විවිධ නිර්පාංශු වගා පෝෂක මාධ්‍ය  තුළ සිදු කල හැකි ආකාරය."],
        pdf: ""
    }
];



/* ELEMENTS */

const lessonGrid = document.getElementById("lessonGrid");
const searchInput = document.getElementById("lessonSearch");
const clearSearch = document.getElementById("clearSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const resultsCount = document.getElementById("resultsCount");
const noResults = document.getElementById("noResults");

let currentFilter = "all";


/* DISPLAY LESSONS */

function displayLessons(data) {

    if (!lessonGrid) {
        console.error("lessonGrid element not found!");
        return;
    }

    lessonGrid.replaceChildren();

    resultsCount.textContent = `පාඩම් ${String(data.length).padStart(2, "0")}`;

    noResults.hidden = data.length > 0;

    data.forEach((lesson, index) => {

        const card = document.createElement("article");
        card.className = "lesson-card";
        card.style.animationDelay = `${index * 0.05}s`;

        const top = document.createElement("div");
        top.className = "card-top";

        const icon = document.createElement("div");
        icon.className = "lesson-icon";
        icon.textContent = lesson.icon;

        const number = document.createElement("span");
        number.className = "lesson-number";
        number.textContent = `LESSON ${String(lesson.id).padStart(2, "0")}`;

        top.append(icon, number);

        const category = document.createElement("div");
        category.className = "lesson-category";
        category.textContent = lesson.categoryName;

        const title = document.createElement("h3");
        title.textContent = lesson.title;

        const description = document.createElement("p");
        description.textContent = lesson.description;

        const bottom = document.createElement("div");
        bottom.className = "card-bottom";

        const type = document.createElement("span");
        type.className = "lesson-type";
        type.textContent = "📖 සිංහල මාධ්‍යය";

        const button = document.createElement("button");
        button.className = "lesson-view-btn";
        button.textContent = "පාඩම බලන්න →";

        button.addEventListener("click", () => {
            openLesson(lesson.id);
        });

        bottom.append(type, button);

        card.append(top, category, title, description, bottom);

        lessonGrid.appendChild(card);

    });

}


/* SEARCH */

function filterLessons() {

    const searchText = searchInput.value.trim().toLocaleLowerCase();

    const filtered = lessons.filter(lesson => {

        const searchMatch =
            lesson.title.toLocaleLowerCase().includes(searchText) ||
            lesson.description.toLocaleLowerCase().includes(searchText) ||
            lesson.categoryName.toLocaleLowerCase().includes(searchText);

        const categoryMatch =
            currentFilter === "all" ||
            lesson.category === currentFilter;

        return searchMatch && categoryMatch;

    });

    displayLessons(filtered);

    clearSearch.style.display = searchText ? "block" : "none";

}

if (searchInput) {
    searchInput.addEventListener("input", filterLessons);
}


/* CLEAR SEARCH */

if (clearSearch) {
    clearSearch.addEventListener("click", () => {
        searchInput.value = "";
        filterLessons();
        searchInput.focus();
    });
}


/* FILTER BUTTONS */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        filterLessons();

    });

});


/* LESSON MODAL */

const lessonModal = document.getElementById("lessonModal");
const modalOverlay = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");
const modalNumber = document.getElementById("modalNumber");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTopics = document.getElementById("modalTopics");
const modalPdf = document.getElementById("modalPdf");


function openLesson(id) {

    const lesson = lessons.find(item => item.id === id);

    if (!lesson || !lessonModal) return;

    modalNumber.textContent =
        `LESSON ${String(lesson.id).padStart(2, "0")}`;

    modalTitle.textContent = lesson.title;

    modalDescription.textContent = lesson.description;

    modalTopics.replaceChildren();

    lesson.topics.forEach(topic => {

        const li = document.createElement("li");
        li.textContent = topic;
        modalTopics.appendChild(li);

    });

    if (lesson.pdf) {

        modalPdf.href = lesson.pdf;
        modalPdf.target = "_blank";
        modalPdf.removeAttribute("aria-disabled");
        modalPdf.classList.remove("disabled");
        modalPdf.textContent = "📄 PDF සටහන් බලන්න";

    } else {

        modalPdf.href = "#";
        modalPdf.removeAttribute("target");
        modalPdf.setAttribute("aria-disabled", "true");
        modalPdf.classList.add("disabled");
        modalPdf.textContent = "📄 PDF සටහන් සූදානම් වෙමින්";

    }

    lessonModal.classList.add("open");
    lessonModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    modalClose.focus();

}


/* CLOSE MODAL */

function closeLesson() {

    if (!lessonModal) return;

    lessonModal.classList.remove("open");
    lessonModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

}

if (modalClose) {
    modalClose.addEventListener("click", closeLesson);
}

if (modalOverlay) {
    modalOverlay.addEventListener("click", closeLesson);
}

document.addEventListener("keydown", event => {

    if (event.key === "Escape") closeLesson();

});

if (modalPdf) {
    modalPdf.addEventListener("click", event => {

        if (modalPdf.getAttribute("aria-disabled") === "true") {
            event.preventDefault();
        }

    });
}


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* COPYRIGHT YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* INITIALIZE */

displayLessons(lessons);

console.log("KRUSHIYO: 8 Lessons Loaded Successfully!");
