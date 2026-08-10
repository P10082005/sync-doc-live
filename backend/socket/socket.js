const Document = require("../models/Document");
const { sanitizeContent } = require("../services/sanitize");

module.exports = (io) => {
  io.on("connection", (socket) => {
    socket.on("join-document", async (documentId) => {
      if (!documentId) return;
      socket.join(documentId);
      const document = await Document.findById(documentId).lean();
      socket.emit("document-loaded", document || null);
    });

    socket.on("document-change", async ({ documentId, title, content }) => {
      if (!documentId || typeof content !== "string") return;
      const update = { title: title || "Untitled Document", content: sanitizeContent(content) };
      await Document.findByIdAndUpdate(documentId, update, { new: true });
      socket.to(documentId).emit("document-change", update);
    });
  });
};
