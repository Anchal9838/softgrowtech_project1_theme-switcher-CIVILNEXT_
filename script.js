

const themeToggle = document.getElementById("themeToggle");


const savedTheme = localStorage.getItem("civilnext-theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-theme");

    themeToggle.innerHTML =
        '<i class="fas fa-sun"></i><span>Light</span>';

}




themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-theme");


    // Check current theme

    const isDark =
        document.body.classList.contains("dark-theme");


    // Save theme in browser

    if (isDark) {

        localStorage.setItem(
            "civilnext-theme",
            "dark"
        );

    } else {

        localStorage.setItem(
            "civilnext-theme",
            "light"
        );

    }


    // Change button icon and text

    if (isDark) {

        themeToggle.innerHTML =
            '<i class="fas fa-sun"></i><span>Light</span>';

    } else {

        themeToggle.innerHTML =
            '<i class="fas fa-moon"></i><span>Dark</span>';

    }

});

