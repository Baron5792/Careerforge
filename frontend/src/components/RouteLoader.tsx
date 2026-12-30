import { site } from "../config/environment";

export function RouteLoader() {
  return (
    <div className="route-loader" role="status" aria-live="polite">
      <div className="route-symbol" aria-hidden="true">
        <img src="/mark.svg" width="52" height="52" alt="" />
      </div>
      <strong>{site.name}</strong>
      <span className="visually-hidden">Preparing page</span>
    </div>
  );
}
