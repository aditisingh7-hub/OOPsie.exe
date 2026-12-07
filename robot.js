const robot = document.querySelector(".robot-wrap");
const adminLogin = document.querySelector(".admin-login");

if (robot && adminLogin) {

    adminLogin.addEventListener("mousemove", function(event) {

        const rect = adminLogin.getBoundingClientRect();

        const mouseX = event.clientX;
        const centerX = rect.left + rect.width / 2;

        let movement = (mouseX - centerX) / (rect.width / 2);

        // Gentle movement between -5 and +5 degrees
        let angle = movement * 10;

        robot.style.transform = `rotate(${angle}deg)`;

    });

    adminLogin.addEventListener("mouseleave", function() {

        robot.style.transform = "rotate(0deg)";

    });

}