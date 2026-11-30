# Changelog

## [3.14.0](https://github.com/celluloid-camp/celluloid/compare/celluloid-v3.13.1...celluloid-v3.14.0) (2026-11-30)


### Features

* **web:** add Google Search Console site verification meta tag ([4ee3975](https://github.com/celluloid-camp/celluloid/commit/4ee3975cf690df791054808dc837bce1dd5556e2))
* **web:** add Quiztr developer credit on celluloid.huma-num.fr ([a76e8dd](https://github.com/celluloid-camp/celluloid/commit/a76e8dda196602579400cee3c73fe922841960ad))


### Bug Fixes

* **infra:** add cpu/memory limits to web deployment ([0824235](https://github.com/celluloid-camp/celluloid/commit/08242358edb5c852e13b5d9be1d24e7e185e1401))
* **infra:** serve celluloid.huma-num.fr directly and drop broken redirect ([c5fcf5f](https://github.com/celluloid-camp/celluloid/commit/c5fcf5f2e5ab21a907bd484cfac6b33043c6b0b7))

## [3.13.1](https://github.com/celluloid-camp/celluloid/compare/celluloid-v3.13.0...celluloid-v3.13.1) (2026-11-18)


### Bug Fixes

* **infra:** track latest tag in production so Keel auto-deploys releases ([5b33c63](https://github.com/celluloid-camp/celluloid/commit/5b33c63cc4199fd9f0a3121859849af1b1caa5ce))
* restore OASIS and author links so French about text renders ([158d72f](https://github.com/celluloid-camp/celluloid/commit/158d72f71fa9748df3bd5d9fbe23cd6583c48fea))

## [3.13.0](https://github.com/celluloid-camp/celluloid/compare/celluloid-v3.12.3...celluloid-v3.13.0) (2026-11-10)


### Features

* replace Knock with Novu for in-app notifications ([b0e0573](https://github.com/celluloid-camp/celluloid/commit/b0e05732dd9d6895a51317812556bb0243209854))


### Bug Fixes

* **infra:** always pull images so Keel redeploys moving staging tag ([56a43a9](https://github.com/celluloid-camp/celluloid/commit/56a43a976b13afa9ad4458f74a315f1bfa80fa1a))
* pass Knock public keys to web build so notification bell renders ([c10782c](https://github.com/celluloid-camp/celluloid/commit/c10782c82456890f2f5209f8c847a0a1f8b4a077))

## [3.12.3](https://github.com/celluloid-camp/celluloid/compare/celluloid-v3.12.2...celluloid-v3.12.3) (2026-10-26)


### Bug Fixes

* require patched Node.js for October 2026 CVEs ([4fdab08](https://github.com/celluloid-camp/celluloid/commit/4fdab08793f412f22263703515129087cf504c53))
* send signup and password reset emails on workflow ([907aa27](https://github.com/celluloid-camp/celluloid/commit/907aa27f00d35c51b74ad9bbcf2ebf8aba61ea9d))

## [3.12.2](https://github.com/celluloid-camp/celluloid/compare/celluloid-v3.12.1...celluloid-v3.12.2) (2026-10-12)


### Bug Fixes

* align workflow schema so signup emails can be sent ([9d83eaa](https://github.com/celluloid-camp/celluloid/commit/9d83eaa92d2f02d1309b686a18b525b0e76a25c3))
* send signup and password reset emails on workflow 5.1 ([1f76f6d](https://github.com/celluloid-camp/celluloid/commit/1f76f6dcb403f1e1e1b040f194da6bee3d268c43))

## [3.12.1](https://github.com/celluloid-camp/celluloid/compare/celluloid-v3.12.0...celluloid-v3.12.1) (2026-10-07)


### Bug Fixes

* hide private projects from the home explorer feed ([3e7e768](https://github.com/celluloid-camp/celluloid/commit/3e7e768c2038918eca8073b8a879db700a007b31))
* keep web and db-migrate on the same Keel version ([72b4517](https://github.com/celluloid-camp/celluloid/commit/72b4517a50012e9335e804ced81a5819919e075e))

## [3.12.0](https://github.com/celluloid-camp/celluloid/compare/celluloid-v3.11.0...celluloid-v3.12.0) (2026-09-22)


### Features

* enhance user details management with role selection and validation ([b138e93](https://github.com/celluloid-camp/celluloid/commit/b138e9331fc1c7d539f15f592717cf8ff38c7f22))
* enhance user details management with role selection and validation ([f8fab80](https://github.com/celluloid-camp/celluloid/commit/f8fab806840b90d18132a01883f433321f997c9b))

## [3.11.0](https://github.com/celluloid-camp/celluloid/compare/celluloid-v3.10.0...celluloid-v3.11.0) (2026-09-22)


### Features

* add Docker build workflow for staging environment ([73d42c1](https://github.com/celluloid-camp/celluloid/commit/73d42c10a4e30f0fba08fbc3a41caebedac39e58))
* add production script integration for analytics ([e2ca6e6](https://github.com/celluloid-camp/celluloid/commit/e2ca6e6c80c17801c21ae33d2eed1f7581b8a08d))
* update playlist management components and enhance user interface ([#472](https://github.com/celluloid-camp/celluloid/issues/472)) ([e49e836](https://github.com/celluloid-camp/celluloid/commit/e49e836a548aecd8ba12e1836b21d5c24f69d090))


### Bug Fixes

* **deps:** update dependency @langchain/core to ^1.2.12 ([#470](https://github.com/celluloid-camp/celluloid/issues/470)) ([54097f6](https://github.com/celluloid-camp/celluloid/commit/54097f6c94e0aef44d2dd86b709581498a11ca82))
* **deps:** update dependency @langchain/openrouter to ^0.4.13 ([#471](https://github.com/celluloid-camp/celluloid/issues/471)) ([e1b384f](https://github.com/celluloid-camp/celluloid/commit/e1b384f002f1af6603c8bf2ec67a7695b0c8b285))

## [3.10.0](https://github.com/celluloid-camp/celluloid/compare/celluloid-v3.9.0...celluloid-v3.10.0) (2026-09-17)


### Features

* add chapter form ([306c440](https://github.com/celluloid-camp/celluloid/commit/306c440e49d588f8cfe7fa6685b13eeb3f87b98b))
* add edit chapters ([4302a6b](https://github.com/celluloid-camp/celluloid/commit/4302a6b321b86d9273a91db40f3bd707c1d2fc7c))
* add queue and clean up ([#286](https://github.com/celluloid-camp/celluloid/issues/286)) ([40e42ce](https://github.com/celluloid-camp/celluloid/commit/40e42cec74acc01becedacc8f1e1257fe2e08058))
* better-auth migration ([#291](https://github.com/celluloid-camp/celluloid/issues/291)) ([1f87e86](https://github.com/celluloid-camp/celluloid/commit/1f87e867ccebe38acb57394192889711ec720748))
* migration to pnpm ([4f87c36](https://github.com/celluloid-camp/celluloid/commit/4f87c368159c3640cfadae9b504ae3ff816cd285))
* **README:** add Erwan Queffelec as initial tech contributor ([#324](https://github.com/celluloid-camp/celluloid/issues/324)) ([4d4702d](https://github.com/celluloid-camp/celluloid/commit/4d4702d1460d14110f1913f4a6c104f0a7399aa5))


### Bug Fixes

* .snyk & package.json to reduce vulnerabilities ([f5f82d4](https://github.com/celluloid-camp/celluloid/commit/f5f82d461a5f09d2134167d170247fd4d4fb98b7))
* .snyk & package.json to reduce vulnerabilities ([607c98f](https://github.com/celluloid-camp/celluloid/commit/607c98f24f2781bae07a8e8ad64d80e127a23042))
* add migration ([2bc4829](https://github.com/celluloid-camp/celluloid/commit/2bc4829bdf29fc57d5ae12ebe4fe9bd8eebfcad7))
* add pnpm action ([f567fc3](https://github.com/celluloid-camp/celluloid/commit/f567fc3a1aae0822a7b449d2cd7fca9a7b676103))
* add pnpm action ([34e85fd](https://github.com/celluloid-camp/celluloid/commit/34e85fde97f85ffb83162f8f9147432813b16d68))
* change context annotation issue ([#321](https://github.com/celluloid-camp/celluloid/issues/321)) ([f26fb36](https://github.com/celluloid-camp/celluloid/commit/f26fb36eac2cb9de2ada73c3fd971885e188dd6e))
* fix create project error handling ([#334](https://github.com/celluloid-camp/celluloid/issues/334)) ([ea59098](https://github.com/celluloid-camp/celluloid/commit/ea59098e92afefc26b34ded017c830f924c18d8a))
* playwright e2e ([e8342b6](https://github.com/celluloid-camp/celluloid/commit/e8342b6ca4f71399284eb7168bdecee55399f81a))
* re-create db migration ([96c848d](https://github.com/celluloid-camp/celluloid/commit/96c848d09cb0033639bbcda9445ec410a64d12d8))
* smtp config ([59401c0](https://github.com/celluloid-camp/celluloid/commit/59401c0d06c6d2988a683bcaf522f98c5fb0a4e4))
* update migration ([9d67589](https://github.com/celluloid-camp/celluloid/commit/9d67589e37f6af4dea67078db5a0ef80792726da))
* update translations ([7631396](https://github.com/celluloid-camp/celluloid/commit/763139629a728e3e7a441920b760b7f95280fd47))
* update tutorial link ([#299](https://github.com/celluloid-camp/celluloid/issues/299)) ([934401a](https://github.com/celluloid-camp/celluloid/commit/934401ad06bece8849651e1127062f5f311ced2a))
* upgrade playwright ([e93edaa](https://github.com/celluloid-camp/celluloid/commit/e93edaaebf5bee8682042b333a7a02607e66e865))

## [3.9.0](https://github.com/celluloid-camp/celluloid/compare/v3.8.0...v3.9.0) (2026-06-23)

### Features

* add email verification functionality and update dependencies ([709feb7](https://github.com/celluloid-camp/celluloid/commit/709feb757b0ccf94ef305b9ed99c6818e93534d3))

## [3.8.0](https://github.com/celluloid-camp/celluloid/compare/v3.7.0...v3.8.0) (2026-06-11)

### Features

* add new translation keys and improve video analysis UI interactions ([9aed99c](https://github.com/celluloid-camp/celluloid/commit/9aed99cef432e850cbc24966aabe5238e0bd0f24))

## [3.7.0](https://github.com/celluloid-camp/celluloid/compare/v3.6.2...v3.7.0) (2026-06-11)

### Features

* enhance video analysis interface with detection editing and improved overlay components ([b5d2dc3](https://github.com/celluloid-camp/celluloid/commit/b5d2dc3d8a18031357b21262aba5ff9b0deadfb3))

## [3.6.2](https://github.com/celluloid-camp/celluloid/compare/v3.6.1...v3.6.2) (2026-06-09)

### Bug Fixes

* update Docker metadata action and improve project component styling ([88e00b1](https://github.com/celluloid-camp/celluloid/commit/88e00b194dccc2ad63de4f3badfa42cfa095fe5f))

## [3.6.1](https://github.com/celluloid-camp/celluloid/compare/v3.6.0...v3.6.1) (2026-06-09)

## [3.6.0](https://github.com/celluloid-camp/celluloid/compare/v3.5.0...v3.6.0) (2026-06-09)

### Features

* add Material UI custom controls to video player ([18c7668](https://github.com/celluloid-camp/celluloid/commit/18c766842effe214b74ec79c50accc5224b40ac8))
* add PeerTube integration and enhance video controls ([2327071](https://github.com/celluloid-camp/celluloid/commit/2327071ba7480a93e8dbc53b596c7cb71853937a))
* add subtitle toggle button to video player ([9b55cbd](https://github.com/celluloid-camp/celluloid/commit/9b55cbd6a2cfd58bcb28c5c1d68181955a2c5b29))
* create custom PeerTube player for react-player ([e608eab](https://github.com/celluloid-camp/celluloid/commit/e608eab962e56f7bba8790394850b20e4151d979))
* enhance annotation overlay hints for contextual annotations ([ccc2b40](https://github.com/celluloid-camp/celluloid/commit/ccc2b4096919e9975031cc8196c74bf759c53d58))
* implement smooth playback time for media current time in annotations ([aca95e3](https://github.com/celluloid-camp/celluloid/commit/aca95e34d581433c6790d310eb28b7dfc7e2ed30))
* implement video object detection component and integrate it into the video screen ([7b12c6e](https://github.com/celluloid-camp/celluloid/commit/7b12c6eefe562d19e6c4dd4fec2a277ece16d7e3))
* improve media playback handling with accurate current time and refined pause logic ([ddd5c02](https://github.com/celluloid-camp/celluloid/commit/ddd5c0255ff4fe500476bba9e355586df099e6bf))
* improve PeerTube player based on BigBlueButton implementation ([b306b13](https://github.com/celluloid-camp/celluloid/commit/b306b13f9ecf5aea865d69af1044842173770fe2))
* integrate media-chrome for enhanced video player controls and add PeerTube support ([b10948a](https://github.com/celluloid-camp/celluloid/commit/b10948a23adad81482a7ea7227f5e2c3e119b728))

### Bug Fixes

* improve regex pattern and add null checks for SDK loading ([f1153be](https://github.com/celluloid-camp/celluloid/commit/f1153bef1322011cd89d8c3df199fe9947ac221f))
* update annotation item and comment item ([a7b531b](https://github.com/celluloid-camp/celluloid/commit/a7b531bd59c4df70569dd2111dd44946e3ee15a8))
* update PeerTube player to use PlayerEntry structure ([29c0b34](https://github.com/celluloid-camp/celluloid/commit/29c0b34171c0becbab87d6e39122c8bf27128556))

## 3.5.0

### &nbsp;&nbsp;&nbsp;Features

- Enhance query client with mutation cache and error handling; update transcript processing to use French captions; add job status query to project router; make captionPath optional in PeerTubeCaption interface &nbsp;-&nbsp; by **Younes** [<samp>(b64e6)</samp>](https://github.com/celluloid-camp/celluloid/commit/b64e6fb)

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.1...staging)

## 3.4.1

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.0...staging)

## 3.4.0

### &nbsp;&nbsp;&nbsp;Features

- Enhance login and project grid components with session handling and error management &nbsp;-&nbsp; by **Younes** [<samp>(7f78c)</samp>](https://github.com/celluloid-camp/celluloid/commit/7f78ca0)
- Add manual time input fields to duration slider &nbsp;-&nbsp; by **Copilot** and **younes200** in https://github.com/celluloid-camp/celluloid/issues/341 [<samp>(5017e)</samp>](https://github.com/celluloid-camp/celluloid/commit/5017e51)
- Enhance duration slider with manual time input and validation. &nbsp;-&nbsp; by **Younes** [<samp>(c7bf5)</samp>](https://github.com/celluloid-camp/celluloid/commit/c7bf51d)
- Add My Playlists tab to user profile &nbsp;-&nbsp; by **Copilot** and **younes200** in https://github.com/celluloid-camp/celluloid/issues/343 [<samp>(9468f)</samp>](https://github.com/celluloid-camp/celluloid/commit/9468f23)
- Enhance user profile with My Projects and My Playlists tabs &nbsp;-&nbsp; by **Younes** [<samp>(761e6)</samp>](https://github.com/celluloid-camp/celluloid/commit/761e6ed)
- Add create playlist functionality with dialog and translations &nbsp;-&nbsp; by **Younes** [<samp>(916f8)</samp>](https://github.com/celluloid-camp/celluloid/commit/916f879)
- Integrate notifications system &nbsp;-&nbsp; by **Younes** [<samp>(b6fcf)</samp>](https://github.com/celluloid-camp/celluloid/commit/b6fcf49)
- Update environment variables for PostHog and Knock API integration &nbsp;-&nbsp; by **Younes** [<samp>(ddb27)</samp>](https://github.com/celluloid-camp/celluloid/commit/ddb27c3)
- Integrate Resend for email sending and update environment variables &nbsp;-&nbsp; by **Younes** [<samp>(dfe76)</samp>](https://github.com/celluloid-camp/celluloid/commit/dfe761a)

### &nbsp;&nbsp;&nbsp;Bug Fixes

- Fix create project error handling &nbsp;-&nbsp; by **Younes** [<samp>(5e163)</samp>](https://github.com/celluloid-camp/celluloid/commit/5e163c3)
- Update transcript generation messages in English and French locales for clarity &nbsp;-&nbsp; by **Younes** [<samp>(15bcf)</samp>](https://github.com/celluloid-camp/celluloid/commit/15bcfd0)
- Update French translation for video transcript message &nbsp;-&nbsp; by **Younes** [<samp>(7b786)</samp>](https://github.com/celluloid-camp/celluloid/commit/7b786cf)
- Specify that the transcript must be in French in the system prompt &nbsp;-&nbsp; by **Younes** [<samp>(5520d)</samp>](https://github.com/celluloid-camp/celluloid/commit/5520d48)
- Specify that the transcript must be in French in the system prompt &nbsp;-&nbsp; by **Younes** in https://github.com/celluloid-camp/celluloid/issues/370 [<samp>(4c365)</samp>](https://github.com/celluloid-camp/celluloid/commit/4c36566)
- Update release workflow condition to remove push trigger &nbsp;-&nbsp; by **Younes** [<samp>(c2159)</samp>](https://github.com/celluloid-camp/celluloid/commit/c2159f1)

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.3.3...staging)

## 3.4.32

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.30...v3.4.31)

## 3.4.31

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.29...v3.4.30)

## 3.4.30

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.28...v3.4.29)

## 3.4.29

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.27...v3.4.28)

## 3.4.28

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.26...v3.4.27)

## 3.4.27

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.25...v3.4.26)

## 3.4.26

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.24...v3.4.25)

## 3.4.25

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.23...v3.4.24)

## 3.4.24

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.22...v3.4.23)

## 3.4.23

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.21...v3.4.22)

## 3.4.22

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.20...v3.4.21)

## 3.4.21

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.19...v3.4.20)

## 3.4.20

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.18...v3.4.19)

## 3.4.19

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.17...v3.4.18)

## 3.4.18

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.16...v3.4.17)

## 3.4.17

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.15...v3.4.16)

## 3.4.16

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.14...v3.4.15)

## 3.4.15

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.13...v3.4.14)

## 3.4.14

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.12...v3.4.13)

## 3.4.13

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.11...v3.4.12)

## 3.4.12

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.10...v3.4.11)

## 3.4.11

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.9...v3.4.10)

## 3.4.10

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.8...v3.4.9)

## 3.4.9

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.7...v3.4.8)

## 3.4.8

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.6...v3.4.7)

## 3.4.7

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.5...v3.4.6)

## 3.4.6

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.4...v3.4.5)

## 3.4.5

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.3...v3.4.4)

## 3.4.4

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.2...v3.4.3)

## 3.4.3

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.1...v3.4.2)

## 3.4.2

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.4.0...v3.4.1)

## 3.4.1

### &nbsp;&nbsp;&nbsp;Features

- Enhance login and project grid components with session handling and error management &nbsp;-&nbsp; by **Younes** [<samp>(7f78c)</samp>](https://github.com/celluloid-camp/celluloid/commit/7f78ca0)
- Add manual time input fields to duration slider &nbsp;-&nbsp; by **Copilot** and **younes200** in https://github.com/celluloid-camp/celluloid/issues/341 [<samp>(5017e)</samp>](https://github.com/celluloid-camp/celluloid/commit/5017e51)
- Enhance duration slider with manual time input and validation. &nbsp;-&nbsp; by **Younes** [<samp>(c7bf5)</samp>](https://github.com/celluloid-camp/celluloid/commit/c7bf51d)
- Add My Playlists tab to user profile &nbsp;-&nbsp; by **Copilot** and **younes200** in https://github.com/celluloid-camp/celluloid/issues/343 [<samp>(9468f)</samp>](https://github.com/celluloid-camp/celluloid/commit/9468f23)
- Enhance user profile with My Projects and My Playlists tabs &nbsp;-&nbsp; by **Younes** [<samp>(761e6)</samp>](https://github.com/celluloid-camp/celluloid/commit/761e6ed)
- Add create playlist functionality with dialog and translations &nbsp;-&nbsp; by **Younes** [<samp>(916f8)</samp>](https://github.com/celluloid-camp/celluloid/commit/916f879)
- Integrate notifications system &nbsp;-&nbsp; by **Younes** [<samp>(b6fcf)</samp>](https://github.com/celluloid-camp/celluloid/commit/b6fcf49)
- Update environment variables for PostHog and Knock API integration &nbsp;-&nbsp; by **Younes** [<samp>(ddb27)</samp>](https://github.com/celluloid-camp/celluloid/commit/ddb27c3)
- Integrate Resend for email sending and update environment variables &nbsp;-&nbsp; by **Younes** [<samp>(dfe76)</samp>](https://github.com/celluloid-camp/celluloid/commit/dfe761a)

### &nbsp;&nbsp;&nbsp;Bug Fixes

- Fix create project error handling &nbsp;-&nbsp; by **Younes** [<samp>(5e163)</samp>](https://github.com/celluloid-camp/celluloid/commit/5e163c3)
- Update transcript generation messages in English and French locales for clarity &nbsp;-&nbsp; by **Younes** [<samp>(15bcf)</samp>](https://github.com/celluloid-camp/celluloid/commit/15bcfd0)
- Update French translation for video transcript message &nbsp;-&nbsp; by **Younes** [<samp>(7b786)</samp>](https://github.com/celluloid-camp/celluloid/commit/7b786cf)
- Specify that the transcript must be in French in the system prompt &nbsp;-&nbsp; by **Younes** [<samp>(5520d)</samp>](https://github.com/celluloid-camp/celluloid/commit/5520d48)
- Specify that the transcript must be in French in the system prompt &nbsp;-&nbsp; by **Younes** in https://github.com/celluloid-camp/celluloid/issues/370 [<samp>(4c365)</samp>](https://github.com/celluloid-camp/celluloid/commit/4c36566)

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.3.3...v3.4.0)

## 3.4.0

### &nbsp;&nbsp;&nbsp;Features

- Enhance login and project grid components with session handling and error management &nbsp;-&nbsp; by **Younes** [<samp>(7f78c)</samp>](https://github.com/celluloid-camp/celluloid/commit/7f78ca0)
- Add manual time input fields to duration slider &nbsp;-&nbsp; by **Copilot** and **younes200** in https://github.com/celluloid-camp/celluloid/issues/341 [<samp>(5017e)</samp>](https://github.com/celluloid-camp/celluloid/commit/5017e51)
- Enhance duration slider with manual time input and validation. &nbsp;-&nbsp; by **Younes** [<samp>(c7bf5)</samp>](https://github.com/celluloid-camp/celluloid/commit/c7bf51d)
- Add My Playlists tab to user profile &nbsp;-&nbsp; by **Copilot** and **younes200** in https://github.com/celluloid-camp/celluloid/issues/343 [<samp>(9468f)</samp>](https://github.com/celluloid-camp/celluloid/commit/9468f23)
- Enhance user profile with My Projects and My Playlists tabs &nbsp;-&nbsp; by **Younes** [<samp>(761e6)</samp>](https://github.com/celluloid-camp/celluloid/commit/761e6ed)
- Add create playlist functionality with dialog and translations &nbsp;-&nbsp; by **Younes** [<samp>(916f8)</samp>](https://github.com/celluloid-camp/celluloid/commit/916f879)
- Integrate notifications system &nbsp;-&nbsp; by **Younes** [<samp>(b6fcf)</samp>](https://github.com/celluloid-camp/celluloid/commit/b6fcf49)
- Update environment variables for PostHog and Knock API integration &nbsp;-&nbsp; by **Younes** [<samp>(ddb27)</samp>](https://github.com/celluloid-camp/celluloid/commit/ddb27c3)
- Integrate Resend for email sending and update environment variables &nbsp;-&nbsp; by **Younes** [<samp>(dfe76)</samp>](https://github.com/celluloid-camp/celluloid/commit/dfe761a)

### &nbsp;&nbsp;&nbsp;Bug Fixes

- Fix create project error handling &nbsp;-&nbsp; by **Younes** [<samp>(5e163)</samp>](https://github.com/celluloid-camp/celluloid/commit/5e163c3)
- Update transcript generation messages in English and French locales for clarity &nbsp;-&nbsp; by **Younes** [<samp>(15bcf)</samp>](https://github.com/celluloid-camp/celluloid/commit/15bcfd0)
- Update French translation for video transcript message &nbsp;-&nbsp; by **Younes** [<samp>(7b786)</samp>](https://github.com/celluloid-camp/celluloid/commit/7b786cf)
- Specify that the transcript must be in French in the system prompt &nbsp;-&nbsp; by **Younes** [<samp>(5520d)</samp>](https://github.com/celluloid-camp/celluloid/commit/5520d48)
- Specify that the transcript must be in French in the system prompt &nbsp;-&nbsp; by **Younes** in https://github.com/celluloid-camp/celluloid/issues/370 [<samp>(4c365)</samp>](https://github.com/celluloid-camp/celluloid/commit/4c36566)

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.3.3...staging)

## 3.3.3

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.3.2...3.3.3)

## 3.3.2

### &nbsp;&nbsp;&nbsp;Bug Fixes

- Fix create project error handling &nbsp;-&nbsp; by **Younes** in https://github.com/celluloid-camp/celluloid/issues/334 [<samp>(e7f58)</samp>](https://github.com/celluloid-camp/celluloid/commit/e7f582a)

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.3.1...3.3.2)

## 3.3.1

*No significant changes*

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.3.0...3.3.1)

## 3.3.0

### &nbsp;&nbsp;&nbsp;Features

- Add search filter input to users/projects table &nbsp;-&nbsp; by **Achraf** [<samp>(36f33)</samp>](https://github.com/celluloid-camp/celluloid/commit/36f3315)
- Video analysis based on vision.celluloid.me &nbsp;-&nbsp; by **Younes** in https://github.com/celluloid-camp/celluloid/issues/326 [<samp>(7ef38)</samp>](https://github.com/celluloid-camp/celluloid/commit/7ef38e3)
- Add user page and send email on video analysis complete &nbsp;-&nbsp; by **Younes** in https://github.com/celluloid-camp/celluloid/issues/327 [<samp>(59aa1)</samp>](https://github.com/celluloid-camp/celluloid/commit/59aa1eb)
- Add STAGE variable for environment configuration in docker-bake.hcl &nbsp;-&nbsp; by **Younes** [<samp>(e9eed)</samp>](https://github.com/celluloid-camp/celluloid/commit/e9eed2f)
- **README**:
  - Add Erwan Queffelec as initial tech contributor &nbsp;-&nbsp; by **Erwan Queffélec** in https://github.com/celluloid-camp/celluloid/issues/324 [<samp>(0201b)</samp>](https://github.com/celluloid-camp/celluloid/commit/0201bba)
  - Add Erwan Queffelec as initial tech contributor &nbsp;-&nbsp; by **Erwan Queffélec** in https://github.com/celluloid-camp/celluloid/issues/324 [<samp>(a30ac)</samp>](https://github.com/celluloid-camp/celluloid/commit/a30ac95)

### &nbsp;&nbsp;&nbsp;Bug Fixes

- Change context annotation issue &nbsp;-&nbsp; by **Younes** in https://github.com/celluloid-camp/celluloid/issues/321 [<samp>(067d1)</samp>](https://github.com/celluloid-camp/celluloid/commit/067d12d)
- Remove unused title &nbsp;-&nbsp; by **Younes** [<samp>(5a0bd)</samp>](https://github.com/celluloid-camp/celluloid/commit/5a0bd25)
- Allow video analysis read without session &nbsp;-&nbsp; by **Younes** [<samp>(c107e)</samp>](https://github.com/celluloid-camp/celluloid/commit/c107ef1)
- Change context annotation issue &nbsp;-&nbsp; by **Younes** in https://github.com/celluloid-camp/celluloid/issues/321 [<samp>(835ef)</samp>](https://github.com/celluloid-camp/celluloid/commit/835ef87)

##### &nbsp;&nbsp;&nbsp;&nbsp;[View changes on GitHub](https://github.com/celluloid-camp/celluloid/compare/v3.2.0...staging)
