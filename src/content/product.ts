const repositoryUrl = 'https://github.com/Bc408/BeCoder-IDE';
const productDocs = `${repositoryUrl}/blob/v2.3.0`;

export const product = {
  name: 'BeCoder',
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
  description: '专注竞赛编程的 Windows C/C++ 编辑器。自包含，默认就绪。',
} as const;
