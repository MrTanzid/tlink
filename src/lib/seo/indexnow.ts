/**
 * IndexNow Protocol Integration for Microsoft Bing & Yandex
 * Official Specification: https://www.indexnow.org/documentation
 *
 * IndexNow allows website owners to instantly notify search engines
 * (Microsoft Bing & Yandex) whenever pages are added, updated, or deleted.
 */

export const INDEXNOW_KEY = "76b3bfe36cccf0fe";
export const INDEXNOW_KEY_LOCATION = "https://tlink.bond/76b3bfe36cccf0fe.txt";

export interface IndexNowPayload {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
}

/**
 * Submit URLs directly to Bing and Yandex through the unified IndexNow gateway.
 */
export async function submitToIndexNow(urls: string[]): Promise<boolean> {
  if (!urls || urls.length === 0) return false;

  const payload: IndexNowPayload = {
    host: "tlink.bond",
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: urls,
  };

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    return res.status === 200 || res.status === 202;
  } catch (err) {
    console.error("IndexNow notification error:", err);
    return false;
  }
}

