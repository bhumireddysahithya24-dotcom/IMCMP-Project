const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://srakshitha912_db_user:vXdvfKrbm7eR3ZuP@cluster0.aiaubsx.mongodb.net/?retryWrites=true&w=majority";

async function main() {
  const client = new MongoClient(uri);

  try {
    console.log("Connecting to MongoDB Atlas to verify collections...");
    await client.connect();
    const db = client.db("imcmp");

    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name).sort();
    
    console.log("\nFound collections in 'imcmp' database:");
    console.log("========================================");
    
    for (const name of collectionNames) {
      const count = await db.collection(name).countDocuments();
      console.log(`- Collection: ${name.padEnd(20)} | Documents: ${count}`);
    }
    
    console.log("\nDetails of Seeded Users:");
    console.log("========================");
    const users = await db.collection("users").find({}).toArray();
    users.forEach(u => {
      console.log(`- User: ${u.name.padEnd(15)} | Email: ${u.email.padEnd(18)} | Role: ${u.role}`);
    });

    console.log("\nDetails of Seeded Tasks:");
    console.log("========================");
    const tasks = await db.collection("tasks").find({}).toArray();
    tasks.forEach(t => {
      console.log(`- Task: ${t.title.padEnd(30)} | Priority: ${t.priority.padEnd(8)} | Status: ${t.status}`);
    });

  } catch (error) {
    console.error("Verification failed:", error);
  } finally {
    await client.close();
  }
}

main();
