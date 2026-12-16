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

function isValid(chain) {
    for (let i = 1; i < chain.length; i++) {
        const b = chain[i];
        if (b.hash !== sha256(b.index + b.data + b.previousHash)) 
            return false;
        if (b.previousHash !== chain[i-1].hash)  return false;       
    }
    return true;
}

console.log(isValid(chain)); // true
chain[1].data = "Sita pays Ram 500";
console.log(isValid(chain));