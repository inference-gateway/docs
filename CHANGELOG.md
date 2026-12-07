# Changelog

All notable changes to this project will be documented in this file.

## [0.10.3](https://github.com/inference-gateway/docs/compare/0.10.2...0.10.3) (2026-12-07)

### 👷 CI

* harden release tooling install in release workflow ([#1387](https://github.com/inference-gateway/docs/issues/1387)) ([f1091f3](https://github.com/inference-gateway/docs/commit/f1091f342a644bd55ff73b1aa368ee7eb82ecabb))
* scope preview and release workflow token permissions ([#1386](https://github.com/inference-gateway/docs/issues/1386)) ([b64fce2](https://github.com/inference-gateway/docs/commit/b64fce2317af98157ea78aa8eb5230181be7cca9))

### 📚 Documentation

* add on-demand GPU to the desktop Compute tab ([#1404](https://github.com/inference-gateway/docs/issues/1404)) ([868693d](https://github.com/inference-gateway/docs/commit/868693d193d317605ec0c96b6bdb57a727b03fea))
* document colour grading on the desktop timeline ([#1389](https://github.com/inference-gateway/docs/issues/1389)) ([d3fcb39](https://github.com/inference-gateway/docs/commit/d3fcb39b95ecdfc95ee32246ffc89d8c300a8c8b))
* document gyroflow stabilisation in content projects ([#1388](https://github.com/inference-gateway/docs/issues/1388)) ([73179ce](https://github.com/inference-gateway/docs/commit/73179ce4cf1b95f91c1b6b8122ea59a1554d7dbf))
* document PollTaskStatus return states in Go ADK ([#1396](https://github.com/inference-gateway/docs/issues/1396)) ([eae82be](https://github.com/inference-gateway/docs/commit/eae82be40902298509486fed14fb584fa07b9bd9))
* document spec.telemetry.metrics.host and TELEMETRY_METRICS_HOST ([#1399](https://github.com/inference-gateway/docs/issues/1399)) ([0aa2950](https://github.com/inference-gateway/docs/commit/0aa2950edd88f087919838c1590a929fc4fe2793))
* document TELEMETRY_METRICS_HOST and the metrics bind host ([#1397](https://github.com/inference-gateway/docs/issues/1397)) ([39333da](https://github.com/inference-gateway/docs/commit/39333da9fd35054dc3d12e4e53e55c7871d195dd))
* note body size limit on raw proxy and mcp chat path ([#1403](https://github.com/inference-gateway/docs/issues/1403)) ([9c296ee](https://github.com/inference-gateway/docs/commit/9c296ee7717a941a4ebd4fe6c0718184e664bf3f))
* note deprecated NewTextPart and NewDataPart aliases ([#1398](https://github.com/inference-gateway/docs/issues/1398)) ([475939b](https://github.com/inference-gateway/docs/commit/475939b949d68c1e5e5a567a02d1db29a522f770))
* note proxy 403 when a model allow or deny list is set ([#1405](https://github.com/inference-gateway/docs/issues/1405)) ([a22d033](https://github.com/inference-gateway/docs/commit/a22d0336b8ed8d304694e28c2d9aa71caad92efc))

### 🔧 Miscellaneous

* **deps-dev:** bump the bun group with 4 updates ([#1393](https://github.com/inference-gateway/docs/issues/1393)) ([cdb626d](https://github.com/inference-gateway/docs/commit/cdb626d45926ba6e1c2b84adb16a981b6e655971))
* **deps:** bump actions/setup-node ([#1392](https://github.com/inference-gateway/docs/issues/1392)) ([5f573a0](https://github.com/inference-gateway/docs/commit/5f573a0378fb00829aeab623009ad38c1464fe94))

## [0.10.2](https://github.com/inference-gateway/docs/compare/0.10.1...0.10.2) (2026-12-06)

### ♻️ Improvements

* drop dead GitHub Pages and Next.js build leftovers ([#1378](https://github.com/inference-gateway/docs/issues/1378)) ([8cbcf71](https://github.com/inference-gateway/docs/commit/8cbcf71969fe7f67846a44bcbe574f4be3864f82)), closes [#1372](https://github.com/inference-gateway/docs/issues/1372)
* drop unreachable home-url branches from sitemap hook ([#1381](https://github.com/inference-gateway/docs/issues/1381)) ([b9b5b77](https://github.com/inference-gateway/docs/commit/b9b5b7733c7abba65ab2105cd886883a57884d01)), closes [#1375](https://github.com/inference-gateway/docs/issues/1375)
* let the provider record own its API env var names ([#1379](https://github.com/inference-gateway/docs/issues/1379)) ([4466f2e](https://github.com/inference-gateway/docs/commit/4466f2e9c0230a4a50aa2c3797019bac8eb9fe38)), closes [#1376](https://github.com/inference-gateway/docs/issues/1376)
* **scripts:** use parseArgs and path.resolve in provider generator ([#1377](https://github.com/inference-gateway/docs/issues/1377)) ([9ea83f1](https://github.com/inference-gateway/docs/commit/9ea83f1b8cf4d0aa9c6dbce3ceed87dccd3bbacb))
* split buildProviders into reconcile, validate and map steps ([#1380](https://github.com/inference-gateway/docs/issues/1380)) ([967e029](https://github.com/inference-gateway/docs/commit/967e02902264ea1c95f441c2e353f15db5a5bece))

### 🔧 Miscellaneous

* **deps:** bump flox dependencies to latest ([#1371](https://github.com/inference-gateway/docs/issues/1371)) ([d26de6a](https://github.com/inference-gateway/docs/commit/d26de6a035ee8e987bba237f801de4e9df4daba8))

## [0.10.1](https://github.com/inference-gateway/docs/compare/0.10.0...0.10.1) (2026-12-05)

### 📚 Documentation

* document infer-action narrowed default git push allow-list ([#1369](https://github.com/inference-gateway/docs/issues/1369)) ([667dc9e](https://github.com/inference-gateway/docs/commit/667dc9ef5de2d755068aec5e46449123c3c5da77))
* document infer-action push auth and persist-credentials false ([#1370](https://github.com/inference-gateway/docs/issues/1370)) ([900a43b](https://github.com/inference-gateway/docs/commit/900a43b710717cfcd917d453e6bf9b8147cb3bde))
* document the rust sdk list_models_query combined models call ([#1366](https://github.com/inference-gateway/docs/issues/1366)) ([f1a5dbf](https://github.com/inference-gateway/docs/commit/f1a5dbf588ddef8084f99c7b96edf6b2e8cb5219))

## [0.10.0](https://github.com/inference-gateway/docs/compare/0.9.28...0.10.0) (2026-12-05)

### ✨ Features

* add security response headers via public/_headers ([#1340](https://github.com/inference-gateway/docs/issues/1340)) ([eb92bfc](https://github.com/inference-gateway/docs/commit/eb92bfc1e7adaffb0d2284ec637b58f031316e94))

### ♻️ Improvements

* **ci:** resolve preview branch alias once in a shared alias job ([#1338](https://github.com/inference-gateway/docs/issues/1338)) ([bdecab7](https://github.com/inference-gateway/docs/commit/bdecab76d81b544e3a1c68631096646d64d92b4e))
* remove duplicated lookups in generate-provider-docs ([#1336](https://github.com/inference-gateway/docs/issues/1336)) ([39c073a](https://github.com/inference-gateway/docs/commit/39c073a3d14f204bf3614d1003059a65f8a1a547))
* surface clipboard failures in QuickStartTerminal copy ([#1343](https://github.com/inference-gateway/docs/issues/1343)) ([90f8934](https://github.com/inference-gateway/docs/commit/90f8934e32c8e76f28f3334985488ce79e13ff03))

### 📚 Documentation

* document audio transcriptions and TRANSCRIPTIONS_ENABLED ([#1361](https://github.com/inference-gateway/docs/issues/1361)) ([e3ec5ff](https://github.com/inference-gateway/docs/commit/e3ec5ffba601a9aeaa5c1257ad276bb20568444f))
* document browser-use controlled tab and http(s)-only navigate ([#1359](https://github.com/inference-gateway/docs/issues/1359)) ([34511d7](https://github.com/inference-gateway/docs/commit/34511d758fc70d59226f7c4d87bc96fe8d616e2b))
* document get /v1/models modality filters and the local provider ([#1364](https://github.com/inference-gateway/docs/issues/1364)) ([68bffcb](https://github.com/inference-gateway/docs/commit/68bffcb4c552ee23543a0fa520f12906c99564d4))
* document headers forwarded by the /proxy passthrough ([#1344](https://github.com/inference-gateway/docs/issues/1344)) ([0cc1973](https://github.com/inference-gateway/docs/commit/0cc1973ca9f66ed080a8cecad83fe04d6d73a123))
* document http(s)-only navigate and opt-in tabs on the bridge ([#1358](https://github.com/inference-gateway/docs/issues/1358)) ([f6ee5ea](https://github.com/inference-gateway/docs/commit/f6ee5ea030259667b7ed2fd6ffb9ae6a6146208f))
* document non-root gateway image (uid 65532) ([#1345](https://github.com/inference-gateway/docs/issues/1345)) ([0e67120](https://github.com/inference-gateway/docs/commit/0e67120471d79c8e7cf1d61b9fd639ad524df71c))
* document nonroot gateway pods and pinned operator default image ([#1353](https://github.com/inference-gateway/docs/issues/1353)) ([f57951d](https://github.com/inference-gateway/docs/commit/f57951dfab9db6644974e8295fbec6969ec7f9be))
* document pinned llama-tts release and sha256 ([#1347](https://github.com/inference-gateway/docs/issues/1347)) ([eb21bf2](https://github.com/inference-gateway/docs/commit/eb21bf23d7c3e824d5d4b283b671bcd6b7ad247b))
* document post /v1/audio/transcriptions and transcriptions_enabled ([#1363](https://github.com/inference-gateway/docs/issues/1363)) ([c0735b5](https://github.com/inference-gateway/docs/commit/c0735b5d8d0e9f7d19b1db9c9c30e352084b30cf))
* document restricted security contexts on operator workloads ([#1352](https://github.com/inference-gateway/docs/issues/1352)) ([597c972](https://github.com/inference-gateway/docs/commit/597c972ac73c3e30fe88170d614512f6376821c7))
* document secure operator metrics endpoint ([#1351](https://github.com/inference-gateway/docs/issues/1351)) ([b843ff7](https://github.com/inference-gateway/docs/commit/b843ff788560102353b1621fcf8f0dedc3f1f126))
* document web terminal socket origin check ([#1346](https://github.com/inference-gateway/docs/issues/1346)) ([c3538fc](https://github.com/inference-gateway/docs/commit/c3538fc2beb287d4cfb0241ee63cfa3bb698dc37))
* explain extra headers config for /proxy provider headers ([#1360](https://github.com/inference-gateway/docs/issues/1360)) ([e14dab2](https://github.com/inference-gateway/docs/commit/e14dab2c3b49eed6f672b4c9915674f5f1431390))

### 🔧 Miscellaneous

* **ci:** bump semantic-release to 26.0.1 and Node to 26 in release.yml ([#1341](https://github.com/inference-gateway/docs/issues/1341)) ([a112916](https://github.com/inference-gateway/docs/commit/a112916672d4ae1eee14ddd03ae6104e7f1be3cc))
* **ci:** harden checkouts with persist-credentials false ([#1337](https://github.com/inference-gateway/docs/issues/1337)) ([2976209](https://github.com/inference-gateway/docs/commit/29762095b265f72e6004bdf8d24a92c110c28e4c))
* **deps-dev:** bump the bun group with 4 updates ([#1332](https://github.com/inference-gateway/docs/issues/1332)) ([dd241d6](https://github.com/inference-gateway/docs/commit/dd241d665a4d11ceb2b93d727332440d1ede4cc8))
* **deps:** bump Bun from 1.4.4 to 1.4.5 ([#1342](https://github.com/inference-gateway/docs/issues/1342)) ([618f12b](https://github.com/inference-gateway/docs/commit/618f12be238dda8d4d17c5e8b11b4a4f47f66e64))

## [0.9.28](https://github.com/inference-gateway/docs/compare/0.9.27...0.9.28) (2026-11-29)

### ♻️ Improvements

* apply code readability guidelines ([#1271](https://github.com/inference-gateway/docs/issues/1271)) ([5283d1f](https://github.com/inference-gateway/docs/commit/5283d1f6522afb033dd88e3bcf3f3a66b5bd2da8))

### 📚 Documentation

* **agents:** add code readability guidelines ([#1269](https://github.com/inference-gateway/docs/issues/1269)) ([fc7af80](https://github.com/inference-gateway/docs/commit/fc7af809e164a46100203f9ba75c75d0e6c272b1))
* **agents:** document nav and llms.txt registration, mermaid usage, and CI deployment ([#1279](https://github.com/inference-gateway/docs/issues/1279)) ([c868236](https://github.com/inference-gateway/docs/commit/c8682366ac417fe5787300c9778e3899d25ca050))
* **cli,desktop:** document messaging another agent ([#1295](https://github.com/inference-gateway/docs/issues/1295)) ([b9c9930](https://github.com/inference-gateway/docs/commit/b9c99309e30cbc8998a51f4ddb3eabe7e0697aa4))
* **cli:** describe the Debian 13 computer image with Chromium ([#1319](https://github.com/inference-gateway/docs/issues/1319)) ([e2bdcfc](https://github.com/inference-gateway/docs/commit/e2bdcfc680f42133d46b6e0feac86fe958a1de81))
* **cli:** document /stop in rooms and the stop_room frame ([#1315](https://github.com/inference-gateway/docs/issues/1315)) ([0459707](https://github.com/inference-gateway/docs/commit/04597074873274fb165bf65db0e8d9ff57d86de1))
* **cli:** document agent roles and infer agents create ([#1316](https://github.com/inference-gateway/docs/issues/1316)) ([0d95d22](https://github.com/inference-gateway/docs/commit/0d95d226ee9a32b3a2ae3ab1d0b040b4d7692ee8))
* **cli:** document agent teams and Agent tool messaging ([#1285](https://github.com/inference-gateway/docs/issues/1285)) ([2202457](https://github.com/inference-gateway/docs/commit/2202457cfb4c8082dfdb48f6dff88b905fb8d08e))
* **cli:** document built-in agents and main as default prompt ([#1283](https://github.com/inference-gateway/docs/issues/1283)) ([4b50549](https://github.com/inference-gateway/docs/commit/4b5054938863360060c5e06101ef262ae306cb10))
* **cli:** document composer.yaml triggers and status bar ([#1296](https://github.com/inference-gateway/docs/issues/1296)) ([4de2bda](https://github.com/inference-gateway/docs/commit/4de2bdad9bb4b02c3a6fa0d8ba2a0bc6b26fc169))
* **cli:** document daemon-hosted rooms and infer rooms post ([#1304](https://github.com/inference-gateway/docs/issues/1304)) ([f1000b1](https://github.com/inference-gateway/docs/commit/f1000b1d5e588be565d7e620704fa46581f5871e))
* **cli:** document infer daemon stop, infer sessions and workspaces ([#1308](https://github.com/inference-gateway/docs/issues/1308)) ([5f4f89d](https://github.com/inference-gateway/docs/commit/5f4f89dbf383b33d40cb1317328b18c11e849905))
* **cli:** document member hand-over in rooms and router.max_hops ([#1313](https://github.com/inference-gateway/docs/issues/1313)) ([f4520a0](https://github.com/inference-gateway/docs/commit/f4520a0a43956390d6ce43e558d70dbb9476758f))
* **cli:** document rooms in the chat TUI, pickup, mode, rooms clear ([#1306](https://github.com/inference-gateway/docs/issues/1306)) ([b3c631d](https://github.com/inference-gateway/docs/commit/b3c631ddd0f0eb1259022daf3bf23a360d22499b))
* **cli:** document rooms.yaml, the room log and infer rooms ([#1300](https://github.com/inference-gateway/docs/issues/1300)) ([5d42def](https://github.com/inference-gateway/docs/commit/5d42def1402f96c19cb12194af116e007924c136))
* **cli:** document stable code on screen_result refusals ([#1278](https://github.com/inference-gateway/docs/issues/1278)) ([bb9da2e](https://github.com/inference-gateway/docs/commit/bb9da2e29e396810570d7ddf78f202724bb0502a))
* **cli:** document switching a chat's main agent ([#1284](https://github.com/inference-gateway/docs/issues/1284)) ([e24c721](https://github.com/inference-gateway/docs/commit/e24c721ad04e1558e955026cbb84c889e3125e57))
* **cli:** document the daemon "runs another build" notice ([#1314](https://github.com/inference-gateway/docs/issues/1314)) ([7f41141](https://github.com/inference-gateway/docs/commit/7f41141a85ce2020b62ffb86a5c1d1ee5e8b8715))
* **cli:** fold standalone cli-* pages into cli.md sections ([#1303](https://github.com/inference-gateway/docs/issues/1303)) ([5d46e21](https://github.com/inference-gateway/docs/commit/5d46e2180b7d0176cd41551411a5c39cb0eb1711))
* **desktop:** document composer.yaml trigger table and status bar ([#1299](https://github.com/inference-gateway/docs/issues/1299)) ([2da07c8](https://github.com/inference-gateway/docs/commit/2da07c839614cfd8fc3cfd6076f77418b636bdf3))
* **desktop:** document failed config saves in the status line ([#1274](https://github.com/inference-gateway/docs/issues/1274)) ([e97b75d](https://github.com/inference-gateway/docs/commit/e97b75d9002ea95e7f6d657c810cb0f821083531))
* **desktop:** document single-instance behavior ([#1275](https://github.com/inference-gateway/docs/issues/1275)) ([b82a853](https://github.com/inference-gateway/docs/commit/b82a85396105fcef81958c8de5789a689c4e9177))
* **desktop:** document switching a chat's agent and project ([#1289](https://github.com/inference-gateway/docs/issues/1289)) ([185a36e](https://github.com/inference-gateway/docs/commit/185a36ec796ad96f585439292a5fb809741dc9bc))
* **desktop:** move model picker to the bar above the composer ([#1288](https://github.com/inference-gateway/docs/issues/1288)) ([950f431](https://github.com/inference-gateway/docs/commit/950f4318f66bbb8babe1523792fb99a1e1a71a03))
* document rooms in the CLI and the desktop app ([#1317](https://github.com/inference-gateway/docs/issues/1317)) ([411f4b5](https://github.com/inference-gateway/docs/commit/411f4b5b9f3cadfc6ffd47c01356b601ed171147))
* document TELEMETRY_TEAM_FROM_CLAIM and the team label ([#1323](https://github.com/inference-gateway/docs/issues/1323)) ([8b0e612](https://github.com/inference-gateway/docs/commit/8b0e612cfd0118d40333b3e3c1a656d93e120f2c))
* **observability:** document inference_gateway_cost_usd_total ([#1322](https://github.com/inference-gateway/docs/issues/1322)) ([bf390f1](https://github.com/inference-gateway/docs/commit/bf390f15840cb260f781dc8d4cdacb11972af4b4))

### 🔧 Miscellaneous

* **deps-dev:** bump wrangler from 4.163.0 to 4.165.0 in the bun group ([#1294](https://github.com/inference-gateway/docs/issues/1294)) ([d232a1a](https://github.com/inference-gateway/docs/commit/d232a1abaf847f97483f9495132f80ae76de1d91))
* **deps:** bump actions/create-github-app-token ([#1293](https://github.com/inference-gateway/docs/issues/1293)) ([2005568](https://github.com/inference-gateway/docs/commit/2005568957dcf4eba0bce091ef2eb7c55bf912e1))

## [0.9.27](https://github.com/inference-gateway/docs/compare/0.9.26...0.9.27) (2026-11-17)

### ♻️ Improvements

* **scripts:** use Bun.YAML.parse in generate-provider-docs ([#1241](https://github.com/inference-gateway/docs/issues/1241)) ([bdfad7c](https://github.com/inference-gateway/docs/commit/bdfad7c63f3bbd944ff92b3f13c06e9494b6ec2b))
* **vitepress:** derive Mermaid lazy-chunk regexes from one constant ([#1243](https://github.com/inference-gateway/docs/issues/1243)) ([65de689](https://github.com/inference-gateway/docs/commit/65de689d1a82153d014eef929c1c639fa9d08140))

### 🐛 Bug Fixes

* **ci:** reuse generate:check in the drift job and cover sdks.md ([#1245](https://github.com/inference-gateway/docs/issues/1245)) ([b34ee2d](https://github.com/inference-gateway/docs/commit/b34ee2ddb7c55f6c60a0fff287c5878cc89f1e07))

### 👷 CI

* align Dependabot schedule and grouping ([#1231](https://github.com/inference-gateway/docs/issues/1231)) ([40f417f](https://github.com/inference-gateway/docs/commit/40f417f607db3dfcfcf5a0604aff6723d7c09f19))
* set up orchestrators from repos.yaml ([#1246](https://github.com/inference-gateway/docs/issues/1246)) ([6e03863](https://github.com/inference-gateway/docs/commit/6e03863c617276a65f3d49ca31222060be68d1cf))

### 📚 Documentation

* **api:** document messages api and nullable stop_reason ([#1268](https://github.com/inference-gateway/docs/issues/1268)) ([02e10df](https://github.com/inference-gateway/docs/commit/02e10df8e15076b7ee19df1d35fecc70e1e226b7))
* **api:** document nullable and optional stream chunk fields ([#1267](https://github.com/inference-gateway/docs/issues/1267)) ([a0923a4](https://github.com/inference-gateway/docs/commit/a0923a4d9a85fe394556fc9dc7041adbbbc25832))
* **cli:** cover plan-mode web tools and the WebFetch scratchpad redirect ([#1248](https://github.com/inference-gateway/docs/issues/1248)) ([cdfa57e](https://github.com/inference-gateway/docs/commit/cdfa57e121f19b6c6fa101a8f36cb1b8e864e886))
* **cli:** surface the skills, plugins and hooks runnable examples ([#1258](https://github.com/inference-gateway/docs/issues/1258)) ([78c2686](https://github.com/inference-gateway/docs/commit/78c2686ff1a6a2a76019c7f4bc254ba97922bccb))
* document bash path-check text exemptions ([#1234](https://github.com/inference-gateway/docs/issues/1234)) ([395c17c](https://github.com/inference-gateway/docs/commit/395c17ced1560b66b87413554db42a8ab3504d92))
* document kernel-confined bash writes in CLI sandbox ([#1235](https://github.com/inference-gateway/docs/issues/1235)) ([2a78ac0](https://github.com/inference-gateway/docs/commit/2a78ac0871bee098938ddf5011f51caa981cad63))
* document the Video, PreserveSpeech and StartOffsetSeconds inputs on the Go SDK CreateVideo ([#1223](https://github.com/inference-gateway/docs/issues/1223)) ([264018f](https://github.com/inference-gateway/docs/commit/264018f7621c50851b48fa1c1b848c55023fef85))
* dubbing a video with mirelo through the videos api ([#1214](https://github.com/inference-gateway/docs/issues/1214)) ([cf0141c](https://github.com/inference-gateway/docs/commit/cf0141c61a5b07bed13fb53dbc2dbc8ab2a20276))
* dubvideo tool and the video_to_sfx dub switch ([#1222](https://github.com/inference-gateway/docs/issues/1222)) ([ac93910](https://github.com/inference-gateway/docs/commit/ac9391089560e57342a3e6c7dca4f99ffe00176c))
* elevenlabs video scoring on the sfx endpoint ([#1215](https://github.com/inference-gateway/docs/issues/1215)) ([8469b96](https://github.com/inference-gateway/docs/commit/8469b96f8246dba050a0922b7c9d418fb54c9cc5))
* go sdk CreateSFX and CreateMusic are shipped ([#1225](https://github.com/inference-gateway/docs/issues/1225)) ([48d348f](https://github.com/inference-gateway/docs/commit/48d348f4811280fa18e8443c7162fdd3035c17a3))
* image edits through elevenlabs and avatars with one key ([#1211](https://github.com/inference-gateway/docs/issues/1211)) ([df745fc](https://github.com/inference-gateway/docs/commit/df745fcb4130248ce61934f4d9a3b6161d60c96f))
* link the CLI media-audio and media-video examples ([#1228](https://github.com/inference-gateway/docs/issues/1228)) ([aee7e9e](https://github.com/inference-gateway/docs/commit/aee7e9ec7ca0c2b9efaa0f1f4c77dd499bdd8437))
* link the subagents and ag-ui runnable examples ([#1256](https://github.com/inference-gateway/docs/issues/1256)) ([534af1c](https://github.com/inference-gateway/docs/commit/534af1cf34fd1974fea8e9da022c0264ea7fdca4))
* **observability:** add gateway tracing walkthrough with Jaeger ([#1250](https://github.com/inference-gateway/docs/issues/1250)) ([54951f7](https://github.com/inference-gateway/docs/commit/54951f708d5cc294f6b92f5ebc3339938d12f487))
* **operator:** document Gateway server and MCP request timeouts ([#1254](https://github.com/inference-gateway/docs/issues/1254)) ([aff281e](https://github.com/inference-gateway/docs/commit/aff281e02aa0d0d649cdebbdf274d0e771897d79))
* **operator:** mirelo provider block for spec.audio ([#1209](https://github.com/inference-gateway/docs/issues/1209)) ([c3f03b8](https://github.com/inference-gateway/docs/commit/c3f03b82735bf78f6b1cf301c7dc011a3130f237))
* **operator:** wire GPU runtime as openai provider, drop custom ([#1253](https://github.com/inference-gateway/docs/issues/1253)) ([7334cdf](https://github.com/inference-gateway/docs/commit/7334cdfdd234abefedbc79f6b1b0043f97c8b450))
* repoint example links to domain-first layout ([#1217](https://github.com/inference-gateway/docs/issues/1217)) ([d596bb5](https://github.com/inference-gateway/docs/commit/d596bb5659a665e61cc95da6df61ad69ac9513d5))
* resending a prompt and conversation rewind frames ([#1203](https://github.com/inference-gateway/docs/issues/1203)) ([63a42b2](https://github.com/inference-gateway/docs/commit/63a42b24e0a97df245a69a67a735db94dfad2964))
* scoring a video on the sound-effects endpoint ([#1210](https://github.com/inference-gateway/docs/issues/1210)) ([1d03ef9](https://github.com/inference-gateway/docs/commit/1d03ef9aedd8ec27e39c296a348ec9ca12cd4159))
* **sdks:** bump TypeScript SDK to 0.30.0 and note pin upgrade ([#1265](https://github.com/inference-gateway/docs/issues/1265)) ([bd42f1a](https://github.com/inference-gateway/docs/commit/bd42f1a47c4a0fc3f9c31c686838726c6b57ed2e))
* **sdks:** document Go SDK audio modes, keys and examples ([#1266](https://github.com/inference-gateway/docs/issues/1266)) ([98601de](https://github.com/inference-gateway/docs/commit/98601de27dd134f665cff5337222bebc6ba1caed))
* **sdks:** read python stream chunks as plain json ([#1264](https://github.com/inference-gateway/docs/issues/1264)) ([93276e5](https://github.com/inference-gateway/docs/commit/93276e5840e748f6abb05e973d021681a1ca772b))
* speech through the gateway and spec.audio ([#1201](https://github.com/inference-gateway/docs/issues/1201)) ([979ae1e](https://github.com/inference-gateway/docs/commit/979ae1ed2f76a72dd6a31e515842c42dbd2e699e))
* videotosfx tool and the sfx scoring budget ([#1221](https://github.com/inference-gateway/docs/issues/1221)) ([4e08dc8](https://github.com/inference-gateway/docs/commit/4e08dc8b9bc8ad6b563223d7f38ab139c8cd6c34))
* wav output for elevenlabs speech ([#1208](https://github.com/inference-gateway/docs/issues/1208)) ([d36e358](https://github.com/inference-gateway/docs/commit/d36e3588cb32660d5a8e518e60589c1579e75f66))

### 🔧 Miscellaneous

* **deps-dev:** bump prettier from 3.9.10 to 3.10.1 in the bun group ([#1226](https://github.com/inference-gateway/docs/issues/1226)) ([d82d26e](https://github.com/inference-gateway/docs/commit/d82d26e5f58dbf16be1e516aa1259607fb59eb56))
* **deps:** bump bun to 1.4.4 ([#1242](https://github.com/inference-gateway/docs/issues/1242)) ([f5cf0fc](https://github.com/inference-gateway/docs/commit/f5cf0fcb232bdcf778077aaef029f8a17407f295))
* **deps:** bump flox dependencies to latest ([#1229](https://github.com/inference-gateway/docs/issues/1229)) ([c0b5858](https://github.com/inference-gateway/docs/commit/c0b585805afcd04649dafaeb6b850814e9ed4731))
* **deps:** bump flox dependencies to latest ([#1230](https://github.com/inference-gateway/docs/issues/1230)) ([1cf291c](https://github.com/inference-gateway/docs/commit/1cf291cbb77054eb4118d7c5367499083f5af733))
* **deps:** resolve wrangler via devDependencies instead of pinned bunx literals ([#1244](https://github.com/inference-gateway/docs/issues/1244)) ([35c4c29](https://github.com/inference-gateway/docs/commit/35c4c294561e7f4b4a71700fbc4a0079b1d4facb))

## [0.9.26](https://github.com/inference-gateway/docs/compare/0.9.25...0.9.26) (2026-11-12)

### 👷 CI

* **preview:** skip preview for fork PRs and harden workflow ([#1198](https://github.com/inference-gateway/docs/issues/1198)) ([ac9280e](https://github.com/inference-gateway/docs/commit/ac9280e111aef75f9f55b715dad7c2286dc46686))

### 📚 Documentation

* **cli:** document infer tools list ([#1199](https://github.com/inference-gateway/docs/issues/1199)) ([7f9c924](https://github.com/inference-gateway/docs/commit/7f9c9249fd23f118f6e4c2015e88914cc6d9c86b))
* **cli:** document workspace volumes in daemon.yaml ([#1189](https://github.com/inference-gateway/docs/issues/1189)) ([eafe773](https://github.com/inference-gateway/docs/commit/eafe773925269d52299c8df120649fbd1110abe7))
* **cli:** skipping unchanged screen frames ([#1178](https://github.com/inference-gateway/docs/issues/1178)) ([1afabdf](https://github.com/inference-gateway/docs/commit/1afabdfb5381da7d0b5bc94c879d64c46fca6d0a))
* **cli:** suggestions read the session's recent errors ([#1182](https://github.com/inference-gateway/docs/issues/1182)) ([745964b](https://github.com/inference-gateway/docs/commit/745964b096a4e8ede05dff96ea20d6fc782792ec))
* **computer:** document Vulkan on the computer image ([#1197](https://github.com/inference-gateway/docs/issues/1197)) ([139a141](https://github.com/inference-gateway/docs/commit/139a141101e86c3e1b6aba34a62de74c2c19cd31))
* **desktop:** document local cluster folders ([#1193](https://github.com/inference-gateway/docs/issues/1193)) ([1703698](https://github.com/inference-gateway/docs/commit/17036984a685e63e05da8b83e496475cff547289))
* **desktop:** document volumes on a workspace ([#1191](https://github.com/inference-gateway/docs/issues/1191)) ([a53f2fb](https://github.com/inference-gateway/docs/commit/a53f2fb52a96df6c54827bab1eb3c7e1e1161899))
* **desktop:** per-workspace computer, browser and recording switches ([#1185](https://github.com/inference-gateway/docs/issues/1185)) ([965a515](https://github.com/inference-gateway/docs/commit/965a515e9dd48ed2f320a154c1f3982be1a45268))
* **desktop:** skipping unchanged screen frames ([#1180](https://github.com/inference-gateway/docs/issues/1180)) ([ce83ea8](https://github.com/inference-gateway/docs/commit/ce83ea868baa64f76c38a28078e17423eccbdc42))
* document the mirelo provider for sound-effect generation ([#1196](https://github.com/inference-gateway/docs/issues/1196)) ([3dcaa9a](https://github.com/inference-gateway/docs/commit/3dcaa9a1bee32aa4ef0bc1f1a2df70bd56913004))
* **operator:** document spec.sandbox.volumes ([#1187](https://github.com/inference-gateway/docs/issues/1187)) ([a9db2ff](https://github.com/inference-gateway/docs/commit/a9db2ffe2f4b38211fd1855a3beded8b3dab2f2c))

### 🔧 Miscellaneous

* **deps:** bump claude-code 2.1.308 -> 2.1.318 ([#1183](https://github.com/inference-gateway/docs/issues/1183)) ([3bf7796](https://github.com/inference-gateway/docs/commit/3bf7796c9cba9e51c4e24a69708fe6e379217683))

## [0.9.25](https://github.com/inference-gateway/docs/compare/0.9.24...0.9.25) (2026-11-10)

### 👷 CI

* **preview:** delete the preview environment on teardown ([#1144](https://github.com/inference-gateway/docs/issues/1144)) ([eb3e47c](https://github.com/inference-gateway/docs/commit/eb3e47c4a6ad10d577dbd4f9ee6c1beec76ed3d6))

### 📚 Documentation

* **adk:** opt-in s3 artifact storage subpackage ([#1160](https://github.com/inference-gateway/docs/issues/1160)) ([0e09209](https://github.com/inference-gateway/docs/commit/0e092097c83b2d5fa1ad47c73959316eea95c82c))
* **adk:** redis storage and mcp client are opt-in ([#1161](https://github.com/inference-gateway/docs/issues/1161)) ([9c7329a](https://github.com/inference-gateway/docs/commit/9c7329a4265a39bae0b24b9f20d6161bb13445f8))
* **cli:** computer image locale and display env ([#1168](https://github.com/inference-gateway/docs/issues/1168)) ([44ca97b](https://github.com/inference-gateway/docs/commit/44ca97b191d17f83360f7bbfbd5b053bd10b5fcd))
* **cli:** kubernetes workspaces give pods mcp servers ([#1148](https://github.com/inference-gateway/docs/issues/1148)) ([67cecc5](https://github.com/inference-gateway/docs/commit/67cecc5e104e0e2170efa9de2bfcf56c20722a2a))
* **cli:** pointer press and release during a take-over ([#1174](https://github.com/inference-gateway/docs/issues/1174)) ([7f35a34](https://github.com/inference-gateway/docs/commit/7f35a34e5d8c6450b8533d655548c3ad6764d93f))
* **cli:** workspace mcp servers forward filters and timeout ([#1154](https://github.com/inference-gateway/docs/issues/1154)) ([1ff4da4](https://github.com/inference-gateway/docs/commit/1ff4da4345593054122ce0fc9e5a97e244463760))
* computer image and cloud-init user-data ([#1156](https://github.com/inference-gateway/docs/issues/1156)) ([32cd3f0](https://github.com/inference-gateway/docs/commit/32cd3f0390cae7bea338bc0da8a950559307dba8))
* **desktop:** dragging during a take-over ([#1176](https://github.com/inference-gateway/docs/issues/1176)) ([f8c4f41](https://github.com/inference-gateway/docs/commit/f8c4f410dc6a70bbf070fd668983a0bd0dd313af))
* **desktop:** look into a background shell ([#1165](https://github.com/inference-gateway/docs/issues/1165)) ([750f1dd](https://github.com/inference-gateway/docs/commit/750f1dd470d29583bcaf527282594c200642a2c5))
* **desktop:** pointer movement during a take-over ([#1173](https://github.com/inference-gateway/docs/issues/1173)) ([bdf68b2](https://github.com/inference-gateway/docs/commit/bdf68b2719896a57e350c9ddbc0db1fa1242dde5))
* **desktop:** tool images render as thumbnails ([#1166](https://github.com/inference-gateway/docs/issues/1166)) ([bae4b03](https://github.com/inference-gateway/docs/commit/bae4b0305eb1d8b9241d2ac3fb47e14aeb267790))
* **desktop:** turn elapsed time counter and time stat ([#1164](https://github.com/inference-gateway/docs/issues/1164)) ([ba41359](https://github.com/inference-gateway/docs/commit/ba413593d23778168ec8a7fe14848131b2f9e46b))
* **operator:** mcp health polling via spec.mcp.healthCheck ([#1150](https://github.com/inference-gateway/docs/issues/1150)) ([30510b9](https://github.com/inference-gateway/docs/commit/30510b99edf456a664981a4265d017876b2edc55))
* **operator:** orchestrator hosted mcp servers ([#1147](https://github.com/inference-gateway/docs/issues/1147)) ([163586e](https://github.com/inference-gateway/docs/commit/163586e5de037e1674658906176c274faf7a5561))
* **operator:** orchestrator mcp tool filters and timeout ([#1153](https://github.com/inference-gateway/docs/issues/1153)) ([7a2716a](https://github.com/inference-gateway/docs/commit/7a2716a0af2a57ae1e8264f6fcf33395b334ecb8))
* screen capture pace during a take-over ([#1170](https://github.com/inference-gateway/docs/issues/1170)) ([ceffe4d](https://github.com/inference-gateway/docs/commit/ceffe4d9640002a64ff40f0a474328d05b90bc3e))

## [0.9.24](https://github.com/inference-gateway/docs/compare/0.9.23...0.9.24) (2026-11-08)

### 📚 Documentation

* **api:** decisions modality gate and DECISIONS_ENABLED ([#1089](https://github.com/inference-gateway/docs/issues/1089)) ([3616486](https://github.com/inference-gateway/docs/commit/3616486f322ac99110849f548ce11d115cfcacbb))
* **api:** document POST /v1/decisions relay ([#1087](https://github.com/inference-gateway/docs/issues/1087)) ([407e169](https://github.com/inference-gateway/docs/commit/407e169b05af09f3511785fde51fb633d04f81db))
* **cli:** a tool batch waits for every approval ([#1113](https://github.com/inference-gateway/docs/issues/1113)) ([699250d](https://github.com/inference-gateway/docs/commit/699250d6a4fc899d497f960b5a2c2d32f1bf6316))
* **cli:** ag-ui nextStepSuggestion state key ([#1102](https://github.com/inference-gateway/docs/issues/1102)) ([746fca2](https://github.com/inference-gateway/docs/commit/746fca2d3b2cf42054718bbd2d6b16692a7ab426))
* **cli:** browse a session's artifacts from the chat TUI ([#1081](https://github.com/inference-gateway/docs/issues/1081)) ([102d37d](https://github.com/inference-gateway/docs/commit/102d37d6b44b86895b5da1899a174ca7b01e07de))
* **cli:** compute.yaml, workspace compute and infer compute ([#1137](https://github.com/inference-gateway/docs/issues/1137)) ([3102bf0](https://github.com/inference-gateway/docs/commit/3102bf044bd740987e048a9e0e4a6af8e48bab4d))
* **cli:** daemon workspace peer protocol and /a2a endpoint ([#1084](https://github.com/inference-gateway/docs/issues/1084)) ([ce5b2c2](https://github.com/inference-gateway/docs/commit/ce5b2c2b1b8e9853526d4a351e03df1b43f05a09))
* **cli:** document the decisions judge backend ([#1091](https://github.com/inference-gateway/docs/issues/1091)) ([1176121](https://github.com/inference-gateway/docs/commit/1176121e6b2fbdc18049bb789f041e4bcfce285d))
* **cli:** drop protocol_version from the daemon binding handshake ([#1080](https://github.com/inference-gateway/docs/issues/1080)) ([99168eb](https://github.com/inference-gateway/docs/commit/99168eb58ee47dbbc11fd9f6b685f5c4cf1d6732))
* **cli:** gateway tls settings for private ca and mtls ([#1073](https://github.com/inference-gateway/docs/issues/1073)) ([7a15982](https://github.com/inference-gateway/docs/commit/7a15982917414229e1f624078dd8dd9cd708cb57))
* **cli:** hosted mcp servers and workspace secrets ([#1129](https://github.com/inference-gateway/docs/issues/1129)) ([d3f79c5](https://github.com/inference-gateway/docs/commit/d3f79c5b49f1c5622924521ed9f09a6d43659872))
* **cli:** markdown agents pick mcp servers with mcpServers ([#1143](https://github.com/inference-gateway/docs/issues/1143)) ([39d024f](https://github.com/inference-gateway/docs/commit/39d024f3a1c73ffffe6a4b107ea71653286f43f4))
* **cli:** web terminal take-over mode and computer use ([#1096](https://github.com/inference-gateway/docs/issues/1096)) ([67e71c3](https://github.com/inference-gateway/docs/commit/67e71c39b9813879596af5451145329be8a9689f)), closes [#1092](https://github.com/inference-gateway/docs/issues/1092)
* **configuration:** document mutual TLS for server and provider clients ([#1066](https://github.com/inference-gateway/docs/issues/1066)) ([e6137ef](https://github.com/inference-gateway/docs/commit/e6137ef3f02961ef705f6c23e54b0fa40698143b))
* **daemon:** /tasks, list_tasks and cancel_task frames ([#1112](https://github.com/inference-gateway/docs/issues/1112)) ([e1e90e8](https://github.com/inference-gateway/docs/commit/e1e90e820376ff8616a657efebd6e854e121ba20))
* **daemon:** document list_shortcuts and shortcuts frame ([#1108](https://github.com/inference-gateway/docs/issues/1108)) ([f782738](https://github.com/inference-gateway/docs/commit/f782738092722b2bb6cf0311bc73f9d2882b3400))
* **daemon:** list_files and [@path](https://github.com/path) file expansion ([#1109](https://github.com/inference-gateway/docs/issues/1109)) ([10caff2](https://github.com/inference-gateway/docs/commit/10caff2fc1a41374aa0582992b0e0ac8e4dea28d))
* **daemon:** list_issues and #N issue expansion ([#1105](https://github.com/inference-gateway/docs/issues/1105)) ([8c13c28](https://github.com/inference-gateway/docs/commit/8c13c2875ed446be6d6e31ce382d56149ee04f11)), references [#N](https://github.com/inference-gateway/docs/issues/N)
* **daemon:** open a thread as a named agent ([#1117](https://github.com/inference-gateway/docs/issues/1117)) ([56f65e7](https://github.com/inference-gateway/docs/commit/56f65e70e091541e38933df0742fbb83ed217416))
* **desktop:** @ file and # issue menus in the composer ([#1120](https://github.com/inference-gateway/docs/issues/1120)) ([4332f5d](https://github.com/inference-gateway/docs/commit/4332f5d6cb0814cbfbee135e94970b46bad4119b))
* **desktop:** agent computers and take over ([#1098](https://github.com/inference-gateway/docs/issues/1098)) ([2cc1fbb](https://github.com/inference-gateway/docs/commit/2cc1fbb68aa3943f78dff7db9f0967ada47c3a2c))
* **desktop:** an agent chat runs as its Markdown agent ([#1116](https://github.com/inference-gateway/docs/issues/1116)) ([8dd875c](https://github.com/inference-gateway/docs/commit/8dd875c1c1508d403505caf2d5946ebb62c81ea9))
* **desktop:** an agent's AgentMail inbox and api key ([#1127](https://github.com/inference-gateway/docs/issues/1127)) ([b077462](https://github.com/inference-gateway/docs/commit/b0774622a706bfc216be7f03ad28e123e34c2896))
* **desktop:** an agent's default project ([#1123](https://github.com/inference-gateway/docs/issues/1123)) ([29099c4](https://github.com/inference-gateway/docs/commit/29099c48f08307c51720eef3626d4fa5f24bdb52))
* **desktop:** cancelled tool calls and optimization notes ([#1121](https://github.com/inference-gateway/docs/issues/1121)) ([36a3357](https://github.com/inference-gateway/docs/commit/36a3357530c319b0150686ebeafebc9c9ada4a51))
* **desktop:** compute tab clusters and workspace cluster picker ([#1141](https://github.com/inference-gateway/docs/issues/1141)) ([1fb60c9](https://github.com/inference-gateway/docs/commit/1fb60c93bf70ed7e4cc30745c74c5c1399914795))
* **desktop:** document moving a chat to a workspace ([#1100](https://github.com/inference-gateway/docs/issues/1100)) ([e98906e](https://github.com/inference-gateway/docs/commit/e98906ec2cdfbb137a114f9c2f2acc6e248906a2))
* **desktop:** document the Workspaces settings tab ([#1099](https://github.com/inference-gateway/docs/issues/1099)) ([e78871f](https://github.com/inference-gateway/docs/commit/e78871f69c77b3a64ad443a70b281d8254d352e7))
* **desktop:** mcps tab and an agent's mcp servers ([#1140](https://github.com/inference-gateway/docs/issues/1140)) ([cdc9fb3](https://github.com/inference-gateway/docs/commit/cdc9fb3842936a892d5c038f3e370d4eb6839fd2))
* **desktop:** per-component version pinning in Updates ([#1138](https://github.com/inference-gateway/docs/issues/1138)) ([6943898](https://github.com/inference-gateway/docs/commit/6943898d2cd64477e95e896d4a1c66f824a116d8))
* **desktop:** provision a local k3s cluster in one click ([#1125](https://github.com/inference-gateway/docs/issues/1125)) ([920572b](https://github.com/inference-gateway/docs/commit/920572b8f6c04311fae91e706dc13606d6a7bb7d))
* **desktop:** secrets tab and inbox key as secret ([#1139](https://github.com/inference-gateway/docs/issues/1139)) ([5e032b7](https://github.com/inference-gateway/docs/commit/5e032b7ffd3219a4c6c48dc8a968b3794ebc20d5))
* **operator:** client tls crd validation rules ([#1069](https://github.com/inference-gateway/docs/issues/1069)) ([feb3925](https://github.com/inference-gateway/docs/commit/feb3925005dc8ba54a8090661f07994376c72aa6))
* **operator:** document spec.pod on gateway, agent and mcp ([#1064](https://github.com/inference-gateway/docs/issues/1064)) ([ea1ec91](https://github.com/inference-gateway/docs/commit/ea1ec918e4b1dfc36cb52c80b776f87a86b4a3d6))
* **operator:** gateway crd mutual tls fields ([#1067](https://github.com/inference-gateway/docs/issues/1067)) ([740ce4a](https://github.com/inference-gateway/docs/commit/740ce4a37ee89d1d9d2d61817eef4329dfa863ac))
* **operator:** https probes and single tls server port ([#1065](https://github.com/inference-gateway/docs/issues/1065)) ([4ea36e5](https://github.com/inference-gateway/docs/commit/4ea36e5f49236f34388c02e10ee5dd465ebac26e))
* **operator:** orchestrator binding service metadata ([#1077](https://github.com/inference-gateway/docs/issues/1077)) ([a2c326c](https://github.com/inference-gateway/docs/commit/a2c326c817d1bbe988c62c007edd1d5adbfde6de))
* **operator:** spec.pod sidecar containers and volumes ([#1075](https://github.com/inference-gateway/docs/issues/1075)) ([ff6e9cd](https://github.com/inference-gateway/docs/commit/ff6e9cd29d7d32fad5af7dd02d5824261d982d10))
* **typescript-adk:** document the S3 (RustFS) artifact provider rename ([#1085](https://github.com/inference-gateway/docs/issues/1085)) ([87f91b4](https://github.com/inference-gateway/docs/commit/87f91b4e4257681cdc54f2b6cd1f8d8db3ab662a))

### 🔧 Miscellaneous

* **deps-dev:** bump the bun group with 2 updates ([#1070](https://github.com/inference-gateway/docs/issues/1070)) ([bfc0117](https://github.com/inference-gateway/docs/commit/bfc01178cb4fc958566958a1f37f3375fbe89dc0))
* **deps-dev:** bump the bun group with 2 updates ([#1130](https://github.com/inference-gateway/docs/issues/1130)) ([38d5f56](https://github.com/inference-gateway/docs/commit/38d5f56fb329a933f5ee644002255b4d439a2600))

## [0.9.23](https://github.com/inference-gateway/docs/compare/0.9.22...0.9.23) (2026-10-31)

### 👷 CI

* **release:** label issues and PRs shipped in an rc with rc ([#1044](https://github.com/inference-gateway/docs/issues/1044)) ([b0c47d8](https://github.com/inference-gateway/docs/commit/b0c47d8d689b6135a23756c85d343dad3361262b))

### 📚 Documentation

* **adk:** frame rust/ts artifact storage as s3-compatible ([#1050](https://github.com/inference-gateway/docs/issues/1050)) ([4b582a6](https://github.com/inference-gateway/docs/commit/4b582a64863b4c909db0058eb837a6267a0d0ec7))
* **adk:** s3 artifact provider with RustFS example ([#1046](https://github.com/inference-gateway/docs/issues/1046)) ([c729c4b](https://github.com/inference-gateway/docs/commit/c729c4b3a454ac9bc0e486fae1b0781b36ea24b6))
* BashOutput and ListShells need no approval ([#1032](https://github.com/inference-gateway/docs/issues/1032)) ([0b4f3c0](https://github.com/inference-gateway/docs/commit/0b4f3c0b2a401f0d86017ce29719249cf900707b))
* **cli:** away exit and stop cleanup after a teleport home ([#1053](https://github.com/inference-gateway/docs/issues/1053)) ([36dd83b](https://github.com/inference-gateway/docs/commit/36dd83bb6a1ec55c5ebcfebfb61ae977e9bc5161))
* **cli:** channels configurable tool result cap ([#1043](https://github.com/inference-gateway/docs/issues/1043)) ([a6d20cf](https://github.com/inference-gateway/docs/commit/a6d20cf084b985990a2f79f3d124519ecae9ddf9))
* **cli:** document compact.strategy pointer compaction mode ([#1036](https://github.com/inference-gateway/docs/issues/1036)) ([a3a92a3](https://github.com/inference-gateway/docs/commit/a3a92a36176cd540c873d49c4b12be46fa04eae0))
* **cli:** kubernetes workspace gateway modes and gateway_env ([#1054](https://github.com/inference-gateway/docs/issues/1054)) ([cb89aa1](https://github.com/inference-gateway/docs/commit/cb89aa1000bc2494382e3f2ca682aaec215e3b15))
* **cli:** panel search accepts multibyte input ([#1041](https://github.com/inference-gateway/docs/issues/1041)) ([a030902](https://github.com/inference-gateway/docs/commit/a0309027fcc3196f604eaba490aa188440839e8a))
* **cli:** tools validate exit code, status formats, env list ([#1039](https://github.com/inference-gateway/docs/issues/1039)) ([e3ddb20](https://github.com/inference-gateway/docs/commit/e3ddb201ee765458710d0d2ae3c06413b8cdbe02))
* document the gateway segment in the run identity line ([#1028](https://github.com/inference-gateway/docs/issues/1028)) ([a016726](https://github.com/inference-gateway/docs/commit/a016726cb6ff121f3d0c22bee9827f6b38d086f7))
* document the plan-mode scratchpad ([#1023](https://github.com/inference-gateway/docs/issues/1023)) ([c44f1c9](https://github.com/inference-gateway/docs/commit/c44f1c952d19576fe44b94cede24c520a352166b))
* document the Rust read-only library carve-out ([#1034](https://github.com/inference-gateway/docs/issues/1034)) ([efc6f56](https://github.com/inference-gateway/docs/commit/efc6f561c515b6a87eb5deaf7264557062f7f43c))
* document the wall-clock time budget ([#1022](https://github.com/inference-gateway/docs/issues/1022)) ([dc56278](https://github.com/inference-gateway/docs/commit/dc56278e3f502116ad8eebaf13a1a36c66886d58))
* **operator:** orchestrator gateway ref and gateway parking ([#1058](https://github.com/inference-gateway/docs/issues/1058)) ([70e1bb2](https://github.com/inference-gateway/docs/commit/70e1bb25b38a697e628787c13ccaf4b681a650d1))
* **operator:** orchestrator image entrypoint contract ([#1049](https://github.com/inference-gateway/docs/issues/1049)) ([e2048dc](https://github.com/inference-gateway/docs/commit/e2048dcc23d57d200d43bf203dc3bb53939023e0))
* **operator:** status.url port and spec.server defaults ([#1057](https://github.com/inference-gateway/docs/issues/1057)) ([6970d29](https://github.com/inference-gateway/docs/commit/6970d29991451e832da3ea9272a94a30efe44267))
* read attaches image files for vision models ([#1025](https://github.com/inference-gateway/docs/issues/1025)) ([2605223](https://github.com/inference-gateway/docs/commit/2605223ef008d34d03f732a5ab7c57fd7798a773))
* restore the WebWright provider (re-added upstream) ([#1026](https://github.com/inference-gateway/docs/issues/1026)) ([6242edb](https://github.com/inference-gateway/docs/commit/6242edb793aa777e3adfeddf383e3004877309a4))

### 🔧 Miscellaneous

* **deps:** bump claude-code 2.1.289 -> 2.1.296 ([#1017](https://github.com/inference-gateway/docs/issues/1017)) ([2d5d9da](https://github.com/inference-gateway/docs/commit/2d5d9da1ed78091ec601399bbb5772061bd2b612))
* **deps:** bump claude-code 2.1.296 -> 2.1.308 ([#1030](https://github.com/inference-gateway/docs/issues/1030)) ([3ec88a2](https://github.com/inference-gateway/docs/commit/3ec88a2c0ca1442b5714da097b950f20b2cf27ac))
* **deps:** bump infer CLI v0.226.0 -> v0.231.1 ([#1018](https://github.com/inference-gateway/docs/issues/1018)) ([d5b1c02](https://github.com/inference-gateway/docs/commit/d5b1c028c38aa6b5195fd60a048f6d522ced50fc))

## [0.9.22](https://github.com/inference-gateway/docs/compare/0.9.21...0.9.22) (2026-10-19)

### 📚 Documentation

* **a2a:** document per-agent credentials in the CLI ([#987](https://github.com/inference-gateway/docs/issues/987)) ([f61efae](https://github.com/inference-gateway/docs/commit/f61efaea207a276852087c12953456294d2c30bc))
* **a2a:** document token_file, token_command and oidc scopes ([#993](https://github.com/inference-gateway/docs/issues/993)) ([8c41cf2](https://github.com/inference-gateway/docs/commit/8c41cf2dbc5f09d423ca847f796413a33b1b9ce2))
* add llms.txt index for LLM crawlers ([#984](https://github.com/inference-gateway/docs/issues/984)) ([f3f3331](https://github.com/inference-gateway/docs/commit/f3f33316c970716f49da4ffdf972a2ef6345719f))
* add simulate_tool_call to the mock-agent tool surface ([#1003](https://github.com/inference-gateway/docs/issues/1003)) ([f199416](https://github.com/inference-gateway/docs/commit/f19941646e4696789391b33f4335a0c913a80b57))
* **adk:** document typed A2A client errors ([#990](https://github.com/inference-gateway/docs/issues/990)) ([089ab08](https://github.com/inference-gateway/docs/commit/089ab08b9df16a99f0782bfa81a5e8d71cc16dde))
* **cli:** document session working time indicator ([#986](https://github.com/inference-gateway/docs/issues/986)) ([2839b2b](https://github.com/inference-gateway/docs/commit/2839b2bff9100e9903885bfd3528b6a8e17b2aa7))
* **cli:** re-record the subagents demo on v0.227.0 ([#994](https://github.com/inference-gateway/docs/issues/994)) ([c53a8bf](https://github.com/inference-gateway/docs/commit/c53a8bfdc51410b745d17cedc9451be52d74178c))
* desktop first-run init and silent windows spawns ([#1016](https://github.com/inference-gateway/docs/issues/1016)) ([a893347](https://github.com/inference-gateway/docs/commit/a893347e65e8b13a84e7edaebdbc8c07c50ba6d0))
* document chat.suggestions next-step suggestions ([#1006](https://github.com/inference-gateway/docs/issues/1006)) ([9992201](https://github.com/inference-gateway/docs/commit/9992201c8fe640feb0e2eb532572ef15e695673f))
* document message queue backends ([#1009](https://github.com/inference-gateway/docs/issues/1009)) ([68b6d5e](https://github.com/inference-gateway/docs/commit/68b6d5e5b78c583c5020e8a49edae85ed07a4418))
* document the daemon-hosted A2A server ([#1014](https://github.com/inference-gateway/docs/issues/1014)) ([27fe040](https://github.com/inference-gateway/docs/commit/27fe040c96827a994109f50ff92b7c55c8af7619))
* drop /install-opentask for the opentask skill ([#1013](https://github.com/inference-gateway/docs/issues/1013)) ([372f56d](https://github.com/inference-gateway/docs/commit/372f56d0ccfa782f82e05eec222aa952dd08b3ab))
* drop removed CLIENT_TIMEOUT, fix two descriptions ([#998](https://github.com/inference-gateway/docs/issues/998)) ([9f90854](https://github.com/inference-gateway/docs/commit/9f90854754519a5121aec78c785614cfe4f45d60))
* fix contradicting artifact pull-back note ([#1004](https://github.com/inference-gateway/docs/issues/1004)) ([edcf4e4](https://github.com/inference-gateway/docs/commit/edcf4e45b0e4ac1a5d166142b439ad1862cc3e1e))
* scope the source label claim to gen_ai and gateway series ([#997](https://github.com/inference-gateway/docs/issues/997)) ([36a214e](https://github.com/inference-gateway/docs/commit/36a214e5d6bc0f83dfc44425edfa96ac1044e313))

### 🔧 Miscellaneous

* **deps-dev:** bump the bun group with 2 updates ([#1002](https://github.com/inference-gateway/docs/issues/1002)) ([f7c0c5a](https://github.com/inference-gateway/docs/commit/f7c0c5af13ad1e66f384379dfdd05caaf331f1cf))
* **deps-dev:** bump the bun group with 4 updates ([#1011](https://github.com/inference-gateway/docs/issues/1011)) ([b52e290](https://github.com/inference-gateway/docs/commit/b52e290c0476e24fa999224ccbe402f4f480ca48))
* **deps:** bump actions/create-github-app-token ([#1010](https://github.com/inference-gateway/docs/issues/1010)) ([c465a28](https://github.com/inference-gateway/docs/commit/c465a28a76fdcd9f52f297ea27fb39924dd8a113))
* **deps:** bump actions/setup-node ([#1001](https://github.com/inference-gateway/docs/issues/1001)) ([c0dcf1d](https://github.com/inference-gateway/docs/commit/c0dcf1dfcf303ed1d987ec6684c806b8d6e2cecf))
* **deps:** bump claude-code 2.1.285 -> 2.1.289 ([#988](https://github.com/inference-gateway/docs/issues/988)) ([9f5b494](https://github.com/inference-gateway/docs/commit/9f5b4948aa7029251622172b2aa28e9a9c2a5e35))
* **deps:** bump infer CLI v0.221.1 -> v0.226.0 ([#991](https://github.com/inference-gateway/docs/issues/991)) ([844cd4f](https://github.com/inference-gateway/docs/commit/844cd4fff1474c14a20d9b3e0e56e24a712bde5b))

## [0.9.21](https://github.com/inference-gateway/docs/compare/0.9.20...0.9.21) (2026-10-04)

### 📚 Documentation

* a2a-debugger needs adk v0.31.0 agents ([#951](https://github.com/inference-gateway/docs/issues/951)) ([9c3802e](https://github.com/inference-gateway/docs/commit/9c3802e8f879202d184556147cd81e7520f75a34))
* **a2a:** document the usage extension ([#982](https://github.com/inference-gateway/docs/issues/982)) ([e8fdae2](https://github.com/inference-gateway/docs/commit/e8fdae28828bc6341932eb926be408f960a5977e))
* add typescript adk env var and dependency reference ([#974](https://github.com/inference-gateway/docs/issues/974)) ([5c65abf](https://github.com/inference-gateway/docs/commit/5c65abfa7a87c45ebc72089e1cc17f8eb0a08da9))
* **agents:** add code readability guidelines ([#960](https://github.com/inference-gateway/docs/issues/960)) ([f501b37](https://github.com/inference-gateway/docs/commit/f501b373dbd12f22a052e5dfe22f471e44665434))
* blocking SendMessage and StreamResponse push payload ([#935](https://github.com/inference-gateway/docs/issues/935)) ([0b06c96](https://github.com/inference-gateway/docs/commit/0b06c96a158d6c777f639cda54e50e9e51dec4c7))
* blocking SendMessage, MessageResponder, artifact events ([#934](https://github.com/inference-gateway/docs/issues/934)) ([d95fc53](https://github.com/inference-gateway/docs/commit/d95fc53edc9df9bcca3672602e2f84a4d638b1ff))
* bump operator pins to v0.27.0, add gpu to cleanup ([#963](https://github.com/inference-gateway/docs/issues/963)) ([c01c5da](https://github.com/inference-gateway/docs/commit/c01c5da77a5df6d947c9c28283c323c3fa5212ce))
* **cli:** read not-found hints and repeated-failure match ([#900](https://github.com/inference-gateway/docs/issues/900)) ([98051c4](https://github.com/inference-gateway/docs/commit/98051c4b7e78cb8bcb85d6b8ebb1623599852eb9))
* **cli:** show subagents in plan mode and fill the remaining subagent gaps ([#898](https://github.com/inference-gateway/docs/issues/898)) ([f15ea4b](https://github.com/inference-gateway/docs/commit/f15ea4b7d7ccd2756d55c37ff6ae78b3f97c6d27))
* correct adl-cli acronym naming examples ([#980](https://github.com/inference-gateway/docs/issues/980)) ([23a8a9c](https://github.com/inference-gateway/docs/commit/23a8a9cea85654ac1d25b8df393abca969460032))
* correct cli telemetry signals, opt-out and defaults ([#964](https://github.com/inference-gateway/docs/issues/964)) ([95d9c74](https://github.com/inference-gateway/docs/commit/95d9c74ac36389a0fc33c4858fdd9331878ffa69))
* correct inert rust-adk config claims ([#979](https://github.com/inference-gateway/docs/issues/979)) ([06b08ab](https://github.com/inference-gateway/docs/commit/06b08abeb9e2bf8512147ae2240835bf88d2a96e))
* correct mcp request timeout and tts download scope ([#969](https://github.com/inference-gateway/docs/issues/969)) ([df5a357](https://github.com/inference-gateway/docs/commit/df5a3576a10e20cf6ce4458cbafe1f6e4affb273))
* document -32003 push notification capability gate ([#931](https://github.com/inference-gateway/docs/issues/931)) ([f1d1ae7](https://github.com/inference-gateway/docs/commit/f1d1ae7f4740a98e4a41e15908320449f103cd46))
* document /reload and the config built-in skill ([#923](https://github.com/inference-gateway/docs/issues/923)) ([96d6c2f](https://github.com/inference-gateway/docs/commit/96d6c2faea3dde925550052cf9fb45122337a818))
* document A2A v1.0.1 client behavior in the CLI ([#908](https://github.com/inference-gateway/docs/issues/908)) ([29c9481](https://github.com/inference-gateway/docs/commit/29c9481aaeb008dc1ab787f2734a5ec020772447))
* document gateway server ports and TLS refs ([#970](https://github.com/inference-gateway/docs/issues/970)) ([89a9e3f](https://github.com/inference-gateway/docs/commit/89a9e3f6a2161b22a3af7d06afe260eb5093e7a0))
* document gateway spec.a2a and agent discovery ([#953](https://github.com/inference-gateway/docs/issues/953)) ([28b2731](https://github.com/inference-gateway/docs/commit/28b27318edb5de564710774c9a78bc4db418044c))
* document go sdk 429 quota wall and RateLimitError ([#972](https://github.com/inference-gateway/docs/issues/972)) ([3873cb7](https://github.com/inference-gateway/docs/commit/3873cb7d6ef20a2457b4fde76cb53650b6ff8c36))
* document rust-adk agent card URL resolution ([#926](https://github.com/inference-gateway/docs/issues/926)) ([9fdac74](https://github.com/inference-gateway/docs/commit/9fdac745ca0b444df83d4b4c650afd9865049801))
* document sandbox.yaml and drop tools.sandbox keys ([#907](https://github.com/inference-gateway/docs/issues/907)) ([2d52cee](https://github.com/inference-gateway/docs/commit/2d52cee0e8d2a987e94fb3caf7b6d1c1114e2e23))
* document the gateway A2A server ([#965](https://github.com/inference-gateway/docs/issues/965)) ([980dc65](https://github.com/inference-gateway/docs/commit/980dc65049feeca34e1f915b81a8fb93e176da37))
* document the per-project media root ([#911](https://github.com/inference-gateway/docs/issues/911)) ([6865a9d](https://github.com/inference-gateway/docs/commit/6865a9da128af3504e6cb7f3706de614a25ec3a3))
* document the userspace tools.yaml policy file ([#915](https://github.com/inference-gateway/docs/issues/915)) ([e8eecdc](https://github.com/inference-gateway/docs/commit/e8eecdcb30b5121c599879e76ec86f16540c2f5d))
* document vendor block and pinned ADK versions ([#906](https://github.com/inference-gateway/docs/issues/906)) ([3d08671](https://github.com/inference-gateway/docs/commit/3d0867189fd9c4eb1f2d257c289249148c69cabc))
* fix quickstart curl and prefixed model ids ([#966](https://github.com/inference-gateway/docs/issues/966)) ([08512df](https://github.com/inference-gateway/docs/commit/08512dffca1afc72fe9d6751a6a211e2ec0169e1))
* gate push config methods on card capability ([#922](https://github.com/inference-gateway/docs/issues/922)) ([78a2ef9](https://github.com/inference-gateway/docs/commit/78a2ef9105b0d459d13fb30897c917ec2d5cff12))
* go adk artifact retention per-context cap ([#943](https://github.com/inference-gateway/docs/issues/943)) ([4c64837](https://github.com/inference-gateway/docs/commit/4c64837453c083eacbdae0f6c6fbddeafa1fc3b3))
* go adk client artifact extraction for a2a v1.0 ([#941](https://github.com/inference-gateway/docs/issues/941)) ([9cb57a6](https://github.com/inference-gateway/docs/commit/9cb57a6235fa567065758793df9bb19320f1ff2a))
* headless keep-alive subagents and agent defaults ([#895](https://github.com/inference-gateway/docs/issues/895)) ([866cbcf](https://github.com/inference-gateway/docs/commit/866cbcf04d35e1ee742258c43b9a3f509bbbf839))
* ListTasks accepts proto3 default page params ([#930](https://github.com/inference-gateway/docs/issues/930)) ([7be4a33](https://github.com/inference-gateway/docs/commit/7be4a33b2b446e0d7f068df7413c99d413ee93ef))
* max retries covers adk streaming path ([#945](https://github.com/inference-gateway/docs/issues/945)) ([9fc0a3e](https://github.com/inference-gateway/docs/commit/9fc0a3ee53dd770820b8fe1e7fa30a83329fd13b))
* note dim-at-zero icons in subagent run stats ([#913](https://github.com/inference-gateway/docs/issues/913)) ([26f34aa](https://github.com/inference-gateway/docs/commit/26f34aadb2598ee4031398ee4a560198a905d01e))
* note firefox/safari bridge auto-connect in opentask ([#976](https://github.com/inference-gateway/docs/issues/976)) ([56e890e](https://github.com/inference-gateway/docs/commit/56e890ea6da0bbf9cf4125e95df232f10a1f60ce))
* note orchestrator a2a.agents[] takes plain urls ([#968](https://github.com/inference-gateway/docs/issues/968)) ([bd89997](https://github.com/inference-gateway/docs/commit/bd89997894f345a4df9619adf73528d822dc90bd))
* note proto3 param names and ignored unknown params ([#925](https://github.com/inference-gateway/docs/issues/925)) ([0509dbc](https://github.com/inference-gateway/docs/commit/0509dbcec277904864a4dacf44c3769fd274468e))
* note pushNotifications capability gates config methods ([#927](https://github.com/inference-gateway/docs/issues/927)) ([a8793d7](https://github.com/inference-gateway/docs/commit/a8793d7190d503806a136fc3070b5f504dcb2373))
* registry cards show preferred protocol binding ([#938](https://github.com/inference-gateway/docs/issues/938)) ([0d9a9f5](https://github.com/inference-gateway/docs/commit/0d9a9f5333855b420f39bf914783025db897352f))
* rust adk blocking sendmessage and push delivery ([#939](https://github.com/inference-gateway/docs/issues/939)) ([783c168](https://github.com/inference-gateway/docs/commit/783c168ac780a812414d2ff5c0daf6e2eec2ef09))
* rust-adk max artifacts 0 means unlimited ([#949](https://github.com/inference-gateway/docs/issues/949)) ([dd92128](https://github.com/inference-gateway/docs/commit/dd92128771052ebac6fb3f3a0dee40be1410fe3e))
* scope rust adk artifact paths by contextid ([#950](https://github.com/inference-gateway/docs/issues/950)) ([4f35230](https://github.com/inference-gateway/docs/commit/4f35230d6c31c119a5c8f2780037f89c06d8f722))
* sync readme dev section with tooling config ([#967](https://github.com/inference-gateway/docs/issues/967)) ([ff6a220](https://github.com/inference-gateway/docs/commit/ff6a22055212bbc39d9c3adf05d1ec3f3a205325))
* update ADK pages for A2A v1.0.1 AgentCard ([#902](https://github.com/inference-gateway/docs/issues/902)) ([f474473](https://github.com/inference-gateway/docs/commit/f4744738a459d749ed9e0af168785c82c732eff0))
* update card reference for A2A v1.0.1 shape ([#899](https://github.com/inference-gateway/docs/issues/899)) ([d3bdd76](https://github.com/inference-gateway/docs/commit/d3bdd7652bc04d5c3f30e027c77b63f4de67563e))
* use a2a v1.0.1 jsonrpc method names ([#924](https://github.com/inference-gateway/docs/issues/924)) ([46859cc](https://github.com/inference-gateway/docs/commit/46859cca37ec5c33e435d1ffb6eab64ab6208298))

### 🔧 Miscellaneous

* **deps-dev:** bump @types/node from 26.6.2 to 26.6.3 in the bun group ([#981](https://github.com/inference-gateway/docs/issues/981)) ([f5dfa81](https://github.com/inference-gateway/docs/commit/f5dfa8184a997e029ae83f6ae1d3242257d04c78))
* **deps:** bump claude-code 2.1.283 -> 2.1.285 ([#909](https://github.com/inference-gateway/docs/issues/909)) ([14e6ea9](https://github.com/inference-gateway/docs/commit/14e6ea9d39d6ffb43e7ea75c320cc7e754c989b3))

## [0.9.20](https://github.com/inference-gateway/docs/compare/0.9.19...0.9.20) (2026-10-01)

### 📚 Documentation

* align adl card and capabilities with a2a v1.0.1 ([#889](https://github.com/inference-gateway/docs/issues/889)) ([4ea33ce](https://github.com/inference-gateway/docs/commit/4ea33cea8130139b004a73498a9885eb5ad6a028))
* centralize daemon logging in the daemon log ([#875](https://github.com/inference-gateway/docs/issues/875)) ([ff5e9af](https://github.com/inference-gateway/docs/commit/ff5e9afd677eff5236183f646b0614a5cf8929f7))
* desktop avatars, text to video and avatar clips ([#887](https://github.com/inference-gateway/docs/issues/887)) ([1737563](https://github.com/inference-gateway/docs/commit/17375639d35fa316902b6b23a81d14712727fcdb))
* document chat job list scroll window ([#893](https://github.com/inference-gateway/docs/issues/893)) ([6998335](https://github.com/inference-gateway/docs/commit/6998335dfc185761473400f3d6c53b7e250b075a))
* document computer_use activity and recording state ([#883](https://github.com/inference-gateway/docs/issues/883)) ([d3936eb](https://github.com/inference-gateway/docs/commit/d3936eb87217b5e273f5dcf5b94afb11eba6e85d))
* document per-project artifacts route in panel ([#880](https://github.com/inference-gateway/docs/issues/880)) ([3666a65](https://github.com/inference-gateway/docs/commit/3666a653ce2bf8a2e51396e8b3789c2a6952025a))
* document the browser_extension_status frame ([#882](https://github.com/inference-gateway/docs/issues/882)) ([5f699e8](https://github.com/inference-gateway/docs/commit/5f699e86b8fbfab508343ed2604b650de79d6c0f))
* note adk cards still use pre-1.0.1 shape ([#891](https://github.com/inference-gateway/docs/issues/891)) ([e123f58](https://github.com/inference-gateway/docs/commit/e123f5834ac5f5243e5dc07ca787bd4e8d59b9cd))
* opentask ffmpeg via infer binaries commands ([#886](https://github.com/inference-gateway/docs/issues/886)) ([20e69f1](https://github.com/inference-gateway/docs/commit/20e69f11fa69e9c9a7c04e1a7af473391d306828))
* subagent done signal and idle auto-close ([#874](https://github.com/inference-gateway/docs/issues/874)) ([febc3f9](https://github.com/inference-gateway/docs/commit/febc3f93d424d6c6297557066e9430412cd81291))

### 🔧 Miscellaneous

* **deps:** bump infer CLI v0.218.0 -> v0.221.1 ([#884](https://github.com/inference-gateway/docs/issues/884)) ([a702d6a](https://github.com/inference-gateway/docs/commit/a702d6abd00208601266922bb2fb44521a233b4c))

## [0.9.19](https://github.com/inference-gateway/docs/compare/0.9.18...0.9.19) (2026-09-30)

### 📚 Documentation

* ag-ui resume snapshot and cancelled run outcome ([#861](https://github.com/inference-gateway/docs/issues/861)) ([53e4c80](https://github.com/inference-gateway/docs/commit/53e4c802d0518413ae11f413fa68a4ff607d5652))
* **agents:** add code readability guidelines ([#832](https://github.com/inference-gateway/docs/issues/832)) ([9435459](https://github.com/inference-gateway/docs/commit/9435459718750ea925ba880bfeb849c2193bec1d))
* **agents:** add code readability guidelines ([#834](https://github.com/inference-gateway/docs/issues/834)) ([6b06d8b](https://github.com/inference-gateway/docs/commit/6b06d8b1b84e3e5d9defb013f26604ae772ae1d1))
* artifacts route is not served by the daemon ([#867](https://github.com/inference-gateway/docs/issues/867)) ([513e866](https://github.com/inference-gateway/docs/commit/513e86606c9cf4a3561751d880d4f0df4757142d))
* browser-use routes through the daemon socket ([#865](https://github.com/inference-gateway/docs/issues/865)) ([79a9292](https://github.com/inference-gateway/docs/commit/79a9292f0079aa3993f8ec836ebea1cc8deab397))
* bundled ffmpeg covers desktop timeline export ([#837](https://github.com/inference-gateway/docs/issues/837)) ([43ff30c](https://github.com/inference-gateway/docs/commit/43ff30c22d039069228a906ca1832679998174d4))
* daemon.yaml binding and channel thread path ([#871](https://github.com/inference-gateway/docs/issues/871)) ([9f6efc5](https://github.com/inference-gateway/docs/commit/9f6efc59faef3982686b4ae79ba7d70236522c96))
* document autocomplete kind labels ([#847](https://github.com/inference-gateway/docs/issues/847)) ([94b0ceb](https://github.com/inference-gateway/docs/commit/94b0ceb1b87e516a256c381f4e714c3f4196bc82))
* document ctrl+r prompt history search in chat ([#869](https://github.com/inference-gateway/docs/issues/869)) ([08239c2](https://github.com/inference-gateway/docs/commit/08239c2fdd445ccbe8ceb3ee35be26bf4e5616fb))
* document custom tools in the CLI ([#852](https://github.com/inference-gateway/docs/issues/852)) ([e32cf2e](https://github.com/inference-gateway/docs/commit/e32cf2e6925b523adce6b7e02200a98fa9ca49db))
* document infer daemon as the client hub ([#860](https://github.com/inference-gateway/docs/issues/860)) ([6fabb62](https://github.com/inference-gateway/docs/commit/6fabb62bcbc124d27972db11a0ed29db84a8f8a6))
* document nested AGENTS.md awareness in the CLI ([#854](https://github.com/inference-gateway/docs/issues/854)) ([e6c17a9](https://github.com/inference-gateway/docs/commit/e6c17a9c9d42b93ba82d97485dd842257404c162))
* document secret redaction in infer insights ([#831](https://github.com/inference-gateway/docs/issues/831)) ([7ae06bb](https://github.com/inference-gateway/docs/commit/7ae06bb66f89a65dccd1d99d98e8765d21b92e53))
* headless --serve ag-ui worker over stdio ([#863](https://github.com/inference-gateway/docs/issues/863)) ([ac80158](https://github.com/inference-gateway/docs/commit/ac801587df282573d5d46fb86343611ef568fc43))
* lead agent pages with bare-name infer agents add ([#835](https://github.com/inference-gateway/docs/issues/835)) ([113179d](https://github.com/inference-gateway/docs/commit/113179d97bcae1319b0dde4a0722fbb4252af7b4))
* opentask tab recording skill loop ([#840](https://github.com/inference-gateway/docs/issues/840)) ([48b6bde](https://github.com/inference-gateway/docs/commit/48b6bde07bcea6129004f5ff5ba9fee1d03d79b8))
* single /agents view and markdown subagents ([#845](https://github.com/inference-gateway/docs/issues/845)) ([9557066](https://github.com/inference-gateway/docs/commit/95570668e2cf1cdcc31a465bc6a6f35c9362591a))
* **skills:** document the built-in demo skill and infer-action record-demo ([#849](https://github.com/inference-gateway/docs/issues/849)) ([393b0c9](https://github.com/inference-gateway/docs/commit/393b0c9d4105cfa800ca917703eb1f66d4a7df69))
* sync cli page with new upstream cli docs ([#855](https://github.com/inference-gateway/docs/issues/855)) ([88e0905](https://github.com/inference-gateway/docs/commit/88e09051e1f86e507460e4fcfcc17594b4c91712))

### 🔧 Miscellaneous

* **deps-dev:** bump the bun group with 2 updates ([#846](https://github.com/inference-gateway/docs/issues/846)) ([c278297](https://github.com/inference-gateway/docs/commit/c27829798e78ec769922a389cb68309699a607b0))
* **deps:** bump claude-code 2.1.280 -> 2.1.283 ([#858](https://github.com/inference-gateway/docs/issues/858)) ([3a23dc8](https://github.com/inference-gateway/docs/commit/3a23dc8172ee4e546b2bfa3cebc2289cccaed258))
* **deps:** bump infer CLI v0.208.0 -> v0.218.0 ([#859](https://github.com/inference-gateway/docs/issues/859)) ([fd05fc6](https://github.com/inference-gateway/docs/commit/fd05fc69346e32a494bb781cb348c420d7541d1d))

## [0.9.18](https://github.com/inference-gateway/docs/compare/0.9.17...0.9.18) (2026-09-26)

### 📚 Documentation

* document agents add bare-name catalog resolution ([#821](https://github.com/inference-gateway/docs/issues/821)) ([810c00e](https://github.com/inference-gateway/docs/commit/810c00e96e404d33506f8067fed433dc57609659))
* document per-turn assistant lines in headless json ([#824](https://github.com/inference-gateway/docs/issues/824)) ([a1b4784](https://github.com/inference-gateway/docs/commit/a1b47849ac6859c4ed53a81576eb8da60bf77796))
* document rust adk image file part forwarding ([#818](https://github.com/inference-gateway/docs/issues/818)) ([9fd4ab0](https://github.com/inference-gateway/docs/commit/9fd4ab051a325415d4b16242eb280004a20ffe36))
* note empty headless turns emit no assistant line ([#828](https://github.com/inference-gateway/docs/issues/828)) ([264424f](https://github.com/inference-gateway/docs/commit/264424fb372c16bfe23fa5d03c1f6d0bd36bff03))
* **rust-adk:** restore A2A_AGENT_CLIENT_TEMPERATURE ([#820](https://github.com/inference-gateway/docs/issues/820)) ([b978a53](https://github.com/inference-gateway/docs/commit/b978a535db5234fbe460dbb52dfcf93a68c037b0))
* update go adk snippets for pointer a2a fields ([#825](https://github.com/inference-gateway/docs/issues/825)) ([f0b5dfa](https://github.com/inference-gateway/docs/commit/f0b5dfa6230455d25f429dfc43cf4ec9c3b98d0d))
* update rust adk a2a request snippets for optionality ([#829](https://github.com/inference-gateway/docs/issues/829)) ([7e81665](https://github.com/inference-gateway/docs/commit/7e81665654386a5236eb26f5e305a96f70c0be8b))

## [0.9.17](https://github.com/inference-gateway/docs/compare/0.9.16...0.9.17) (2026-09-26)

### 📚 Documentation

* add CLI screen recording page ([#774](https://github.com/inference-gateway/docs/issues/774)) ([4fab34a](https://github.com/inference-gateway/docs/commit/4fab34a8a897fd3ed4300fe2519bd4a789809d1b))
* add missing llamacpp and elevenlabs env keys ([#797](https://github.com/inference-gateway/docs/issues/797)) ([2e33a97](https://github.com/inference-gateway/docs/commit/2e33a978157d7ac6c6f9d79e416c9f575fc31e5b))
* **adk:** document image input for vision models ([#811](https://github.com/inference-gateway/docs/issues/811)) ([040c269](https://github.com/inference-gateway/docs/commit/040c269cbcdbcfa165bff8179bcf1495d8b00d63))
* **adk:** document task retention, deprecate queue cleanup ([#805](https://github.com/inference-gateway/docs/issues/805)) ([a36a69b](https://github.com/inference-gateway/docs/commit/a36a69bbeb5e7a8f5b9ccc4f292186ba4c930ff3))
* clarify infer agents add needs a URL ([#814](https://github.com/inference-gateway/docs/issues/814)) ([beee8bd](https://github.com/inference-gateway/docs/commit/beee8bd5b2e8d703bb08794e6417bc1ee357cdf0))
* **cli-skills:** document built-in bug skill ([#806](https://github.com/inference-gateway/docs/issues/806)) ([74c6d8e](https://github.com/inference-gateway/docs/commit/74c6d8e3a04ce2de754cf4f0ff1b1b3fac0ade0e))
* **cli:** sweep shortcut subcommand examples after seeded /scm fix ([#796](https://github.com/inference-gateway/docs/issues/796)) ([a896c8d](https://github.com/inference-gateway/docs/commit/a896c8deb212a3b5bcf7a6a3cc843fd2dc1186f7))
* correct ADK OIDC env vars for Go and Rust ([#786](https://github.com/inference-gateway/docs/issues/786)) ([e6290de](https://github.com/inference-gateway/docs/commit/e6290de401f81dd276f0918b428ab1fc84801071))
* correct CLI command and config drift ([#781](https://github.com/inference-gateway/docs/issues/781)) ([7a52596](https://github.com/inference-gateway/docs/commit/7a52596c19a1e42fbc52acaf53cbb63b3f2c091d))
* correct gateway config, otel and troubleshooting drift ([#782](https://github.com/inference-gateway/docs/issues/782)) ([e80aa96](https://github.com/inference-gateway/docs/commit/e80aa96b560bef9e392d9f31dd10f8e0faf84e01))
* document non-positive MaxAttempts as a single request in Go SDK retry docs ([#795](https://github.com/inference-gateway/docs/issues/795)) ([9e5780d](https://github.com/inference-gateway/docs/commit/9e5780d3a06cc21714c9b19ee78b2b1bbebff659))
* drop removed MCP REST listing and SDK methods ([#783](https://github.com/inference-gateway/docs/issues/783)) ([36b8718](https://github.com/inference-gateway/docs/commit/36b8718f01e464185568278db18faf66e4802b60))
* fix operator CRD drift in operator.md ([#788](https://github.com/inference-gateway/docs/issues/788)) ([270bf6e](https://github.com/inference-gateway/docs/commit/270bf6e79001268a9f05f6e2f26623652c8e14e0))
* note SERVER_HOST=0.0.0.0 for containers ([#785](https://github.com/inference-gateway/docs/issues/785)) ([bbda7d0](https://github.com/inference-gateway/docs/commit/bbda7d09283a89c9283376721aa6010484a10e57))
* **operator:** document gateway api crd prerequisite and namespace scoping ([#798](https://github.com/inference-gateway/docs/issues/798)) ([30bf83b](https://github.com/inference-gateway/docs/commit/30bf83bda357430886b787b880fc302b992a1a7b))
* **operator:** document gateway service type and annotations as functional ([#799](https://github.com/inference-gateway/docs/issues/799)) ([b8792f3](https://github.com/inference-gateway/docs/commit/b8792f34ec93e889346f7b982bae6122b6161d15))
* **rust-adk:** drop inert AGENT_* and A2A_CAPABILITIES_* config ([#807](https://github.com/inference-gateway/docs/issues/807)) ([f5a6247](https://github.com/inference-gateway/docs/commit/f5a6247cd9746b3d356b90598149aeb7dff59e48))
* **rust-adk:** drop temperature, mark llm settings live ([#809](https://github.com/inference-gateway/docs/issues/809)) ([0767bc8](https://github.com/inference-gateway/docs/commit/0767bc8d288c1df7ae7b86ca8d8e88d1a02332b7))
* **rust-sdk:** document with_temperature and with_timeout ([#815](https://github.com/inference-gateway/docs/issues/815)) ([921bebb](https://github.com/inference-gateway/docs/commit/921bebbde97256a098e94e5a95632c4112e438f9))
* **sdks:** note healthCheck() resolves false on non-2xx and network failures ([#800](https://github.com/inference-gateway/docs/issues/800)) ([7760c3a](https://github.com/inference-gateway/docs/commit/7760c3a8f0d493f1f5b831f05c44c0e8fd328103))
* **sdks:** note Python health_check and proxy_request target root-level routes ([#801](https://github.com/inference-gateway/docs/issues/801)) ([ced3f54](https://github.com/inference-gateway/docs/commit/ced3f54303ff7b1e7ed451e193fdaea5436e1147))

### 🔧 Miscellaneous

* **deps:** bump claude-code 2.1.278 -> 2.1.280 ([#772](https://github.com/inference-gateway/docs/issues/772)) ([dda9302](https://github.com/inference-gateway/docs/commit/dda9302c8d14897659fa9641090acbba11331ee9))
* **deps:** bump infer CLI v0.205.3 -> v0.208.0 ([#773](https://github.com/inference-gateway/docs/issues/773)) ([f96bf8e](https://github.com/inference-gateway/docs/commit/f96bf8e7ee89297e3a9ce24aae537e39d0c72b01))

## [0.9.16](https://github.com/inference-gateway/docs/compare/0.9.15...0.9.16) (2026-09-25)

### 👷 CI

* **claude:** centralize claude.yml via reusable workflow ([#744](https://github.com/inference-gateway/docs/issues/744)) ([fdcc9b3](https://github.com/inference-gateway/docs/commit/fdcc9b3fab50c1d3b109732e2096a08587107aa2))

### 📚 Documentation

* add selector meta-tool payload examples ([#751](https://github.com/inference-gateway/docs/issues/751)) ([8888cc0](https://github.com/inference-gateway/docs/commit/8888cc0ec48c6840343da3009be23ded4e71abcb))
* complete POST /mcp endpoint coverage ([#752](https://github.com/inference-gateway/docs/issues/752)) ([c71e3e4](https://github.com/inference-gateway/docs/commit/c71e3e410d158e7530d6aa8d85ec0311193c9bea))
* document gateway MCP server surface ([#749](https://github.com/inference-gateway/docs/issues/749)) ([d54bde7](https://github.com/inference-gateway/docs/commit/d54bde73655aaf18f3c322108e5f013cc011c79a))
* document gateway spec.mcp.resourceUrl ([#767](https://github.com/inference-gateway/docs/issues/767)) ([b85748d](https://github.com/inference-gateway/docs/commit/b85748d847f9f5b0ccaaf5fb9db585266beee6cf))
* document MCP_SERVERS name=url aliases ([#755](https://github.com/inference-gateway/docs/issues/755)) ([eb951bd](https://github.com/inference-gateway/docs/commit/eb951bd2f4889fdf30bd3af162bc24605c26d31c))
* move metrics push endpoint to POST /metrics ([#769](https://github.com/inference-gateway/docs/issues/769)) ([894a42a](https://github.com/inference-gateway/docs/commit/894a42a8648ac7368ab4eddf192bc89fbd3e097a))
* note -32001 guardrails code on POST /mcp ([#761](https://github.com/inference-gateway/docs/issues/761)) ([bfd8fbd](https://github.com/inference-gateway/docs/commit/bfd8fbd2468a970eabb84829ed37328b3aceac47))
* note gitops tag pins the operator image ([#766](https://github.com/inference-gateway/docs/issues/766)) ([bb21e9e](https://github.com/inference-gateway/docs/commit/bb21e9ea310b85e274fff515e57363eb6f999369))
* rfc 9728 mcp metadata and MCP_RESOURCE_URL ([#762](https://github.com/inference-gateway/docs/issues/762)) ([e2569c4](https://github.com/inference-gateway/docs/commit/e2569c438932e23c2198c17f7fff02b89d42f04f))
* stateless mcp 2026-07-28 contract for POST /mcp ([#763](https://github.com/inference-gateway/docs/issues/763)) ([1459f46](https://github.com/inference-gateway/docs/commit/1459f46911b5eb4588d1682d4609179d12a409d7))
* tool guardrails and metrics on POST /mcp ([#756](https://github.com/inference-gateway/docs/issues/756)) ([caabf48](https://github.com/inference-gateway/docs/commit/caabf48a91edf37752afe17d620e8f775b6aa9b7))

## [0.9.15](https://github.com/inference-gateway/docs/compare/0.9.14...0.9.15) (2026-09-23)

### 📚 Documentation

* add cli text-to-video and avatar library ([#729](https://github.com/inference-gateway/docs/issues/729)) ([4abcc6b](https://github.com/inference-gateway/docs/commit/4abcc6ba3a38246e769eff5dc562d0b0fe4394bc))
* add TextToMusic tool and text_to_music config ([#720](https://github.com/inference-gateway/docs/issues/720)) ([22e0bd7](https://github.com/inference-gateway/docs/commit/22e0bd7e06495bd18171d58f5afd9894f5acdfa2))
* document createavatar and avatar reference images ([#733](https://github.com/inference-gateway/docs/issues/733)) ([03dde6e](https://github.com/inference-gateway/docs/commit/03dde6e06a7b0198196179fd09cf2aefb6ba0355))
* document reference_images on videos api ([#730](https://github.com/inference-gateway/docs/issues/730)) ([5d69458](https://github.com/inference-gateway/docs/commit/5d69458976e84d2496bc6a45668ee5c528fd2c1f))
* document the TextToSFX cli tool ([#724](https://github.com/inference-gateway/docs/issues/724)) ([c46259f](https://github.com/inference-gateway/docs/commit/c46259f5885e19af7443380c43f0a8248da67d14))
* drop wav from sfx and music response_format tables ([#726](https://github.com/inference-gateway/docs/issues/726)) ([33f44be](https://github.com/inference-gateway/docs/commit/33f44be8fa25df7260ecc3da953fb4f7513a1518))
* note microsecond avg duration in stats output ([#722](https://github.com/inference-gateway/docs/issues/722)) ([70bfbae](https://github.com/inference-gateway/docs/commit/70bfbae917a01e9b6fdedb5c3d9a7487493d6b0b))
* remove github issue and pull request references from docs ([#743](https://github.com/inference-gateway/docs/issues/743)) ([e0326be](https://github.com/inference-gateway/docs/commit/e0326bee3c3c6e3a998db83590651ad6cc210746))
* remove the /v1/images/variations endpoint ([#735](https://github.com/inference-gateway/docs/issues/735)) ([a3e9681](https://github.com/inference-gateway/docs/commit/a3e96817da44c2136a5a06952839b4f40dea09c7))
* subscription models with per-token rates cost zero per session ([#718](https://github.com/inference-gateway/docs/issues/718)) ([72f42df](https://github.com/inference-gateway/docs/commit/72f42dfbd889853d09533cd2774ec5fa5e274126))
* use python sdk for sfx and music ([#741](https://github.com/inference-gateway/docs/issues/741)) ([ece9551](https://github.com/inference-gateway/docs/commit/ece955145b4997dc5ca5bb299c159ec404a36d2a))
* use rust sdk examples for sfx and music ([#739](https://github.com/inference-gateway/docs/issues/739)) ([cb3ae70](https://github.com/inference-gateway/docs/commit/cb3ae706b02f7d4f14dcf69276cddcd2e58887ea))
* use typescript sdk for sfx and music ([#740](https://github.com/inference-gateway/docs/issues/740)) ([e90b534](https://github.com/inference-gateway/docs/commit/e90b5342c4ff7771804f3ca3637f09f75fef66cb))

### 🔧 Miscellaneous

* **deps:** bump claude-code 2.1.266 -> 2.1.278 ([#734](https://github.com/inference-gateway/docs/issues/734)) ([0713d38](https://github.com/inference-gateway/docs/commit/0713d383a2472f664d0cac3bae96c6ba76c625d4))
* **deps:** bump infer CLI v0.192.0 -> v0.205.3 ([#742](https://github.com/inference-gateway/docs/issues/742)) ([88219a1](https://github.com/inference-gateway/docs/commit/88219a10ec58d3cd3c961f3230a6e692b83e3278))

## [0.9.14](https://github.com/inference-gateway/docs/compare/0.9.13...0.9.14) (2026-09-22)

### 📚 Documentation

* add music 400 error and fix elevenlabs music model id ([#714](https://github.com/inference-gateway/docs/issues/714)) ([33136ab](https://github.com/inference-gateway/docs/commit/33136abd191a2a29f3a89208c39de04adf4dc9f3))
* add sdks.md to generated list and note pre-commit hook in AGENTS.md ([#687](https://github.com/inference-gateway/docs/issues/687)) ([60d6563](https://github.com/inference-gateway/docs/commit/60d6563d6bf7398825eeebb5b23b60eb3acf6f81))
* add voice cloning section to audio api ([#612](https://github.com/inference-gateway/docs/issues/612)) ([713d474](https://github.com/inference-gateway/docs/commit/713d4749aa42d87ecca021cb78eae4cc2e712457))
* askuserquestion is available in all modes ([#673](https://github.com/inference-gateway/docs/issues/673)) ([b7fd49d](https://github.com/inference-gateway/docs/commit/b7fd49d3ed51e394e0d6064bb2c76aeddf52a7f8))
* **cli:** document chat-capable model picker filter and empty opt-in exclude_models default ([#611](https://github.com/inference-gateway/docs/issues/611)) ([9110f45](https://github.com/inference-gateway/docs/commit/9110f4571f14bce3a97af1574df1510a34fba8b3))
* **cli:** document per-step token_usage custom event in ag-ui headless stream ([#701](https://github.com/inference-gateway/docs/issues/701)) ([e4d6178](https://github.com/inference-gateway/docs/commit/e4d61785f049aab84ea406958cb1c1b113d1f32e))
* **cli:** document reset disk-space totals ([#695](https://github.com/inference-gateway/docs/issues/695)) ([5a22260](https://github.com/inference-gateway/docs/commit/5a222607220e54ed1848d8a2a839d91ed44cf1c8)), closes [#694](https://github.com/inference-gateway/docs/issues/694)
* **cli:** drop hardcoded version pin from cli page ([#622](https://github.com/inference-gateway/docs/issues/622)) ([5bce552](https://github.com/inference-gateway/docs/commit/5bce552ce6b1c5ff8bf2dbf8431e71005de137d8))
* **cli:** rename per-mode prompts to mode adjustments ([#624](https://github.com/inference-gateway/docs/issues/624)) ([182e594](https://github.com/inference-gateway/docs/commit/182e5946966e228fc48285f496a1535176b49bb5))
* condense AGENTS.md ([#596](https://github.com/inference-gateway/docs/issues/596)) ([d7ba57f](https://github.com/inference-gateway/docs/commit/d7ba57f21aac9265b5612cb70fcbc5e701b72971))
* correct ENABLE_VISION behavior description ([#652](https://github.com/inference-gateway/docs/issues/652)) ([f14929d](https://github.com/inference-gateway/docs/commit/f14929df5ecf6af4e98f702d3a77aa1720814439))
* correct inverted VISION_ENABLED stripping behavior ([#667](https://github.com/inference-gateway/docs/issues/667)) ([1e94197](https://github.com/inference-gateway/docs/commit/1e9419706d407d3d9586d161239cb7d09240bf10))
* desktop browser use via opentask extension ([#677](https://github.com/inference-gateway/docs/issues/677)) ([f10affe](https://github.com/inference-gateway/docs/commit/f10affef899c3730ab30b52428dc4cf923c7f9b7))
* **desktop:** document fps, clip framing and trims ([#699](https://github.com/inference-gateway/docs/issues/699)) ([8cbeeee](https://github.com/inference-gateway/docs/commit/8cbeeee602b91903c16966b3778e2f026469ffa2))
* **desktop:** document the captions track and presets ([#697](https://github.com/inference-gateway/docs/issues/697)) ([eb8b7c1](https://github.com/inference-gateway/docs/commit/eb8b7c1ced3289fe5e2099e7f9657ade0a28399f))
* document ~/.infer/auth.json key fallback ([#645](https://github.com/inference-gateway/docs/issues/645)) ([1bb807b](https://github.com/inference-gateway/docs/commit/1bb807b4532d29f29b40590bcfb66c6330c04718))
* document ~/.infer/tmp media dirs and auth.yaml ([#691](https://github.com/inference-gateway/docs/issues/691)) ([9f7e0b2](https://github.com/inference-gateway/docs/commit/9f7e0b2bed88ffaf558fbb05f85498d89fd57a53))
* document ag-ui RUN_FINISHED result keys ([#674](https://github.com/inference-gateway/docs/issues/674)) ([32db136](https://github.com/inference-gateway/docs/commit/32db1362f4e039e7005d557f9958f3b765586eb6))
* document AUTH_OIDC_AUDIENCE and new auth examples ([#668](https://github.com/inference-gateway/docs/issues/668)) ([c9918bc](https://github.com/inference-gateway/docs/commit/c9918bca92eb8a0cc9298034117f522de647e6f7))
* document auto-with-judge mode and judge.yaml ([#634](https://github.com/inference-gateway/docs/issues/634)) ([9c97fbd](https://github.com/inference-gateway/docs/commit/9c97fbd7f90b18cf45306adc454e70b7dc89c530))
* document content projects and overlay cards ([#685](https://github.com/inference-gateway/docs/issues/685)) ([40f12c9](https://github.com/inference-gateway/docs/commit/40f12c92f9ca9f78583e01395bb463fa2bd3e19e))
* document desktop text-to-speech and voice samples ([#658](https://github.com/inference-gateway/docs/issues/658)) ([07b3c3d](https://github.com/inference-gateway/docs/commit/07b3c3d02e45797e10c7f963a07f29d865eb97d8))
* document elevenlabs music models in /v1/models ([#716](https://github.com/inference-gateway/docs/issues/716)) ([4aa2f42](https://github.com/inference-gateway/docs/commit/4aa2f42e8d52919aeef94d68891949e086c69039))
* document go sdk CreateSpeech audio api ([#614](https://github.com/inference-gateway/docs/issues/614)) ([ca50daa](https://github.com/inference-gateway/docs/commit/ca50daa805e428acfc658986bf5573b0029fc23e))
* document INFER_MODEL for generated infer.yml ([#655](https://github.com/inference-gateway/docs/issues/655)) ([acdeba7](https://github.com/inference-gateway/docs/commit/acdeba7ac2a27af0728b64c94967e9522ee3b63d)), closes [#654](https://github.com/inference-gateway/docs/issues/654)
* document language field on /v1/audio/speech ([#629](https://github.com/inference-gateway/docs/issues/629)) ([2e760eb](https://github.com/inference-gateway/docs/commit/2e760eba7b08d2ee9a94766906806b08b910e853))
* document local/qwen3-tts speech engine ([#627](https://github.com/inference-gateway/docs/issues/627)) ([37ed950](https://github.com/inference-gateway/docs/commit/37ed950b19df17b95971f93b94e7e72e4f4cc19a))
* document model selector capability tabs and view-only rows ([#640](https://github.com/inference-gateway/docs/issues/640)) ([01971fa](https://github.com/inference-gateway/docs/commit/01971faf0becbc68fab3468820da801163b8516d))
* document POST /v1/audio/music ([#713](https://github.com/inference-gateway/docs/issues/713)) ([50a005f](https://github.com/inference-gateway/docs/commit/50a005f3192a89071c26bc86314a0e8373225fc7))
* document RequestApproval judge escalation tool ([#636](https://github.com/inference-gateway/docs/issues/636)) ([954014a](https://github.com/inference-gateway/docs/commit/954014a27b82f9640d8cf988c20a11f8dcc4d006))
* document rust adk tool.<name> tracing spans ([#683](https://github.com/inference-gateway/docs/issues/683)) ([1097c2f](https://github.com/inference-gateway/docs/commit/1097c2fb9cf1c918d73a1cb06489fb2ccfd380ed))
* document the /reset chat shortcut ([#690](https://github.com/inference-gateway/docs/issues/690)) ([52b6120](https://github.com/inference-gateway/docs/commit/52b61204d038e8eea98c7aa099544227d35805ac))
* document the /videos operations and the audio avatar extension ([#711](https://github.com/inference-gateway/docs/issues/711)) ([0dc901b](https://github.com/inference-gateway/docs/commit/0dc901b9aff4789876724b32893a8a1d96b65ac0))
* document the audio speech endpoint ([#608](https://github.com/inference-gateway/docs/issues/608)) ([f28a448](https://github.com/inference-gateway/docs/commit/f28a44886ef7d70b88bbd6069cd66c425f255213))
* document the elevenlabs speech provider ([#706](https://github.com/inference-gateway/docs/issues/706)) ([1412999](https://github.com/inference-gateway/docs/commit/1412999e253e565aae53e5a7b40cc48e65c2d874))
* document the POST /audio/sfx operation ([#708](https://github.com/inference-gateway/docs/issues/708)) ([8e9b2ab](https://github.com/inference-gateway/docs/commit/8e9b2abaf1be871f1fe0960114d59b86e2b312d3))
* document tool.<name> spans in typescript adk ([#682](https://github.com/inference-gateway/docs/issues/682)) ([65b6e35](https://github.com/inference-gateway/docs/commit/65b6e35cf7ae4b70d4e09c1f2ec1c98e305788ba))
* document voice_sample samples-library fallback ([#659](https://github.com/inference-gateway/docs/issues/659)) ([511cdd5](https://github.com/inference-gateway/docs/commit/511cdd5d53b024fcee15a5dc599668c91fa5c75c))
* drop duplicate judge mode nav entry ([#686](https://github.com/inference-gateway/docs/issues/686)) ([95cd0b0](https://github.com/inference-gateway/docs/commit/95cd0b0afa962e8c79a54e78f3fb3326ed86cc00))
* **github-action:** document enable-git-hooks and hooks-path inputs ([#598](https://github.com/inference-gateway/docs/issues/598)) ([59e0e76](https://github.com/inference-gateway/docs/commit/59e0e7656ce6bae1c877d14b141da3c588e629ff)), closes [#597](https://github.com/inference-gateway/docs/issues/597)
* **github-action:** point infer-action snippets at [@main](https://github.com/main) and fix drifted input defaults ([#617](https://github.com/inference-gateway/docs/issues/617)) ([bcc5e19](https://github.com/inference-gateway/docs/commit/bcc5e193786936bbdfb559b22043a07b415f16ff))
* link sfx and music sdk gaps to tracking issues ([#715](https://github.com/inference-gateway/docs/issues/715)) ([d755eb3](https://github.com/inference-gateway/docs/commit/d755eb3f4c62804b7bf8d632cd38114aeb702e39))
* mark llamacpp speech as work in progress ([#653](https://github.com/inference-gateway/docs/issues/653)) ([5e00bb6](https://github.com/inference-gateway/docs/commit/5e00bb682db560aece3e4f2121eee9e0cbbc8181))
* move gateway binary and logs to home dir ([#603](https://github.com/inference-gateway/docs/issues/603)) ([b4e9e09](https://github.com/inference-gateway/docs/commit/b4e9e09012f2c87fe7208c26eda243dbcc015bc0))
* note all ollama cloud models are subscription-gated ([#639](https://github.com/inference-gateway/docs/issues/639)) ([0557904](https://github.com/inference-gateway/docs/commit/05579042230139a3dd096147af864d90c62e091e))
* note tts engine validation skipped when disabled ([#631](https://github.com/inference-gateway/docs/issues/631)) ([dc0c6a4](https://github.com/inference-gateway/docs/commit/dc0c6a41a28b7b82b07a4124d99f97aaae918516))
* rename enable_images env var to images_enabled ([#649](https://github.com/inference-gateway/docs/issues/649)) ([3b54fd6](https://github.com/inference-gateway/docs/commit/3b54fd6f527802e9c2a8ac8a8b8e8b31ec0b74ba))
* rename ENABLE_IMAGES to IMAGES_ENABLED ([#644](https://github.com/inference-gateway/docs/issues/644)) ([638b00c](https://github.com/inference-gateway/docs/commit/638b00cdad2bb00ac24456ca51e8a71f5423dc9d))
* rename ENABLE_VISION to VISION_ENABLED and record deprecation ([#662](https://github.com/inference-gateway/docs/issues/662)) ([c249426](https://github.com/inference-gateway/docs/commit/c2494266957ea7f19b7c6f63a3613a391f899809))
* **sdks:** add python create_speech audio api section ([#621](https://github.com/inference-gateway/docs/issues/621)) ([19a1985](https://github.com/inference-gateway/docs/commit/19a1985d96f350ade899a4fde82f25b0c1abb6de))
* **sdks:** add rust create_speech audio api section ([#619](https://github.com/inference-gateway/docs/issues/619)) ([81b3e5f](https://github.com/inference-gateway/docs/commit/81b3e5f54e9c1b1ab0ce76ff4cae010d45ff9934))
* **sdks:** add typescript createSpeech audio api section ([#620](https://github.com/inference-gateway/docs/issues/620)) ([0960e21](https://github.com/inference-gateway/docs/commit/0960e21979dd85449e11bde881394ff759741eea))
* update conversation storage to home-dir layout ([#601](https://github.com/inference-gateway/docs/issues/601)) ([3b7e505](https://github.com/inference-gateway/docs/commit/3b7e505cbd2ff4302bca05f55f34066c7e37b001))
* update go version references to 1.26.7 ([#648](https://github.com/inference-gateway/docs/issues/648)) ([1efd6fd](https://github.com/inference-gateway/docs/commit/1efd6fdaa895d168142e52028f9e17037ca583cf))
* use --user in infer skills install examples ([#693](https://github.com/inference-gateway/docs/issues/693)) ([2754254](https://github.com/inference-gateway/docs/commit/27542545bd210037cc26665aae67d5e8b4c81f1d))

### 🔧 Miscellaneous

* **deps-dev:** bump @types/node from 26.4.0 to 26.4.1 in the bun group ([#664](https://github.com/inference-gateway/docs/issues/664)) ([62b36a7](https://github.com/inference-gateway/docs/commit/62b36a79f48a46ed88a8639dd067812dc5bbcc82))
* **deps-dev:** bump the bun group with 2 updates ([#675](https://github.com/inference-gateway/docs/issues/675)) ([6da6ef3](https://github.com/inference-gateway/docs/commit/6da6ef3cf8545f0500736f3014ee4756afd42b4d))
* **deps-dev:** bump the bun group with 3 updates ([#604](https://github.com/inference-gateway/docs/issues/604)) ([e744776](https://github.com/inference-gateway/docs/commit/e74477696ec7ddbf32f24e6bc970bf601299974b))
* **deps-dev:** bump the bun group with 3 updates ([#702](https://github.com/inference-gateway/docs/issues/702)) ([db1855e](https://github.com/inference-gateway/docs/commit/db1855e5e14f110c716e2bb41ca8fcacf5541779))
* **deps:** bump claude-code 2.1.238 -> 2.1.245 ([#641](https://github.com/inference-gateway/docs/issues/641)) ([a578783](https://github.com/inference-gateway/docs/commit/a5787834ed0b95ff62a565e0950bff2137267d36))
* **deps:** bump claude-code 2.1.245 -> 2.1.266 ([#678](https://github.com/inference-gateway/docs/issues/678)) ([9983390](https://github.com/inference-gateway/docs/commit/998339022351ec55ec77d8043976a7da74778c5f))
* **deps:** bump infer CLI v0.183.0 -> v0.192.0 ([#679](https://github.com/inference-gateway/docs/issues/679)) ([a4d333e](https://github.com/inference-gateway/docs/commit/a4d333e6f854fa9e915feb68ba180e36a594b639))

## [0.9.13](https://github.com/inference-gateway/docs/compare/0.9.12...0.9.13) (2026-08-28)

### 👷 CI

* **claude:** centralize claude.yml via reusable workflow ([#589](https://github.com/inference-gateway/docs/issues/589)) ([aa006d4](https://github.com/inference-gateway/docs/commit/aa006d401a2af2b04a8f7bbb06ed1efc3f2120ba))

### 📚 Documentation

* add interrupt and interrupted frames to the bridge protocol ([#591](https://github.com/inference-gateway/docs/issues/591)) ([75fdaa5](https://github.com/inference-gateway/docs/commit/75fdaa5112c7515306b42d6468fb5d5242ee305f))
* add text-to-speech and voice cloning page ([#593](https://github.com/inference-gateway/docs/issues/593)) ([2b16f6b](https://github.com/inference-gateway/docs/commit/2b16f6bcea1e1c3e7e70360d9f1fa6573965d869))
* **cli:** add agents.md to WebFetch allowed_domains example ([#595](https://github.com/inference-gateway/docs/issues/595)) ([5b515dc](https://github.com/inference-gateway/docs/commit/5b515dc08f56f24cc57f6d52f16c1446ae4f4206))
* document browser-agent sandbox and auth defaults ([#586](https://github.com/inference-gateway/docs/issues/586)) ([548eda0](https://github.com/inference-gateway/docs/commit/548eda0ab8f4c18271ca8925e231698876d564bd))
* **typescript-adk:** rename METRICS_ENABLE and TLS_ENABLE to *_ENABLED ([#587](https://github.com/inference-gateway/docs/issues/587)) ([b40ab2c](https://github.com/inference-gateway/docs/commit/b40ab2cd74a72471cbc987b61db94a2343f9436f)), references [inference-gateway/typescript-adk#206](https://github.com/inference-gateway/typescript-adk/issues/206)

### 🔧 Miscellaneous

* **deps:** bump claude-code 2.1.201 -> 2.1.238 ([#588](https://github.com/inference-gateway/docs/issues/588)) ([85b2d9e](https://github.com/inference-gateway/docs/commit/85b2d9e2a039a2dd13b9802f3e679f885d911105))
* **deps:** bump infer CLI v0.164.0 -> v0.183.0 ([#590](https://github.com/inference-gateway/docs/issues/590)) ([029240a](https://github.com/inference-gateway/docs/commit/029240a034f92eff5612d351a7b5740b9464a09c))

## [0.9.12](https://github.com/inference-gateway/docs/compare/0.9.11...0.9.12) (2026-08-24)

### 🐛 Bug Fixes

* auto-generate footer copyright year ([#570](https://github.com/inference-gateway/docs/issues/570)) ([bd7a0ad](https://github.com/inference-gateway/docs/commit/bd7a0ade430e3a565720983c4ee0390d3814a553))
* **ci:** install Bun in the preview teardown job ([#567](https://github.com/inference-gateway/docs/issues/567)) ([68aed64](https://github.com/inference-gateway/docs/commit/68aed648053e6c962a28af9d8ed64effe2aef9c2))
* **ci:** remove preview deployments with the workflow token on close ([527200a](https://github.com/inference-gateway/docs/commit/527200af01be121f5b84ecb5b0e466516762b22b))
* connect app directly to gateway in homepage diagram ([#576](https://github.com/inference-gateway/docs/issues/576)) ([f74823b](https://github.com/inference-gateway/docs/commit/f74823b63416f5608285f69c219b4bbb66de142a))

### 👷 CI

* move docs deployment and PR previews to Cloudflare Pages ([#566](https://github.com/inference-gateway/docs/issues/566)) ([c369b52](https://github.com/inference-gateway/docs/commit/c369b52e81e91d716ac42f9595d86f6d5d3335b4))
* skip preview environment creation for dependabot PRs ([#583](https://github.com/inference-gateway/docs/issues/583)) ([bd22f31](https://github.com/inference-gateway/docs/commit/bd22f31c6312a9aecd41f0cfe0655c300cede345))

### 📚 Documentation

* add animated architecture diagram to homepage hero ([#568](https://github.com/inference-gateway/docs/issues/568)) ([aa85ad4](https://github.com/inference-gateway/docs/commit/aa85ad48fdc9cd1332576a4b962f4cba95bd4875))
* add computer-use approval and pause/resume IPC ([#579](https://github.com/inference-gateway/docs/issues/579)) ([c4a7d9a](https://github.com/inference-gateway/docs/commit/c4a7d9a9d755d8bc65bdce2203d0c906957bfbb2))
* add quick-start terminal to homepage hero ([#565](https://github.com/inference-gateway/docs/issues/565)) ([d5c55aa](https://github.com/inference-gateway/docs/commit/d5c55aa7ac526d863005d9a692c1931566f9ce16))
* align architecture diagrams with homepage and codebase ([#575](https://github.com/inference-gateway/docs/issues/575)) ([c2d9ffc](https://github.com/inference-gateway/docs/commit/c2d9ffcde20f600f73fbf56794fdfd6ce4a9ace1))
* **cli:** update computer use to Computer tool and cgo-free build ([#584](https://github.com/inference-gateway/docs/issues/584)) ([cd670aa](https://github.com/inference-gateway/docs/commit/cd670aa2ab98836cda6e4faa77aa603244dc16df))
* de-duplicate provider list on homepage ([#569](https://github.com/inference-gateway/docs/issues/569)) ([a4726ae](https://github.com/inference-gateway/docs/commit/a4726ae3b8bc0ef5ab35a2de87f8efdbe29fb486))
* drop floating window, desktop app for computer use ([#580](https://github.com/inference-gateway/docs/issues/580)) ([85e0a73](https://github.com/inference-gateway/docs/commit/85e0a73e59795bcd00a7a9d9714bffed6cd4c1fa))
* drop redundant 'How it works' from homepage ([#571](https://github.com/inference-gateway/docs/issues/571)) ([79d203c](https://github.com/inference-gateway/docs/commit/79d203c67cf2ea463449728dda5dbdffed2e4b38))
* give the homepage a real contribution path ([#573](https://github.com/inference-gateway/docs/issues/573)) ([5ddfc8a](https://github.com/inference-gateway/docs/commit/5ddfc8a5fc4fdef7a50780aab81d4a4109c637da))
* simplify the homepage ADL section for newcomers ([#572](https://github.com/inference-gateway/docs/issues/572)) ([684a1e2](https://github.com/inference-gateway/docs/commit/684a1e272189c8cab94b1aa39ad215953ee4ca9e))

### 🔧 Miscellaneous

* **deps-dev:** bump mermaid from 11.16.1 to 11.17.0 in the bun group ([#582](https://github.com/inference-gateway/docs/issues/582)) ([bb85ea9](https://github.com/inference-gateway/docs/commit/bb85ea9b8e79b8a1575f88a917336d91f93b683c))

## [0.9.11](https://github.com/inference-gateway/docs/compare/0.9.10...0.9.11) (2026-08-17)

### 📚 Documentation

* add browser extension bridge protocol page ([#557](https://github.com/inference-gateway/docs/issues/557)) ([23dab3c](https://github.com/inference-gateway/docs/commit/23dab3c16e576855d6d20ea3c84f8f709a59efe5))
* add cli scheduling page with github backend ([#549](https://github.com/inference-gateway/docs/issues/549)) ([f3ed7b4](https://github.com/inference-gateway/docs/commit/f3ed7b44ea4550e27bbdaf40b7680edd5be3286e))
* document project grouping with drag-and-drop sidebar groups ([#544](https://github.com/inference-gateway/docs/issues/544)) ([8951736](https://github.com/inference-gateway/docs/commit/8951736a51f7d5c50f7bd2b07189d17c5d5bfa37))
* document the .infer/artifacts directory ([#550](https://github.com/inference-gateway/docs/issues/550)) ([fd7b1eb](https://github.com/inference-gateway/docs/commit/fd7b1eb9143408f5a2ab25209aa45fbd09419a77))
* **github-action:** document the apt input for pre-agent package installation ([#553](https://github.com/inference-gateway/docs/issues/553)) ([7f3865e](https://github.com/inference-gateway/docs/commit/7f3865e6f6fcf6df17e562df460470f111cd3d43))
* **github-action:** document the languages input for toolchain setup ([#554](https://github.com/inference-gateway/docs/issues/554)) ([f81f667](https://github.com/inference-gateway/docs/commit/f81f667214369a47c3fa27c87dcad6556ddab2b0))
* rename infer agent to infer headless with --format, json-pretty, exit codes, and headless behavior docs ([#542](https://github.com/inference-gateway/docs/issues/542)) ([f324666](https://github.com/inference-gateway/docs/commit/f324666ce4434e339ba13a2831fbabdb27e33cb5))
* rename infer channels-manager to infer daemon, update scheduling for run records ([#548](https://github.com/inference-gateway/docs/issues/548)) ([6767ae8](https://github.com/inference-gateway/docs/commit/6767ae8b4e7a642e6a4c101cd8df4247e503ac25))

### 🔧 Miscellaneous

* **deps-dev:** bump @types/node from 26.1.2 to 26.2.0 in the bun group ([#556](https://github.com/inference-gateway/docs/issues/556)) ([5629f4d](https://github.com/inference-gateway/docs/commit/5629f4d2c125bea41316fdf4ad8a84ed08cbecfc))

## [0.9.10](https://github.com/inference-gateway/docs/compare/0.9.9...0.9.10) (2026-08-10)

### 📚 Documentation

* add Desktop App overview and getting-started page ([#533](https://github.com/inference-gateway/docs/issues/533)) ([d41caa0](https://github.com/inference-gateway/docs/commit/d41caa07dc6b7b1bbc573acf06be196922526c6b))
* add desktop voice input page documenting auto-download whisper setup ([#534](https://github.com/inference-gateway/docs/issues/534)) ([a5de4f3](https://github.com/inference-gateway/docs/commit/a5de4f3a37efe2fb4eb4623f111cd4d8dc32b366))
* correct desktop update bundle verification wording ([#535](https://github.com/inference-gateway/docs/issues/535)) ([448f4c9](https://github.com/inference-gateway/docs/commit/448f4c952e3469626d6d042282f08c83200c14ea))
* document desktop conversation management ([#540](https://github.com/inference-gateway/docs/issues/540)) ([78f47ba](https://github.com/inference-gateway/docs/commit/78f47ba941407fbf88f4c08c803b1e4ef78e8bfa))
* document desktop settings view ([#539](https://github.com/inference-gateway/docs/issues/539)) ([d47b34a](https://github.com/inference-gateway/docs/commit/d47b34a2b7bf480710b391df35008ba98875146f))
* document images in chat in desktop app ([#538](https://github.com/inference-gateway/docs/issues/538)) ([5bd87be](https://github.com/inference-gateway/docs/commit/5bd87bee8b03c97cf0597ae6c60df970cd98acaf))
* document parallel desktop sessions and cap ([#536](https://github.com/inference-gateway/docs/issues/536)) ([8d70c6f](https://github.com/inference-gateway/docs/commit/8d70c6fd336f7de2ef64a7183009f049897d454c))
* document reasoning and thinking view in desktop ([#537](https://github.com/inference-gateway/docs/issues/537)) ([9ffa645](https://github.com/inference-gateway/docs/commit/9ffa64583ecb3272830bd5bac5410f7b966a8086))
* **github-action:** document review-inline input for inline PR review comments ([#522](https://github.com/inference-gateway/docs/issues/522)) ([9384f40](https://github.com/inference-gateway/docs/commit/9384f40b62ecac5daa5194cae3f37ff25dcf6995))

### 🔧 Miscellaneous

* **deps-dev:** bump the bun group with 2 updates ([#524](https://github.com/inference-gateway/docs/issues/524)) ([7b05859](https://github.com/inference-gateway/docs/commit/7b05859566ee81dc8173914c2c384f1a4c28879c))
* **deps:** bump infer CLI v0.155.0 -> v0.164.0 ([#523](https://github.com/inference-gateway/docs/issues/523)) ([8e20ad7](https://github.com/inference-gateway/docs/commit/8e20ad7f5685b55418694d75a3476725656d5ba3))

## [0.9.9](https://github.com/inference-gateway/docs/compare/0.9.8...0.9.9) (2026-08-05)

### 📚 Documentation

* **cli:** document ImageEdit mask parameter ([#518](https://github.com/inference-gateway/docs/issues/518)) ([53f537a](https://github.com/inference-gateway/docs/commit/53f537afb848c0cee4961672f9b8dbe3e5089ce1))
* **cli:** document model picker labels and vision behavior from modalities-driven support ([#520](https://github.com/inference-gateway/docs/issues/520)) ([75d566d](https://github.com/inference-gateway/docs/commit/75d566d0f8f230a0b82b789dd1239d52e62023b9))
* **github-action:** document vision-model and image-model inputs for image understanding and generation ([#515](https://github.com/inference-gateway/docs/issues/515)) ([d3abebd](https://github.com/inference-gateway/docs/commit/d3abebd8998c748c4fc4bcbf0629d679e9dc4f30))
* remove deprecated ollama-api-key input ([#516](https://github.com/inference-gateway/docs/issues/516)) ([cb79501](https://github.com/inference-gateway/docs/commit/cb795016f7180d3439f6329d02e4f46088ea91b3))

## [0.9.8](https://github.com/inference-gateway/docs/compare/0.9.7...0.9.8) (2026-08-03)

### 📚 Documentation

* **cli:** add conversations delete subcommand to command reference ([#513](https://github.com/inference-gateway/docs/issues/513)) ([3237ac1](https://github.com/inference-gateway/docs/commit/3237ac105049c4186780295b70fb2582c48700a2))
* **cli:** document ImageEdit and ImageVariation tools ([#510](https://github.com/inference-gateway/docs/issues/510)) ([b8f7816](https://github.com/inference-gateway/docs/commit/b8f781646e288aa90b542ea3ed20d1e659753e01))

### 🔧 Miscellaneous

* **deps-dev:** bump @types/node from 26.1.1 to 26.1.2 in the bun group ([#511](https://github.com/inference-gateway/docs/issues/511)) ([aa52beb](https://github.com/inference-gateway/docs/commit/aa52bebf0427cc627f3bc58f2a6101136da522ac))

## [0.9.7](https://github.com/inference-gateway/docs/compare/0.9.6...0.9.7) (2026-08-01)

### 👷 CI

* **claude:** centralize claude.yml via reusable workflow ([#504](https://github.com/inference-gateway/docs/issues/504)) ([18cdd9a](https://github.com/inference-gateway/docs/commit/18cdd9ae0d2a931e8bfc077cc7a7fe8ba5386d9b))
* **claude:** centralize claude.yml via reusable workflow ([#507](https://github.com/inference-gateway/docs/issues/507)) ([85d3617](https://github.com/inference-gateway/docs/commit/85d3617058620cdc6287c5e4cfe04687cd95fe49))

### 📚 Documentation

* document catalog trust model and catalog.json schema ([#501](https://github.com/inference-gateway/docs/issues/501)) ([c81a3b1](https://github.com/inference-gateway/docs/commit/c81a3b15808b4d5dcee148546db4490fd599e575))
* document Images API and Go SDK CreateImage method ([#505](https://github.com/inference-gateway/docs/issues/505)) ([21b07a0](https://github.com/inference-gateway/docs/commit/21b07a0d9ee3c54f409682c8c0fab24b4dc293a6))
* document images edits and variations endpoints ([#508](https://github.com/inference-gateway/docs/issues/508)) ([1d19299](https://github.com/inference-gateway/docs/commit/1d192990261260d6ba48020e6870a0662ccb449a))

### 🔧 Miscellaneous

* **deps:** bump infer CLI v0.153.1 -> v0.155.0 ([#502](https://github.com/inference-gateway/docs/issues/502)) ([ee5af74](https://github.com/inference-gateway/docs/commit/ee5af74cbd2b10483ce3bd3f07a9de1aaee14756))

## [0.9.6](https://github.com/inference-gateway/docs/compare/0.9.5...0.9.6) (2026-07-30)

### ⚠ BREAKING CHANGES

* the gateway renamed every _ENABLE env-var suffix to _ENABLED. No backward compatibility - the old names no longer work.

  Renamed: TELEMETRY_ENABLE -> TELEMETRY_ENABLED, TELEMETRY_METRICS_PUSH_ENABLE -> TELEMETRY_METRICS_PUSH_ENABLED, TELEMETRY_TRACING_ENABLE -> TELEMETRY_TRACING_ENABLED, MCP_ENABLE -> MCP_ENABLED, MCP_POLLING_ENABLE -> MCP_POLLING_ENABLED, AUTH_ENABLE -> AUTH_ENABLED. MCP_ENABLE_RECONNECT is unchanged.

  Updated all occurrences in configuration.md, api-reference.md, authentication.md, observability.md, mcp.md, index.md, sdks.md, troubleshooting.md, operator.md. Added breaking-change callout to configuration.md. ADK env vars (A2A_*_ENABLE) are NOT renamed - the ADK repos have not yet adopted this change.

  * style: fix prettier formatting in authentication.md, observability.md, operator.md

  * fix: complete missed _ENABLE to _ENABLED renames from Claude's review

  Fixes remaining old _ENABLE names missed in the initial rename pass:

  - configuration.md: AUTH_ENABLE in generalSettings, TELEMETRY_METRICS_PUSH_ENABLE in telemetrySettings, .env and complete example

  - observability.md: TELEMETRY_METRICS_PUSH_ENABLE in push endpoint code block, delete stray trailing dots

  - authentication.md: AUTH_ENABLE in Go gateway bash examples and naming table

  - troubleshooting.md: fix MCP_POLLING_ENABLED comment alignment

  * fix(configuration): rename remaining AUTH_ENABLE to AUTH_ENABLED in generalSettings

### 👷 CI

* **claude:** centralize claude.yml via reusable workflow ([#491](https://github.com/inference-gateway/docs/issues/491)) ([33352aa](https://github.com/inference-gateway/docs/commit/33352aa29f53e36879456ba5134cb76ebd54f72d))

### 📚 Documentation

* document A2A card-driven auth flow in Go ADK ([#495](https://github.com/inference-gateway/docs/issues/495)) ([ba0349d](https://github.com/inference-gateway/docs/commit/ba0349de47521be8cf1774c0b9fca21d66f32b41))
* document rust-adk card-driven auth flow ([#497](https://github.com/inference-gateway/docs/issues/497)) ([12c2d45](https://github.com/inference-gateway/docs/commit/12c2d450c767fb83905f354c226cd0e45ceb6e0d))
* **mcp:** document MCP_TOOL_MODE selector mode ([#490](https://github.com/inference-gateway/docs/issues/490)) ([9b5f321](https://github.com/inference-gateway/docs/commit/9b5f32111fe64bc3401e5835b798b9dbb3e198b6))
* rename _ENABLE env vars to _ENABLED (schemas v0.15.3) ([#487](https://github.com/inference-gateway/docs/issues/487)) ([5444612](https://github.com/inference-gateway/docs/commit/5444612f6ee4910bf81e5a85db8cdb093835edab))
* rename _ENABLE env vars to _ENABLED across all pages ([#494](https://github.com/inference-gateway/docs/issues/494)) ([7a35477](https://github.com/inference-gateway/docs/commit/7a354775883405fa96ddcfc7ffdca7ba87d2281a)), closes [#493](https://github.com/inference-gateway/docs/issues/493)
* sync with CLI --tag flag, model bump, and enable/disable removal ([#499](https://github.com/inference-gateway/docs/issues/499)) ([19e4f39](https://github.com/inference-gateway/docs/commit/19e4f396360fcebde3f4f2e990a06362b1d7837e))

## [0.9.5](https://github.com/inference-gateway/docs/compare/0.9.4...0.9.5) (2026-07-27)

### 🐛 Bug Fixes

* **ci:** update maintainer app ID to client ID in workflows and documentation ([843c64e](https://github.com/inference-gateway/docs/commit/843c64e8e0b5ae022819498f1a29d62e6c958c85))

### 👷 CI

* **claude:** centralize claude.yml via reusable workflow ([#476](https://github.com/inference-gateway/docs/issues/476)) ([44305bf](https://github.com/inference-gateway/docs/commit/44305bf02c30ef6d1ef6c366948c85995d81957a))
* **claude:** centralize claude.yml via reusable workflow ([#477](https://github.com/inference-gateway/docs/issues/477)) ([20f72b8](https://github.com/inference-gateway/docs/commit/20f72b8ca86315a39e0b73ff424fda06e08fbd8e))
* **claude:** centralize claude.yml via reusable workflow ([#481](https://github.com/inference-gateway/docs/issues/481)) ([cca2148](https://github.com/inference-gateway/docs/commit/cca21487de3ac96c3d265addf00cd4b4c94316df))

### 📚 Documentation

* add OpenTask browser extension documentation ([#485](https://github.com/inference-gateway/docs/issues/485)) ([406b563](https://github.com/inference-gateway/docs/commit/406b5638594cad20933feae156fef34058374c2d))
* document consolidated spec.agent.mcp block in ADL manifest ([#472](https://github.com/inference-gateway/docs/issues/472)) ([ad0f424](https://github.com/inference-gateway/docs/commit/ad0f42411a130ca62f46ce64550de95e674e80db))
* document operator spec.routing model routing ([#474](https://github.com/inference-gateway/docs/issues/474)) ([86078ec](https://github.com/inference-gateway/docs/commit/86078ec0db3c2ce7bd2aa1af3edf14982f1924ab))
* document POST /v1/responses endpoint ([#484](https://github.com/inference-gateway/docs/issues/484)) ([b1cdc7e](https://github.com/inference-gateway/docs/commit/b1cdc7e219449d8fe7343c3254a01556ca19db32)), closes [#483](https://github.com/inference-gateway/docs/issues/483)
* document Rust ADK MCP client and MCP_ config ([#471](https://github.com/inference-gateway/docs/issues/471)) ([892fafd](https://github.com/inference-gateway/docs/commit/892fafdfb417b05ab76fc8537c69211d4db7a3ab)), closes [#468](https://github.com/inference-gateway/docs/issues/468)
* note Go-only, HTTP-only limits of spec.agent.mcp ([#475](https://github.com/inference-gateway/docs/issues/475)) ([0cf8d6e](https://github.com/inference-gateway/docs/commit/0cf8d6ee0dbcf4192bb8176a5d09540b37fa2d91))
* **rust-adk:** document telemetry OTLP trace export ([#482](https://github.com/inference-gateway/docs/issues/482)) ([1c8b64d](https://github.com/inference-gateway/docs/commit/1c8b64d40b215882bedd6cf58bbd63e2438c0e26))

### 🔧 Miscellaneous

* **deps-dev:** bump prettier from 3.9.5 to 3.9.6 in the bun group ([#480](https://github.com/inference-gateway/docs/issues/480)) ([f5c7502](https://github.com/inference-gateway/docs/commit/f5c7502498c497ecb6300f281a58bc5cb8983b7c))
* **deps:** bump actions/checkout in the github-actions group ([#479](https://github.com/inference-gateway/docs/issues/479)) ([8dbfc99](https://github.com/inference-gateway/docs/commit/8dbfc997788560e5a08230673dfa428060c563b9))
* **docs:** replace CLAUDE.md with symlink to AGENTS.md ([#467](https://github.com/inference-gateway/docs/issues/467)) ([8282e83](https://github.com/inference-gateway/docs/commit/8282e8307dd64f6d4105f494ff50b3dbc310e83d))

### 📦 Miscellaneous

* **flox:** update codex and infer versions in manifest files ([e3fd502](https://github.com/inference-gateway/docs/commit/e3fd502c9e8fdcd2bbbffc7b0a6566f44e6c6953))

## [0.9.4](https://github.com/inference-gateway/docs/compare/0.9.3...0.9.4) (2026-07-22)

### 📚 Documentation

* add model routing guide and ROUTING_* config ([#466](https://github.com/inference-gateway/docs/issues/466)) ([aea7023](https://github.com/inference-gateway/docs/commit/aea7023dc053faa83272021e15102d65f8deb908))
* **adk:** document contextId-based artifact storage layout and URL pattern ([#461](https://github.com/inference-gateway/docs/issues/461)) ([9971738](https://github.com/inference-gateway/docs/commit/99717382d30abe94e90a09083dfd43a422287fbd))
* **adk:** document MCP client and MCP_* configuration ([#463](https://github.com/inference-gateway/docs/issues/463)) ([1687f99](https://github.com/inference-gateway/docs/commit/1687f99592fb6d1635692f8eee7f2b0972363bd2))
* note offline provider-docs regen in AGENTS.md ([#465](https://github.com/inference-gateway/docs/issues/465)) ([4ee83aa](https://github.com/inference-gateway/docs/commit/4ee83aa41cb33181d191f367d69e03c3480989b7))

## [0.9.3](https://github.com/inference-gateway/docs/compare/0.9.2...0.9.3) (2026-07-22)

### 🐛 Bug Fixes

* **configuration:** update Z-AI API URL to match canonical schema ([#443](https://github.com/inference-gateway/docs/issues/443)) ([2ad9f95](https://github.com/inference-gateway/docs/commit/2ad9f95d1dd5e7f69885e64f2bc1d92c72256fa5))

### 📚 Documentation

* **api-reference:** document community context-window fallback ([#450](https://github.com/inference-gateway/docs/issues/450)) ([be74471](https://github.com/inference-gateway/docs/commit/be74471357b7a55b094f0b3969f237d717f4e0fb))
* **api-reference:** document community pricing fallback ([#449](https://github.com/inference-gateway/docs/issues/449)) ([3504c8f](https://github.com/inference-gateway/docs/commit/3504c8f23e5144f839fc2b570422446feb3c2682))
* **api-reference:** document context_window resolution for GET /v1/models include param ([#445](https://github.com/inference-gateway/docs/issues/445)) ([ca01a1b](https://github.com/inference-gateway/docs/commit/ca01a1b3f53d56b9a4425b9503b4d8db030ec713))
* **api-reference:** document include query parameter on GET /v1/models ([#442](https://github.com/inference-gateway/docs/issues/442)) ([566dd19](https://github.com/inference-gateway/docs/commit/566dd192ac4e848798dc78baae9c088b12288be1))
* **api-reference:** document include=pricing model pricing metadata on GET /v1/models ([#446](https://github.com/inference-gateway/docs/issues/446)) ([88f0573](https://github.com/inference-gateway/docs/commit/88f0573cf0b313dba89cfd3f122cc97a304f66f2))
* **api-reference:** document subscription field in pricing metadata ([#456](https://github.com/inference-gateway/docs/issues/456)) ([ae251c1](https://github.com/inference-gateway/docs/commit/ae251c1f1612d9bdd6190a6ffa6ec99c24d105ed))
* document llamacpp LLAMACPP_API_KEY bearer auth ([#437](https://github.com/inference-gateway/docs/issues/437)) ([c8cd256](https://github.com/inference-gateway/docs/commit/c8cd256f4cb03cf318c26280cef98e9c9f9b9a3c))
* **go-sdk:** document include=context_window on ListModels and ListProviderModels ([#452](https://github.com/inference-gateway/docs/issues/452)) ([ec3a520](https://github.com/inference-gateway/docs/commit/ec3a52070bcdaadaef2f019c6f5740c7403733d4))
* **observability:** document tracing config env vars ([#459](https://github.com/inference-gateway/docs/issues/459)) ([60a2cc2](https://github.com/inference-gateway/docs/commit/60a2cc236f827f3764f6f1c3e52dcf547c7e6954)), closes [#457](https://github.com/inference-gateway/docs/issues/457)
* **operator:** add GPU CRD reference page with spec, status, lifecycle, and Gateway consumption example ([#458](https://github.com/inference-gateway/docs/issues/458)) ([39c66e7](https://github.com/inference-gateway/docs/commit/39c66e7149475f412ab05465efd277053773dd7d))
* **operator:** add keyless Llamacpp Gateway CR example ([#431](https://github.com/inference-gateway/docs/issues/431)) ([2937e3c](https://github.com/inference-gateway/docs/commit/2937e3ce30340cfda48024db535cb54fea9e7ae2))
* **operator:** note llamacpp requires operator v0.19.0+ ([#433](https://github.com/inference-gateway/docs/issues/433)) ([eca2735](https://github.com/inference-gateway/docs/commit/eca27353821cbeda31623729ac61860f1cffdf1d))
* **typescript-adk:** PascalCase MessageRole enum members ([#427](https://github.com/inference-gateway/docs/issues/427)) ([23d43bc](https://github.com/inference-gateway/docs/commit/23d43bcd88dadbfc876d3f67213faf0a87e5be11))
* **typescript-sdk:** document listModels include parameter and model metadata fields ([#454](https://github.com/inference-gateway/docs/issues/454)) ([a0cfd8b](https://github.com/inference-gateway/docs/commit/a0cfd8b0ec2aa485f488684ce20bd29515fff84a))

### 🔧 Miscellaneous

* **deps-dev:** bump the bun group with 2 updates ([#435](https://github.com/inference-gateway/docs/issues/435)) ([cc8f36c](https://github.com/inference-gateway/docs/commit/cc8f36c2314e0b16967be25fcb288171d38afe3c))
* **deps:** bump actions/setup-node in the github-actions group ([#434](https://github.com/inference-gateway/docs/issues/434)) ([53324e0](https://github.com/inference-gateway/docs/commit/53324e09b21fdd1c7b19f3a512ec2d4e9d99a509))

## [0.9.2](https://github.com/inference-gateway/docs/compare/0.9.1...0.9.2) (2026-07-18)

### 📚 Documentation

* add CLI telemetry documentation for traces, logs, and metrics ([#392](https://github.com/inference-gateway/docs/issues/392)) ([f8bfcdc](https://github.com/inference-gateway/docs/commit/f8bfcdc1305772aa2a0ac0ac804400e3646e95ab))
* **adk:** align telemetry docs with A2A_TELEMETRY_ENABLE as single trace gate ([#403](https://github.com/inference-gateway/docs/issues/403)) ([fea405f](https://github.com/inference-gateway/docs/commit/fea405fa9bf59c047c084f15710356ea757e82bd)), references [inference-gateway/adk#234](https://github.com/inference-gateway/adk/issues/234)
* **adl-cli,adk:** document OTel service.name/service.version from ADL manifest metadata ([#408](https://github.com/inference-gateway/docs/issues/408)) ([be1b66e](https://github.com/inference-gateway/docs/commit/be1b66e055a0b044c3b667e97a1275a939b6e3da))
* **adl-cli:** move generated skills to .agents/skills layout ([#421](https://github.com/inference-gateway/docs/issues/421)) ([2e4e925](https://github.com/inference-gateway/docs/commit/2e4e92510b567d994a25a571ccafbd473f1d8fbf))
* align ADK telemetry config with OpenTelemetry ([#400](https://github.com/inference-gateway/docs/issues/400)) ([aa0a862](https://github.com/inference-gateway/docs/commit/aa0a8624e737d025876e2aedf8c48dee7c805793))
* **cli-channels:** document channels-manager OTLP telemetry setup ([#415](https://github.com/inference-gateway/docs/issues/415)) ([283ddff](https://github.com/inference-gateway/docs/commit/283ddff7ec92e86d17e314e007bc88557df0ccd2))
* **cli,a2a:** document A2A agent liveness probes ([#425](https://github.com/inference-gateway/docs/issues/425)) ([5844ea9](https://github.com/inference-gateway/docs/commit/5844ea9070f1ba90e02006d36b6042bf2da72ec3)), closes [#424](https://github.com/inference-gateway/docs/issues/424)
* **cli:** document distributed tracing - infer traces, telemetry.receiver_address, a2a-traces example ([#406](https://github.com/inference-gateway/docs/issues/406)) ([4fc24f5](https://github.com/inference-gateway/docs/commit/4fc24f5f263c4ee7b33f71f16cc1a06378a8811b)), references [inference-gateway/cli#909](https://github.com/inference-gateway/cli/issues/909)
* document /tasks output panel and agent inherit_mock ([#388](https://github.com/inference-gateway/docs/issues/388)) ([7f3d72b](https://github.com/inference-gateway/docs/commit/7f3d72b2f45b24ec28817f13e6a75774bdaaaa46))
* document built-in skills and tmux skill ([#386](https://github.com/inference-gateway/docs/issues/386)) ([fc013ab](https://github.com/inference-gateway/docs/commit/fc013ab29c277f83a35c36f92da09acb77aebaab))
* document extended spec.telemetry otel exporter fields ([#399](https://github.com/inference-gateway/docs/issues/399)) ([712f6de](https://github.com/inference-gateway/docs/commit/712f6def79b3d3baf6db8286a3dec4e7570bb75a))
* document infer traces command and /traces shortcut ([#393](https://github.com/inference-gateway/docs/issues/393)) ([b938a19](https://github.com/inference-gateway/docs/commit/b938a1968a4a19c917fb908703e548b445b786ff))
* document infer-action workflow for infer orchestrator ([#396](https://github.com/inference-gateway/docs/issues/396)) ([4e1d792](https://github.com/inference-gateway/docs/commit/4e1d792f35628116735a1fdc86ff8295592742a5))
* document W3C trace propagation and OTLP span ingestion ([#394](https://github.com/inference-gateway/docs/issues/394)) ([f26494c](https://github.com/inference-gateway/docs/commit/f26494c20592caaddd349f82896398a9a69f924a))
* **llamacpp:** add llama.cpp provider documentation ([#417](https://github.com/inference-gateway/docs/issues/417)) ([356f9ac](https://github.com/inference-gateway/docs/commit/356f9ac1bccf9a76c69addd615c327b136d658ab))
* note Go SDK retry cancellation preserves HTTP error ([#382](https://github.com/inference-gateway/docs/issues/382)) ([e39bcab](https://github.com/inference-gateway/docs/commit/e39bcab8ebf414d0ef2dc93920dcf172c043aa53))
* **observability:** document OTEL_METRICS_EXPORTER and Prometheus pull env vars ([#412](https://github.com/inference-gateway/docs/issues/412)) ([b450177](https://github.com/inference-gateway/docs/commit/b4501777bf8fe9faadf170a19cfe692b99e07a84)), closes [#409](https://github.com/inference-gateway/docs/issues/409)
* **operator:** add Orchestrator CRD telemetry reference ([#413](https://github.com/inference-gateway/docs/issues/413)) ([8210e06](https://github.com/inference-gateway/docs/commit/8210e06b3b3e727ce5e89a98e731b554688b914b))
* **rust-adk:** document A2A_OTEL_TRACES_EXPORTER trace gating ([#407](https://github.com/inference-gateway/docs/issues/407)) ([29c5f67](https://github.com/inference-gateway/docs/commit/29c5f67563034fb92fac2589f94574902b1dde4b))
* **sdks:** add llamacpp to supported providers list ([#422](https://github.com/inference-gateway/docs/issues/422)) ([ed2a466](https://github.com/inference-gateway/docs/commit/ed2a46640009e20e3cbbe4a891340a0e2de64b2e))
* **sdks:** document python responses api and zai provider ([#423](https://github.com/inference-gateway/docs/issues/423)) ([c5b608e](https://github.com/inference-gateway/docs/commit/c5b608e7b41fe7a37926b7c1a31be61bea9dd474))

### 🔧 Miscellaneous

* **deps-dev:** bump the bun group with 2 updates ([#384](https://github.com/inference-gateway/docs/issues/384)) ([fc813d8](https://github.com/inference-gateway/docs/commit/fc813d8a41aa5a0dea0cfd2ded29fc8b0feb9a1e))
* **deps:** bump infer CLI v0.141.0 -> v0.147.1 ([#411](https://github.com/inference-gateway/docs/issues/411)) ([03b6342](https://github.com/inference-gateway/docs/commit/03b6342eb78abfa70de62889682673d94d4f8581))
* **release:** update GitHub App credentials to use RELEASER_APP_ID and RELEASER_APP_PRIVATE_KEY ([4275006](https://github.com/inference-gateway/docs/commit/42750069e990d6a60d80319bce1b4a51b0c99447))

## [0.9.1](https://github.com/inference-gateway/docs/compare/0.9.0...0.9.1) (2026-07-10)

### 📚 Documentation

* **cli:** document logging.archive configuration for log archiving ([#378](https://github.com/inference-gateway/docs/issues/378)) ([dea4474](https://github.com/inference-gateway/docs/commit/dea447424c9e7fac910412f6a85950c97870ddf2))
* **cli:** document stream reconnection, stall threshold, and updated retry defaults ([#380](https://github.com/inference-gateway/docs/issues/380)) ([f5625f0](https://github.com/inference-gateway/docs/commit/f5625f0189d7872c02580ef6340fd5bea31c8a13))

### 🔧 Miscellaneous

* **deps:** bump infer CLI v0.140.1 -> v0.141.0 ([#376](https://github.com/inference-gateway/docs/issues/376)) ([e54c807](https://github.com/inference-gateway/docs/commit/e54c807cccaa0f03602a69f4f200592088d443e8))

## [0.9.0](https://github.com/inference-gateway/docs/compare/0.8.0...0.9.0) (2026-07-09)

### ✨ Features

* generate ADK provider tables from the schema ([#347](https://github.com/inference-gateway/docs/issues/347)) ([aece944](https://github.com/inference-gateway/docs/commit/aece944dd2603194bcd6c18a6d4134bac02d736b)), closes [#346](https://github.com/inference-gateway/docs/issues/346)

### 👷 CI

* **claude:** centralize claude.yml via reusable workflow ([#372](https://github.com/inference-gateway/docs/issues/372)) ([9a41158](https://github.com/inference-gateway/docs/commit/9a41158e6883a4e8934b2fa16318eddd87f9b44f))
* **infer:** centralize infer.yml via reusable workflow ([#367](https://github.com/inference-gateway/docs/issues/367)) ([47d5fb2](https://github.com/inference-gateway/docs/commit/47d5fb28ecaf9b25d2c4e50ae33518b98237f05e))
* **infer:** centralize infer.yml via reusable workflow ([#368](https://github.com/inference-gateway/docs/issues/368)) ([305d621](https://github.com/inference-gateway/docs/commit/305d6217e5e2e4de3b6c22002268995669eb8123))

### 📚 Documentation

* add Wait tool documentation to CLI reference ([#371](https://github.com/inference-gateway/docs/issues/371)) ([8018c50](https://github.com/inference-gateway/docs/commit/8018c50fd07b66dc2818d1bf4c2f387ba2e613fb)), references [inference-gateway/cli#792](https://github.com/inference-gateway/cli/issues/792)
* add Z-AI provider documentation ([#363](https://github.com/inference-gateway/docs/issues/363)) ([3c3db53](https://github.com/inference-gateway/docs/commit/3c3db538c7d6d622e5132fc62cc61e5f91f8d869))
* document agent.skills.max_chars, line-boundary truncation, and date-only system prompt ([#359](https://github.com/inference-gateway/docs/issues/359)) ([73d49b5](https://github.com/inference-gateway/docs/commit/73d49b5cd4ca5c080e3a347e544a458a2a6df430))
* document infer chat --session-id flag ([#351](https://github.com/inference-gateway/docs/issues/351)) ([d6b3cf6](https://github.com/inference-gateway/docs/commit/d6b3cf6bf483f5a987088edcea224fc9a76ec942))
* document infer-action system prompt override semantics ([#357](https://github.com/inference-gateway/docs/issues/357)) ([58c8bc4](https://github.com/inference-gateway/docs/commit/58c8bc4536dd6534945fcfc8fdc977bc583e6fac))
* **github-action:** add zai-api-key input to the inputs table ([#366](https://github.com/inference-gateway/docs/issues/366)) ([a129831](https://github.com/inference-gateway/docs/commit/a12983160e13cbae0a5a9765b19637e27d61ce05))
* remove Claude Code subscription mode documentation ([#374](https://github.com/inference-gateway/docs/issues/374)) ([442a9fa](https://github.com/inference-gateway/docs/commit/442a9fa1af7ff084a8d302950552302056fdbdad)), references [inference-gateway/cli#812](https://github.com/inference-gateway/cli/issues/812)
* **rust-adk:** add NVIDIA provider to Rust ADK docs ([#345](https://github.com/inference-gateway/docs/issues/345)) ([a329e43](https://github.com/inference-gateway/docs/commit/a329e43efd967a79e9125e6a555fc5024ce6c4db)), references [#347](https://github.com/inference-gateway/docs/issues/347)
* update memory documentation for per-project fact organization and entry caps ([#350](https://github.com/inference-gateway/docs/issues/350)) ([8dca0cd](https://github.com/inference-gateway/docs/commit/8dca0cde4640b568f5d7d169156c8058adf3caac)), closes [#348](https://github.com/inference-gateway/docs/issues/348)

### 🔧 Miscellaneous

* **deps:** bump claude-code 2.1.197 -> 2.1.201 ([#353](https://github.com/inference-gateway/docs/issues/353)) ([5f714de](https://github.com/inference-gateway/docs/commit/5f714de65a0fd2fe4fe3c369cce098b10630a6fe))
* **deps:** bump claude-code-action v1.0.165 -> v1.0.169 ([#370](https://github.com/inference-gateway/docs/issues/370)) ([293e9b8](https://github.com/inference-gateway/docs/commit/293e9b8f5faa811f89390bb69184a4c33451624b))
* **deps:** bump infer CLI v0.130.1 -> v0.133.0, infer-action v0.24.0 -> v0.26.0 ([#354](https://github.com/inference-gateway/docs/issues/354)) ([824a288](https://github.com/inference-gateway/docs/commit/824a288613e404407d108a2e1877a7dd8b4fac6a))
* **deps:** bump infer CLI v0.133.0 -> v0.133.1, infer-action v0.27.0 -> v0.27.1 ([#360](https://github.com/inference-gateway/docs/issues/360)) ([03ec147](https://github.com/inference-gateway/docs/commit/03ec147b30e835bdb21c10c0e8eea0718b967b5d))
* **deps:** bump infer CLI v0.133.1 -> v0.137.0, infer-action v0.27.1 -> v0.29.0 ([#361](https://github.com/inference-gateway/docs/issues/361)) ([e7bec3e](https://github.com/inference-gateway/docs/commit/e7bec3e14d6b231ce49a3b59d7e7e34f00db445f))
* **deps:** bump infer CLI v0.137.0 -> v0.138.0, infer-action v0.29.0 -> v0.30.1 ([#365](https://github.com/inference-gateway/docs/issues/365)) ([02be4c8](https://github.com/inference-gateway/docs/commit/02be4c843f445eddb46e2ac6f696d2d0da6a4429))
* **deps:** bump infer CLI v0.138.0 -> v0.140.1 ([#375](https://github.com/inference-gateway/docs/issues/375)) ([2fd4097](https://github.com/inference-gateway/docs/commit/2fd409798bc8ac93ff5d36adac70fb17f12367eb))
* **deps:** bump infer-action v0.26.0 -> v0.26.1 ([#356](https://github.com/inference-gateway/docs/issues/356)) ([17f74f8](https://github.com/inference-gateway/docs/commit/17f74f8dcbc9190a1c690576ac047ebeaf0c30c4))
* **deps:** bump infer-action v0.26.1 -> v0.27.0 ([#358](https://github.com/inference-gateway/docs/issues/358)) ([89c944b](https://github.com/inference-gateway/docs/commit/89c944b615c72ce4fa3f1dff39b75f6a66731b97))
* enable debug mode in infer.yml workflow ([9e373c6](https://github.com/inference-gateway/docs/commit/9e373c6e02914a23e97c153f4cc3f6c4a1e413b7))

## [0.8.0](https://github.com/inference-gateway/docs/compare/0.7.0...0.8.0) (2026-07-06)

### ✨ Features

* generate provider-derived docs from canonical openapi.yaml ([#340](https://github.com/inference-gateway/docs/issues/340)) ([796e48d](https://github.com/inference-gateway/docs/commit/796e48defd09470912c2f9e4938a9528b278c51d))

### 🐛 Bug Fixes

* **ci:** release notes are not being generated ([7c65e03](https://github.com/inference-gateway/docs/commit/7c65e032d7088f4b478d652aa55ff17e42bdc64f))

### 👷 CI

* **claude:** centralize claude.yml via reusable workflow ([#341](https://github.com/inference-gateway/docs/issues/341)) ([e382f6b](https://github.com/inference-gateway/docs/commit/e382f6b493c1bd880198868afbf0035123582ff1))
* **deps:** update inference workflow to version 0.15.1 ([e30cc1e](https://github.com/inference-gateway/docs/commit/e30cc1e4ed416ff772eb714db8fda4213a428328))

### 📚 Documentation

* add minimax-api-key row to github-action inputs ([#332](https://github.com/inference-gateway/docs/issues/332)) ([d06673b](https://github.com/inference-gateway/docs/commit/d06673b5127f8e98413bd82dbdf9e50c3772086a))
* add nvidia as an adl init llm provider ([#336](https://github.com/inference-gateway/docs/issues/336)) ([a42ce03](https://github.com/inference-gateway/docs/commit/a42ce0303489f9ea3cd68e2df16869c80ef1cdd8))
* add NVIDIA provider documentation ([#325](https://github.com/inference-gateway/docs/issues/325)) ([43076b2](https://github.com/inference-gateway/docs/commit/43076b25610f9d693116b69cb9612ebeef7389ff))
* add NVIDIA to SDK docs and provider lists ([#328](https://github.com/inference-gateway/docs/issues/328)) ([9d521e1](https://github.com/inference-gateway/docs/commit/9d521e1a9c9dc73ed00f5dd5ed04205f44551f0c))
* **adl-cli:** add minimax provider to reference tables ([#344](https://github.com/inference-gateway/docs/issues/344)) ([3e1e0c6](https://github.com/inference-gateway/docs/commit/3e1e0c6f45ff1fa733970234f44992fb5a374af2)), references [#337](https://github.com/inference-gateway/docs/issues/337)
* confirm nvidia in SDK Provider enums, add TS/Go examples ([#333](https://github.com/inference-gateway/docs/issues/333)) ([e6332af](https://github.com/inference-gateway/docs/commit/e6332afee9241656e06d5c0c2e26a72b70fe72b4))
* document nvidia-api-key action input ([#338](https://github.com/inference-gateway/docs/issues/338)) ([68c3ace](https://github.com/inference-gateway/docs/commit/68c3acedc074f702b4b578f584a7b6af8d872bd7))
* document OTLP metrics push endpoint and GenAI semconv metric names ([#321](https://github.com/inference-gateway/docs/issues/321)) ([f9a5117](https://github.com/inference-gateway/docs/commit/f9a511765670234d91d1530725e3bab0c5ab1b1d))

### 🔧 Miscellaneous

* **deps-dev:** bump the bun group with 2 updates ([#327](https://github.com/inference-gateway/docs/issues/327)) ([c0576ed](https://github.com/inference-gateway/docs/commit/c0576ed7ea2227ccf054dbf279f1eadf670ab12c))
* **deps:** bump claude-code 2.1.177 -> 2.1.197, claude-code-action v1.0.164 -> v1.0.165 ([#335](https://github.com/inference-gateway/docs/issues/335)) ([a256e25](https://github.com/inference-gateway/docs/commit/a256e255e623c4aa1f23013fd30d377eef02df8b))
* **deps:** bump inference-gateway/.github/.github/workflows/claude.yml ([#326](https://github.com/inference-gateway/docs/issues/326)) ([300d6a8](https://github.com/inference-gateway/docs/commit/300d6a8652fd59454a1fd97ca4425d143a1b225d))

## [0.7.0](https://github.com/inference-gateway/docs/compare/0.6.116...0.7.0) (2026-07-04)

## [0.6.116](https://github.com/inference-gateway/docs/compare/0.6.115...0.6.116) (2026-07-03)

## [0.6.115](https://github.com/inference-gateway/docs/compare/0.6.114...0.6.115) (2026-07-02)

## [0.6.114](https://github.com/inference-gateway/docs/compare/0.6.113...0.6.114) (2026-06-29)

## [0.6.113](https://github.com/inference-gateway/docs/compare/0.6.112...0.6.113) (2026-06-24)

### 👷 CI

* **deps:** upgrade actions/checkout from v6.0.3 to v7.0.0 across workflows ([f78b17d](https://github.com/inference-gateway/docs/commit/f78b17db97690a502008130aa1c73affb45f6088))
* **infer:** centralize infer.yml + sync .infer config ([#260](https://github.com/inference-gateway/docs/issues/260)) ([9df8702](https://github.com/inference-gateway/docs/commit/9df87022515700a63a3be3713d76f8eeea858872))
* **release:** update GitHub App user ID handling and configure Git settings ([a480285](https://github.com/inference-gateway/docs/commit/a480285012c1e3c2fbabcfb18ba5395be9a78ea2))

### 📚 Documentation

* add .agents/skills open standard location ([#264](https://github.com/inference-gateway/docs/issues/264)) ([f3ee843](https://github.com/inference-gateway/docs/commit/f3ee8437065461abe220cb14a0b1493f2771975e))
* add cloudflare d1 conversation storage to cli.md ([#274](https://github.com/inference-gateway/docs/issues/274)) ([00f8698](https://github.com/inference-gateway/docs/commit/00f86988197c5f67e9a8f5408caf2f4cc758a542))
* document Claude Code subscription mode for infer-action ([#277](https://github.com/inference-gateway/docs/issues/277)) ([03c67da](https://github.com/inference-gateway/docs/commit/03c67da46b3cbfb24c53aaf52bfc15cd59e273f7))
* document cloudflare workers deployment target in adl-cli ([#248](https://github.com/inference-gateway/docs/issues/248)) ([b530f13](https://github.com/inference-gateway/docs/commit/b530f13f3821c23908db9777bbfeb9c0004515cc))
* document MCP_INCLUDE_TOOLS/MCP_EXCLUDE_TOOLS config ([#253](https://github.com/inference-gateway/docs/issues/253)) ([0b37b2a](https://github.com/inference-gateway/docs/commit/0b37b2aa73781c39661c790252a6e2670c258f63))
* document new chat completion request params in go sdk ([#254](https://github.com/inference-gateway/docs/issues/254)) ([5305291](https://github.com/inference-gateway/docs/commit/5305291c547cca4a777f1ff2a7d2a2701e58b885)), closes [#252](https://github.com/inference-gateway/docs/issues/252)
* document new chat completion request params in python sdk ([#255](https://github.com/inference-gateway/docs/issues/255)) ([a7f1509](https://github.com/inference-gateway/docs/commit/a7f150912e6239e5091efad0d50c915df3d18d20))
* document new chat completion request params in rust sdk ([#256](https://github.com/inference-gateway/docs/issues/256)) ([3dfd850](https://github.com/inference-gateway/docs/commit/3dfd850dc071bb528de6041b0e0d4202c3b2210e))
* document new chat completion request params in typescript sdk ([#257](https://github.com/inference-gateway/docs/issues/257)) ([7c6cb94](https://github.com/inference-gateway/docs/commit/7c6cb942361e88e41dbbb788a13f55d769a44594))
* document parallel_tool_calls request parameter ([#258](https://github.com/inference-gateway/docs/issues/258)) ([ecbcf2e](https://github.com/inference-gateway/docs/commit/ecbcf2e6b33b365012c7292555be92ff1e6f9a8a))
* update schema version and codex version in manifest files ([ac0ae96](https://github.com/inference-gateway/docs/commit/ac0ae9660b9d642dc2c44b710905f56d94f3fd3b))

### 🔧 Miscellaneous

* **deps-dev:** bump @types/node from 25.9.3 to 26.0.0 in the bun group ([#267](https://github.com/inference-gateway/docs/issues/267)) ([00f21a8](https://github.com/inference-gateway/docs/commit/00f21a82cabcac08b87e0202fceaf2c53b7dfe29))
* **deps:** bump claude-code-action v1.0.150 -> v1.0.152 ([#259](https://github.com/inference-gateway/docs/issues/259)) ([8a40c05](https://github.com/inference-gateway/docs/commit/8a40c05c132ad591c14cb20ad237ddcbbc68a23b))
* **deps:** bump infer CLI v0.121.1 -> v0.122.2, infer-action v0.15.1 -> v0.15.4 ([#265](https://github.com/inference-gateway/docs/issues/265)) ([4456d69](https://github.com/inference-gateway/docs/commit/4456d6963fd5edb8f4c9c2292fb49250943a0482))
* **deps:** bump inference-gateway/.github/.github/workflows/claude.yml ([#266](https://github.com/inference-gateway/docs/issues/266)) ([6be8146](https://github.com/inference-gateway/docs/commit/6be814670c118b7e64c553de4808c07c0ba102d5))
* **infer:** remove default configuration ([5ee4690](https://github.com/inference-gateway/docs/commit/5ee4690b1a7ccf21e265c3992287865eab228482))

## [0.6.112](https://github.com/inference-gateway/docs/compare/0.6.111...0.6.112) (2026-06-18)

### ♻️ Improvements

* replace Node.js runtime and npm with Bun ([#233](https://github.com/inference-gateway/docs/issues/233)) ([befcdb1](https://github.com/inference-gateway/docs/commit/befcdb150a47369fb0154df995ad91da1592b83a))

### 👷 CI

* centralize claude.yml via reusable workflow ([#232](https://github.com/inference-gateway/docs/issues/232)) ([30eed73](https://github.com/inference-gateway/docs/commit/30eed73b4231e745cd961e13b3fce6bc17f75942))
* centralize claude.yml via reusable workflow ([#240](https://github.com/inference-gateway/docs/issues/240)) ([f288995](https://github.com/inference-gateway/docs/commit/f2889955afd2eaf28deffef44adff5139df2b523))

### 📚 Documentation

* document new chat completion request parameters ([#241](https://github.com/inference-gateway/docs/issues/241)) ([f5c972e](https://github.com/inference-gateway/docs/commit/f5c972e9cc044b4b864d03701defc9149ff7970d))

### 🔧 Miscellaneous

* change language from 'node' to 'bun' in workflow ([9ebd5cf](https://github.com/inference-gateway/docs/commit/9ebd5cf979beb8fb94a59e36eebdcf21c5c204e9))
* **deps:** bump claude-code 2.1.170 -> 2.1.177, claude-code-action v1.0.142 -> v1.0.150 ([#235](https://github.com/inference-gateway/docs/issues/235)) ([53c5854](https://github.com/inference-gateway/docs/commit/53c5854cd3dc642dfbcf14a90c8d0a32536a9e14))
* **deps:** bump inference-gateway/.github/.github/workflows/infer.yml ([#238](https://github.com/inference-gateway/docs/issues/238)) ([9590e17](https://github.com/inference-gateway/docs/commit/9590e17ba6df2f6b2fc1c700862c112c16de8dcf))
* **deps:** bump js-yaml and markdownlint-cli ([#237](https://github.com/inference-gateway/docs/issues/237)) ([c825a2d](https://github.com/inference-gateway/docs/commit/c825a2da816a70dbf1bcb883db29b54e985933dc))
* **deps:** bump markdown-it and markdownlint-cli ([#236](https://github.com/inference-gateway/docs/issues/236)) ([0a7cbc2](https://github.com/inference-gateway/docs/commit/0a7cbc2355e42638bd01e9499925b18f905d1854))

## [0.6.111](https://github.com/inference-gateway/docs/compare/0.6.110...0.6.111) (2026-06-16)

### 📚 Documentation

* add MiniMax and Ollama Cloud to provider lists across docs ([#217](https://github.com/inference-gateway/docs/issues/217)) ([8e49e48](https://github.com/inference-gateway/docs/commit/8e49e482cec4feeebd803527c9d58df56a976b61))
* add MiniMax provider support ([#211](https://github.com/inference-gateway/docs/issues/211)) ([52fc6a9](https://github.com/inference-gateway/docs/commit/52fc6a95796bbfbaabce4193f80dfc3ac13cdc4f))
* deprecate Helm deployment in favor of the Kubernetes Operator ([#218](https://github.com/inference-gateway/docs/issues/218)) ([5e8e652](https://github.com/inference-gateway/docs/commit/5e8e652c653983ffb8d56fef20da7d7b9a3e7e60))
* document mirror-agent-logs input for infer-action ([#224](https://github.com/inference-gateway/docs/issues/224)) ([663c471](https://github.com/inference-gateway/docs/commit/663c471ac1fd070c965a5668b9ec01b4fc204f50))
* document operator OIDC auth (spec.auth.oidc, caCertRef) ([#216](https://github.com/inference-gateway/docs/issues/216)) ([c5a6a74](https://github.com/inference-gateway/docs/commit/c5a6a74bcc128b9d4301b7412ed965201aa01ca4))
* document opt-in OpenTelemetry inputs for infer-action ([#230](https://github.com/inference-gateway/docs/issues/230)) ([8009197](https://github.com/inference-gateway/docs/commit/800919784266c50a6924a0e076dff9dd8a7c94d7))
* document run-duration-ms output and Duration footer ([#227](https://github.com/inference-gateway/docs/issues/227)) ([cb80ee3](https://github.com/inference-gateway/docs/commit/cb80ee35cd7c2d6a262d445f8523e0e4b8fd8d0a))
* migrate kubernetes guidance to gateway api routing ([#220](https://github.com/inference-gateway/docs/issues/220)) ([49bacd6](https://github.com/inference-gateway/docs/commit/49bacd6771490a704a2ca25e1d153be6b4b3a63d))

### 🔧 Miscellaneous

* **deps-dev:** bump the npm group with 3 updates ([#222](https://github.com/inference-gateway/docs/issues/222)) ([d857772](https://github.com/inference-gateway/docs/commit/d8577729c57048e6f1aab21df5c0ebffcf79bce1))
* **deps:** bump claude-code 2.1.161 -> 2.1.170 ([#225](https://github.com/inference-gateway/docs/issues/225)) ([98dbd8c](https://github.com/inference-gateway/docs/commit/98dbd8c1accc2e7452f4ad1f0bc192096ed14724))
* **deps:** bump infer CLI v0.121.0 -> v0.121.1, infer-action v0.12.1 -> v0.13.1 ([#228](https://github.com/inference-gateway/docs/issues/228)) ([74405e2](https://github.com/inference-gateway/docs/commit/74405e2956b95fb250f3e08e073e5839ccb2a70d))
* **deps:** bump the github-actions group with 2 updates ([#221](https://github.com/inference-gateway/docs/issues/221)) ([386f570](https://github.com/inference-gateway/docs/commit/386f570ad60121d5233438ed6c5360672f3607d7))

## [0.6.110](https://github.com/inference-gateway/docs/compare/0.6.109...0.6.110) (2026-06-10)

### 👷 CI

* centralize claude.yml via reusable workflow ([#208](https://github.com/inference-gateway/docs/issues/208)) ([e9e5571](https://github.com/inference-gateway/docs/commit/e9e5571ad8f96124c30f7f0ccf6bfc2b5310ad58))
* **deps:** update inference workflow to version 0.7.9 ([7c898a8](https://github.com/inference-gateway/docs/commit/7c898a8ab3ffb8ea1e7a67eeea5764d56b0797aa))
* **infer:** centralize infer.yml + sync .infer config ([#199](https://github.com/inference-gateway/docs/issues/199)) ([3913f65](https://github.com/inference-gateway/docs/commit/3913f656d8d5b64a498a4cc543f5b76d86a23840))
* use GitHub App token and non-generic bot identity for release ([49ca5b5](https://github.com/inference-gateway/docs/commit/49ca5b598f0492c99fc9f01f4e529cae53d506d5))

### 📚 Documentation

* add dedicated Documentation Agent page ([#206](https://github.com/inference-gateway/docs/issues/206)) ([68b8f5e](https://github.com/inference-gateway/docs/commit/68b8f5eb16c14e39ae4bc49c41bdcea31e3115b5))
* document bash whitelist file-write redirect restriction ([#190](https://github.com/inference-gateway/docs/issues/190)) ([8b93d5b](https://github.com/inference-gateway/docs/commit/8b93d5ba2799c133c8ba6212b0081c039b898d2b)), closes [#188](https://github.com/inference-gateway/docs/issues/188)
* document chat completion schema gaps ([#210](https://github.com/inference-gateway/docs/issues/210)) ([883e593](https://github.com/inference-gateway/docs/commit/883e5937d654e305e8fda749c3fee7c8c3b112cf))
* rework bash allow-list, approval, skills, chat-TUI docs ([#195](https://github.com/inference-gateway/docs/issues/195)) ([48adf12](https://github.com/inference-gateway/docs/commit/48adf1218af22e028ead3e4a7d6c188646fd16ce))
* update README.md to reflect VitePress tech stack and current repo structure ([#205](https://github.com/inference-gateway/docs/issues/205)) ([a2506aa](https://github.com/inference-gateway/docs/commit/a2506aaafd3df3f37c9d42c704bf31744f6d7af0))

### 🔧 Miscellaneous

* **deps-dev:** bump @types/node from 25.9.1 to 25.9.2 in the npm group ([#193](https://github.com/inference-gateway/docs/issues/193)) ([b56a52b](https://github.com/inference-gateway/docs/commit/b56a52b8c92f4e9868c461963026678d0114cd79))
* **deps:** bump claude-code 2.1.158 -> 2.1.161 ([#196](https://github.com/inference-gateway/docs/issues/196)) ([8ec11c2](https://github.com/inference-gateway/docs/commit/8ec11c2feb9303a4ca068d1c2437eeb97ce31339))
* **deps:** bump infer CLI v0.119.0 -> v0.120.0, infer-action v0.11.4 -> v0.11.6 ([#189](https://github.com/inference-gateway/docs/issues/189)) ([57cf040](https://github.com/inference-gateway/docs/commit/57cf0409a921b11b1b91b94de65dd9e3f4d9110c))
* **deps:** bump infer CLI v0.120.0 -> v0.120.1, infer-action v0.11.6 -> v0.11.7 ([#191](https://github.com/inference-gateway/docs/issues/191)) ([f0dd62f](https://github.com/inference-gateway/docs/commit/f0dd62f0b61e5176eca177e0aaa1974e214e7abf))
* **deps:** bump infer CLI v0.120.1 -> v0.121.0 ([#197](https://github.com/inference-gateway/docs/issues/197)) ([92592de](https://github.com/inference-gateway/docs/commit/92592deb4b1d6fcefe172fb07349036312bda99a))
* **deps:** bump infer-action v0.11.7 -> v0.12.0 ([#198](https://github.com/inference-gateway/docs/issues/198)) ([6d6b63e](https://github.com/inference-gateway/docs/commit/6d6b63e692de5062a66a4c87240c2f62fdef0a26))
* **deps:** bump infer-action v0.12.0 -> v0.12.1 ([#207](https://github.com/inference-gateway/docs/issues/207)) ([9572f74](https://github.com/inference-gateway/docs/commit/9572f7433bbab1cc8eb3702df39a0337b10a291e))
* **deps:** bump the github-actions group with 2 updates ([#192](https://github.com/inference-gateway/docs/issues/192)) ([9f531a4](https://github.com/inference-gateway/docs/commit/9f531a4be479c4e308a0d7391fb1332b4ec101a3))

## [0.6.109](https://github.com/inference-gateway/docs/compare/0.6.108...0.6.109) (2026-06-06)

### 📚 Documentation

* update Moonshot vision models and add vision request example ([#187](https://github.com/inference-gateway/docs/issues/187)) ([77638b5](https://github.com/inference-gateway/docs/commit/77638b5278bdce9ef512f57caf587efe9b1adfcf)), closes [#54](https://github.com/inference-gateway/docs/issues/54) [#186](https://github.com/inference-gateway/docs/issues/186)

## [0.6.108](https://github.com/inference-gateway/docs/compare/0.6.107...0.6.108) (2026-06-06)

### 👷 CI

* isolate codex in its own flox pkg-group ([#181](https://github.com/inference-gateway/docs/issues/181)) ([19507eb](https://github.com/inference-gateway/docs/commit/19507eb23ab226b24b15fe219d6b16401ab388d0))
* switch release to manual trigger only ([e46bba5](https://github.com/inference-gateway/docs/commit/e46bba5b7994daf0913d96ac56b92e7612a3f158))

### 📚 Documentation

* add Ollama Cloud to supported providers ([#180](https://github.com/inference-gateway/docs/issues/180)) ([fbe4f4a](https://github.com/inference-gateway/docs/commit/fbe4f4a268f07016e3aff961c2b075912c4a0928))
* **cli:** document npm/npx installation for the CLI ([#185](https://github.com/inference-gateway/docs/issues/185)) ([08cd0ad](https://github.com/inference-gateway/docs/commit/08cd0aded959a419e7360e7470e3ed3bead04599)), closes [#182](https://github.com/inference-gateway/docs/issues/182)

### 🔧 Miscellaneous

* **deps:** bump infer CLI v0.118.0 -> v0.119.0, infer-action v0.11.3 -> v0.11.4 ([#183](https://github.com/inference-gateway/docs/issues/183)) ([2c34736](https://github.com/inference-gateway/docs/commit/2c3473694692c18066371dff59837da4eb697e83))

## [0.6.107](https://github.com/inference-gateway/docs/compare/0.6.106...0.6.107) (2026-06-05)

### 🔧 Miscellaneous

* **deps:** bump codex version 0.133.0 -> 0.135.0 ([668e404](https://github.com/inference-gateway/docs/commit/668e4046d4d300945bc57a2c8483dec2e34c08b5))

## [0.6.106](https://github.com/inference-gateway/docs/compare/0.6.105...0.6.106) (2026-06-05)

### 🐛 Bug Fixes

* correct google url in supported-providers to v1beta/openai ([#175](https://github.com/inference-gateway/docs/issues/175)) ([1835bea](https://github.com/inference-gateway/docs/commit/1835beadbf3af6f2f27327ed16adf45f03313680))

## [0.6.105](https://github.com/inference-gateway/docs/compare/0.6.104...0.6.105) (2026-06-05)

### 🐛 Bug Fixes

* correct cohere url in supported-providers to api.cohere.ai ([#174](https://github.com/inference-gateway/docs/issues/174)) ([25d4c94](https://github.com/inference-gateway/docs/commit/25d4c943413ebf6a88001d49e5e740854ac5234a))

## [0.6.104](https://github.com/inference-gateway/docs/compare/0.6.103...0.6.104) (2026-06-05)

### 👷 CI

* **infer:** remove redundant regex expression ([a410ca0](https://github.com/inference-gateway/docs/commit/a410ca0f02dc5c35fa400bff950f2b82918f08d7))

## [0.6.103](https://github.com/inference-gateway/docs/compare/0.6.102...0.6.103) (2026-06-05)

### 🐛 Bug Fixes

* **infer:** use simple regex pattern ([47aba6d](https://github.com/inference-gateway/docs/commit/47aba6d9b882ce80677ff073fd94103b98080a25))

## [0.6.102](https://github.com/inference-gateway/docs/compare/0.6.101...0.6.102) (2026-06-05)

### 📚 Documentation

* add AGENTS.md file ([d496a38](https://github.com/inference-gateway/docs/commit/d496a3842f5033c4e64a2215ad07d95806c3878a))

## [0.6.101](https://github.com/inference-gateway/docs/compare/0.6.100...0.6.101) (2026-06-05)

### 🔧 Miscellaneous

* **deps:** bumo codex version 0.133.0 -> 0.135.0 ([f44ee67](https://github.com/inference-gateway/docs/commit/f44ee6778a06efcddc578d6e7f4d16a4586d93bd))
* remove AGENTS.md ([9c72c1d](https://github.com/inference-gateway/docs/commit/9c72c1d63b5cf99bc1a40229401af1b1cc91c185))

## [0.6.100](https://github.com/inference-gateway/docs/compare/0.6.99...0.6.100) (2026-06-05)

### 👷 CI

* **infer:** centralize infer.yml + sync .infer config ([#173](https://github.com/inference-gateway/docs/issues/173)) ([118cf7c](https://github.com/inference-gateway/docs/commit/118cf7cb2728b3bdc0d63b4d354c20619705d74e))

## [0.6.99](https://github.com/inference-gateway/docs/compare/0.6.98...0.6.99) (2026-06-05)

### 👷 CI

* **infer:** centralize infer.yml + sync .infer config ([#169](https://github.com/inference-gateway/docs/issues/169)) ([ecae701](https://github.com/inference-gateway/docs/commit/ecae701faac73802be76f407fa2f5a93be78a784))

## [0.6.98](https://github.com/inference-gateway/docs/compare/0.6.97...0.6.98) (2026-06-05)

### 🔧 Miscellaneous

* **deps:** bump infer-action v0.11.2 -> v0.11.3 ([#168](https://github.com/inference-gateway/docs/issues/168)) ([c3fb0a5](https://github.com/inference-gateway/docs/commit/c3fb0a509488a1642169fcbb11dec4691408b05e))

## [0.6.97](https://github.com/inference-gateway/docs/compare/0.6.96...0.6.97) (2026-06-05)

### 🔧 Miscellaneous

* **deps:** bump infer CLI v0.117.1 -> v0.118.0 ([#167](https://github.com/inference-gateway/docs/issues/167)) ([149a0cd](https://github.com/inference-gateway/docs/commit/149a0cd4ff94a699d12816ab2384b97bbac701a6))

## [0.6.96](https://github.com/inference-gateway/docs/compare/0.6.95...0.6.96) (2026-06-05)

### 📚 Documentation

* add requires_pro pricing config and model picker tiers ([#166](https://github.com/inference-gateway/docs/issues/166)) ([6e90a1a](https://github.com/inference-gateway/docs/commit/6e90a1aa7c8597302b6758d29d1be52afa4018f8))

## [0.6.95](https://github.com/inference-gateway/docs/compare/0.6.94...0.6.95) (2026-06-05)

### 📚 Documentation

* update CLI config to generic get/set and tools cmd ([#164](https://github.com/inference-gateway/docs/issues/164)) ([b7295d2](https://github.com/inference-gateway/docs/commit/b7295d26d8254284acb46f87e20fa6266eac1cb6))

## [0.6.94](https://github.com/inference-gateway/docs/compare/0.6.93...0.6.94) (2026-06-05)

### 📚 Documentation

* **cli:** document fang shell completions and styled help/version ([#162](https://github.com/inference-gateway/docs/issues/162)) ([9bdaa79](https://github.com/inference-gateway/docs/commit/9bdaa7993d5e8445c501d84650bfe49e48aae259))

## [0.6.93](https://github.com/inference-gateway/docs/compare/0.6.92...0.6.93) (2026-06-04)

### 📚 Documentation

* document vercel deployment target for adl-cli ([#160](https://github.com/inference-gateway/docs/issues/160)) ([e172dbf](https://github.com/inference-gateway/docs/commit/e172dbf9667b8972b14ea0b89ac72e48caedcd49))

## [0.6.92](https://github.com/inference-gateway/docs/compare/0.6.91...0.6.92) (2026-06-04)

### 🔧 Miscellaneous

* **deps:** bump infer-action v0.11.1 -> v0.11.2 ([#158](https://github.com/inference-gateway/docs/issues/158)) ([1765b6a](https://github.com/inference-gateway/docs/commit/1765b6acc2122ea00f925cc48d462ba86b94b57c))

## [0.6.91](https://github.com/inference-gateway/docs/compare/0.6.90...0.6.91) (2026-06-03)

### 📚 Documentation

* expand adl agent provider list to 11 providers ([#157](https://github.com/inference-gateway/docs/issues/157)) ([5134ded](https://github.com/inference-gateway/docs/commit/5134dedb0fceaaae10cd115b0e77e7c640a6bfe6))

## [0.6.90](https://github.com/inference-gateway/docs/compare/0.6.89...0.6.90) (2026-06-03)

### 📚 Documentation

* **adl-cli:** add npm/npx install method as recommended option ([#155](https://github.com/inference-gateway/docs/issues/155)) ([379dad3](https://github.com/inference-gateway/docs/commit/379dad38fcffe17e87426ba26e89e5471908036f)), closes [#154](https://github.com/inference-gateway/docs/issues/154)

## [0.6.89](https://github.com/inference-gateway/docs/compare/0.6.88...0.6.89) (2026-06-03)

### 📚 Documentation

* anchor adl-cli schema reference to schema/v1 v0.14.0 ([#153](https://github.com/inference-gateway/docs/issues/153)) ([1ff0f8a](https://github.com/inference-gateway/docs/commit/1ff0f8add4fb1470b472d5e21bfac319c65454c7))

## [0.6.88](https://github.com/inference-gateway/docs/compare/0.6.87...0.6.88) (2026-06-03)

### 📚 Documentation

* make ADL discoverable with concept page and cross-links ([#152](https://github.com/inference-gateway/docs/issues/152)) ([bffe222](https://github.com/inference-gateway/docs/commit/bffe2228f301ab175dfde52af98cd6b71fce42fb))

## [0.6.87](https://github.com/inference-gateway/docs/compare/0.6.86...0.6.87) (2026-06-03)

### 👷 CI

* centralize claude.yml via reusable workflow ([#149](https://github.com/inference-gateway/docs/issues/149)) ([22ac8db](https://github.com/inference-gateway/docs/commit/22ac8dbc0fecd2ea9d2b18841dcde467d557de47))

## [0.6.86](https://github.com/inference-gateway/docs/compare/0.6.85...0.6.86) (2026-06-03)

### 🔧 Miscellaneous

* **deps:** bump claude-code 2.1.148 -> 2.1.158 ([#148](https://github.com/inference-gateway/docs/issues/148)) ([7100265](https://github.com/inference-gateway/docs/commit/7100265f7ae1f0e56a75e7ae0ef99cbb742b356d))

## [0.6.85](https://github.com/inference-gateway/docs/compare/0.6.84...0.6.85) (2026-06-03)

### 📚 Documentation

* modernize models across the project ([a464a9a](https://github.com/inference-gateway/docs/commit/a464a9ad8d047f50213db8f9c6dd69a57cbb423b))

## [0.6.84](https://github.com/inference-gateway/docs/compare/0.6.83...0.6.84) (2026-06-02)

### 👷 CI

* **infer:** centralize infer.yml + sync .infer config ([#147](https://github.com/inference-gateway/docs/issues/147)) ([61a151e](https://github.com/inference-gateway/docs/commit/61a151e343a7c13c62a90a14b806942dd82faff2))

## [0.6.83](https://github.com/inference-gateway/docs/compare/0.6.82...0.6.83) (2026-06-02)

### 📚 Documentation

* document infer-action direct-prompt and dry-run inputs ([#144](https://github.com/inference-gateway/docs/issues/144)) ([f622732](https://github.com/inference-gateway/docs/commit/f6227324d659e94365aee911de75dc4df38dc07a))

## [0.6.82](https://github.com/inference-gateway/docs/compare/0.6.81...0.6.82) (2026-06-02)

### 👷 CI

* **infer:** centralize infer.yml + bump infer CLI and sync .infer config ([#146](https://github.com/inference-gateway/docs/issues/146)) ([cd1fcbb](https://github.com/inference-gateway/docs/commit/cd1fcbb91c95782e6679012b4fc6980d970e8bdd))

## [0.6.81](https://github.com/inference-gateway/docs/compare/0.6.80...0.6.81) (2026-06-02)

### 👷 CI

* **infer:** update inference workflow to use version v0.5.1 ([f80ef1c](https://github.com/inference-gateway/docs/commit/f80ef1c6271b33481fe00d7299e4dd8d9394a296))

## [0.6.80](https://github.com/inference-gateway/docs/compare/0.6.79...0.6.80) (2026-06-02)

### 👷 CI

* **infer:** centralize infer.yml + bump infer CLI and sync .infer config ([#145](https://github.com/inference-gateway/docs/issues/145)) ([f167de5](https://github.com/inference-gateway/docs/commit/f167de54d7324d4b421caa16af7cd416ba790587))

## [0.6.79](https://github.com/inference-gateway/docs/compare/0.6.78...0.6.79) (2026-06-02)

### 📚 Documentation

* document tool-call count and success rate in infer-action ([#143](https://github.com/inference-gateway/docs/issues/143)) ([a045cc3](https://github.com/inference-gateway/docs/commit/a045cc37e44d38da3270041c5d42c4b88b0ca0a5))

## [0.6.78](https://github.com/inference-gateway/docs/compare/0.6.77...0.6.78) (2026-06-02)

### 👷 CI

* **infer:** centralize infer.yml + bump infer CLI and sync .infer config ([#140](https://github.com/inference-gateway/docs/issues/140)) ([74b7674](https://github.com/inference-gateway/docs/commit/74b7674a384340d49af50f9577c9a416d3825f4a))

## [0.6.77](https://github.com/inference-gateway/docs/compare/0.6.76...0.6.77) (2026-06-01)

### 📚 Documentation

* document github issue references in cli chat ([#139](https://github.com/inference-gateway/docs/issues/139)) ([84a0973](https://github.com/inference-gateway/docs/commit/84a0973436c20e3668fa0a239e670ca5803cdb1b))

## [0.6.76](https://github.com/inference-gateway/docs/compare/0.6.75...0.6.76) (2026-06-01)

### 📚 Documentation

* replace built-in GitHub tool with gh CLI guidance ([#137](https://github.com/inference-gateway/docs/issues/137)) ([318ddfd](https://github.com/inference-gateway/docs/commit/318ddfdd0580759dbe7f9abe79cc656de5336464))

## [0.6.75](https://github.com/inference-gateway/docs/compare/0.6.74...0.6.75) (2026-06-01)

### 📚 Documentation

* document agent skills activation and sandbox carve-out ([#136](https://github.com/inference-gateway/docs/issues/136)) ([3b9164d](https://github.com/inference-gateway/docs/commit/3b9164d933c056605a6a413947876aa5e273b13c))

## [0.6.74](https://github.com/inference-gateway/docs/compare/0.6.73...0.6.74) (2026-06-01)

### 📚 Documentation

* add speech-to-text (whisper) page and /voice docs ([#133](https://github.com/inference-gateway/docs/issues/133)) ([42e2f9d](https://github.com/inference-gateway/docs/commit/42e2f9d5fb8530f4e86547ab7072c5c3c44eb230))

## [0.6.73](https://github.com/inference-gateway/docs/compare/0.6.72...0.6.73) (2026-06-01)

### 👷 CI

* centralize infer.yml + bump infer CLI and sync .infer config ([#132](https://github.com/inference-gateway/docs/issues/132)) ([486365c](https://github.com/inference-gateway/docs/commit/486365c979bfb58c743a2cacae845e9a3e4db532))

## [0.6.72](https://github.com/inference-gateway/docs/compare/0.6.71...0.6.72) (2026-06-01)

### 👷 CI

* centralize infer.yml + sync .infer config ([#130](https://github.com/inference-gateway/docs/issues/130)) ([63c6b54](https://github.com/inference-gateway/docs/commit/63c6b5450b9d171e6a610cba4bfc5c8fca5dee39))

## [0.6.71](https://github.com/inference-gateway/docs/compare/0.6.70...0.6.71) (2026-05-31)

### 👷 CI

* centralize infer.yml via reusable workflow ([#129](https://github.com/inference-gateway/docs/issues/129)) ([99804df](https://github.com/inference-gateway/docs/commit/99804df2c8166eb4c0189ae817c2601057c4002b))

## [0.6.70](https://github.com/inference-gateway/docs/compare/0.6.69...0.6.70) (2026-05-31)

### 🔧 Miscellaneous

* **infer:** add infer to prettier ignore file ([9e19bbb](https://github.com/inference-gateway/docs/commit/9e19bbb485b5ee2b9e11cf9e828add8e3f596d2f))

## [0.6.69](https://github.com/inference-gateway/docs/compare/0.6.68...0.6.69) (2026-05-31)

### 👷 CI

* centralize claude.yml via reusable workflow ([#128](https://github.com/inference-gateway/docs/issues/128)) ([5b5a15b](https://github.com/inference-gateway/docs/commit/5b5a15b594e9991c8466dfa5d4f6668014a64537))

## [0.6.68](https://github.com/inference-gateway/docs/compare/0.6.67...0.6.68) (2026-05-31)

### 📚 Documentation

* document missing go sdk features in sdks.md ([#127](https://github.com/inference-gateway/docs/issues/127)) ([ad5acf0](https://github.com/inference-gateway/docs/commit/ad5acf039b58b87e3913d963a7ce8fa8d28cc65b))

## [0.6.67](https://github.com/inference-gateway/docs/compare/0.6.66...0.6.67) (2026-05-31)

### 📚 Documentation

* document missing python sdk features in sdks.md ([#126](https://github.com/inference-gateway/docs/issues/126)) ([2cb3f72](https://github.com/inference-gateway/docs/commit/2cb3f72fdecf6ad75d90051f8d7562a6fccb2088))

## [0.6.66](https://github.com/inference-gateway/docs/compare/0.6.65...0.6.66) (2026-05-31)

### 📚 Documentation

* document missing typescript sdk features in sdks.md ([#125](https://github.com/inference-gateway/docs/issues/125)) ([c1a7d20](https://github.com/inference-gateway/docs/commit/c1a7d20d266c133f4d0711d8377e2ffbd3af21d0))

## [0.6.65](https://github.com/inference-gateway/docs/compare/0.6.64...0.6.65) (2026-05-31)

### 📚 Documentation

* document missing rust sdk methods in sdks.md ([#124](https://github.com/inference-gateway/docs/issues/124)) ([a21a2dc](https://github.com/inference-gateway/docs/commit/a21a2dc2da2d951dd806f75a8cae1124c49100eb))

## [0.6.64](https://github.com/inference-gateway/docs/compare/0.6.63...0.6.64) (2026-05-31)

### 📚 Documentation

* add Go ADK reference page and sidebar entry ([#123](https://github.com/inference-gateway/docs/issues/123)) ([84318b2](https://github.com/inference-gateway/docs/commit/84318b21ba84eaf35dee32a9ffdea0f5a241ed10))

## [0.6.63](https://github.com/inference-gateway/docs/compare/0.6.62...0.6.63) (2026-05-31)

### 👷 CI

* centralize claude.yml via reusable workflow ([#122](https://github.com/inference-gateway/docs/issues/122)) ([a844898](https://github.com/inference-gateway/docs/commit/a844898f656da97c111748fd9b092622b331730d))

## [0.6.62](https://github.com/inference-gateway/docs/compare/0.6.61...0.6.62) (2026-05-31)

### 📚 Documentation

* expand rust-adk page to cover the full ADK surface ([#121](https://github.com/inference-gateway/docs/issues/121)) ([9882e36](https://github.com/inference-gateway/docs/commit/9882e361c05a85cc7ee1f5e1d54a225e647d797a))

## [0.6.61](https://github.com/inference-gateway/docs/compare/0.6.60...0.6.61) (2026-05-31)

### 📚 Documentation

* document typescript-adk artifacts, telemetry, metrics, tls ([#120](https://github.com/inference-gateway/docs/issues/120)) ([e41aaaa](https://github.com/inference-gateway/docs/commit/e41aaaad19acef6e6a467428a14de00d319bc15a))

## [0.6.60](https://github.com/inference-gateway/docs/compare/0.6.59...0.6.60) (2026-05-31)

### 📚 Documentation

* add browser-agent page with skills, tools, and config ([#119](https://github.com/inference-gateway/docs/issues/119)) ([3f90b78](https://github.com/inference-gateway/docs/commit/3f90b7861cbf54b59fa4b5c85c37ed14cd773d33))

## [0.6.59](https://github.com/inference-gateway/docs/compare/0.6.58...0.6.59) (2026-05-31)

### 📚 Documentation

* correct go proxy passthrough cell, add reasoning note ([#118](https://github.com/inference-gateway/docs/issues/118)) ([1d336e2](https://github.com/inference-gateway/docs/commit/1d336e252a2d490ccb1c52bdf57dbfa6915a35bb))

## [0.6.58](https://github.com/inference-gateway/docs/compare/0.6.57...0.6.58) (2026-05-31)

### 📚 Documentation

* add documentation-agent to registry catalog ([#117](https://github.com/inference-gateway/docs/issues/117)) ([c1fa9cf](https://github.com/inference-gateway/docs/commit/c1fa9cf2da9e4221320e4327d7963a514ac9f2e7))

## [0.6.57](https://github.com/inference-gateway/docs/compare/0.6.56...0.6.57) (2026-05-31)

### 📚 Documentation

* add google-calendar-agent to registry catalog ([#116](https://github.com/inference-gateway/docs/issues/116)) ([cfd4595](https://github.com/inference-gateway/docs/commit/cfd4595043b50551eabc6d4035f520724a537d1a))

## [0.6.56](https://github.com/inference-gateway/docs/compare/0.6.55...0.6.56) (2026-05-31)

### 📚 Documentation

* document mock-agent as an A2A testing aid ([#115](https://github.com/inference-gateway/docs/issues/115)) ([2135a50](https://github.com/inference-gateway/docs/commit/2135a50e8b8a73fc82911960652ab639ec50eba2))

## [0.6.55](https://github.com/inference-gateway/docs/compare/0.6.54...0.6.55) (2026-05-30)

### 📚 Documentation

* document the grafana-agent ([#114](https://github.com/inference-gateway/docs/issues/114)) ([a950a01](https://github.com/inference-gateway/docs/commit/a950a010c5b4544ecbc87b3b6e189109ed3e4c69))

## [0.6.54](https://github.com/inference-gateway/docs/compare/0.6.53...0.6.54) (2026-05-30)

### 📚 Documentation

* add n8n-agent page with skill, tools, and runtime ([#113](https://github.com/inference-gateway/docs/issues/113)) ([6d3a0cb](https://github.com/inference-gateway/docs/commit/6d3a0cb039246a59a1c99868c3908af39143be12))

## [0.6.53](https://github.com/inference-gateway/docs/compare/0.6.52...0.6.53) (2026-05-30)

### 📚 Documentation

* refresh google-calendar-agent section in a2a.md ([#112](https://github.com/inference-gateway/docs/issues/112)) ([cbfbe0b](https://github.com/inference-gateway/docs/commit/cbfbe0b067ff17cb0421a9216c2b98bfd33e61cc))

## [0.6.52](https://github.com/inference-gateway/docs/compare/0.6.51...0.6.52) (2026-05-30)

### 👷 CI

* centralize claude.yml via reusable workflow ([#96](https://github.com/inference-gateway/docs/issues/96)) ([2e8a8e0](https://github.com/inference-gateway/docs/commit/2e8a8e01b54685cc1c289620f3ae89c89be9343d))

## [0.6.51](https://github.com/inference-gateway/docs/compare/0.6.50...0.6.51) (2026-05-30)

### 👷 CI

* **deps-dev:** bump vue from 3.5.34 to 3.5.35 in the npm group ([#95](https://github.com/inference-gateway/docs/issues/95)) ([df19b27](https://github.com/inference-gateway/docs/commit/df19b278b9e383eaf0ae6aa27e27a5bd97360321))
* **deps:** bump the github-actions group with 3 updates ([#94](https://github.com/inference-gateway/docs/issues/94)) ([f0feb22](https://github.com/inference-gateway/docs/commit/f0feb220f8873e9dda11780a4e372a763d31bdb7))

## [0.6.50](https://github.com/inference-gateway/docs/compare/0.6.49...0.6.50) (2026-05-30)

### 📚 Documentation

* add Rust ADK artifacts subsystem page ([#93](https://github.com/inference-gateway/docs/issues/93)) ([fc99fa2](https://github.com/inference-gateway/docs/commit/fc99fa2732c05fcaa8c43c7ec5bda08e29d64795))

## [0.6.49](https://github.com/inference-gateway/docs/compare/0.6.48...0.6.49) (2026-05-30)

### 👷 CI

* centralize claude.yml via reusable workflow ([#91](https://github.com/inference-gateway/docs/issues/91)) ([0a82c6e](https://github.com/inference-gateway/docs/commit/0a82c6e5e1a07daeef17cd2202a72eaf55c935c8))

## [0.6.48](https://github.com/inference-gateway/docs/compare/0.6.47...0.6.48) (2026-05-30)

### 👷 CI

* **claude:** standardize workflow + task-based branch prefix ([de00962](https://github.com/inference-gateway/docs/commit/de00962ff65750db89032f7d57673a3f90a38479))

## [0.6.47](https://github.com/inference-gateway/docs/compare/0.6.46...0.6.47) (2026-05-29)

### 📚 Documentation

* **github-action:** add moonshot-api-key input ([#89](https://github.com/inference-gateway/docs/issues/89)) ([5534851](https://github.com/inference-gateway/docs/commit/5534851244ecc07eb98b44e1581478c7be1b508b)), closes [inference-gateway/infer-action#27](https://github.com/inference-gateway/infer-action/issues/27)

## [0.6.46](https://github.com/inference-gateway/docs/compare/0.6.45...0.6.46) (2026-05-29)

### 📚 Documentation

* **cli:** document infer conversations show subcommand ([#88](https://github.com/inference-gateway/docs/issues/88)) ([9f5f9ce](https://github.com/inference-gateway/docs/commit/9f5f9ce0c98f1c539c8062b0519531a8535939c0)), closes [inference-gateway/cli#547](https://github.com/inference-gateway/cli/issues/547)

## [0.6.45](https://github.com/inference-gateway/docs/compare/0.6.44...0.6.45) (2026-05-29)

### 📚 Documentation

* **cli:** document the agent stream session_stats summary line ([#86](https://github.com/inference-gateway/docs/issues/86)) ([f8b5aec](https://github.com/inference-gateway/docs/commit/f8b5aec288d5ea414ee48cb4d6ec401ca9f28202)), closes [inference-gateway/cli#553](https://github.com/inference-gateway/cli/issues/553)

## [0.6.44](https://github.com/inference-gateway/docs/compare/0.6.43...0.6.44) (2026-05-28)

### 📚 Documentation

* **typescript-adk:** document HTTP push notification delivery ([#84](https://github.com/inference-gateway/docs/issues/84)) ([e9498c0](https://github.com/inference-gateway/docs/commit/e9498c0f60d3885bdabe89786a207f328e2a8d42)), closes [inference-gateway/typescript-adk#38](https://github.com/inference-gateway/typescript-adk/issues/38)

## [0.6.43](https://github.com/inference-gateway/docs/compare/0.6.42...0.6.43) (2026-05-28)

### 📚 Documentation

* **typescript-adk:** document agent/getAuthenticatedExtendedCard ([#82](https://github.com/inference-gateway/docs/issues/82)) ([7e4123c](https://github.com/inference-gateway/docs/commit/7e4123c508eb6767101ffb96ca9ab753c706233b)), closes [typescript-adk#36](https://github.com/inference-gateway/typescript-adk/issues/36) [#80](https://github.com/inference-gateway/docs/issues/80)

## [0.6.42](https://github.com/inference-gateway/docs/compare/0.6.41...0.6.42) (2026-05-28)

### 📚 Documentation

* document OIDC/OAuth2 authentication middleware in the TypeScript ADK ([#81](https://github.com/inference-gateway/docs/issues/81)) ([9472edd](https://github.com/inference-gateway/docs/commit/9472eddbef5a413646f008b951de0f85de2167d5)), closes [#79](https://github.com/inference-gateway/docs/issues/79)

## [0.6.41](https://github.com/inference-gateway/docs/compare/0.6.40...0.6.41) (2026-05-28)

### 👷 CI

* **claude:** download all maintainer skill assets ([2ab42d3](https://github.com/inference-gateway/docs/commit/2ab42d3d133ab15f794735bc83af9bc2b99bc4d4))

## [0.6.40](https://github.com/inference-gateway/docs/compare/0.6.39...0.6.40) (2026-05-27)

### 🔧 Miscellaneous

* **urls:** add missing slash at the end and missing items in sitemap.xml ([7fa1d21](https://github.com/inference-gateway/docs/commit/7fa1d2138fe1db29c83dd34acc3806d5ae42cd02))

## [0.6.39](https://github.com/inference-gateway/docs/compare/0.6.38...0.6.39) (2026-05-27)

### 🐛 Bug Fixes

* use apache 2.0 license to match the actual license ([f51e627](https://github.com/inference-gateway/docs/commit/f51e62731b2c123954fdc352ab77742118c5d430))

## [0.6.38](https://github.com/inference-gateway/docs/compare/0.6.37...0.6.38) (2026-05-27)

### 🔧 Miscellaneous

* **lighthouse:** improve score by increasing font visiblity ([958b06e](https://github.com/inference-gateway/docs/commit/958b06e9500656384eb2721e21c014bb7ac4328e))

## [0.6.37](https://github.com/inference-gateway/docs/compare/0.6.36...0.6.37) (2026-05-27)

### 📚 Documentation

* **typescript-adk:** document lifecycle callbacks ([#78](https://github.com/inference-gateway/docs/issues/78)) ([4b9cb31](https://github.com/inference-gateway/docs/commit/4b9cb317001e29988b5d4c9d8876a00b81434085)), closes [#77](https://github.com/inference-gateway/docs/issues/77)

## [0.6.36](https://github.com/inference-gateway/docs/compare/0.6.35...0.6.36) (2026-05-27)

### 📚 Documentation

* surface TypeScript ADK ai-powered-streaming example ([#76](https://github.com/inference-gateway/docs/issues/76)) ([f81b5c5](https://github.com/inference-gateway/docs/commit/f81b5c5aa5fce48537a12b717333ca2c1d52c4ba)), closes [inference-gateway/typescript-adk#85](https://github.com/inference-gateway/typescript-adk/issues/85) [inference-gateway/typescript-adk#30](https://github.com/inference-gateway/typescript-adk/issues/30)

## [0.6.35](https://github.com/inference-gateway/docs/compare/0.6.34...0.6.35) (2026-05-27)

### 📚 Documentation

* **typescript-adk:** document AgentBuilder fluent agent wiring ([#74](https://github.com/inference-gateway/docs/issues/74)) ([fbdd9c6](https://github.com/inference-gateway/docs/commit/fbdd9c6c4fdc18e3824591da85ef68e9f36e07ca)), closes [#73](https://github.com/inference-gateway/docs/issues/73)

## [0.6.34](https://github.com/inference-gateway/docs/compare/0.6.33...0.6.34) (2026-05-27)

### 🐛 Bug Fixes

* **ci:** only trigger infer when actually needed ([5925036](https://github.com/inference-gateway/docs/commit/59250366ae8269b526d5f691272a143a3d2b8ae3))

## [0.6.33](https://github.com/inference-gateway/docs/compare/0.6.32...0.6.33) (2026-05-27)

### 📚 Documentation

* **typescript-adk:** document tasks/cancel and TaskCancellationRegistry ([#72](https://github.com/inference-gateway/docs/issues/72)) ([8c8a4cd](https://github.com/inference-gateway/docs/commit/8c8a4cd141d629417e0e4049a6c4bda817f11845)), closes [#71](https://github.com/inference-gateway/docs/issues/71)
* **typescript-adk:** document tasks/get and tasks/list handlers ([#70](https://github.com/inference-gateway/docs/issues/70)) ([376e137](https://github.com/inference-gateway/docs/commit/376e137bb6745bb5e7f4e8e70c7bf9f352fddcb0)), closes [#69](https://github.com/inference-gateway/docs/issues/69)

## [0.6.32](https://github.com/inference-gateway/docs/compare/0.6.31...0.6.32) (2026-05-27)

### 📚 Documentation

* document DefaultBackgroundTaskHandler in typescript-adk ([#68](https://github.com/inference-gateway/docs/issues/68)) ([ab33df2](https://github.com/inference-gateway/docs/commit/ab33df21806a40e0ed60f0cfa84ebbc5d9fbea09)), closes [#67](https://github.com/inference-gateway/docs/issues/67)

## [0.6.31](https://github.com/inference-gateway/docs/compare/0.6.30...0.6.31) (2026-05-27)

### 📚 Documentation

* **typescript-adk:** document message/stream SSE event sequence ([#66](https://github.com/inference-gateway/docs/issues/66)) ([c7e6c76](https://github.com/inference-gateway/docs/commit/c7e6c76a2b5a3f5bc670c8c77c540c166979ce45)), closes [#65](https://github.com/inference-gateway/docs/issues/65)

## [0.6.30](https://github.com/inference-gateway/docs/compare/0.6.29...0.6.30) (2026-05-26)

### 📚 Documentation

* add TypeScript ADK page for message/send JSON-RPC handler ([#64](https://github.com/inference-gateway/docs/issues/64)) ([ab41f52](https://github.com/inference-gateway/docs/commit/ab41f52ac87b6ee8c6e55bb615070fdd279fcc0a)), closes [inference-gateway/docs#62](https://github.com/inference-gateway/docs/issues/62)

## [0.6.29](https://github.com/inference-gateway/docs/compare/0.6.28...0.6.29) (2026-05-26)

### 👷 CI

* **infer:** fix formatting ([31bd934](https://github.com/inference-gateway/docs/commit/31bd934f15fe3d15776b01e509bd550fdabab4fb))

### 🔧 Miscellaneous

* update infer.yml ([e3b3f7d](https://github.com/inference-gateway/docs/commit/e3b3f7d6dfaa0567316668b97ada7e69df353c12))

## [0.6.28](https://github.com/inference-gateway/docs/compare/0.6.27...0.6.28) (2026-05-26)

### ♻️ Improvements

* **ci:** remove extra system prompt and add effort max to claude ([9ded58b](https://github.com/inference-gateway/docs/commit/9ded58bf1a905297e99514cbba7fc54c391f95c6))

## [0.6.27](https://github.com/inference-gateway/docs/compare/0.6.26...0.6.27) (2026-05-26)

### 📚 Documentation

* **skills:** Document third-party skill contribution via skills.yaml ([#63](https://github.com/inference-gateway/docs/issues/63)) ([6a7812e](https://github.com/inference-gateway/docs/commit/6a7812e39ca41f557a775af1151afb9d036ce0b5)), closes [#60](https://github.com/inference-gateway/docs/issues/60)

## [0.6.26](https://github.com/inference-gateway/docs/compare/0.6.25...0.6.26) (2026-05-26)

### 🔧 Miscellaneous

* **docs:** Use lists styles ([98f4de5](https://github.com/inference-gateway/docs/commit/98f4de5987d89f623dda3f0106b60adf596f90f1))

## [0.6.25](https://github.com/inference-gateway/docs/compare/0.6.24...0.6.25) (2026-05-26)

### 🔧 Miscellaneous

* **tui:** Update gif with the current state of the CLI ([1a649c8](https://github.com/inference-gateway/docs/commit/1a649c862d6b326c771e741c7b3aad29cee23d22))

## [0.6.24](https://github.com/inference-gateway/docs/compare/0.6.23...0.6.24) (2026-05-26)

### ♻️ Improvements

* **docs:** Migrate from Next.js + MDX to VitePress ([#61](https://github.com/inference-gateway/docs/issues/61)) ([d6fa247](https://github.com/inference-gateway/docs/commit/d6fa247f8100877de7e659df381bae7f45e19f18))

### 🔧 Miscellaneous

* **flox:** Bump schema version ([1f2d793](https://github.com/inference-gateway/docs/commit/1f2d793592200b661983f010cb1d9db99c2ca1d9))

## [0.6.23](https://github.com/inference-gateway/docs/compare/0.6.22...0.6.23) (2026-05-25)

### ♻️ Improvements

* **docs:** Rename Production-ready to Enterprise-ready ([19e9edb](https://github.com/inference-gateway/docs/commit/19e9edbae705c0fdd5c146392df49dd15c851e59))

### 🔧 Miscellaneous

* **search:** Regenerate search index ([71ac1b3](https://github.com/inference-gateway/docs/commit/71ac1b3418179709eee3e0edc9fef58499c17706))
* **sitemap:** Regenerate sitemap ([ef91c89](https://github.com/inference-gateway/docs/commit/ef91c89368f9ba346167d17764aa7bf1be03dc03))

## [0.6.22](https://github.com/inference-gateway/docs/compare/0.6.21...0.6.22) (2026-05-25)

### 👷 CI

* **deps-dev:** Bump the npm group with 4 updates ([#47](https://github.com/inference-gateway/docs/issues/47)) ([010b2f6](https://github.com/inference-gateway/docs/commit/010b2f6aa9c2c6e03ff76bafeda2c99beac4dc4a))
* **deps:** Bump anthropics/claude-code-action in the github-actions group ([#46](https://github.com/inference-gateway/docs/issues/46)) ([ba212bd](https://github.com/inference-gateway/docs/commit/ba212bdcce1993ad133f40a5fd52fbabe7772ba7))

### 📚 Documentation

* **a2a:** Add A2A Debugger and Registry pages ([#58](https://github.com/inference-gateway/docs/issues/58)) ([ef3f63e](https://github.com/inference-gateway/docs/commit/ef3f63ed3b93c23ac2adf92c4382f41a04de66df)), closes [#51](https://github.com/inference-gateway/docs/issues/51)
* **auth:** Fix OIDC env var names to match upstream gateway ([#54](https://github.com/inference-gateway/docs/issues/54)) ([08bcbb5](https://github.com/inference-gateway/docs/commit/08bcbb542b8168e187dd8606f4cc03502196dd18)), closes [#48](https://github.com/inference-gateway/docs/issues/48)
* **configuration:** Sync configuration.mdx with upstream Configurations.md ([#55](https://github.com/inference-gateway/docs/issues/55)) ([3a1afe3](https://github.com/inference-gateway/docs/commit/3a1afe36750e7ba290dd2222752ab44fd08eb909)), closes [#49](https://github.com/inference-gateway/docs/issues/49)
* **github-action:** Add infer-action GitHub Action documentation page ([#57](https://github.com/inference-gateway/docs/issues/57)) ([86304cf](https://github.com/inference-gateway/docs/commit/86304cf5e0e4344ba7742bdddfb106c69bd94a8b)), closes [#52](https://github.com/inference-gateway/docs/issues/52)
* **guides:** Expand observability and add troubleshooting page ([#59](https://github.com/inference-gateway/docs/issues/59)) ([8490c8b](https://github.com/inference-gateway/docs/commit/8490c8b075b0f159efb9b6305939dd35068fc406)), closes [#53](https://github.com/inference-gateway/docs/issues/53)
* **sdks:** Expand page with per-language usage examples ([#56](https://github.com/inference-gateway/docs/issues/56)) ([fffea83](https://github.com/inference-gateway/docs/commit/fffea833d677ab30305c78d3c47ce3f5c67fc196))

### 🔧 Miscellaneous

* Delete AGENTS.md ([689a3d8](https://github.com/inference-gateway/docs/commit/689a3d808dbbb6cbe53b56242da0adfe304153ce))
* **deps:** Bump claude-code version ^2.1.145 -> ^2.1.148 ([7bd6a6d](https://github.com/inference-gateway/docs/commit/7bd6a6d87c732328bb95931fd73d94978e1a343f))
* **deps:** Bump dev dependecies ([898d1fe](https://github.com/inference-gateway/docs/commit/898d1fed6c33b2f88e000f8f85ef15536269c327))
* **deps:** Bump dev dependecies ([130da4c](https://github.com/inference-gateway/docs/commit/130da4c6faeeab75fec0f893f23624e8ff122b85))
* **docs:** Generate AGENTS.md file ([33c12a8](https://github.com/inference-gateway/docs/commit/33c12a8f6bb6bcf9575991b0e6345f04c279cfb4))
* Generate CLAUDE.md file ([d1e3cb6](https://github.com/inference-gateway/docs/commit/d1e3cb6790d9e2fec4d31dad2984d7466934d291))
* **license:** Update license to Apache 2.0 ([46f1beb](https://github.com/inference-gateway/docs/commit/46f1beb91860e20cd8ad7433752b9e7f34c3f890))
* Remove CLAUDE.md file ([39a8324](https://github.com/inference-gateway/docs/commit/39a8324abf1b5f38c1d4735c5a949fbbb96f15e4))
* Remove warning ([536d62a](https://github.com/inference-gateway/docs/commit/536d62aef738c919b2658c248becee989c3ad876))

## [0.6.21](https://github.com/inference-gateway/docs/compare/0.6.20...0.6.21) (2026-05-23)

### 📚 Documentation

* **adl-cli:** Realign page with current adl and adl-cli upstream ([a06e276](https://github.com/inference-gateway/docs/commit/a06e276ebe4d2ace43214ecc398d32061fbc763a))

## [0.6.20](https://github.com/inference-gateway/docs/compare/0.6.19...0.6.20) (2026-05-23)

### 👷 CI

* Always use the version of nodejs from the package.json ([55a506a](https://github.com/inference-gateway/docs/commit/55a506ae794daa5a892ae887d859c1a24a5cb4d2))

### 🔧 Miscellaneous

* **deps:** Bump claude-code 2.1.141 -> 2.1.145 and nodejs 24.14.1 -> 24.15.0 ([2676b03](https://github.com/inference-gateway/docs/commit/2676b0367f0414c819e6877c0e04c5804c791596))
* Update CI status badge in README ([0422058](https://github.com/inference-gateway/docs/commit/042205862f9120e3ca9678356e3ce26648392680))
* Update package.json to use the latest nodejs ([41914ff](https://github.com/inference-gateway/docs/commit/41914ff7b36193ef3ae23577d69d181730feff16))

## [0.6.19](https://github.com/inference-gateway/docs/compare/0.6.18...0.6.19) (2026-05-22)

### ♻️ Improvements

* Remove devcontainer configuration files ([8298212](https://github.com/inference-gateway/docs/commit/829821203a9e11904b08bbf7071f2bf18772930a))

### 🐛 Bug Fixes

* **eslint:** Pin react version to skip plugin auto-detection on ESLint 10 ([c5f5674](https://github.com/inference-gateway/docs/commit/c5f5674e1e0ae55569cc439129b3fb61fd80b5c6))

### 👷 CI

* Add basic CI workflow for lint, format, and build ([a1a38b1](https://github.com/inference-gateway/docs/commit/a1a38b15b902ea3f3132392b7ca48f483c3d0388))
* **claude:** Add maintainer skill ([fe5bc60](https://github.com/inference-gateway/docs/commit/fe5bc60834b731022d9d6a637e3d03d860f830d1))
* **claude:** Add missing deps ([d79f749](https://github.com/inference-gateway/docs/commit/d79f7493eb5a6e7be7f4eee68d74001e38d6e38b))
* **claude:** Simplify conditions for triggering Claude Code actions ([3354d05](https://github.com/inference-gateway/docs/commit/3354d0534d2064f8be81def263700f2f72d9a23a))
* **deps:** Update Claude Code Action to version 1.0.131 ([3570360](https://github.com/inference-gateway/docs/commit/3570360d6b4af664fba508b937a7008abd8f222f))
* **deps:** Update claude-code-action to version 1.0.130 ([6772c5c](https://github.com/inference-gateway/docs/commit/6772c5c27795f1e07d3ab5290ed3e4b4a22e986f))

### 📚 Documentation

* **adl-cli:** Document reserved built-in tool IDs ([#45](https://github.com/inference-gateway/docs/issues/45)) ([4f1e33a](https://github.com/inference-gateway/docs/commit/4f1e33a6a80bf1ab5df0905235b5c9d90927ec3d)), closes [#44](https://github.com/inference-gateway/docs/issues/44)

### 🔧 Miscellaneous

* **deps:** Update claude-code version to 2.1.141 and infer.flake to v0.109.11 ([da3964a](https://github.com/inference-gateway/docs/commit/da3964a945f7104ddbe16a21489e4cf38e6e47c6))
* Run npm audit fix ([11dbbf3](https://github.com/inference-gateway/docs/commit/11dbbf3bd1cadff866f2d792010d521ba2c9b50d))

## [0.6.18](https://github.com/inference-gateway/docs/compare/0.6.17...0.6.18) (2026-05-20)

### 👷 CI

* **dependabot:** Add dependabot to help with dependecies upgrades ([79e255a](https://github.com/inference-gateway/docs/commit/79e255abd3a11bb474f702c812df18eb29e53939))
* **deps:** Bump anthropics/claude-code-action ([#41](https://github.com/inference-gateway/docs/issues/41)) ([8895b7b](https://github.com/inference-gateway/docs/commit/8895b7bf2d436ff80a2fcd1bcf01b44af8088361))
* **deps:** Bump anthropics/claude-code-action in the github-actions group ([#42](https://github.com/inference-gateway/docs/issues/42)) ([670a7a5](https://github.com/inference-gateway/docs/commit/670a7a5bdb504531071243f25d479eb185e0ab8e))
* **deps:** Bump the npm group with 5 updates ([#43](https://github.com/inference-gateway/docs/issues/43)) ([9e9388f](https://github.com/inference-gateway/docs/commit/9e9388fcd489ad368435f3b058615011e562f4f8))

### 🔧 Miscellaneous

* **deps:** Update claude-code version to 2.1.141 and infer flake reference ([171101d](https://github.com/inference-gateway/docs/commit/171101d3eab4f55ea9d91923d1780e223b223b9f))
* **dev-deps:** Add infer to flox manifest ([12b4d4c](https://github.com/inference-gateway/docs/commit/12b4d4cf44dc8e0dc927ab5f71bb230582c88346))
* Remove conventional-changelog-cli from semantic release installation ([6e51a80](https://github.com/inference-gateway/docs/commit/6e51a80313efebfa349193c78ff00d099db9ab99))

## [0.6.17](https://github.com/inference-gateway/docs/compare/0.6.16...0.6.17) (2026-05-13)

### 🐛 Bug Fixes

* Latest nextjs dropped support for config in typescript ([c909305](https://github.com/inference-gateway/docs/commit/c909305bc9ef6e1090df29358c4abb08b6b8bd62))

### 🔧 Miscellaneous

* Add codeowners ([72d886e](https://github.com/inference-gateway/docs/commit/72d886e162538b86946f18e7c9b95c9636a50645))
* Add dependabot for general maintenance ([cb1ee87](https://github.com/inference-gateway/docs/commit/cb1ee877f56de4db4cc69aa59f8243d4f933803c))
* **deps-dev:** Bump @tailwindcss/postcss from 4.2.4 to 4.3.0 ([#38](https://github.com/inference-gateway/docs/issues/38)) ([4d3b933](https://github.com/inference-gateway/docs/commit/4d3b933371d8af2fde05a57a0f2ad0a5f3390b25))
* **deps-dev:** Bump @types/node from 24.12.2 to 25.7.0 ([#26](https://github.com/inference-gateway/docs/issues/26)) ([43fd7bd](https://github.com/inference-gateway/docs/commit/43fd7bd028c22f7ffa23f22cc115f646bf57f79c))
* **deps-dev:** Bump baseline-browser-mapping from 2.10.27 to 2.10.29 ([#30](https://github.com/inference-gateway/docs/issues/30)) ([7a00f4f](https://github.com/inference-gateway/docs/commit/7a00f4f18d93c5028ae4e655ba99ce447b7b1f63))
* **deps-dev:** Bump eslint from 9.39.4 to 10.3.0 ([#28](https://github.com/inference-gateway/docs/issues/28)) ([218a6f3](https://github.com/inference-gateway/docs/commit/218a6f36ea538c5f69d673e5569c0fe22d912f54))
* **deps-dev:** Bump eslint-config-next from 16.2.4 to 16.2.6 ([#31](https://github.com/inference-gateway/docs/issues/31)) ([e255cdf](https://github.com/inference-gateway/docs/commit/e255cdf3b89bd3fa1166b88bf434591389386449))
* **deps-dev:** Bump tailwindcss from 4.2.4 to 4.3.0 ([#39](https://github.com/inference-gateway/docs/issues/39)) ([b144d5b](https://github.com/inference-gateway/docs/commit/b144d5b7370c164e04d686ba9fa0888ea29f12c4))
* **deps:** Bump @next/mdx from 16.2.4 to 16.2.6 ([#33](https://github.com/inference-gateway/docs/issues/33)) ([9530f3e](https://github.com/inference-gateway/docs/commit/9530f3e3a16efacb30bb8eb1a5800332ddaf2316))
* **deps:** Bump @next/mdx from 16.2.4 to 16.2.6 ([#40](https://github.com/inference-gateway/docs/issues/40)) ([d270f46](https://github.com/inference-gateway/docs/commit/d270f4693c7e7c656d055080ed110f7781d55470))
* **deps:** Bump actions/create-github-app-token from 3.1.1 to 3.2.0 ([#27](https://github.com/inference-gateway/docs/issues/27)) ([e61160f](https://github.com/inference-gateway/docs/commit/e61160f662c66bd56d7b989ef98f595be8a99560))
* **deps:** Bump anthropics/claude-code-action from 1.0.114 to 1.0.121 ([#29](https://github.com/inference-gateway/docs/issues/29)) ([862d1f1](https://github.com/inference-gateway/docs/commit/862d1f1111615fa0d49d7ea6ef41977178b52b88))
* **deps:** Bump mermaid from 11.14.0 to 11.15.0 ([#35](https://github.com/inference-gateway/docs/issues/35)) ([f906c8a](https://github.com/inference-gateway/docs/commit/f906c8a0cbd39d7fa4c204341866fa5151ad365e))
* **deps:** Bump next from 16.2.4 to 16.2.6 ([#36](https://github.com/inference-gateway/docs/issues/36)) ([7794b4c](https://github.com/inference-gateway/docs/commit/7794b4cddc94899f29c9db4a9c5d3cc84494a8dd))
* **deps:** Bump react from 19.2.5 to 19.2.6 ([#37](https://github.com/inference-gateway/docs/issues/37)) ([6a1b2b9](https://github.com/inference-gateway/docs/commit/6a1b2b9a21765a35d77ed6d8ceb9d5b140384ce7))
* **deps:** Bump react-dom from 19.2.5 to 19.2.6 ([#34](https://github.com/inference-gateway/docs/issues/34)) ([b93d273](https://github.com/inference-gateway/docs/commit/b93d27378a39d824e2e7a81eac3ed4f7175f9d7c))
* **deps:** Bump tailwind-merge from 3.5.0 to 3.6.0 ([#32](https://github.com/inference-gateway/docs/issues/32)) ([5e79249](https://github.com/inference-gateway/docs/commit/5e7924963f54c2f345d8715965e1c80a89d75cea))
* Run npm install ([a4803cd](https://github.com/inference-gateway/docs/commit/a4803cd2249ea9c2c9265880934235d4960a2126))

## [0.6.16](https://github.com/inference-gateway/docs/compare/0.6.15...0.6.16) (2026-05-11)

### ♻️ Improvements

* **seo:** Centralize page metadata via shared helper ([#25](https://github.com/inference-gateway/docs/issues/25)) ([45e99f7](https://github.com/inference-gateway/docs/commit/45e99f704ba49d5acebffbfb180608c83c07d71a))

### 👷 CI

* Enable display report for Claude Code action ([94fad33](https://github.com/inference-gateway/docs/commit/94fad332c94179da6978eeb87d2b96046e545151))

## [0.6.15](https://github.com/inference-gateway/docs/compare/0.6.14...0.6.15) (2026-05-07)

### ♻️ Improvements

* Delete .github/copilot-instructions.md ([460f1f8](https://github.com/inference-gateway/docs/commit/460f1f8b0a5c9268dbeb0492836c8d12d2471511))
* Delete .github/ISSUE_TEMPLATE directory ([ba504c5](https://github.com/inference-gateway/docs/commit/ba504c5538820139f870df63044e98287f0e94ff))

### 🐛 Bug Fixes

* **seo:** Correct robots.txt sitemap URL and dedupe homepage entry ([3ce82c0](https://github.com/inference-gateway/docs/commit/3ce82c009a443647dc2f9a4a2f92c340c1a4b4c0))

### 🔧 Miscellaneous

* Remove refactor request issue template ([8bec111](https://github.com/inference-gateway/docs/commit/8bec111e28b27f5f476e67515871fd70d38b6eae))

## [0.6.14](https://github.com/inference-gateway/docs/compare/0.6.13...0.6.14) (2026-05-07)

### 👷 CI

* Pin claude-code-action to v1.0.114 and update system prompt for clarity ([8c24c3e](https://github.com/inference-gateway/docs/commit/8c24c3eaac0c33cfba5721b28b42a4fb72af0694))

## [0.6.13](https://github.com/inference-gateway/docs/compare/0.6.12...0.6.13) (2026-05-06)

### 📚 Documentation

* **api-reference:** Document all 30 missing OpenAPI schema names ([#24](https://github.com/inference-gateway/docs/issues/24)) ([6b751f1](https://github.com/inference-gateway/docs/commit/6b751f11ce6f4e5d8452340b01eae89a90d5e664)), closes [#23](https://github.com/inference-gateway/docs/issues/23)

## [0.6.12](https://github.com/inference-gateway/docs/compare/0.6.11...0.6.12) (2026-05-04)

### 👷 CI

* Bump actions to latest ([be3f6f4](https://github.com/inference-gateway/docs/commit/be3f6f4d263e64cd382a80394a10dedefdf2db20))

## [0.6.11](https://github.com/inference-gateway/docs/compare/0.6.10...0.6.11) (2026-05-04)

### 📚 Documentation

* Document Agent Skills feature in CLI page ([04349a3](https://github.com/inference-gateway/docs/commit/04349a3f44cc3414d99e9f3ffae89378eaf09030))

### 🔧 Miscellaneous

* **deps:** Upgrade dev dependecies ([0734e3d](https://github.com/inference-gateway/docs/commit/0734e3de8c963ca77808e3d9842f64aa8a94dc8f))

## [0.6.10](https://github.com/inference-gateway/docs/compare/0.6.9...0.6.10) (2026-04-29)

### 📚 Documentation

* Add Kubernetes Operator page ([#21](https://github.com/inference-gateway/docs/issues/21)) ([92cdb84](https://github.com/inference-gateway/docs/commit/92cdb840c519de41b205e48b1218ed8ed3a011a8))

### 🔧 Miscellaneous

* Update infer config and action versions ([9a189e7](https://github.com/inference-gateway/docs/commit/9a189e722cd65f3ac07b6237a723b56837af76dc))

## [0.6.9](https://github.com/inference-gateway/docs/compare/0.6.8...0.6.9) (2026-04-26)

### 📚 Documentation

* Document basic CLI tools in cli.mdx ([e85d90e](https://github.com/inference-gateway/docs/commit/e85d90ec755a97b44be118072f1de4b6d6ab1dd9))

## [0.6.8](https://github.com/inference-gateway/docs/compare/0.6.7...0.6.8) (2026-04-26)

### 📚 Documentation

* Change all instances of deepseek-chat or deepseek-reasoner to the existing current models ([f17fe05](https://github.com/inference-gateway/docs/commit/f17fe05a0166c8f1791cde9a3af50463a4706c90))

## [0.6.7](https://github.com/inference-gateway/docs/compare/0.6.6...0.6.7) (2026-04-26)

### 📚 Documentation

* Add Channels documentation page ([6c3f713](https://github.com/inference-gateway/docs/commit/6c3f713d81e97ce9a2933a6df91fba8982e1adc6))

### 🔧 Miscellaneous

* **deps:** Upgrade dependencies to latest ([073baa4](https://github.com/inference-gateway/docs/commit/073baa46ff66cdf0442ea4c249a5368b0067e965))

## [0.6.6](https://github.com/inference-gateway/docs/compare/0.6.5...0.6.6) (2026-03-07)

### 📚 Documentation

* Add ADL CLI documentation page ([#20](https://github.com/inference-gateway/docs/issues/20)) ([c5a144a](https://github.com/inference-gateway/docs/commit/c5a144a16c791425b1969eaa572df79b39d688a5))

### 🔧 Miscellaneous

* **deps:** Upgrade nodejs ([c7c806b](https://github.com/inference-gateway/docs/commit/c7c806b88f7afec2f85289bdc88f652f9a6ce0aa))

## [0.6.5](https://github.com/inference-gateway/docs/compare/0.6.4...0.6.5) (2026-01-23)

### ♻️ Improvements

* **docs:** Bump gateway versions to latest ([8c8557d](https://github.com/inference-gateway/docs/commit/8c8557d79c004bc6595078af25654bab6bd633c5))

## [0.6.4](https://github.com/inference-gateway/docs/compare/0.6.3...0.6.4) (2026-01-23)

### ♻️ Improvements

* **docs:** Remove deprecated tool A2A_DownloadArtifacts ([856ddd4](https://github.com/inference-gateway/docs/commit/856ddd40a07973a6bad7bedda8a16dad54b4e800))
* **docs:** Remove unavailable command ([fca6c4b](https://github.com/inference-gateway/docs/commit/fca6c4b3cef0ae0e12d3c798179637d81b9ae14f))

## [0.6.3](https://github.com/inference-gateway/docs/compare/0.6.2...0.6.3) (2026-01-23)

### 🔧 Miscellaneous

* Cleanup deprecated UI related settings ([6162f52](https://github.com/inference-gateway/docs/commit/6162f52ed268d5e09c3e46aea0ad804171d4dc30))
* **deps:** Bump versions ([a93cf7b](https://github.com/inference-gateway/docs/commit/a93cf7bd686fe3495fef873cc18ea2a675ef0436))

## [0.6.2](https://github.com/inference-gateway/docs/compare/0.6.1...0.6.2) (2026-01-23)

### 📚 Documentation

* Add /init-github-action command documentation to CLI ([60da64d](https://github.com/inference-gateway/docs/commit/60da64d4320cd8a31c4581818ddba31cc18b5c47))
* Update CLI documentation with Computer Use and corrections ([5d92bec](https://github.com/inference-gateway/docs/commit/5d92bec32f116a9bb6eae9cb98a51ede1512e97b))

## [0.6.1](https://github.com/inference-gateway/docs/compare/0.6.0...0.6.1) (2026-01-23)

### ♻️ Improvements

* **docs:** Remove UI related documentation ([1abb0e4](https://github.com/inference-gateway/docs/commit/1abb0e4439cbe8bafab0a35efc0f4f7d5b09cb83))

### 👷 CI

* Setup Infer configuration and CI improvements ([#17](https://github.com/inference-gateway/docs/issues/17)) ([79d3a76](https://github.com/inference-gateway/docs/commit/79d3a769b5ad5914f3b4ab9686d9a958431742cb))

### 📚 Documentation

* Add Mistral and Moonshot provider documentation ([2effd41](https://github.com/inference-gateway/docs/commit/2effd41e1fd62bf250d8c526a973e1a8fa5a8a9a))
* Update provider models to latest versions ([fa7d68c](https://github.com/inference-gateway/docs/commit/fa7d68cdb44204337c2b30afd0d19ec3d99a2123))

### 🔧 Miscellaneous

* **deps:** Bump dev dependencies ([953d354](https://github.com/inference-gateway/docs/commit/953d354900460ed25dba9c5a4821169c832d732f))

## [0.6.0](https://github.com/inference-gateway/docs/compare/0.5.8...0.6.0) (2025-11-21)

### ✨ Features

* Add Infer configuration and AGENTS.md documentation ([15acade](https://github.com/inference-gateway/docs/commit/15acadede9855b320af8e1a4ac4ca8fa8888806b))

### 📚 Documentation

* Sync CLI configuration with actual defaults ([404bcf4](https://github.com/inference-gateway/docs/commit/404bcf4cbf2cbab1ac3caf3c6154b57966858805))

## [0.5.8](https://github.com/inference-gateway/docs/compare/0.5.7...0.5.8) (2025-11-21)

### 🐛 Bug Fixes

* TOC scrolling and update dependencies ([c6f1d94](https://github.com/inference-gateway/docs/commit/c6f1d947a7bb9809df9e1a915bdb0086ba598454))

### 📚 Documentation

* Add Ollama Cloud API environment variables ([2655b6a](https://github.com/inference-gateway/docs/commit/2655b6a49bdd03ef00a1c001bff5785018c55f10))
* Update A2A documentation to emphasize CLI usage ([d792550](https://github.com/inference-gateway/docs/commit/d792550bc8199452c2c3d5091760f96be1442177))

## [0.5.7](https://github.com/inference-gateway/docs/compare/0.5.6...0.5.7) (2025-11-21)

### 📚 Documentation

* Fix debug environment variable name in CLI documentation ([#15](https://github.com/inference-gateway/docs/issues/15)) ([b9f9fd2](https://github.com/inference-gateway/docs/commit/b9f9fd278f9ff142f7459a039740655476d39e85))

### 🔧 Miscellaneous

* **deps-dev:** bump glob from 11.0.3 to 11.1.0 ([#14](https://github.com/inference-gateway/docs/issues/14)) ([c0c757b](https://github.com/inference-gateway/docs/commit/c0c757bcda9846acee15924cc858434d1c63df35))
* **deps:** Bump glob and markdownlint-cli ([#16](https://github.com/inference-gateway/docs/issues/16)) ([6ee4813](https://github.com/inference-gateway/docs/commit/6ee48130c936e0a314a4c603351d312e89106912))

## [0.5.6](https://github.com/inference-gateway/docs/compare/0.5.5...0.5.6) (2025-11-15)

### 📚 Documentation

* Update production configuration example with comprehensive settings ([b27d7c0](https://github.com/inference-gateway/docs/commit/b27d7c0472ffdd145ea274b2617c5301eedfee8c))

## [0.5.5](https://github.com/inference-gateway/docs/compare/0.5.4...0.5.5) (2025-11-15)

### 📚 Documentation

* Add comprehensive vision/multimodal support documentation ([#11](https://github.com/inference-gateway/docs/issues/11)) ([7eaded1](https://github.com/inference-gateway/docs/commit/7eaded1e7f4886324cec57b237420bd78856b92e))

### 🔧 Miscellaneous

* **deps-dev:** bump js-yaml from 4.1.0 to 4.1.1 ([#13](https://github.com/inference-gateway/docs/issues/13)) ([6e8647d](https://github.com/inference-gateway/docs/commit/6e8647d09e8d535e0c6a97a8ee9b3a52969f9c42))
* **deps:** bump mermaid from 11.4.1 to 11.10.0 ([#12](https://github.com/inference-gateway/docs/issues/12)) ([22a8805](https://github.com/inference-gateway/docs/commit/22a88059755cc3c9fc2eeb81f1866345c36eee22))
* Pin Node.js and npm versions in package.json engines ([677bd6c](https://github.com/inference-gateway/docs/commit/677bd6c42c1d7950eabbde496ee2bba869f6555e))
* Regenerate sitemap and search index ([a39e85d](https://github.com/inference-gateway/docs/commit/a39e85d9ec0aa5137b3d67d4df849f91ef21d5ff))
* Remove Claude Code Review GitHub workflow ([e37de32](https://github.com/inference-gateway/docs/commit/e37de32cde095fd88ce9c72b6af3405b847e4e37))
* Upgrade all dependencies to latest versions ([9f6911c](https://github.com/inference-gateway/docs/commit/9f6911cd8b63f3b2ed4b9e55a334b07a5ae59ab0))

## [0.5.4](https://github.com/inference-gateway/docs/compare/0.5.3...0.5.4) (2025-09-03)

### 📚 Documentation

* Add A2A Registry link to related resources for agent discovery ([e750190](https://github.com/inference-gateway/docs/commit/e750190f56641ae8e074d33678729f119776afa3))

### 🔧 Miscellaneous

* Update lastmod date for the A2A URL in sitemap.xml ([1aab049](https://github.com/inference-gateway/docs/commit/1aab049a431584e91999022f5e7a6984e3ea8e04))
* Update sitemap.xml with new lastmod dates for various URLs and add new CLI documentation entry ([70dd70c](https://github.com/inference-gateway/docs/commit/70dd70c1ca85fbc7fdd59a4f66f123215130c5b8))

## [0.5.3](https://github.com/inference-gateway/docs/compare/0.5.2...0.5.3) (2025-08-28)

### 🐛 Bug Fixes

* Update caniuse-lite version in package-lock.json ([d21784a](https://github.com/inference-gateway/docs/commit/d21784a4b97176656f61c0551afd6e41af720526))
* Update CLI configuration for improved client settings and tool security ([61792d0](https://github.com/inference-gateway/docs/commit/61792d0f9929c800a5a0e081448f07394ad7c874))
* Update ESLint configuration and scripts for consistency ([9237e9e](https://github.com/inference-gateway/docs/commit/9237e9e26b7e83d4f80ad1883789fa46316dacb1))

### 📚 Documentation

* Add TUI interface image and introduce git shortcuts for AI-generated commit messages ([cd6d65c](https://github.com/inference-gateway/docs/commit/cd6d65c238866d4af51fcf6f38d161d846db8644))

## [0.5.2](https://github.com/inference-gateway/docs/compare/0.5.1...0.5.2) (2025-08-28)

### 🐛 Bug Fixes

* Simplify margin styles for code blocks in prose and enhanced styling ([4c208f5](https://github.com/inference-gateway/docs/commit/4c208f5bebdf2ee4d63cfbbc355c0c5df78bf0f2))

### 📚 Documentation

* Correctly format installation commands in CLI documentation ([f190c98](https://github.com/inference-gateway/docs/commit/f190c9800fa46b9c71ed9a5cbd0c323d1ad024de))

### 🔧 Miscellaneous

* Update dependencies to latest versions ([0289cff](https://github.com/inference-gateway/docs/commit/0289cff2acffd930b4109d386dabb6024f870a21))

## [0.5.1](https://github.com/inference-gateway/docs/compare/0.5.0...0.5.1) (2025-08-28)

### 🐛 Bug Fixes

* Update UI access link to use markdown formatting ([6909519](https://github.com/inference-gateway/docs/commit/690951997855fa89968bf9f0e2e844b7ddba3a1a))

## [0.5.0](https://github.com/inference-gateway/docs/compare/0.4.10...0.5.0) (2025-08-28)

### ✨ Features

* Add GFM support for markdown rendering and improve table styling ([30d2c31](https://github.com/inference-gateway/docs/commit/30d2c310da556786674850ed767c98cd6ea46fcf))

### 🔧 Miscellaneous

* Add initial Flox configuration files for documentation environment ([5523adb](https://github.com/inference-gateway/docs/commit/5523adb49230cf4f28efc2ba279db830b24e400c))
* Add markdownlint for linting markdown files ([1ef3b7c](https://github.com/inference-gateway/docs/commit/1ef3b7c091d304a24759d6e5099fa57b9e4c0d51))

## [0.4.10](https://github.com/inference-gateway/docs/compare/0.4.9...0.4.10) (2025-08-28)

### 📚 Documentation

* Add CLI documentation ([#10](https://github.com/inference-gateway/docs/issues/10)) ([1f6badb](https://github.com/inference-gateway/docs/commit/1f6badb88b47363280d753da07155d7a2d74bf7c))

### 🔧 Miscellaneous

* Create refactor request issue template ([e0169dd](https://github.com/inference-gateway/docs/commit/e0169dd388b409287c263d5110494743fcce1043))

## [0.4.9](https://github.com/inference-gateway/docs/compare/0.4.8...0.4.9) (2025-07-28)

### 👷 CI

* Add Claude Code GitHub Workflow ([#6](https://github.com/inference-gateway/docs/issues/6)) ([9161a09](https://github.com/inference-gateway/docs/commit/9161a09639729765c6fcc0aec16f9fe1f3624174))

### 📚 Documentation

* Add CLAUDE.md for project overview, architecture, development commands, and content management ([44c454d](https://github.com/inference-gateway/docs/commit/44c454ddbd5c011b03b493cd83210cb01ca83a91))
* Update environment variables and version references ([#8](https://github.com/inference-gateway/docs/issues/8)) ([e9a69cf](https://github.com/inference-gateway/docs/commit/e9a69cf44d2dd63fcd6322aab01a8537e7130e08))

## [0.4.8](https://github.com/inference-gateway/docs/compare/0.4.7...0.4.8) (2025-06-08)

### ♻️ Improvements

* **docs:** Add content components and metadata for API reference, architecture overview, authentication, configuration, deployment, examples, getting started, IDEs, MCP, observability, SDKs, supported providers, and UI ([557ca1f](https://github.com/inference-gateway/docs/commit/557ca1f2b651a478540f354c9027872206289214))

## [0.4.7](https://github.com/inference-gateway/docs/compare/0.4.6...0.4.7) (2025-06-08)

### 📚 Documentation

* Add A2A section ([83920ff](https://github.com/inference-gateway/docs/commit/83920ffb70537114ca5b40325911259b9ebf5c9c))

### 🔧 Miscellaneous

* **devcontainer:** Add Docker-in-Docker feature to devcontainer configuration ([835041f](https://github.com/inference-gateway/docs/commit/835041f149c36f319ed02c6c522cd70506d15d02))
* **devcontainer:** Add MCP server configurations for Context7 and GitHub ([5369733](https://github.com/inference-gateway/docs/commit/536973309218aab8447559ff082fd1ec35668f41))
* **devcontainer:** Update Powerlevel10k configuration and remove unused files ([c027820](https://github.com/inference-gateway/docs/commit/c0278206c0455084122ac687c8fe695f4bee79db))

## [0.4.6](https://github.com/inference-gateway/docs/compare/0.4.5...0.4.6) (2025-05-25)

### 📚 Documentation

* Update sitemap.xml with new lastmod dates and add new MCP URL ([20e4874](https://github.com/inference-gateway/docs/commit/20e4874fa59ed09aa4ded5bc2309770bd3f2ad7a))

## [0.4.5](https://github.com/inference-gateway/docs/compare/0.4.4...0.4.5) (2025-05-25)

### 📚 Documentation

* Add Model Context Protocol (MCP) integration documentation and related links ([674d9ce](https://github.com/inference-gateway/docs/commit/674d9ceeee4a5477dcba70b11c6da9a28752c724))
* Update Helm release name in deployment instructions ([66299e4](https://github.com/inference-gateway/docs/commit/66299e4d0366325bb9fb181604b051dfedebe341))

## [0.4.4](https://github.com/inference-gateway/docs/compare/0.4.3...0.4.4) (2025-05-22)

### 📚 Documentation

* Update Inference Gateway versions ([72598ed](https://github.com/inference-gateway/docs/commit/72598ed804e32b32a5286cfa3c7d351ac5b1a2ee))

### 🔧 Miscellaneous

* Add Copilot instructions for using Context7 and enforce conventional commit message format ([89199a4](https://github.com/inference-gateway/docs/commit/89199a4c17ecde03066d99d16d485b8c3e463603))
* Remove APPLICATION_NAME from ConfigMap in observability documentation ([2f375b8](https://github.com/inference-gateway/docs/commit/2f375b87bb02fd4f98d8916a34f906805ed88be8))

## [0.4.3](https://github.com/inference-gateway/docs/compare/0.4.2...0.4.3) (2025-04-15)

### 🐛 Bug Fixes

* Improve pre-commit hook to check formatting and provide user feedback ([e8f9b9d](https://github.com/inference-gateway/docs/commit/e8f9b9d13788e4684ee9440e5fb84dc6122c3467))

### 🔧 Miscellaneous

* Remove lint-staged from dependencies in package.json and package-lock.json ([a193728](https://github.com/inference-gateway/docs/commit/a19372828ea2cd566dccfaab29bcb6f1ed55154e))

## [0.4.2](https://github.com/inference-gateway/docs/compare/0.4.1...0.4.2) (2025-04-15)

### 🐛 Bug Fixes

* Clean up formatting and improve consistency across markdown files and code components ([78a0267](https://github.com/inference-gateway/docs/commit/78a02672b718108b8a1acba20c49de827758d992))
* Enhance TableOfContents interaction and performance with improved hash handling ([633e609](https://github.com/inference-gateway/docs/commit/633e609cd05d83a9c36b8f7d136cab982382dc72))

### 📚 Documentation

* Add authentication page ([8ea6008](https://github.com/inference-gateway/docs/commit/8ea60084796ab784926dc1693e04496930e3a228))
* Update deployment guide and remove roadmap section from UI documentation ([4b9ba88](https://github.com/inference-gateway/docs/commit/4b9ba8882bfbbc2868821642698eef4aa1948ed6))

### 🔧 Miscellaneous

* Update sitemap.xml with new lastmod dates and add authentication page ([9bebcf1](https://github.com/inference-gateway/docs/commit/9bebcf1104e299aaed311ecb55b4a41f2b470326))

### 📦 Miscellaneous

* Add husky and lint-staged for pre-commit hooks ([3d550ca](https://github.com/inference-gateway/docs/commit/3d550caa9993e0daa228d2f53ab9ee947aac1e5f))

## [0.4.1](https://github.com/inference-gateway/docs/compare/0.4.0...0.4.1) (2025-04-15)

### 🐛 Bug Fixes

* Improve layout structure and styling for better responsiveness ([c8587f6](https://github.com/inference-gateway/docs/commit/c8587f663602b2090e38bff52d992f49945efc30))
* initialize prism on the mdx-components once ([ecca6e0](https://github.com/inference-gateway/docs/commit/ecca6e0d99d2985153c648d1d0525443971139ba))
* Remove APPLICATION_NAME from configuration settings ([83c5424](https://github.com/inference-gateway/docs/commit/83c54240d6558189a30d4d492b6ce90cc9078cc1))
* Set initial sidebar state to closed and adjust screen size handling ([b167b93](https://github.com/inference-gateway/docs/commit/b167b933c2a37b512294a0bbb00ddeddf893ca23))

### 📚 Documentation

* Add ConfigTable component and enhance configuration documentation ([ae9d787](https://github.com/inference-gateway/docs/commit/ae9d7879134100720f1f6e0b0a76eb5f3838da6e))

## [0.4.0](https://github.com/inference-gateway/docs/compare/0.3.7...0.4.0) (2025-04-14)

### ✨ Features

* Redesgin the documentation ([#5](https://github.com/inference-gateway/docs/issues/5)) ([fd831d3](https://github.com/inference-gateway/docs/commit/fd831d39f43e433d53ae738de364048eb7c88963))

### 🔧 Miscellaneous

* **deps:** bump next from 15.2.3 to 15.2.4 ([#4](https://github.com/inference-gateway/docs/issues/4)) ([643dbd4](https://github.com/inference-gateway/docs/commit/643dbd42f7a3f200f30c36b3c63bdc4304f82a57))

## [0.3.7](https://github.com/inference-gateway/docs/compare/0.3.6...0.3.7) (2025-04-12)

### 📚 Documentation

* Add deployment page and update sidebar navigation ([d97e263](https://github.com/inference-gateway/docs/commit/d97e263a47542fba216eea89723b2814f8fcb970))

### 🔧 Miscellaneous

* **deps:** bump next from 15.2.1 to 15.2.3 ([#3](https://github.com/inference-gateway/docs/issues/3)) ([5c8d6c4](https://github.com/inference-gateway/docs/commit/5c8d6c40d6b018cb65b401ce02a0e3d0e2d0c660))

## [0.3.6](https://github.com/inference-gateway/docs/compare/0.3.5...0.3.6) (2025-03-30)

### ♻️ Improvements

* Remove Google verification metadata from layout ([742fbb0](https://github.com/inference-gateway/docs/commit/742fbb06e76bcf150d0a10fa77320dc3366e70d0))

## [0.3.5](https://github.com/inference-gateway/docs/compare/0.3.4...0.3.5) (2025-03-30)

### 🐛 Bug Fixes

* Update sitemap URLs to point to the new documentation domain ([54de07b](https://github.com/inference-gateway/docs/commit/54de07bcce2387b62c0719e8d0bb04ba752f3929))

## [0.3.4](https://github.com/inference-gateway/docs/compare/0.3.3...0.3.4) (2025-03-30)

### 🐛 Bug Fixes

* Update image path for chat UI in documentation and remove basePath from config ([2917e57](https://github.com/inference-gateway/docs/commit/2917e57b99b79b47f8a6084825984324305e85a7))

## [0.3.3](https://github.com/inference-gateway/docs/compare/0.3.2...0.3.3) (2025-03-30)

### 🐛 Bug Fixes

* Correct image path for chat UI screenshot in documentation ([992233c](https://github.com/inference-gateway/docs/commit/992233c5154f51c2dcd95c920b22a2c5fb2a1a7a))

## [0.3.2](https://github.com/inference-gateway/docs/compare/0.3.1...0.3.2) (2025-03-30)

### 📚 Documentation

* Enhance UI documentation with new features and add chat UI screenshot ([2dee485](https://github.com/inference-gateway/docs/commit/2dee485c7c2ebf913c87988c0698d1776433bba8))

## [0.3.1](https://github.com/inference-gateway/docs/compare/0.3.0...0.3.1) (2025-03-29)

### 📚 Documentation

* Add UI page and sidebar link, along with documentation for user interface ([1d92039](https://github.com/inference-gateway/docs/commit/1d920391ad5819e421505e95498be3a8995e38a6))

## [0.3.0](https://github.com/inference-gateway/docs/compare/0.2.0...0.3.0) (2025-03-25)

### ✨ Features

* Add Google site verification metadata to layout and remove old verification file ([9896ecb](https://github.com/inference-gateway/docs/commit/9896ecbfdc6272ce2bac173862da36d7c1229c9a))

### 🔧 Miscellaneous

* Add Google site verification file to be able to see if all pages are indexed correctly ([e88ff1f](https://github.com/inference-gateway/docs/commit/e88ff1fbb332fcbe9676f7a7f115e2857fbbbb26))

## [0.2.0](https://github.com/inference-gateway/docs/compare/0.1.6...0.2.0) (2025-03-25)

### ✨ Features

* Add sitemap generation script and robots.txt file ([cbe4d12](https://github.com/inference-gateway/docs/commit/cbe4d1251e2334aa5354b8561d18ac41c2ec029f))

### 📚 Documentation

* Add DeepSeek as a supported LLM provider in documentation ([045460c](https://github.com/inference-gateway/docs/commit/045460c65a6208bd50e976810cdb4355f900f09b))

## [0.1.6](https://github.com/inference-gateway/docs/compare/0.1.5...0.1.6) (2025-03-21)

### 🐛 Bug Fixes

* Improve smooth scrolling behavior for anchor links ([713923f](https://github.com/inference-gateway/docs/commit/713923f0dab7d362fc1059657133dbf232430456))

## [0.1.5](https://github.com/inference-gateway/docs/compare/0.1.4...0.1.5) (2025-03-20)

### 📚 Documentation

* Update default API URLs for LLM providers in configuration and supported providers documentation ([020fe4e](https://github.com/inference-gateway/docs/commit/020fe4ea08c90d26d7dcef0abcc766ad5932a7d3))

## [0.1.4](https://github.com/inference-gateway/docs/compare/0.1.3...0.1.4) (2025-03-20)

### 📚 Documentation

* Add Observability page and update Sidebar navigation ([e3bb794](https://github.com/inference-gateway/docs/commit/e3bb7948601bc7a899d4ff98761874f1ed81b8e6))

## [0.1.3](https://github.com/inference-gateway/docs/compare/0.1.2...0.1.3) (2025-03-20)

### 📚 Documentation

* Add IDEs Integration Guides ([#1](https://github.com/inference-gateway/docs/issues/1)) ([fd6da9f](https://github.com/inference-gateway/docs/commit/fd6da9f365a9721dc266c8384cf6e73be2fd4a75))
* Update API endpoints in documentation for Chat Completions ([#2](https://github.com/inference-gateway/docs/issues/2)) ([df02891](https://github.com/inference-gateway/docs/commit/df02891078d79516b438cb49502437b9fa5d1482))

## [0.1.2](https://github.com/inference-gateway/docs/compare/0.1.1...0.1.2) (2025-03-10)

### 📚 Documentation

* Update Inference Gateway documentation with key features ([506e914](https://github.com/inference-gateway/docs/commit/506e91473e41c83d4427a1b46bceefb80c0e2b18))

## [0.1.1](https://github.com/inference-gateway/docs/compare/0.1.0...0.1.1) (2025-03-10)

### 📚 Documentation

* Revise README for Inference Gateway with updated project description and development instructions ([4da16c1](https://github.com/inference-gateway/docs/commit/4da16c18aae87d1969134072505272908cc8fa4c))
* Update README with enhanced title and status badges for better visibility ([7dd9586](https://github.com/inference-gateway/docs/commit/7dd95865c722a6ff1578742a2aca62a74f5fcd82))
