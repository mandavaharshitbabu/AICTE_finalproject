const express = require('express');
const SerialPort = require('serialport');
const app = express();
const port = new SerialPort('COM3', { baudRate: 9600 }); // Change COM3 to your port

app.get('/motor/:state', (req, res) => {
  const state = req.params.state;
  if (state === 'on') {
    port.write('ON\n');
    res.send('Motor turned ON');
  } else if (state === 'off') {
    port.write('OFF\n');
    res.send('Motor turned OFF');
  } else {
    res.send('Invalid command');
  }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
