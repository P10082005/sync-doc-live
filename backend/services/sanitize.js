let purifier;

function getPurifier() {
  if (!purifier) {
    const { JSDOM } = require("jsdom");
    const createDOMPurify = require("dompurify");
    purifier = createDOMPurify(new JSDOM("").window);
  }
  return purifier;
}

function sanitizeContent(content) {
  return getPurifier().sanitize(content);
}

module.exports = { sanitizeContent };
