function sendMessage() {
    let input = document.getElementById("user-input");
    let message = input.value.trim();
    if (message === "") return;

    let chatBox = document.getElementById("chat-box");

    let userDiv = document.createElement("div");
    userDiv.classList.add("user-message");
    userDiv.textContent = message;
    chatBox.appendChild(userDiv);

    // Bot response
    let botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    botDiv.textContent = getBotResponse(message);
    chatBox.appendChild(botDiv);

    // Scroll down
    chatBox.scrollTop = chatBox.scrollHeight;

    input.value = "";
}

function getBotResponse(input) {
    input = input.toLowerCase();

    if (input.includes("hod name")) {
        return "The HOD is Dr.Sathish.";
    } 
    else if (input.includes("timetable")) {
        return "";
    } 
    else if (input.includes("internal marks")) {
        return "Internal marks will be published next Monday.";
    }
    else if (input.includes("circular")) {
        return "Latest circular: College will remain closed on 15th August for Independence Day.";
    }
    else if (input.includes("library")) {
        return "Library is open from 9 AM to 5 PM on weekdays.";
    }
    else {
        return "Sorry, I don't have that information.";
    }
}
