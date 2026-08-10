# Database

The integrated application uses MongoDB through Mongoose. The schema is implemented in `../backend/models/Document.js` and `AstNode.js`; this folder documents the database boundary without duplicating it.

Set `MONGODB_URI` in `../backend/.env`. A local MongoDB example is provided in `../backend/.env.example`.
