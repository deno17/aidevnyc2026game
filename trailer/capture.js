// Plays the real game (../lights-out.html) in headless Edge and screenshots key moments
// for the trailer. Every frame is genuine gameplay: it clicks the same rooms and buttons a player would.
const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const GAME = 'file:///' + path.resolve(__dirname, '../lights-out.html').replace(/\\/g, '/');
const OUT = path.join(__dirname, 'assets');
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await puppeteer.launch({ executablePath: EDGE, headless: true, args: ['--disable-gpu'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1.5 });

  const room = id => page.click(`g.room[data-room="${id}"]`);
  const button = text => page.evaluate(t => {
    const b = [...document.querySelectorAll('button')].find(x => x.textContent.startsWith(t));
    if (!b) throw new Error('No button: ' + t);
    b.click();
  }, text);
  const pause = ms => new Promise(r => setTimeout(r, ms));
  const shot = async name => {
    await pause(500); // let token animations finish
    await page.screenshot({ path: path.join(OUT, name + '.png') });
    console.log('captured', name);
  };
  const fresh = async () => { await page.goto(GAME); await pause(300); };

  // Night 1, the winning line from instructions.md
  await fresh();
  await shot('01-start');
  await button('Wait 1 turn');
  await shot('02-wait');
  await room('photo');
  await shot('03-clue');
  await room('lobby');
  await room('paintings');
  await room('sculpture');
  await shot('04-one-left');
  await room('design');
  await button('Take Glass Vase');
  await shot('05-take');
  await room('courtyard');
  await room('photo');
  await room('lobby');
  await pause(600); // win dialog appears after a short delay
  await shot('06-win');

  // A separate try where the player gets caught: wait in the Lobby until the drone arrives.
  await fresh();
  await button('Wait 1 turn');
  await button('Wait 1 turn');
  await shot('07-alarm');

  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
