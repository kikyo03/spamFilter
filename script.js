const messageInput = document.getElementById("message-input");
const result = document.getElementById("result");
const checkMessageButton = document.getElementById("check-message-btn");

const helpRegex = /please help|assist me/i;
const dollarRegex = /[0-9]+\s*(?:hundred|thousand|million|billion)?\s+dollars/i;
const freeRegex = /(?:^|\s)fr[e3][e3] m[o0]n[e3]y(?:$|\s)/i;
const stockRegex = /(?:^|\s)[s5][t7][o0][c{[(]k [a@4]l[e3]r[t7](?:$|\s)/i;
const dearRegex = /(?:^|\s)d[e3][a@4]r fr[i1|][e3]nd(?:$|\s)/i;
const urgentRegex = /(?:^|\s)urg[e3]nt r[e3]ply(?:$|\s)/i;
const percentRegex = /(?:^|\s)[0-9]+\s*%/i;
const urlRegex = /(?:^|\s)https?:\/\/\S+/i;
const repeatWordRegex = /\b(\w+)\s+\1\b/i; // new

const denyList = [
  helpRegex,
  dollarRegex,
  freeRegex,
  stockRegex,
  dearRegex,
  urgentRegex,
  percentRegex,
  urlRegex,
  repeatWordRegex
];

const isSpam = (msg) => denyList.some((regex) => regex.test(msg));

// Highlight spam words in message
const highlightSpam = (msg) => {
  let highlightedMsg = msg;
  denyList.forEach((regex) => {
    highlightedMsg = highlightedMsg.replace(regex, (match) => `<mark>${match}</mark>`);
  });
  return highlightedMsg;
};

checkMessageButton.addEventListener("click", () => {
  if (messageInput.value === "") {
    alert("Please enter a message.");
    return;
  }

  if (isSpam(messageInput.value)) {
    result.innerHTML = `🚫 Oh no! This looks like a spam message:<br>${highlightSpam(messageInput.value)}`;
  } else {
    result.textContent = "✅ This message does not seem to contain any spam.";
  }

  messageInput.value = "";
});
