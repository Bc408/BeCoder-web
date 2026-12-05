const base = `${import.meta.env.BASE_URL}screenshots/2.3.0/`;

function webpCandidates(name: string, widths: readonly number[]) {
  return widths.map((width) => `${base}${name}-${width}.webp ${width}w`).join(', ');
}

function screenshot(name: string, width: number, height: number, alt: string, cropWidth: number, cropHeight: number) {
  return {
    imageSrc: `${base}${name}.png`,
    imageWidth: width,
    imageHeight: height,
    imageAlt: alt,
    imageWebpSrcset: webpCandidates(name, [768, 1280, 1920]),
    mobileCrop: {
      srcset: webpCandidates(`${name}-mobile`, [480, 760]),
      width: cropWidth,
      height: cropHeight,
    },
  };
}

export const screenshots = {
  problem: screenshot('problem', 2878, 1720, 'BeCoder 中洛谷 P1001 的题面与 C++ 源码', 1270, 1288),
  cph: screenshot('cph', 2878, 1720, '洛谷 P1001 在 CPH 中的本地样例，输入 20 和 30，预期与实际输出均为 50', 615, 592),
  verdict: screenshot('verdict', 2877, 1716, 'BeCoder 中洛谷 P1001 一次线上提交的 Accepted 状态与通过的测试点', 1100, 1217),
};

export const smallScreenshotMedia = '(max-width: 640px)';
export const smallScreenshotSizes = 'calc(100vw - 52px)';

export const heroScreenshot = {
  ...screenshots.problem,
  imageSizes: '(max-width: 900px) calc(100vw - 88px), (max-width: 1240px) calc(100vw - 144px), 1090px',
  mobileCrop: {
    srcset: webpCandidates('hero-mobile', [480, 760]),
    width: 2330,
    height: 747,
  },
};
