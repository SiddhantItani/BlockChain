const crypto = require('crypto');

function sha256(text) {
    return crypto.createHash('sha256')
    .update(text).digest('hex');
}

function makeBlock(index, data, previousHash) {
    const hash = sha256(index + data + previousHash);
    return {index, data, previousHash, hash};
}

const chain = [makeBlock(0, 'Genesis', '0')];
chain.push(makeBlock(1, 'Sita pays Ram 50', chain[0].hash));
chain.push(makeBlock(2, 'Ram pays Sita 30', chain[1].hash));

for (const b of chain) {
    console.log(b.index, b.hash.slice(0, 10));
}