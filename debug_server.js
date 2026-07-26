const express = require('express');
const { spawn } = require('child_process');
const path = require('path');
const app = express();
app.use(express.text());
app.post('/solve', (req, res) => {
  console.log('REQ BODY LENGTH', req.body.length);
  console.log('REQ BODY START', JSON.stringify(req.body.slice(0, 100)));
  const solverPath = path.resolve(__dirname, 'sudoku_solver.exe');
  const solverProcess = spawn(solverPath, []);
  solverProcess.stdin.write(req.body);
  solverProcess.stdin.end();
  let output = '';
  solverProcess.stdout.on('data', data => output += data.toString());
  solverProcess.stderr.on('data', data => console.error('SOLVER STDERR', data.toString()));
  solverProcess.on('close', code => {
    console.log('SOLVER EXIT CODE', code);
    console.log('SOLVER OUTPUT START', JSON.stringify(output.slice(0, 100)));
    res.send(output);
  });
});
const server = app.listen(3002, () => console.log('debug server running on 3002'));
