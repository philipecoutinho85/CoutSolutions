const fs = require('fs');
const path = require('path');

function replaceColor(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceColor(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.css')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('#e63946')) {
        content = content.replace(/#e63946/g, '#fd3661');
        fs.writeFileSync(fullPath, content, 'utf8');
      }
    }
  }
}

replaceColor(path.join(__dirname, 'src'));
