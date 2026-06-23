import fs from 'fs';
import { createRequire } from 'module';

global.DOMMatrix = class DOMMatrix {
    constructor() {
        this.a = 1; this.b = 0; this.c = 0; this.d = 1; this.e = 0; this.f = 0;
    }
};

const require = createRequire(import.meta.url);
const pdfModule = require('pdf-parse');

console.log("pdfModule keys:", Object.keys(pdfModule));
console.log("pdfModule type:", typeof pdfModule);

const pdf = typeof pdfModule === 'function' ? pdfModule : (pdfModule.default || pdfModule);

const pdfPath = 'C:/Users/Admin/OneDrive/Documents/E.pdf';
let dataBuffer = fs.readFileSync(pdfPath);

pdf(dataBuffer).then(function(data) {
    console.log("Pages:", data.numpages);
    fs.writeFileSync('C:/Users/Admin/OneDrive/Documents/E_extracted.txt', data.text);
    console.log("Successfully extracted text to E_extracted.txt. Text length:", data.text.length);
}).catch(err => {
    console.error("Error reading PDF:", err);
});
