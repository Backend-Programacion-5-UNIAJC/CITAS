const { spawn } = require('node:child_process');
const http = require('node:http');
const port = process.env.TEST_PORT || 3015;
const child = spawn(process.execPath, ['dist/index.js'], { env: { ...process.env, PORT: String(port), NODE_ENV: 'production' }, stdio: 'inherit' });
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function main() {
  for (let i = 0; i < 30; i += 1) {
    try {
      await new Promise((resolve, reject) => { const req = http.get(`http://127.0.0.1:${port}/health`, (res) => { res.resume(); res.statusCode === 200 ? resolve() : reject(); }); req.on('error', reject); });
      const result = await new Promise((resolve, reject) => { const p = spawn(process.execPath, ['scripts/pruebas-api.cjs'], { env: { ...process.env, API_URL: `http://127.0.0.1:${port}` }, stdio: 'inherit' }); p.on('close', (code) => code === 0 ? resolve(0) : reject(new Error(`pruebas-api terminó con ${code}`))); });
      child.kill(); process.exit(result);
    } catch { await wait(500); }
  }
  child.kill(); throw new Error('La API no inició a tiempo');
}
main().catch((error) => { console.error(error.message); child.kill(); process.exit(1); });
