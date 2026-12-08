import { renderToString } from "react-dom/server";
import App from "./App";
import { legacyRedirects, pageMeta, pages } from "./routes";
import { firm } from "./site-content";

export { firm, legacyRedirects, pageMeta, pages };

export function renderPage(path: string) {
  return renderToString(<App path={path} />);
}
