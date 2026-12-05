const repositoryUrl = 'https://github.com/Bc408/BeCoder-IDE';
const productDocs = `${repositoryUrl}/blob/v2.3.0`;

export const product = {
  name: 'BeCoder',
  title: 'BeCoder — Windows C/C++ 学习与竞赛编辑器',
  repositoryUrl,
  latestReleaseUrl: `${repositoryUrl}/releases/latest`,
  releaseHistoryUrl: `${repositoryUrl}/releases`,
  releaseApiUrl: 'https://api.github.com/repos/Bc408/BeCoder-IDE/releases/latest',
  guideUrl: `${productDocs}/docs/getting-started.md`,
  ojConnectGuideUrl: `${productDocs}/extensions/becoder.oj-connect/README.md`,
  beaconGuideUrl: `${productDocs}/extensions/becoder.beacon/README.md`,
  licenseUrl: `${productDocs}/LICENSE`,
  thirdPartyLicensesUrl: `${productDocs}/licenses/README.md`,
  platform: 'Windows x64',
  description: 'BeCoder 是为 Windows 准备的 C/C++ 学习与竞赛编辑器。安装即可运行，围绕同一份源码看题、测样例、主动提交并查看评测。',
} as const;
