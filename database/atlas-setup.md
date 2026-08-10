# MongoDB Atlas deployment

SyncDoc uses MongoDB with Mongoose. There are no SQL migrations: Mongoose creates the `documents` collection from the schemas in `../backend/models/Document.js` and `AstNode.js` on the first write.

1. Create a MongoDB Atlas **Free** cluster in a region close to the API service.
2. Create a database user with a long generated password and read/write access to the `syncdoc` database.
3. In **Network Access**, allow the API host. For a public Render web service this initially requires `0.0.0.0/0`; use a dedicated database user and rotate its password if access changes.
4. Copy the Atlas Node.js connection string, replace its password, and set it as Render's `MONGODB_URI` environment variable. Include a database name, for example `/syncdoc`.

Example shape only (not a credential):

```text
mongodb+srv://DATABASE_USER:DATABASE_PASSWORD@cluster.example.mongodb.net/syncdoc?retryWrites=true&w=majority
```

The free tier is suitable for a small demo or proof of concept, not a production workload. It has capacity and feature limitations.
