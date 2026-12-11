const socket = new WebSocket("ws://localhost:8080");
socket.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  msg.counter = Number(msg.counter) + 1;
  msg.string += `${msg.counter}-`;
  const html = `<p> ${msg.string} </p>`;
  document.getElementById("output").innerHTML = html;
  socket.send(JSON.stringify(msg));
};
