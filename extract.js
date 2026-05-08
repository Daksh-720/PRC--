const fs = require('fs');
const path = require('path');

async function extractPdf(filePath) {
  const pdfjsLib = require('pdfjs-dist/legacy/build/pdf.js');
  const data = new Uint8Array(fs.readFileSync(filePath));
  const doc = await pdfjsLib.getDocument({ data }).promise;
  let fullText = '';
  
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map(item => item.str);
    fullText += strings.join(' ') + '\n\n';
  }
  
  return fullText;
}

async function extractAll() {
  const results = {};

  // Extract from questions folder
  const qDir = path.join(__dirname, 'questions');
  const qFiles = fs.readdirSync(qDir).filter(f => f.endsWith('.pdf'));
  for (const file of qFiles) {
    const text = await extractPdf(path.join(qDir, file));
    results['questions/' + file] = text;
    console.log(`Extracted: questions/${file} (${text.length} chars)`);
  }

  // Extract from Reference folder
  const rDir = path.join(__dirname, 'Reference');
  const rFiles = fs.readdirSync(rDir).filter(f => f.endsWith('.pdf'));
  for (const file of rFiles) {
    const text = await extractPdf(path.join(rDir, file));
    results['Reference/' + file] = text;
    console.log(`Extracted: Reference/${file} (${text.length} chars)`);
  }

  // Write each to a .txt file
  for (const [key, text] of Object.entries(results)) {
    const outName = key.replace(/\//g, '_').replace('.pdf', '.txt');
    fs.writeFileSync(path.join(__dirname, outName), text, 'utf8');
  }

  console.log('Done! All text extracted.');
}

extractAll().catch(console.error);
