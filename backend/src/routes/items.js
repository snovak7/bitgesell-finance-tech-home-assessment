const express = require('express');
const fs = require('fs/promises');
const path = require('path');
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../../data/items.json');

let data = null;

// This is one way of watching a file, so we can improve performance without peeking into a file
// and causing syscalls (kernel IRQ wasting for each request)
// instead we use event-based approach and read it when it changes on the file system.
// we are also assuming that the filename will not change, since fs node id's are driving force in Linux, also assuming
// we use Linux.
fs.watch(DATA_PATH, (eventType, filename) => {
    console.log("\nThe file", filename, "was modified!");
    console.log("The type of change was:", eventType);
    readData()
        .then(data => {
            console.log("\nThe file", filename, "was read and cache was updated");
        })
    .catch(err => {
        console.error("Updating a cache failed with error: ", err);
    })
});

// Utility to read data (intentionally sync to highlight blocking issue)
// If we have a data, we can return immediately, we trust this for now, but we could checksum if it's really up-to-date
// we would also add a file with checksum (md5, or more secure versions...sha1, sha2, etc...) to really trust it.
async function readData() {
    if (data) {
        return data;
    }

    const raw = await fs.readFile(DATA_PATH, 'utf8');
    data = JSON.parse(raw);
    return data;
}

// GET /api/items
router.get('/', (req, res, next) => {
    readData()
        .then((data) => {
            const {limit, q} = req.query;
            let results = data;

            if (q) {
                // Simple substring search (sub‑optimal)
                results = results.filter(item => item.name.toLowerCase().includes(q.toLowerCase()));
            }

            if (limit) {
                results = results.slice(0, parseInt(limit));
            }

            res.json(results);
        })
        .catch((err) => next(err));
});

// GET /api/items/:id
router.get('/:id', async (req, res, next) => {
    try {
        const data = await readData();
        const item = data.find(i => i.id === parseInt(req.params.id));
        if (!item) {
            const err = new Error('Item not found');
            err.status = 404;
            throw err;
        }
        res.json(item);
    } catch (err) {
        next(err);
    }
});

// POST /api/items
router.post('/', async (req, res, next) => {
    try {
        // TODO: Validate payload (intentional omission)
        const item = req.body;
        const data = readData();
        item.id = Date.now();
        data.push(item);
        fs.writeFile(DATA_PATH, JSON.stringify(data), 'utf8', (err) => {
            next(err);
        });

        res.status(201).json({ok: true});
        // fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
    } catch (err) {
        next(err);
    }
});

module.exports = router;