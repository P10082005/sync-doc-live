const Y = require("yjs");

const documents = new Map();

function getDocument(id) {
    if (!documents.has(id)) {
        documents.set(id, new Y.Doc());
    }
    return documents.get(id);
}


module.exports = { getDocument };