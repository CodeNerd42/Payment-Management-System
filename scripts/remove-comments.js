const fs = require('fs');
const path = require('path');
const strip = require('strip-comments');

const ROOT = process.cwd();
const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist', 'build']);
const TEXT_EXTS = new Set([
    '.js', '.ts', '.jsx', '.tsx', '.vue', '.css', '.scss', '.html', '.htm', '.cjs', '.mjs', '.json', '.md', '.txt', '.yml', '.yaml'
]);

function isTextFile(file) {
    return TEXT_EXTS.has(path.extname(file).toLowerCase());
}

function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) {
            if (SKIP_DIRS.has(e.name)) continue;
            walk(full);
        } else if (e.isFile()) {
            if (!isTextFile(e.name)) continue;
            try {
                let content = fs.readFileSync(full, 'utf8');
                const stripped = strip(content);
                if (stripped !== content) {
                    fs.writeFileSync(full, stripped, 'utf8');
                    console.log('Stripped comments:', full);
                }
            } catch (err) {
                console.error('Skipping', full, err.message);
            }
        }
    }
}

console.log('Removing comments from files under', ROOT);
walk(ROOT);
console.log('Done.');
