import { getMongoDBConnection } from "@/lib/getMongoDBConnection";
import { MongoClient, ObjectId } from "mongodb";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { uri, dbName, collectionName } = await getMongoDBConnection();
    if (!ObjectId.isValid(id)) {
      return Response.json({ error: "Invalid id" }, { status: 400 });
    }

    const client = new MongoClient(uri);
    const db = client.db(dbName);

    const item = await db
      .collection(collectionName as string)
      .findOne({ _id: new ObjectId(id) });

    if (!item) {
      return Response.json({ error: "Item not found" }, { status: 404 });
    }

    return Response.json(item);
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}