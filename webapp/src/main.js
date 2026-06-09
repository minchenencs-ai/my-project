import { initApp } from './app/bootstrap.js';

async function main() {
  await initApp();
}

main().catch(err => console.error(err));
