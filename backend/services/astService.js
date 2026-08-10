// services/astService.js

function findNodeById(nodes, nodeId) {
    if (!Array.isArray(nodes)) return null;

    for (const node of nodes) {
        if (node.nodeId === nodeId) {
            return node;
        }
        if (node.children && node.children.length > 0) {
            const found = findNodeById(node.children, nodeId);
            if (found) return found;
        }
    }

    return null;
}

function removeNodeById(nodes, nodeId) {
    if (!Array.isArray(nodes)) return false;

    for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        if (node.nodeId === nodeId) {
            nodes.splice(i, 1);
            return true;
        }

        if (node.children && node.children.length > 0) {
            const removed = removeNodeById(node.children, nodeId);
            if (removed) return true;
        }
    }

    return false;
}

module.exports = {
    findNodeById,
    removeNodeById,
};