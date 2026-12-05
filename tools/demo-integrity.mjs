#!/usr/bin/env node
/**
 * vapor-ui H5 demo 产物完整性检查
 *
 * 用途：校验 docs/public/demo（或任意 H5 产物目录）是否是一个「干净」的构建结果：
 *   1. index.html 存在；
 *   2. index.html 直接引用的资源都存在；
 *   3. assets/ 下没有未被引用、也没有被其它可达文件引用的残留 hash 文件；
 *   4. 其它目录里的未引用文件只告警（static / uni_modules 可能由运行时代码按路径加载）。
 *
 * 判定方式：从 index.html 出发，对文本资源（html/js/css/json/svg）做传递性可达分析。
 * 某个文件只要其文件名出现在可达文件中，就视为被引用。Vite 的 chunk、CSS、字体
 * 引用都会在产物里保留完整文件名，因此这种方式能可靠地发现「多次构建累积下来的旧 hash 文件」。
 *
 * 用法：
 *   node tools/demo-integrity.mjs                # 检查 docs/public/demo
 *   node tools/demo-integrity.mjs <dir>          # 检查指定目录
 *
 * 退出码：0 = 通过；1 = 存在缺失引用或 assets/ 残留。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_DEMO_DIR = path.join(ROOT, 'docs', 'public', 'demo');
const DEMO_BASE = '/vapor-ui/demo/';

/* 只有文本文件才需要读取内容做可达分析 */
const TEXT_FILE = /\.(?:html?|xhtml|js|mjs|cjs|css|json|map|svg|xml|txt)$/i;

/** 递归列出目录下所有文件，返回相对路径（统一用 / 分隔） */
function walk(dir, base = dir, out = []) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const abs = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			walk(abs, base, out);
		} else if (entry.isFile()) {
			out.push(path.relative(base, abs).split(path.sep).join('/'));
		}
	}
	return out;
}

/** 去掉 URL 的 query / hash 部分 */
function stripQuery(ref) {
	return ref.split('#')[0].split('?')[0];
}

/** 判断是否外部 URL */
function isExternal(ref) {
	return /^(?:[a-z]+:)?\/\//i.test(ref) || /^(?:data|blob|mailto|tel):/i.test(ref);
}

/**
 * 检查一个 demo 目录。
 * @param {string} dir 目录绝对路径
 * @returns {{ errors: string[], warnings: string[], files: string[], reachable: Set<string> }}
 */
export function checkDemoDir(dir) {
	const errors = [];
	const warnings = [];

	if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
		return { errors: [`目录不存在: ${dir}`], warnings, files: [], reachable: new Set() };
	}

	const files = walk(dir);
	const fileSet = new Set(files);

	if (!fileSet.has('index.html')) {
		return { errors: ['缺少 index.html'], warnings, files, reachable: new Set() };
	}

	/* 文件名 -> 相对路径列表。理论上 hash 产物文件名唯一，这里仍按列表处理 */
	const byName = new Map();
	for (const rel of files) {
		const name = path.posix.basename(rel);
		if (!byName.has(name)) byName.set(name, []);
		byName.get(name).push(rel);
	}

	const textCache = new Map();
	function readText(rel) {
		if (textCache.has(rel)) return textCache.get(rel);
		let text = '';
		if (TEXT_FILE.test(rel)) {
			try {
				text = fs.readFileSync(path.join(dir, rel), 'utf8');
			} catch {
				text = '';
			}
		}
		textCache.set(rel, text);
		return text;
	}

	/* 从 index.html 做传递性可达分析 */
	const reachable = new Set(['index.html']);
	const queue = ['index.html'];
	while (queue.length > 0) {
		const current = queue.shift();
		const content = readText(current);
		if (!content) continue;

		for (const [name, rels] of byName) {
			/* 已全部可达则跳过（assets 下同名文件通常只有一个） */
			if (rels.every((rel) => reachable.has(rel))) continue;
			if (!content.includes(name)) continue;
			for (const rel of rels) {
				if (!reachable.has(rel)) {
					reachable.add(rel);
					queue.push(rel);
				}
			}
		}
	}

	/* 校验 index.html 的直接引用是否存在 */
	const indexHtml = readText('index.html');
	const refs = [...indexHtml.matchAll(/(?:src|href)\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);
	for (const raw of refs) {
		if (isExternal(raw) || raw.startsWith('#') || raw === '') continue;

		let ref = stripQuery(raw);
		if (ref.startsWith(DEMO_BASE)) {
			ref = ref.slice(DEMO_BASE.length);
		} else if (ref.startsWith('/')) {
			/* 站点根路径不归 demo 目录管，跳过 */
			continue;
		} else {
			ref = ref.replace(/^\.\//, '');
		}

		if (!fileSet.has(ref)) {
			errors.push(`index.html 引用了不存在的文件: ${raw}`);
		}
	}

	/* assets/ 下未达成的文件视为旧构建残留，直接阻断 */
	const dead = files.filter((rel) => rel !== 'index.html' && !reachable.has(rel));
	const deadAssets = dead.filter((rel) => rel.startsWith('assets/'));
	const deadOthers = dead.filter((rel) => !rel.startsWith('assets/'));

	if (deadAssets.length > 0) {
		errors.push(
			`assets/ 下存在 ${deadAssets.length} 个未被引用的残留文件（每次构建必须先清空输出目录）:\n` +
				deadAssets.map((rel) => `  - ${rel}`).join('\n')
		);
	}

	if (deadOthers.length > 0) {
		warnings.push(
			`存在 ${deadOthers.length} 个未被引用的非 assets 文件（可能是运行时按路径加载，未阻断）:\n` +
				deadOthers.map((rel) => `  - ${rel}`).join('\n')
		);
	}

	return { errors, warnings, files, reachable };
}

/** 统计目录文件数与字节数 */
function summarize(dir, files) {
	let bytes = 0;
	for (const rel of files) {
		try {
			bytes += fs.statSync(path.join(dir, rel)).size;
		} catch {
			/* ignore */
		}
	}
	return { count: files.length, bytes };
}

/* 作为 CLI 直接运行 */
const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
	const target = path.resolve(process.argv[2] || DEFAULT_DEMO_DIR);
	const result = checkDemoDir(target);
	const { count, bytes } = summarize(target, result.files);

	for (const warning of result.warnings) {
		console.warn(`⚠️  ${warning}`);
	}

	if (result.errors.length > 0) {
		console.error(`❌ H5 demo 完整性检查失败: ${target}`);
		for (const error of result.errors) console.error(`   ${error}`);
		process.exitCode = 1;
	} else {
		console.log(
			`✅ H5 demo 完整性检查通过: ${count} 个文件，` +
				`${(bytes / 1024 / 1024).toFixed(2)} MB，无残留 assets`
		);
	}
}
