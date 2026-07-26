// server.js
const express = require('express');
const { spawn } = require('child_process');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.static(path.resolve(__dirname)));
app.use(express.text({ type: '*/*' }));

app.post('/solve', (req, res) => {
  if (typeof req.body !== 'string') {
    return res.status(400).send('Solver request body must be plain text.');
  }

  const payload = req.body.replace(/\r\n/g, '\n').trim();
  if (!payload) {
    return res.status(400).send('Solver request body is empty.');
  }

  const solverPath = path.resolve(__dirname, 'sudoku_solver.exe');
  const solverProcess = spawn(solverPath, [], { stdio: ['pipe', 'pipe', 'pipe'] });

  solverProcess.stdin.write(`${payload}\n`);
  solverProcess.stdin.end();

  let output = '';
  let errorOutput = '';

  solverProcess.stdout.on('data', data => {
    output += data.toString();
  });

  solverProcess.stderr.on('data', data => {
    errorOutput += data.toString();
  });

  solverProcess.on('error', error => {
    console.error(`Solver spawn failed: ${error.message}`);
    res.status(500).send('Solver failed to start.');
  });

  solverProcess.on('close', code => {
    if (code !== 0) {
      console.error('Solver exited with code', code, 'stderr:', errorOutput);
      return res.status(500).send(`Solver exited with code ${code}. ${errorOutput || ''}`);
    }

    res.type('text/plain').send(output.trim());
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
