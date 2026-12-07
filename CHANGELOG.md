# [2.1.0](https://github.com/adobe/aem-experimentation/compare/v2.0.0...v2.1.0) (2026-12-07)


### Features

* add selectVariant option to pin visitors to an experiment variant ([#74](https://github.com/adobe/aem-experimentation/issues/74)) ([48c453a](https://github.com/adobe/aem-experimentation/commit/48c453acb6e32ca85de4c1e5c4a095575d1ab818))

# [2.0.0](https://github.com/adobe/aem-experimentation/compare/v1.2.2...v2.0.0) (2026-08-19)


### Features

* promote v2 to the 2.0.0 mainline ([22d3cd5](https://github.com/adobe/aem-experimentation/commit/22d3cd5a3883df9d613b3ac6ce445008c8fbb1b5))


### BREAKING CHANGES

* the mainline is now the former v2 codebase, with support
for multiple experiments, audiences and campaigns per page. Consumers
pinned to the 1.x API should track the `v1` branch. This begins the 2.0.0
release line.

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>

## [1.2.2](https://github.com/adobe/aem-experimentation/compare/v1.2.1...v1.2.2) (2026-08-12)


### Bug Fixes

* resolve multi-word audience/campaign names at page level ([#65](https://github.com/adobe/aem-experimentation/issues/65)) ([3fa2579](https://github.com/adobe/aem-experimentation/commit/3fa2579ac5e2bb0c638e0a8a5a2af90ba48c059d))

## [1.2.1](https://github.com/adobe/aem-experimentation/compare/v1.2.0...v1.2.1) (2026-08-12)


### Bug Fixes

* support a single audience/campaign per selector in fragment manifests ([#63](https://github.com/adobe/aem-experimentation/issues/63)) ([6f7b3e8](https://github.com/adobe/aem-experimentation/commit/6f7b3e8c382dcbb5750d58025db2a46ccd6e612e))

# [1.2.0](https://github.com/adobe/aem-experimentation/compare/v1.1.0...v1.2.0) (2026-07-23)


### Features

* load simulation panel UI in loadLazy (AEM Sidekick) ([#62](https://github.com/adobe/aem-experimentation/issues/62)) ([44828b6](https://github.com/adobe/aem-experimentation/commit/44828b65b6c074ade364ac757bce56e4d6b01c78)), closes [#61](https://github.com/adobe/aem-experimentation/issues/61) [#61](https://github.com/adobe/aem-experimentation/issues/61) [#61](https://github.com/adobe/aem-experimentation/issues/61)

# [1.1.0](https://github.com/adobe/aem-experimentation/compare/v1.0.1...v1.1.0) (2026-02-18)


### Bug Fixes

* audience checkpoint name ([9db77eb](https://github.com/adobe/aem-experimentation/commit/9db77ebd66eb83a0c4601c602bd5891a73af1514))
* failing tests following refactoring ([f29dd80](https://github.com/adobe/aem-experimentation/commit/f29dd8034697bb36a46790cc15208af09f6a0535))
* fragment content replacement ([638e0db](https://github.com/adobe/aem-experimentation/commit/638e0db53a4fa7886ef9713acc853fc7b02c76be))
* fragment experiences are not always picked up by the preview pill ([ddaff54](https://github.com/adobe/aem-experimentation/commit/ddaff54545af4faf70bc95cb2e0ae2a2b1450576))
* fragment experiences are not always picked up by the preview pill ([163e38e](https://github.com/adobe/aem-experimentation/commit/163e38e5e28a9ccfb38cdd5627628fc288a0230d))
* only fetch pathname to fix url matching issue ([#38](https://github.com/adobe/aem-experimentation/issues/38)) ([c9ff2c0](https://github.com/adobe/aem-experimentation/commit/c9ff2c08cba9e72c020ddd9874db5b3f3bbb88c5))
* pill css loading on localhost ([09f8a72](https://github.com/adobe/aem-experimentation/commit/09f8a72796f1ca9daeb91e68c62ef4952f5c4254))
* regressions from prerendering logic and experimeantation ([e6ba4e0](https://github.com/adobe/aem-experimentation/commit/e6ba4e073c0ca311cbea849ef12b1b66fb5b92aa))
* remove sampling rate changes as this will be handled directly in the rum library in the future ([eaf73fa](https://github.com/adobe/aem-experimentation/commit/eaf73fa61017df4899cc3e9a923ab400b3d2a64e))
* remove sampling rate changes as this will be handled directly in the rum library in the future ([306119b](https://github.com/adobe/aem-experimentation/commit/306119b843f36b80124bf2561b47bb4976a47890))
* Support Flexible Parsing ([#37](https://github.com/adobe/aem-experimentation/issues/37)) ([f7c45aa](https://github.com/adobe/aem-experimentation/commit/f7c45aa70429cb111599cd5a257e22a0d336f77e))
* update getAllMetadata function ([#33](https://github.com/adobe/aem-experimentation/issues/33)) ([f6ccbcd](https://github.com/adobe/aem-experimentation/commit/f6ccbcd4435e31bf0e562ee676ac32f6fd8c71ee))


### Features

* Add decoration handler for handling fragment decoration ([#39](https://github.com/adobe/aem-experimentation/issues/39)) ([5f942a2](https://github.com/adobe/aem-experimentation/commit/5f942a20cb6eef69e89eef97879f311198fd39fb))
* add fragments support ([b59b6a3](https://github.com/adobe/aem-experimentation/commit/b59b6a373fa7aec97cfd85548138d61dd2fd1019))
* add fragments support ([f0cc4ee](https://github.com/adobe/aem-experimentation/commit/f0cc4ee047fb1b84f3138e5fb2c30e3b20e0b1b5))
* add support for custom conversion name for experiments ([d09ce89](https://github.com/adobe/aem-experimentation/commit/d09ce895858fe0922578afff2da46c0309ed8a41))
* add support for experimentation ([07ace43](https://github.com/adobe/aem-experimentation/commit/07ace43c6bc17c9a55809ad32151c6ba92f8ee01))
* add support for experimentation ([453b598](https://github.com/adobe/aem-experimentation/commit/453b59880c130e2983d486d2303e9cdbd8fbc733))
* add support for multiple experiments in the UI ([9ea6ed3](https://github.com/adobe/aem-experimentation/commit/9ea6ed3871b20505cf33e6d5b79a64d942fb8e03))
* Central host UI files ([#40](https://github.com/adobe/aem-experimentation/issues/40)) ([9b4478d](https://github.com/adobe/aem-experimentation/commit/9b4478da715a84db54bb6e07090d465188375dd0))
* prepare data for RUMv2 collection ([7dc74e1](https://github.com/adobe/aem-experimentation/commit/7dc74e14dd8a39aae6bc5558ff494dc5f1a403cd))
* support consent management  ([#56](https://github.com/adobe/aem-experimentation/issues/56)) ([5b7a1a0](https://github.com/adobe/aem-experimentation/commit/5b7a1a09028c556eeaedf1e42c5def0d7441b21d))
* support customized variant name for fragment variants ([#36](https://github.com/adobe/aem-experimentation/issues/36)) ([9db8662](https://github.com/adobe/aem-experimentation/commit/9db86622117e4327cec042bfc3b16e73a71a4bec))
* Support page level full redirection ([#43](https://github.com/adobe/aem-experimentation/issues/43)) ([285011f](https://github.com/adobe/aem-experimentation/commit/285011f795fa84f0811c7eead2ea6bf3de5b3ae0))
* Supporting Naming Variants in Page Expereimentation ([#31](https://github.com/adobe/aem-experimentation/issues/31)) ([ae769a2](https://github.com/adobe/aem-experimentation/commit/ae769a288340b09af1454174b3655fe4c13109f9))

## [1.0.1](https://github.com/adobe/aem-experimentation/compare/v1.0.0...v1.0.1) (2024-05-24)


### Bug Fixes

* semantic release ([5040fa8](https://github.com/adobe/aem-experimentation/commit/5040fa88c7a01b032431967e230abaaf6d69f9d6))
