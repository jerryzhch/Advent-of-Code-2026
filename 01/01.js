const fs = require("node:fs");
const path = require("node:path");
const readline = require("node:readline");
const map = new Map();

async function readInputLines(filePath = path.join(__dirname, "input.txt")) {
	const input = fs.createReadStream(filePath);
	const lines = readline.createInterface({ input, crlfDelay: Infinity });
	const values = [];

	for await (const line of lines) {
        const current = line.slice(0, -1);
        if (map.has(current)) {
            map.set(current, map.get(current) + 1);
        } else {
            map.set(current, 1);
        }
	}

	return values;
}

async function main() {
	const values = await readInputLines(process.argv[2]);
    const sortedMap = [...map.entries()].sort((a, b) => b[1] - a[1]);
	console.log(sortedMap[0][0] * sortedMap[1][0] * sortedMap[2][0]);
    console.log(sortedMap[sortedMap.length -1][0] * sortedMap[sortedMap.length - 2][0] * sortedMap[sortedMap.length - 3][0]);
}

main().catch((error) => {
	console.error(error.message);
	process.exitCode = 1;
});
