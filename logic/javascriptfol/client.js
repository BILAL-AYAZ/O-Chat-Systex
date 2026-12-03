/*const socket = io('http://localhost:3000');
let fname = "";
const form = document.querySelector("#send-container");
const messageInput = document.querySelector("#messageinp");
const messageContainer = document.querySelector(".container");
const nameInput = document.querySelector("#user-name");
const blurContent = document.querySelector(".blur")

socket.on('user-joined', fname => {
    append(`${fname} Joinend The Chat`, "right")
})
socket.on('receive', data => {
    append(`${fname}: ${data.message}`, 'left')
});

socket.on('left', fname => {
    append(`${fname}Left The Chat`, 'left')
});
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = messageInput.value;
    append(`You: ${message}`, "right");
    socket.emit('send', message);
    messageInput.value = ""
})
nameInput.addEventListener('keydown', (evt) => {
    if (evt.key === 'Enter') {
        fname = nameInput.value;
        socket.emit('new-user-joined', fname);
        console.log(fname)
        nameInput.classList.add("hide");
        blurContent.classList.add("hide")
    }
})
var audio = new Audio('logic/tick.mp3.mp3')
const append = (message, position) => {
    const messageElement = document.createElement('div');
    messageElement.innerText = message;
    messageElement.classList.add('message');
    messageElement.classList.add(position);
    messageContainer.append(messageElement);
    if (position === 'left') {
        audio.play();
    }
}*/
const socket = io('http://localhost:3000', {
  transports: ['websocket', 'polling']
});

const adver = document.querySelector('.advertising');
const signInModal = document.querySelector('.sign-in');
const nameInput = document.querySelector('#user-name');
const mainApp = document.querySelector('.all');

const form = document.querySelector('#send-container');
const messageInput = document.querySelector('#messageInp');
const messageContainer = document.querySelector('.container');

const audio = new Audio('logic/facebook.mp3');

let fname = '';

function appendMessage(text, position) {
  if (!messageContainer) return;
  const messageElement = document.createElement('div');
  messageElement.textContent = text;
  messageElement.classList.add('message', position);
  messageContainer.appendChild(messageElement);
  messageContainer.scrollTop = messageContainer.scrollHeight;

  if (position === 'left') {
    audio.play().catch(() => {});
  }
}

setTimeout(() => {
  if (adver) adver.classList.add('hide');
  if (signInModal) signInModal.classList.remove('hide');
  if (nameInput) nameInput.focus();
}, 2100);

if (nameInput) {
  nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.keyCode === 13) {
      e.preventDefault();
      const enteredName = nameInput.value.trim();
      if (!enteredName) return;

      fname = enteredName;
      socket.emit('new-user-joined', fname);

      if (signInModal) signInModal.classList.add('hide');
      if (mainApp) mainApp.classList.remove('hide');
      if (messageInput) messageInput.focus();
    }
  });
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = messageInput ? messageInput.value.trim() : '';
    if (!message || !fname) return;

    appendMessage(`You: ${message}`, 'right');
    socket.emit('send', message);
    messageInput.value = '';
  });
}

socket.on('connect', () => {
  if (fname) {
    socket.emit('new-user-joined', fname);
  }
});

socket.on('user-joined', (name) => {
  if (!name) return;
  appendMessage(`${name} Joined The Chat`, 'center');
});

socket.on('receive', (data) => {
  if (!data || !data.name || !data.message) return;
  appendMessage(`${data.name}: ${data.message}`, 'left');
});

socket.on('left', (name) => {
  if (!name) return;
  appendMessage(`${name} Left The Chat`, 'center');
});