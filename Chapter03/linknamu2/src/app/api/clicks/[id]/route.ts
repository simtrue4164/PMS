import { incrementClickCount, isKnownLinkId } from "@/lib/clicks";
import { ClickRequestError } from "@/lib/errors";
import { logger } from "@/lib/logger";

// 해당 링크의 클릭 수를 1 늘린다.
export async function POST(
  _request: Request,
  context: RouteContext<"/api/clicks/[id]">,
): Promise<Response> {
  try {
    const { id } = await context.params;
    if (!isKnownLinkId(id)) {
      throw new ClickRequestError(`등록되지 않은 링크입니다: ${id}`);
    }
    const count = await incrementClickCount(id);
    return Response.json({ id, count });
  } catch (error) {
    if (error instanceof ClickRequestError) {
      return Response.json({ message: error.message }, { status: 404 });
    }
    logger.error("클릭 수 저장 실패", error);
    return Response.json(
      { message: "클릭 수를 저장하지 못했습니다." },
      { status: 500 },
    );
  }
}
