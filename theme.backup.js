const fs = require('fs');
const root = 'D:\\Dev\\atif-portfolio\\frontend\\';
const themes = {
  dark:  { ink: '#0D1117', panel: '#12191F', line: '#232C34', fg: '#E6EDF3', muted: '#8B99A8', grid: 'rgba(255,255,255,0.03)', input: '#1a1a1a' },
  white: { ink: '#FFFFFF', panel: '#F6F8FA', line: '#D8DEE4', fg: '#111827', muted: '#5B6675', grid: 'rgba(0,0,0,0.05)', input: '#F3F4F6' },
  gray:  { ink: '#E5E7EB', panel: '#F3F4F6', line: '#C9CED6', fg: '#111827', muted: '#4B5563', grid: 'rgba(0,0,0,0.06)', input: '#FFFFFF' },
};
const name = process.argv[2];
const t = themes[name];
if (!t) { console.log('usage: node theme.js dark|white|gray'); process.exit(1); }

function sub(s, re, rep, label) {
  const n = (s.match(re) || []).length;
  console.log(n + 'x  ' + label);
  return s.replace(re, rep);
}
function edit(rel, fn) {
  const p = root + rel;
  const s = fs.readFileSync(p, 'utf8');
  const out = fn(s);
  if (out !== s) fs.writeFileSync(p, out, 'utf8');
}

edit('tailwind.config.js', (s) => {
  for (const k of ['ink', 'panel', 'line', 'fg', 'muted']) {
    s = sub(s, new RegExp('(\\b' + k + ':\\s*")#[0-9A-Fa-f]{6}(")'), '$1' + t[k] + '$2', 'tailwind ' + k);
  }
  return s;
});

edit('src\\index.css', (s) => {
  s = sub(s, /rgba\((?:255,\s*255,\s*255|0,\s*0,\s*0),\s*0?\.\d+\)/g, t.grid, 'grid lines');
  if (!s.includes('theme-bg')) {
    s = s.replace(/body\s*\{/, "body {\n    background-color: theme('colors.ink');\n    color: theme('colors.fg'); /* theme-bg */");
    console.log('1x  body background added');
  }
  return s;
});

edit('src\\components\\Contact.tsx', (s) => {
  s = sub(s, /bg-\[#(?:1a1a1a|F3F4F6|FFFFFF)\]/gi, 'bg-[' + t.input + ']', 'contact input bg');
  s = sub(s, /outline-white\/10/g, 'outline-line', 'contact input outline');
  return s;
});

edit('src\\components\\Hero.tsx', (s) =>
  sub(s, /(outline-\[#D36938\] bg-transparent )text-(?:white|\[#111\])/g, '$1text-fg', 'hero tools button text')
);

edit('src\\components\\Nav.tsx', (s) => {
  s = sub(s, /text-fg\/90/g, 'text-[#E6EDF3]/90', 'nav text-fg/90');
  s = sub(s, /text-fg\b/g, 'text-[#E6EDF3]', 'nav text-fg');
  s = sub(s, /text-muted\b/g, 'text-[#8B99A8]', 'nav text-muted');
  return s;
});

console.log('theme applied: ' + name);
