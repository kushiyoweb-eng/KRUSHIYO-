/* KRUSHIYO LANGUAGE SYSTEM */

const translations = {
    si: {
        home: "මුල් පිටුව",
        lessons: "පාඩම්",
        resources: "සියලුම පාඩම්",
        about: "අපි ගැන"
    },
    en: {
        home: "Home",
        lessons: "Lessons",
        resources: "All Lessons",
        about: "About Us"
    }
};

const languageSelect = document.getElementById("languageSelect");

function changeLanguage(language) {
    document.documentElement.lang = language;

    document.querySelectorAll(".nav-links a").forEach((link, index) => {
        const keys = ["home", "lessons", "resources", "about"];
        if (translations[language][keys[index]]) {
            link.textContent = translations[language][keys[index]];
        }
    });

    localStorage.setItem("krushiyoLanguage", language);
}

if (languageSelect) {
    const savedLanguage =
        localStorage.getItem("krushiyoLanguage") || "si";

    languageSelect.value = savedLanguage;
    changeLanguage(savedLanguage);

    languageSelect.addEventListener("change", function () {
        changeLanguage(this.value);
    });
}
