import { mountOrderingApp } from "./index";

(function (global: any) {
  global.OrderingApp = {
    init: function (config: { container: string }) {
      const el = document.getElementById(config.container);
      if (!el) {
        console.error("Container not found:", config.container);
        return;
      }
      mountOrderingApp(el as HTMLElement, config);
    },
  };
})(window);
