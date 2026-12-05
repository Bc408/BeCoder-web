import { product } from '../content/product.ts';

const setupName = /^BeCoderSetup-x64-\d+\.\d+\.\d+\.exe$/i;
const repository = new URL(product.repositoryUrl);
const downloadPath = `${repository.pathname}/releases/download/`;

export function selectSetupAsset(release: unknown): string | undefined {
  if (typeof release !== 'object' || release === null || !('assets' in release) || !Array.isArray(release.assets)) {
    return;
  }

  const installers = release.assets.filter(
    (asset): asset is { name: string; browser_download_url?: unknown } =>
      typeof asset === 'object' && asset !== null && 'name' in asset &&
      typeof asset.name === 'string' && setupName.test(asset.name),
  );
  if (installers.length !== 1) return;

  const [{ name, browser_download_url: url }] = installers;
  if (typeof url !== 'string') return;

  const parsed = URL.parse(url);
  if (!parsed || parsed.origin !== repository.origin || parsed.username || parsed.password ||
      !parsed.pathname.startsWith(downloadPath)) return;

  const [tag, assetName, trailing] = parsed.pathname.slice(downloadPath.length).split('/');
  if (tag && assetName === name && trailing === undefined) return parsed.href;
}
