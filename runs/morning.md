# Morning review

10 PRs inspected. 8 shared failure candidates.
Identical annotations suggest a common cause. Reproduce before making changes.

## Investigate first

- [Also on base](https://github.com/future-agi/omega/actions/runs/51065812085/job/157673499461) · workspace-tests  cli  · packages/cli/src/code-worker-provider-setup.test.ts:947 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203247186), [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367481), [#824](https://github.com/future-agi/omega/actions/runs/51281214215/job/158409278697)
- [Also on base](https://github.com/future-agi/omega/actions/runs/51065812085/job/157673499176) · docs-outputs · docs/public-docs/chat/index.md:313 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203246707), [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367461), [#824](https://github.com/future-agi/omega/actions/runs/51281214215/job/158409278449)
- [Also on base](https://github.com/future-agi/omega/actions/runs/51065812085/job/157673499176) · docs-outputs · docs/public-docs/chat/setup-and-login.md:56 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203246707), [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367461), [#824](https://github.com/future-agi/omega/actions/runs/51281214215/job/158409278449)
- [Also on base](https://github.com/future-agi/omega/actions/runs/51065812085/job/157673499176) · docs-outputs · docs/public-docs/deploy/docker-image.md:27 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203246707), [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367461), [#824](https://github.com/future-agi/omega/actions/runs/51281214215/job/158409278449)
- [Also on base](https://github.com/future-agi/omega/actions/runs/51065812085/job/157673499176) · docs-outputs · docs/public-docs/help/troubleshooting/models-and-keys.md:326 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203246707), [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367461), [#824](https://github.com/future-agi/omega/actions/runs/51281214215/job/158409278449)
- [Also on base](https://github.com/future-agi/omega/actions/runs/51065812085/job/157673499461) · workspace-tests  cli  · packages/cli/src/completions-command.test.ts:168 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203247186), [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367481)
- [Also on base](https://github.com/future-agi/omega/actions/runs/51065812085/job/157673499461) · workspace-tests  cli  · packages/cli/src/code-worker-refusal-names.test.ts:297 [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367481), [#824](https://github.com/future-agi/omega/actions/runs/51281214215/job/158409278697)
- [Also on base](https://github.com/future-agi/omega/actions/runs/51065812085/job/157673499461) · workspace-tests  cli  · packages/cli/src/code-worker-equals-form.test.ts:402 [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367481), [#824](https://github.com/future-agi/omega/actions/runs/51281214215/job/158409278697)
- No confirmed base match · CodeQL · packages/memory/src/strategy/classify.ts:264 [#848](https://github.com/future-agi/omega/runs/158743875312)
- No confirmed base match · CodeQL · packages/core/src/models.ts:7304 [#848](https://github.com/future-agi/omega/runs/158743875312)
- No confirmed base match · CodeQL · packages/core/src/models.ts:9998 [#848](https://github.com/future-agi/omega/runs/158743875312)
- No confirmed base match · CodeQL · packages/core/src/schema.ts:2505 [#848](https://github.com/future-agi/omega/runs/158743875312)
- No confirmed base match · docs-outputs · .github:8 [#848](https://github.com/future-agi/omega/actions/runs/51369864662/job/158735727592)
- No confirmed base match · docs-examples · .github:8 [#848](https://github.com/future-agi/omega/actions/runs/51369864662/job/158734670398)
- No confirmed base match · workspace-tests  core-3  · .github:2013 [#848](https://github.com/future-agi/omega/actions/runs/51369864662/job/158711618217)
- No confirmed base match · workspace-tests  core-3  · packages/core/src/runtime-memory-source-time.test.ts:391 [#848](https://github.com/future-agi/omega/actions/runs/51369864662/job/158711618217)
- No confirmed base match · workspace-tests  core-3  · packages/core/src/memory-tools-source-time.test.ts:205 [#848](https://github.com/future-agi/omega/actions/runs/51369864662/job/158711618217)
- No confirmed base match · workspace-tests  servers-3  · .github:2660 [#848](https://github.com/future-agi/omega/actions/runs/51369864662/job/158711618142)
- No confirmed base match · workspace-tests  servers-3  · packages/sandbox-hosted-provider/src/speculative-fork.test.ts:159 [#848](https://github.com/future-agi/omega/actions/runs/51369864662/job/158711618142)
- No confirmed base match · workspace-tests  core-2  · .github:2074 [#844](https://github.com/future-agi/omega/actions/runs/51337641714/job/158602295650)
- No confirmed base match · workspace-tests  core-2  · packages/core/src/tool-media-window.test.ts:163 [#844](https://github.com/future-agi/omega/actions/runs/51337641714/job/158602295650)
- No confirmed base match · workspace-tests  cli-5  · .github:1574 [#844](https://github.com/future-agi/omega/actions/runs/51337641714/job/158602295647)
- No confirmed base match · workspace-tests  cli-5  · packages/cli/src/chat/project-instructions-trust.test.ts:144 [#844](https://github.com/future-agi/omega/actions/runs/51337641714/job/158602295647)
- No confirmed base match · workspace-tests  cli-5  · packages/cli/src/chat/line-mode-alerts.test.ts:222 [#844](https://github.com/future-agi/omega/actions/runs/51337641714/job/158602295647)
- No confirmed base match · workspace-tests  cli-2  · .github:1637 [#844](https://github.com/future-agi/omega/actions/runs/51337641714/job/158602295598)
- No confirmed base match · OSV-Scanner over every lockfile · .github:9 [#844](https://github.com/future-agi/omega/actions/runs/51337641617/job/158602255102)
- No confirmed base match · OSV-Scanner over every lockfile · .github:9 [#826](https://github.com/future-agi/omega/actions/runs/51342141434/job/158615873528)
- No confirmed base match · workspace-tests  servers-1  · .github:5994 [#838](https://github.com/future-agi/omega/actions/runs/51341350573/job/158613150814)
- No confirmed base match · workspace-tests  servers-1  · packages/agent-server/src/serve/langgraph-wire-thread-stream-ws.test.ts:497 [#838](https://github.com/future-agi/omega/actions/runs/51341350573/job/158613150814)
- No confirmed base match · workspace-tests  cli-2  · .github:1576 [#838](https://github.com/future-agi/omega/actions/runs/51341350573/job/158613150718)
- No confirmed base match · workspace-tests  cli-4  · .github:3236 [#838](https://github.com/future-agi/omega/actions/runs/51341350573/job/158613150609)
- No confirmed base match · workspace-tests  cli-4  · packages/cli/src/chat/tui/live-controller-operational-recall.test.ts:125 [#838](https://github.com/future-agi/omega/actions/runs/51341350573/job/158613150609)
- No confirmed base match · OSV-Scanner over every lockfile · .github:9 [#838](https://github.com/future-agi/omega/actions/runs/51341350990/job/158613149769)
- No confirmed base match · CodeQL · packages/cli/src/chat/agent-runtime.ts:1053 [#368](https://github.com/future-agi/omega/runs/158272003862)
- No confirmed base match · CodeQL · packages/core/src/models.ts:7278 [#368](https://github.com/future-agi/omega/runs/158272003862)
- No confirmed base match · CodeQL · packages/core/src/models.ts:9985 [#368](https://github.com/future-agi/omega/runs/158272003862)
- No confirmed base match · CodeQL · packages/core/src/openapi.ts:1999 [#368](https://github.com/future-agi/omega/runs/158272003862)
- No confirmed base match · CodeQL · packages/core/src/society-runtime.ts:2621 [#368](https://github.com/future-agi/omega/runs/158272003862)
- No confirmed base match · CodeQL · scripts/reference/cli/command-model.mjs:183 [#368](https://github.com/future-agi/omega/runs/158272003862)
- No confirmed base match · CodeQL · packages/cli/src/chat/response-scope-fidelity.ts:48 [#368](https://github.com/future-agi/omega/runs/158272003862)
- No confirmed base match · CodeQL · packages/cli/src/society/candidate-reconciliation.ts:78 [#368](https://github.com/future-agi/omega/runs/158272003862)
- No confirmed base match · CodeQL · packages/cli/src/society/final-answer.ts:84 [#368](https://github.com/future-agi/omega/runs/158272003862)
- No confirmed base match · workspace-tests  core  · .github:5719 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203247231)
- No confirmed base match · workspace-tests  core  · packages/core/src/harness-os/sandbox-docker/workspace-allocation-truth.test.ts:238 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203247231)
- No confirmed base match · workspace-tests  cli  · packages/cli/src/connect/backend.test.ts:1956 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203247186)
- No confirmed base match · workspace-tests  cli  · packages/cli/src/connect/backend.test.ts:1745 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203247186)
- No confirmed base match · workspace-tests  cli  · packages/cli/src/chat/selector-chat-capability.test.ts:74 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203247186)
- No confirmed base match · workspace-tests  cli  · packages/cli/src/chat/selector-chat-capability.test.ts:74 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203247186)
- No confirmed base match · workspace-tests  cli  · packages/cli/src/chat/orchestration-script-sandbox.test.ts:206 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203247186)
- No confirmed base match · workspace-tests  cli  · packages/cli/src/index-help.test.ts:89 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203247186)
- No confirmed base match · workspace-tests  cli  · packages/cli/src/help-family-filter.test.ts:158 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203247186)
- No confirmed base match · workspace-tests  cli  · packages/cli/src/display-cut-straddle-s2-s4.test.ts:35 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203247186)
- No confirmed base match · verify · .github:3489 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203246792)
- No confirmed base match · docs-outputs · docs/public-docs/chat/setup-and-login.md:552 [#368](https://github.com/future-agi/omega/actions/runs/51218748725/job/158203246707)
- No confirmed base match · docs-examples · .github:8 [#841](https://github.com/future-agi/omega/actions/runs/51318222890/job/158552632499)
- No confirmed base match · workspace-tests  cli-serial  · .github:108 [#841](https://github.com/future-agi/omega/actions/runs/51318222890/job/158534435109)
- No confirmed base match · workspace-tests  core-3  · .github:2016 [#841](https://github.com/future-agi/omega/actions/runs/51318222890/job/158534434368)
- No confirmed base match · workspace-tests  core-3  · packages/core/src/memory-bounded-writes-scale.test.ts:1120 [#841](https://github.com/future-agi/omega/actions/runs/51318222890/job/158534434368)
- No confirmed base match · docs-snippets  2  · .github:649 [#841](https://github.com/future-agi/omega/actions/runs/51318222890/job/158534434334)
- No confirmed base match · OSV-Scanner over every lockfile · .github:9 [#841](https://github.com/future-agi/omega/actions/runs/51318222698/job/158534432316)
- No confirmed base match · CodeQL · packages/agent-server/src/acp-server.ts:283 [#839](https://github.com/future-agi/omega/runs/158517347848)
- No confirmed base match · CodeQL · packages/cli/src/connect/vendor-metadata.ts:458 [#839](https://github.com/future-agi/omega/runs/158517347848)
- No confirmed base match · CodeQL · packages/cli/src/model-network-error.ts:368 [#839](https://github.com/future-agi/omega/runs/158517347848)
- No confirmed base match · CodeQL · packages/core/src/builder.ts:2487 [#839](https://github.com/future-agi/omega/runs/158517347848)
- No confirmed base match · CodeQL · packages/core/src/builder.ts:2510 [#839](https://github.com/future-agi/omega/runs/158517347848)
- No confirmed base match · CodeQL · packages/core/src/models.ts:7278 [#839](https://github.com/future-agi/omega/runs/158517347848)
- No confirmed base match · CodeQL · packages/core/src/models.ts:9971 [#839](https://github.com/future-agi/omega/runs/158517347848)
- No confirmed base match · CodeQL · scripts/ci/publish/npm-upload.mjs:83 [#839](https://github.com/future-agi/omega/runs/158517347848)
- No confirmed base match · CodeQL · scripts/ci/publish/npm-upload.mjs:125 [#839](https://github.com/future-agi/omega/runs/158517347848)
- No confirmed base match · docs-examples · .github:3104 [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367980)
- No confirmed base match · workspace-tests  core  · .github:5328 [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367648)
- No confirmed base match · workspace-tests  core  · packages/core/src/workflow-child-checkpoint-n10.test.ts:78 [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367648)
- No confirmed base match · workspace-tests  core  · packages/core/src/harness-os-process-queue-file-multiprocess.test.ts:28 [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367648)
- No confirmed base match · workspace-tests  cli  · packages/cli/src/code-worker-equals-form.test.ts:277 [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367481)
- No confirmed base match · docs-outputs · docs/public-docs/chat/setup-and-login.md:549 [#839](https://github.com/future-agi/omega/actions/runs/51292595550/job/158447367461)
- No confirmed base match · CodeQL · packages/agent-server/src/acp-server.ts:283 [#824](https://github.com/future-agi/omega/runs/158461223932)
- No confirmed base match · CodeQL · packages/cli/src/connect/vendor-metadata.ts:458 [#824](https://github.com/future-agi/omega/runs/158461223932)
- No confirmed base match · CodeQL · packages/cli/src/model-network-error.ts:368 [#824](https://github.com/future-agi/omega/runs/158461223932)
- No confirmed base match · CodeQL · packages/core/src/builder.ts:2487 [#824](https://github.com/future-agi/omega/runs/158461223932)
- No confirmed base match · CodeQL · packages/core/src/builder.ts:2510 [#824](https://github.com/future-agi/omega/runs/158461223932)
- No confirmed base match · CodeQL · packages/core/src/models.ts:7278 [#824](https://github.com/future-agi/omega/runs/158461223932)
- No confirmed base match · CodeQL · packages/core/src/models.ts:9971 [#824](https://github.com/future-agi/omega/runs/158461223932)
- No confirmed base match · CodeQL · scripts/ci/publish/npm-upload.mjs:83 [#824](https://github.com/future-agi/omega/runs/158461223932)
- No confirmed base match · CodeQL · scripts/ci/publish/npm-upload.mjs:125 [#824](https://github.com/future-agi/omega/runs/158461223932)
- No confirmed base match · workspace-tests  cli  · packages/cli/src/code-worker-equals-form.test.ts:277 [#824](https://github.com/future-agi/omega/actions/runs/51281214215/job/158409278697)
- No confirmed base match · workspace-tests  cli  · packages/cli/src/chat-command.test.ts:1676 [#824](https://github.com/future-agi/omega/actions/runs/51281214215/job/158409278697)
- No confirmed base match · docs-outputs · docs/public-docs/chat/setup-and-login.md:549 [#824](https://github.com/future-agi/omega/actions/runs/51281214215/job/158409278449)
- No confirmed base match · verify · .github:1796 [#824](https://github.com/future-agi/omega/actions/runs/51281214215/job/158409278374)
- No confirmed base match · docs-examples · .github:3104 [#824](https://github.com/future-agi/omega/actions/runs/51281214215/job/158409278281)

## Coverage

Only GitHub check runs on the pinned commits are included.

- [#848](https://github.com/future-agi/omega/pull/848) 270a2ec3 · 75 checks · incomplete
- [#847](https://github.com/future-agi/omega/pull/847) df7c5ddf · 0 checks · incomplete
- [#844](https://github.com/future-agi/omega/pull/844) 3d21a24c · 73 checks
- [#826](https://github.com/future-agi/omega/pull/826) 07dff788 · 71 checks
- [#838](https://github.com/future-agi/omega/pull/838) 31db00d5 · 71 checks
- [#843](https://github.com/future-agi/omega/pull/843) 2f72ef1a · 0 checks · incomplete
- [#368](https://github.com/future-agi/omega/pull/368) dd7ee15d · 34 checks · incomplete
- [#841](https://github.com/future-agi/omega/pull/841) 36ab0305 · 73 checks
- [#839](https://github.com/future-agi/omega/pull/839) f55ab4ac · 39 checks · incomplete
- [#824](https://github.com/future-agi/omega/pull/824) 6d3b8e73 · 39 checks · incomplete
