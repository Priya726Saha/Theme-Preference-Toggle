const savedtheme = localStorage.getItem('theme');

if (savedtheme) {
    applytheme(savedtheme);
}
else {
    applytheme(window.matchMedia('(prefers-color-scheme:dark)').matches ? "dark" : "light");
}

function applytheme(theme) {
    document.body.classList.remove("light", "dark"); //remove both first
    document.body.classList.add(theme); //add selected
}

window.matchMedia("(prefers-color-scheme:dark)").addEventListener("change", function () {
    if (!localStorage.getItem("theme")) {
        applytheme(window.matchMedia('(prefers-color-scheme:dark)').matches ? "light" : "dark");
    }
});

let btn = document.querySelector("button");

btn.addEventListener("click", function () {
    const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
    applytheme(newTheme);
    localStorage.setItem("theme", newTheme);

});