import { beforeAll } from "vitest";
import { preloadNorwegian } from "./say.js";

// The Norwegian catalogue loads lazily, the first time a Norwegian screen
// needs it. A test that reads Norwegian text right after an action would race
// that load under a busy machine, so every test file starts with it loaded.
beforeAll(async () => {
  await preloadNorwegian();
});
