const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
    });
}

const targetDir = path.join(__dirname, 'apps/web/public');

walkDir(targetDir, function (filePath) {
    // skip png files
    if (filePath.endsWith('.png') || filePath.endsWith('.jpg') || filePath.endsWith('.ico')) return;

    const content = fs.readFileSync(filePath, 'utf8');
    if (content.includes('Linkwarden')) {
        const updatedContent = content.replaceAll('Linkwarden', 'ITSLink');
        fs.writeFileSync(filePath, updatedContent, 'utf8');
        console.log(`Updated: ${filePath}`);
    }
});
