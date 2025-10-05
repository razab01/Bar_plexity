const bodyTag = document.body;
const CHATBOT_API_URL = bodyTag.dataset.chatbotApi;
const SELECTED_SESSION = bodyTag.dataset.selectedSession;

const chatWindow = document.getElementById('chatWindow');
const chatForm = document.getElementById('chatForm');

// Scroll chat to bottom
function scrollToBottom() {
  chatWindow.scrollTop = chatWindow.scrollHeight;
}
scrollToBottom();

// Show bot typing
function showBotTyping() {
  const typingDiv = document.createElement('div');
  typingDiv.className = 'message bot';
  typingDiv.textContent = '🤖 Bot is thinking...';
  typingDiv.id = 'typingMessage';
  chatWindow.appendChild(typingDiv);
  scrollToBottom();
}

// Remove bot typing
function removeBotTyping() {
  const typingDiv = document.getElementById('typingMessage');
  if (typingDiv) typingDiv.remove();
}

// Handle sending new message
chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const input = chatForm.querySelector('input[name="message"]');
  const message = input.value.trim();
  if (!message) return;

  // Add user message
  const userDiv = document.createElement('div');
  userDiv.className = 'message user';
  userDiv.textContent = message;
  chatWindow.appendChild(userDiv);
  scrollToBottom();

  input.value = '';

  // Show bot typing
  showBotTyping();

  try {
    const response = await fetch(CHATBOT_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: message, session_id: SELECTED_SESSION })
    });
    const data = await response.json();
    removeBotTyping();

    // Show bot reply
    const botDiv = document.createElement('div');
    botDiv.className = 'message bot';
    botDiv.textContent = data.reply;
    chatWindow.appendChild(botDiv);
    scrollToBottom();
  } catch (err) {
    removeBotTyping();
    const botDiv = document.createElement('div');
    botDiv.className = 'message bot';
    botDiv.textContent = 'Error: Could not reach server.';
    chatWindow.appendChild(botDiv);
    scrollToBottom();
  }
});

// Delete chat
function deleteChat(event, sessionId) {
  event.stopPropagation();
  if (!confirm("Are you sure you want to delete this chat?")) return;

  fetch(`/delete-chat/${sessionId}`, { method: 'DELETE' })
    .then(res => {
      if (res.ok) {
        event.target.parentElement.remove();
      } else {
        alert("Failed to delete chat.");
      }
    });
}
