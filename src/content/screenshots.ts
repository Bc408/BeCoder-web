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
  run: screenshot('run', 2878, 1720, 'BeCoder 运行 p1001.cpp，BC 面板显示编译成功、输入和程序输出', 1150, 450),
  notebook: screenshot('notebook', 2878, 1720, 'BeCoder NoteBook 中的 A+B 解题说明、C++ 程序块、测试输入和运行输出', 1202, 1410),
  beacon: screenshot('beacon', 2878, 1720, 'BeCoder 中的 C++ 源码与 Beacon 解释 A+B 题的输入、输出和边界条件', 1215, 850),
  problem: screenshot('problem', 2878, 1720, 'BeCoder 中洛谷 P1001 的题面与 C++ 源码', 1270, 1288),
  cph: screenshot('cph', 2878, 1720, '洛谷 P1001 在 CPH 中的本地样例，输入 20 和 30，预期与实际输出均为 50', 615, 592),
  verdict: screenshot('verdict', 2877, 1716, 'BeCoder 中洛谷 P1001 一次线上提交的 Accepted 状态与通过的测试点', 1100, 1217),
};

export const smallScreenshotMedia = '(max-width: 640px)';
export const smallScreenshotSizes = 'calc(100vw - 52px)';

export const featureScreenshotSizes = '(max-width: 900px) calc(100vw - 66px), (max-width: 1240px) 60vw, 740px';

export const heroScreenshot = {
  ...screenshots.problem,
  imageSizes: '(max-width: 900px) calc(100vw - 88px), (max-width: 1240px) calc(100vw - 144px), 1090px',
  mobileCrop: {
    srcset: webpCandidates('hero-mobile', [480, 760]),
    width: 2330,
    height: 747,
  },
};
