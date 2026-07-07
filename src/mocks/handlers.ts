import { http, HttpResponse } from "msw";
import { screens } from "./data";

export const handlers = [
  http.get("/documentlist", ({ request }) => {
    const url = new URL(request.url);

    const page = Number(url.searchParams.get("page") ?? 1);
    const pageSize = Number(url.searchParams.get("pageSize") ?? 10);

    const keyword = url.searchParams.get("keyword")?.toLowerCase() ?? "";

    const status = url.searchParams.get("status");
    const category = url.searchParams.get("category");

    let result = screens;

    if (keyword) {
      result = result.filter(
        (x) =>
          x.title.toLowerCase().includes(keyword) ||
          x.code.toLowerCase().includes(keyword),
      );
    }

    if (status) {
      result = result.filter((x) => x.status === status);
    }

    if (category) {
      result = result.filter((x) => x.category === category);
    }

    const total = result.length;

    const items = result.slice((page - 1) * pageSize, page * pageSize);

    return HttpResponse.json({
      items,
      total,
      page,
      pageSize,
    });
  }),
];
