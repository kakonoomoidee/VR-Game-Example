const socket = new WebSocket(`wss://${location.host}`);

window.VR_STATE = {
  player: { x: 0, y: 0, z: 0 },
  enemy: { x: 0, y: 0, z: 0 },
  health: 100,
  score: 0,
};

socket.onopen = () => {
  setInterval(() => {
    socket.send(JSON.stringify(VR_STATE));
  }, 50);
};
