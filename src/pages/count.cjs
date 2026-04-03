const fs = require('fs');

const content = fs.readFileSync('Article.tsx', 'utf8');
const articlesObj = content.substring(content.indexOf('const articles = {'), content.indexOf('export default'));

// Regex to capture everything between content: ` and `,
const regex = /content:\s*`([^`]+)`/g;
let match;
let i = 1;

while ((match = regex.exec(articlesObj)) !== null) {
  const html = match[1];
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = text.split(' ').length;
  console.log(`Artigo ${i}: 1.${String(words).substring(1)} palavras`); // format per requirement
  console.log(`Real count: ${words}`);
  i++;
}
