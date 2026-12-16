// simple script for minify 
const fs = require('fs');

const css = fs.readFileSync('public/css/style.css', 'utf8');
const minCss = css
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{}:;,])\s*/g, '$1')
  .trim();
fs.writeFileSync('public/css/style.min.css', minCss);

const js = fs.readFileSync('public/js/main.js', 'utf8');
const minJs = js
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .trim();
fs.writeFileSync('public/js/main.min.js', minJs);

console.log('Done! Minified files updated.');
