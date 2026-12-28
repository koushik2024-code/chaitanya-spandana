const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const root = path.join(process.cwd(), "public");
const walk = async (dir) => (await Promise.all((await fs.promises.readdir(dir, { withFileTypes: true })).map((entry) => entry.isDirectory() ? walk(path.join(dir, entry.name)) : /\.(png|jpe?g|webp|gif)$/i.test(entry.name) ? [path.join(dir, entry.name)] : []))).flat();

async function main() {
    const files = await walk(path.join(root, "images"));
    const dimensions = {};
    for (const file of files.sort()) {
        const metadata = await sharp(file).metadata();
        let { width, height } = metadata;
        if (metadata.orientation >= 5 && metadata.orientation <= 8) [width, height] = [height, width];
        if (!width || !height) throw new Error(`Missing dimensions: ${file}`);
        const src = "/" + path.relative(root, file).split(path.sep).join("/");
        dimensions[src] = { width, height };

    }
    fs.writeFileSync(path.join("src", "data", "image-dimensions.json"), JSON.stringify(dimensions, null, 2) + "\n");
    console.log(`Recorded dimensions for ${files.length} images`);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });