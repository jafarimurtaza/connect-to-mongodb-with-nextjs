// app/api/items/route.ts
import { getMongoDBConnection } from "@/lib/getMongoDBConnection";
import { MongoClient } from "mongodb";

interface Item {
  _id?: string;
  name: string;
  company_name: string;
  createdAt: Date;
}

export async function GET() {
  const { uri, dbName, collectionName } = await getMongoDBConnection();
  const client = new MongoClient(uri);
  const db = client.db(dbName);           // replace
  const items = await db
    .collection<Item>(collectionName as string)         // replace
    .find({})
    .toArray();
  return Response.json(items);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Basic validation
    if (!body.name || typeof body.name !== "string") {
      return Response.json(
        { error: "Field 'name' is required and must be a string" },
        { status: 400 }
      );
    }

    const { uri, dbName, collectionName } = await getMongoDBConnection();
    const client = new MongoClient(uri);
    const db = client.db(dbName);

    const doc: Item = {
		name: body.name,
		company_name: body.company_name,
      createdAt: new Date(),
    };

    const result = await db
      .collection<Item>(collectionName as string)       // replace
      .insertOne(doc);

    return Response.json(
      { insertedId: result.insertedId, ...doc },
      { status: 201 }
    );
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
}