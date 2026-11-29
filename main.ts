// "The World Today" — 2026 年 11 月 29 日星期日。
// make.fun 赏金 "Sum up 29 November's world news in one image" 的参赛作品。
//
// 评委打分的图片就是本目录下的 entry.png。
// 这个脚本只做一件事：把它原样复制到评委指定的输出目录，
// 不联网、不画图，所以每次运行写出的字节都完全相同。

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const dest = join(outDir, "entry.png");
copyFileSync(source, dest);

console.log(`Wrote ${dest}`);

// 校验复制是否完整：把源文件和输出文件都读回来，逐字节比对，
// 有任何差异就直接报错退出；再算输出文件的 sha256 并打印出来，
// 方便和源文件的哈希值核对。
const original = readFileSync(source);
const copied = readFileSync(dest);
if (original.length !== copied.length || !original.equals(copied)) {
  throw new Error("output file differs from entry.png");
}

const digest = createHash("sha256").update(copied).digest("hex");
console.log(`Copied ${copied.length} bytes to ${dest}`);
console.log(`sha256 ${digest}`);
console.log("Verified: output is byte-identical to entry.png");
