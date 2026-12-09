import { cfWorker } from "@pixel8labs/infra/frontend";

// deploy-cf-worker.yml reads the project name and context from this call with a regex, so keep them string literals.
// Hostname: beldex-starter-kit-staging.p8l.dev. Worker: beldex-starter-kit-staging-staging.
const { variables } = cfWorker({ name: "beldex-starter-kit", service: "staging", context: "template" });

export { variables };
