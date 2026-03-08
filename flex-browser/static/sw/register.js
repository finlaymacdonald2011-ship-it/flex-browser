if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/uv/uv.sw.js", {
    scope: "/uv/service/",
  }).then((reg) => {
    console.log("[Flex] SW registered:", reg.scope);
  }).catch((err) => {
    console.error("[Flex] SW failed:", err);
  });
}
