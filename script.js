const API_KEY = "AQ.Ab8RN6L7EeOU0TlEtawGhrflrtVkucPDRIEAxXJkEkDF22rOhQ";

async function ask() {
  const input = document.getElementById("text");
  const chat = document.getElementById("chat");
  const question = input.value.trim();

  if (!question) return;

  chat.innerHTML += `<p>YOU: ${question}</p>`;
  input.value = "";

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.7-flash:generateContent?key=" + API_KEY,
      {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: "You are JARVIS, a futuristic helpful AI assistant. Call the user Boss. Answer clearly and briefly. User: " + question
            }]
          }]
        })
      }
    );

    const data = await response.json();
    const answer = data.candidates?.[0]?.content?.parts?.[0]?.text
      || "Sorry Boss, I couldn't get a response.";

    chat.innerHTML += `<p>JARVIS: ${answer}</p>`;
    chat.scrollTop = chat.scrollHeight;

    speechSynthesis.speak(new SpeechSynthesisUtterance(answer));

  } catch (error) {
    chat.innerHTML += `<p>JARVIS: Connection error.</p>`;
    console.error(error);
  }
}
