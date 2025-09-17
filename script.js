document.addEventListener('DOMContentLoaded', function() {
    
    // --- Dropdown Menu Logic ---
    const dropbtn = document.querySelector('.dropbtn');
    if (dropbtn) {
        dropbtn.addEventListener('click', function(event) {
            event.preventDefault(); // Always prevent default for the dropdown button
            document.getElementById("myDropdown").classList.toggle("show");
        });
    }

    // Close the dropdown menu if the user clicks outside of it
    window.addEventListener('click', function(event) {
        if (!event.target.closest('.dropdown')) {
            var dropdowns = document.getElementsByClassName("dropdown-content");
            for (var i = 0; i < dropdowns.length; i++) {
                var openDropdown = dropdowns[i];
                if (openDropdown.classList.contains('show')) {
                    openDropdown.classList.remove('show');
                }
            }
        }
    });

    // --- "How it works" Guide Toggler on index.html ---
    const hiringButton = document.querySelector('.buttont button:nth-child(1)');
    const findingWorkButton = document.querySelector('.buttont button:nth-child(2)');
    const hiringGuide = document.getElementById('hiring-guide');
    const freelancerGuide = document.getElementById('freelancer-guide');

    // Check if these elements exist on the current page before adding listeners
    if (hiringButton && findingWorkButton && hiringGuide && freelancerGuide) {
        hiringButton.addEventListener('click', () => {
            hiringGuide.classList.add('is-visible');
            freelancerGuide.classList.remove('is-visible');
        });

        findingWorkButton.addEventListener('click', () => {
            hiringGuide.classList.remove('is-visible');
            freelancerGuide.classList.add('is-visible');
        });
    }
});