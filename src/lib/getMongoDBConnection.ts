
export async function getMongoDBConnection() {
	const uri = process.env.MONGODB_URI;
	const dbName = process.env.MONGODB_DB_NAME;
	const collectionName = process.env.MONGODB_COLLECTION_NAME;


	if (!uri) throw new Error("Missing MONGODB_URI in .env.local");
	if (!dbName) throw new Error("Missing MONGODB_DB_NAME in .env.local");
	if (!collectionName) throw new Error("Missing MONGODB_COLLECTION_NAME in .env.local");

	return {
		uri,
		dbName,
		collectionName,
	}

}

