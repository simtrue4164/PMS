import type { Collection } from "mongodb";
import { links } from "@/data/links";
import { DatabaseError } from "@/lib/errors";
import { getMongoClient } from "@/lib/mongodb";

// 접속 문자열에 DB 이름이 없어서 여기서 지정한다.
const DATABASE_NAME = "linknamu";
const COLLECTION_NAME = "clicks";

type ClickDocument = {
  _id: string;
  count: number;
};

export type ClickCounts = Record<string, number>;

async function getClickCollection(): Promise<Collection<ClickDocument>> {
  const client = await getMongoClient();
  return client.db(DATABASE_NAME).collection<ClickDocument>(COLLECTION_NAME);
}

export function isKnownLinkId(id: string): boolean {
  return links.some(function matchesId(link) {
    return link.id === id;
  });
}

export async function getClickCounts(): Promise<ClickCounts> {
  const counts: ClickCounts = {};
  for (const link of links) {
    counts[link.id] = 0;
  }

  try {
    const collection = await getClickCollection();
    const documents = await collection
      .find({ _id: { $in: Object.keys(counts) } })
      .toArray();
    for (const document of documents) {
      counts[document._id] = document.count;
    }
    return counts;
  } catch (cause) {
    throw new DatabaseError("클릭 수를 불러오지 못했습니다.", { cause });
  }
}

export async function incrementClickCount(id: string): Promise<number> {
  try {
    const collection = await getClickCollection();
    const updated = await collection.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return updated?.count ?? 1;
  } catch (cause) {
    throw new DatabaseError("클릭 수를 저장하지 못했습니다.", { cause });
  }
}
