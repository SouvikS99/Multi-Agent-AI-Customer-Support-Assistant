const sessions = {};

function getHistory(sessionId) {
    if (!sessions[sessionId]) {
        sessions[sessionId] = [];
    }

    return sessions[sessionId];
}

function addMessage(sessionId, role, content) {
    if (!sessions[sessionId]) {
        sessions[sessionId] = [];
    }

    sessions[sessionId].push({
        role,
        content,
    });
}

module.exports = {
    getHistory,
    addMessage,
};