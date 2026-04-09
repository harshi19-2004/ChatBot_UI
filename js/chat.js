document.addEventListener("DOMContentLoaded", () => {

  const input = document.querySelector(".input-box input");
  const sendBtn = document.querySelector(".input-box button");
  const hero = document.querySelector(".hero");

  // Create messages container dynamically
  const main = document.querySelector(".main");
  const msgContainer = document.createElement("div");
  msgContainer.classList.add("messages");
  main.insertBefore(msgContainer, document.querySelector(".input-container"));

  // Sample AI responses
  const responses = [
    "That’s a great question 🔥",
    "Here’s a simple explanation for you.",
    "Let me break it down step by step.",
    "Interesting! Here's what you need to know.",
    "Sure — here’s a clean answer."
  ];

  // ADD MESSAGE
  function addMessage(text, type) {

    // Hide hero when chat starts
    if (hero) hero.style.display = "none";

    const msg = document.createElement("div");
    msg.classList.add("msg", type);
    msg.innerText = text;

    msgContainer.appendChild(msg);
    scrollBottom();
  }

  // SCROLL
  function scrollBottom() {
    msgContainer.scrollTop = msgContainer.scrollHeight;
  }

  // TYPING INDICATOR
  function showTyping() {
    const typing = document.createElement("div");
    typing.classList.add("msg", "ai", "typing");
    typing.innerHTML = "Typing...";
    typing.id = "typing";
    msgContainer.appendChild(typing);
    scrollBottom();
  }

  function removeTyping() {
    const typing = document.getElementById("typing");
    if (typing) typing.remove();
  }

  // BOT REPLY (WITH TYPE EFFECT)
  function botReply() {

    showTyping();

    setTimeout(() => {
      removeTyping();

      const reply = responses[Math.floor(Math.random() * responses.length)];

      const msg = document.createElement("div");
      msg.classList.add("msg", "ai");

      msgContainer.appendChild(msg);

      let i = 0;
      const interval = setInterval(() => {
        msg.innerText += reply.charAt(i);
        i++;
        if (i >= reply.length) clearInterval(interval);
      }, 25);

      scrollBottom();

    }, 1200);
  }

  // SEND MESSAGE
  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    input.value = "";

    botReply();
  }

  // EVENTS
  sendBtn.addEventListener("click", sendMessage);

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    }
  });

  // AUTO RESIZE INPUT
  input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = input.scrollHeight + "px";
  });

  // CARD CLICK → SEND MESSAGE
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
      const text = card.querySelector("h4").innerText;
      addMessage(text, "user");
      botReply();
    });
  });

});