const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearChat");

const responses = [
  "Sure! I can help you with that.",
  "That's a great question. Here's what I recommend...",
  "Based on your request, I suggest starting with a clear plan.",
  "I can help you create websites, AI prompts, business ideas, and more.",
  "Try providing more details so I can generate a better response.",
  "Absolutely! Let's work on it together.",
  "This is a demo AI assistant for portfolio purposes.",
];

function addMessage(text, type) {
  const message = document.createElement("div");
  message.classList.add("message", type);
  message.innerText = text;

  chatBox.appendChild(message);

  chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
  const text = input.value.trim();

  if (text === "") return;

  addMessage(text, "user");

  input.value = "";

  setTimeout(() => {
    const reply = responses[Math.floor(Math.random() * responses.length)];

    addMessage(reply, "ai");
  }, 800);
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

clearBtn.addEventListener("click", () => {
  chatBox.innerHTML = `
        <div class="message ai">
            Hello 👋<br><br>
            How can I help you today?
        </div>
    `;
});
