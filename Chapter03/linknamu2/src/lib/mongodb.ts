import { MongoClient } from "mongodb";
import { ConfigError } from "@/lib/errors";

// 개발 모드의 핫 리로드나 서버리스 재사용 때 연결을 새로 만들지 않도록 전역에 보관한다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClientPromise?: Promise<MongoClient>;
};

export function getMongoClient(): Promise<MongoClient> {
  if (globalForMongo.mongoClientPromise) {
    return globalForMongo.mongoClientPromise;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new ConfigError("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
  }

  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  const promise = client.connect();
  // 연결에 실패하면 다음 요청에서 다시 시도할 수 있게 비운다.
  promise.catch(function resetClient() {
    globalForMongo.mongoClientPromise = undefined;
  });
  globalForMongo.mongoClientPromise = promise;
  return promise;
}
