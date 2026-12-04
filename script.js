function openAI() {
    document.getElementById("chatbox").style.display = "block";
}

function closeAI() {
    document.getElementById("chatbox").style.display = "none";
}

function sendMessage() {
    let input = document.getElementById("userInput");
    let message = input.value.trim();

    if (message === "") {
        return;
    }

    let chat = document.getElementById("chat-messages");

    // User message
    chat.innerHTML += `<p class="user">${message}</p>`;

    // AI reply
    let reply = getReply(message.toLowerCase());

    chat.innerHTML += `<p class="bot">${reply}</p>`;

    input.value = "";

    chat.scrollTop = chat.scrollHeight;
}

function getReply(message) {

    if (message.includes("event")) {
        return "We have exciting events like Umang, VibeWave, HackX, GoldenEve and more! Visit our Event Details page to explore.";
    }

    else if (message.includes("register") || message.includes("registration")) {
        return "You can register through our Registration Page. Keep your roll number and college email ready!";
    }

    else if (message.includes("umang")) {
        return "Umang is scheduled from 1 Dec to 3 Dec at the College Sports Ground.";
    }

    else if (message.includes("vibewave")) {
        return "VibeWave is scheduled for 15 Dec at the College Auditorium.";
    }

    else if (message.includes("hackx")) {
        return "HackX is scheduled for 20 Dec at the College Workshop Hall.";
    }

    else if (message.includes("contact")) {
        return "You can visit our Contact Us page to get contact information.";
    }

    else if (message.includes("hello") || message.includes("hi")) {
        return "Hello! 😊 Welcome to UNIFEST. Ask me anything about our college events!";
    }

    else if (message.includes("thank")) {
        return "You're welcome! 😊 Hope you enjoy UNIFEST!";
    }

    else if (message.includes("time") || message.includes("timing")) {
        return "Event timings are mentioned on our Event Details page.";
    }

    else {
        return "Sorry, I couldn't understand that. You can ask me about events, registration, timings or contact details.";
    }
<<<<<<< HEAD
}
=======
}
>>>>>>> d1b2c7e7898795282b0f3b4daf8508273e53b71c
