//Allowing users to switch from light mode to dark mode and vice versa. Showing the opposite mode on screen.

const toggleButton=
document.getElementById("theme-toggle");

function toggleTheme(){
    document.body.classList.toggle("dark-mode");
    const darkMode = document.body.classList.contains("dark-mode");
    toggleButton.setAttribute("aria-pressed", darkMode);

    if(darkMode){
        toggleButton.textContent = "Light Mode";
    } else {
        toggleButton.textContent = "Dark Mode";
    }
}
if (toggleButton){
    toggleButton.addEventListener("click", toggleTheme);
}

//Adding in a alert after user submission of DBT Tool Kit Check In
const dbtForm = document.getElementById("dbtForm");


if(dbtForm){
dbtForm.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Your DBT Check-In form has been submitted and released to the clouds! No one will be notified of what was shared. Thank you for taking time for yourself today <3");
});
}

//Adding in alert after user submission
const dbtherapyForm = document.getElementById("dbtherapyForm");

if(dbtherapyForm){
dbtherapyForm.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Thank you for your feedback!");
}); 
}