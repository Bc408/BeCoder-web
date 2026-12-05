import assert from 'node:assert/strict';
import test from 'node:test';
import { selectSetupAsset } from '../src/download/select-setup-asset.ts';

const releasePath = 'https://github.com/Bc408/BeCoder-IDE/releases/download/v2.3.0/';
const setupName = 'BeCoderSetup-x64-2.3.0.exe';
const setupAsset = { name: setupName, browser_download_url: releasePath + setupName };
const otherExe = { name: 'unrelated.exe', browser_download_url: releasePath + 'unrelated.exe' };

test('selects the only Windows x64 Setup', () => {
  assert.equal(selectSetupAsset({ assets: [otherExe, setupAsset] }), setupAsset.browser_download_url);
  assert.equal(selectSetupAsset({ assets: [setupAsset, otherExe] }), setupAsset.browser_download_url);
});

test('declines missing or ambiguous assets', () => {
  assert.equal(selectSetupAsset({ assets: [otherExe] }), undefined);
  assert.equal(selectSetupAsset({ assets: [setupAsset, setupAsset] }), undefined);
  assert.equal(selectSetupAsset({ assets: [{ name: 'BeCoderSetup-arm64-2.3.0.exe' }] }), undefined);
});

test('declines malformed release data', () => {
  for (const release of [null, {}, { assets: {} }, { assets: [null] }]) {
    assert.equal(selectSetupAsset(release), undefined);
  }

  for (const url of [undefined, 'https://example.com/' + setupName, releasePath + 'unrelated.exe']) {
    assert.equal(selectSetupAsset({ assets: [{ name: setupName, browser_download_url: url }] }), undefined);
  }
  assert.equal(selectSetupAsset({ assets: [setupAsset, { name: setupName }] }), undefined);
});
