#!/usr/bin/env node
/**
 * TCGdex documentation i18n checker.
 *
 * Expected final state (18 languages: English root + 17 locales):
 *   - 37 English source pages under src/content/docs
 *   - exactly 17 locale directories, each with the same 37 paths/extensions
 *     -> 17 * 37 = 629 localized docs files
 *   - 37 + 629 = 666 docs files total
 *   - 18 i18n JSON files in src/content/i18n:
 *       en.json template + 17 normalized BCP-47 locale JSON files
 *   - template covers 28 Starlight core keys + 10 Pagefind keys +
 *     3 Expressive Code keys + 3 Sponsors keys = 44 keys
 *     (Starlight 0.34.8 declares 10 Pagefind i18n keys in its schema)
 *   - 18 * 37 + 1 (404.html) = 667 built HTML routes when dist/ exists
 *
 * Uses Node.js built-ins only. Paths are handled in a cross-platform way.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DOCS_DIR = path.join(ROOT, 'src', 'content', 'docs')
const I18N_DIR = path.join(ROOT, 'src', 'content', 'i18n')
const DIST_DIR = path.join(ROOT, 'dist')

const EXPECTED_ENGLISH_FILES = 37

// Contract mapping: docs directory slug -> normalized BCP-47 lang + i18n JSON filename.
const LOCALES = [
	{ dir: '', slug: 'root', lang: 'en', json: 'en.json' },
	{ dir: 'fr', slug: 'fr', lang: 'fr', json: 'fr.json' },
	{ dir: 'es', slug: 'es', lang: 'es', json: 'es.json' },
	{ dir: 'es-mx', slug: 'es-mx', lang: 'es-MX', json: 'es-MX.json' },
	{ dir: 'it', slug: 'it', lang: 'it', json: 'it.json' },
	{ dir: 'pt', slug: 'pt', lang: 'pt', json: 'pt.json' },
	{ dir: 'pt-br', slug: 'pt-br', lang: 'pt-BR', json: 'pt-BR.json' },
	{ dir: 'pt-pt', slug: 'pt-pt', lang: 'pt-PT', json: 'pt-PT.json' },
	{ dir: 'de', slug: 'de', lang: 'de', json: 'de.json' },
	{ dir: 'nl', slug: 'nl', lang: 'nl', json: 'nl.json' },
	{ dir: 'pl', slug: 'pl', lang: 'pl', json: 'pl.json' },
	{ dir: 'ru', slug: 'ru', lang: 'ru', json: 'ru.json' },
	{ dir: 'ja', slug: 'ja', lang: 'ja', json: 'ja.json' },
	{ dir: 'ko', slug: 'ko', lang: 'ko', json: 'ko.json' },
	{ dir: 'zh-tw', slug: 'zh-tw', lang: 'zh-TW', json: 'zh-TW.json' },
	{ dir: 'id', slug: 'id', lang: 'id', json: 'id.json' },
	{ dir: 'th', slug: 'th', lang: 'th', json: 'th.json' },
	{ dir: 'zh-cn', slug: 'zh-cn', lang: 'zh-CN', json: 'zh-CN.json' },
]
const NON_ROOT_LOCALES = LOCALES.filter((locale) => locale.dir)
const LOCALE_BY_DIR = new Map(NON_ROOT_LOCALES.map((locale) => [locale.dir, locale]))

const EXPECTED_LOCALE_COUNT = NON_ROOT_LOCALES.length
const EXPECTED_LOCALIZED_FILES = EXPECTED_LOCALE_COUNT * EXPECTED_ENGLISH_FILES
const EXPECTED_DOCS_TOTAL = EXPECTED_ENGLISH_FILES + EXPECTED_LOCALIZED_FILES
const EXPECTED_HTML_ROUTES = EXPECTED_DOCS_TOTAL + 1

const STARLIGHT_CORE_KEYS = [
	'skipLink.label',
	'search.label',
	'search.ctrlKey',
	'search.cancelLabel',
	'search.devWarning',
	'themeSelect.accessibleLabel',
	'themeSelect.dark',
	'themeSelect.light',
	'themeSelect.auto',
	'languageSelect.accessibleLabel',
	'menuButton.accessibleLabel',
	'sidebarNav.accessibleLabel',
	'tableOfContents.onThisPage',
	'tableOfContents.overview',
	'i18n.untranslatedContent',
	'page.editLink',
	'page.lastUpdated',
	'page.previousLink',
	'page.nextLink',
	'page.draft',
	'404.text',
	'aside.note',
	'aside.tip',
	'aside.caution',
	'aside.danger',
	'fileTree.directory',
	'builtWithStarlight.label',
	'heading.anchorLabel',
]
const PAGEFIND_KEYS = [
	'pagefind.clear_search',
	'pagefind.load_more',
	'pagefind.search_label',
	'pagefind.filters_label',
	'pagefind.zero_results',
	'pagefind.many_results',
	'pagefind.one_result',
	'pagefind.alt_search',
	'pagefind.search_suggestion',
	'pagefind.searching',
]
const EXPRESSIVE_CODE_KEYS = [
	'expressiveCode.copyButtonCopied',
	'expressiveCode.copyButtonTooltip',
	'expressiveCode.terminalWindowFallbackTitle',
]
const SPONSOR_KEYS = ['sponsors.title', 'sponsors.cta', 'sponsors.logoAlt']
const EXPECTED_I18N_KEYS = [
	...STARLIGHT_CORE_KEYS,
	...PAGEFIND_KEYS,
	...EXPRESSIVE_CODE_KEYS,
	...SPONSOR_KEYS,
]
const EXPECTED_I18N_KEY_SET = new Set(EXPECTED_I18N_KEYS)

const EXPECTED_PLACEHOLDERS = {
	'heading.anchorLabel': ['{{title}}'],
	'pagefind.zero_results': ['[SEARCH_TERM]'],
	'pagefind.many_results': ['[COUNT]', '[SEARCH_TERM]'],
	'pagefind.one_result': ['[COUNT]', '[SEARCH_TERM]'],
	'pagefind.alt_search': ['[SEARCH_TERM]', '[DIFFERENT_TERM]'],
	'pagefind.search_suggestion': ['[SEARCH_TERM]'],
	'pagefind.searching': ['[SEARCH_TERM]'],
	'sponsors.logoAlt': ['{{name}}'],
}

const TRANSLATABLE_FRONTMATTER_KEYS = new Set([
	'title',
	'description',
	'tagline',
	'alt',
	'text',
	'content',
])
const ASSET_FRONTMATTER_KEYS = new Set(['dark', 'light', 'file'])
const FRONTMATTER_LINK_KEYS = new Set(['link'])
const TRANSLATABLE_COMPONENT_ATTRS = new Set([
	'title',
	'label',
	'text',
	'alt',
	'aria-label',
	'aria-description',
	'placeholder',
	'description',
])
const LINK_ATTRS = new Set(['href', 'link', 'to'])
const ASSET_ATTRS = new Set(['src'])
const ID_ATTRS = new Set(['id'])

const FORBIDDEN_TOKENS = [
	{ label: 'v3', regex: /\bv3\b/i },
	{ label: 'avif', regex: /\bavif\b/i },
	{ label: 'openapi.yaml', regex: /openapi\.yaml/i },
]

const CATEGORY_ORDER = [
	'source-path-parity',
	'frontmatter',
	'fenced-code',
	'imports',
	'inline-code',
	'components',
	'tables',
	'internal-links',
	'anchors',
	'i18n-json',
	'placeholders',
	'forbidden-tokens',
	'built-html',
]

const errors = new Map(CATEGORY_ORDER.map((category) => [category, []]))
const notes = []

function addError(category, message) {
	if (!errors.has(category)) errors.set(category, [])
	errors.get(category).push(message)
}

function toPosix(value) {
	return value.split(path.sep).join('/')
}

function relPosix(base, full) {
	return toPosix(path.relative(base, full))
}

function readText(file) {
	// Normalize line endings so the checks behave the same on Windows and Unix.
	return fs.readFileSync(file, 'utf8').replace(/\r\n?/g, '\n')
}

function walkFiles(dir) {
	if (!fs.existsSync(dir)) return []
	const out = []
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name)
		if (entry.isDirectory()) out.push(...walkFiles(full))
		else if (entry.isFile()) out.push(full)
	}
	return out
}

function lineAt(text, index) {
	let line = 1
	for (let i = 0; i < index && i < text.length; i++) if (text[i] === '\n') line++
	return line
}

function firstDifference(expected, actual) {
	const max = Math.max(expected.length, actual.length)
	for (let i = 0; i < max; i++) {
		if (expected[i] !== actual[i]) {
			return { index: i, expected: expected[i], actual: actual[i] }
		}
	}
	return null
}

function short(value, max = 120) {
	const text = value === undefined ? '<missing>' : JSON.stringify(value)
	return text.length > max ? `${text.slice(0, max - 1)}…` : text
}

function compareStringLists(category, file, expected, actual, what) {
	if (expected.length !== actual.length) {
		addError(
			category,
			`${file}: ${what} count differs from English (expected ${expected.length}, got ${actual.length})`
		)
	}
	const diff = firstDifference(expected, actual)
	if (diff) {
		addError(
			category,
			`${file}: ${what} #${diff.index + 1} differs from English (expected ${short(diff.expected)}, got ${short(diff.actual)})`
		)
	}
}

/* -------------------------------------------------------------------------- */
/* Markdown / MDX scanning helpers                                            */
/* -------------------------------------------------------------------------- */

function splitFrontmatter(text) {
	const match = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/)
	if (!match) return { frontmatter: null, body: text, bodyLineOffset: 0 }
	const body = text.slice(match[0].length)
	return {
		frontmatter: match[1],
		body,
		bodyLineOffset: match[0].split('\n').length - 1,
	}
}

function maskSpanWithNewlines(text, start, end) {
	let replacement = ''
	for (let i = start; i < end; i++) replacement += text[i] === '\n' ? '\n' : ' '
	return replacement
}

function maskRegexPreservingNewlines(text, regex) {
	return text.replace(regex, (match) => maskSpanWithNewlines(match, 0, match.length))
}

function extractFencedBlocks(body, bodyLineOffset) {
	const lines = body.split('\n')
	const blocks = []
	const maskedLines = [...lines]
	let i = 0
	while (i < lines.length) {
		const line = lines[i]
		const open = line.match(/^([ \t]*)(`{3,}|~{3,})(.*)$/)
		if (!open) {
			i++
			continue
		}
		const indent = open[1]
		const fence = open[2]
		const fenceChar = fence[0]
		const info = open[3].trim()
		const start = i
		const inner = []
		i++
		let closed = false
		while (i < lines.length) {
			const close = lines[i].match(/^[ \t]*(`{3,}|~{3,})[ \t]*$/)
			if (close && close[1][0] === fenceChar && close[1].length >= fence.length) {
				closed = true
				break
			}
			let contentLine = lines[i]
			if (indent && contentLine.startsWith(indent)) contentLine = contentLine.slice(indent.length)
			inner.push(contentLine)
			i++
		}
		const end = closed ? i : lines.length - 1
		for (let j = start; j <= end; j++) maskedLines[j] = ''
		blocks.push({
			startLine: bodyLineOffset + start + 1,
			info,
			content: inner.join('\n'),
			closed,
		})
		if (!closed) break
		i++
	}
	return { blocks, maskedBody: maskedLines.join('\n') }
}

function maskComments(text) {
	let out = maskRegexPreservingNewlines(text, /\{\/\*[\s\S]*?\*\/\}/g)
	out = maskRegexPreservingNewlines(out, /<!--[\s\S]*?-->/g)
	return out
}

function extractInlineCode(text) {
	const spans = []
	let out = ''
	let i = 0
	while (i < text.length) {
		if (text[i] === '`' && text[i - 1] !== '\\') {
			let run = 1
			while (text[i + run] === '`') run++
			let j = i + run
			let found = -1
			while (j < text.length) {
				if (text[j] === '`' && text[j - 1] !== '\\') {
					let closeRun = 1
					while (text[j + closeRun] === '`') closeRun++
					if (closeRun === run) {
						found = j
						break
					}
					j += closeRun
				} else {
					j++
				}
			}
			if (found === -1) {
				out += text.slice(i, i + run)
				i += run
				continue
			}
			const value = text.slice(i + run, found)
			spans.push({ value, index: i })
			out += maskSpanWithNewlines(text, i, found + run)
			i = found + run
		} else {
			out += text[i]
			i++
		}
	}
	return { spans, masked: out }
}

function stripInlineMarkdownForHeading(text) {
	// Remove simple HTML tags but keep their text content.
	let value = text.replace(/<[^>]*>/g, '')
	// Markdown links/images -> label.
	value = value.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
	// Strip remaining formatting characters (slugger drops them anyway, but this
	// mirrors the text Astro extracts from heading children).
	value = value.replace(/[*~`]/g, '')
	return value
}

function slugBase(value) {
	return value
		.toLowerCase()
		.replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, '')
		.replace(/ /g, '-')
}

function createSlugger() {
	const occurrences = Object.create(null)
	return {
		slug(value) {
			let result = slugBase(value)
			const original = result
			while (Object.prototype.hasOwnProperty.call(occurrences, result)) {
				occurrences[original]++
				result = `${original}-${occurrences[original]}`
			}
			occurrences[result] = 0
			return result
		},
	}
}

function collectAnchors(fullText) {
	const { body } = splitFrontmatter(fullText)
	const { maskedBody } = extractFencedBlocks(body, 0)
	const withoutComments = maskComments(maskedBody)
	const { masked: withoutInlineCode } = extractInlineCode(withoutComments)
	const anchors = new Set(['_top'])

	// Explicit stable anchors / ids, including <a id="...">.
	const idRegex = /(?<![\w:-])id\s*=\s*(?:"([^"]*)"|'([^']*)')/g
	let idMatch
	while ((idMatch = idRegex.exec(withoutInlineCode))) {
		const id = idMatch[1] ?? idMatch[2]
		if (id) anchors.add(id)
	}

	// Heading ids generated the same way Astro's rehype-heading-ids does.
	const slugger = createSlugger()
	for (const line of withoutComments.split('\n')) {
		const heading = line.match(/^ {0,3}#{1,6}[ \t]+(.+?)[ \t]*#*[ \t]*$/)
		if (!heading) continue
		const headingText = stripInlineMarkdownForHeading(heading[1])
		let slug = slugger.slug(headingText)
		if (slug.endsWith('-')) slug = slug.slice(0, -1)
		anchors.add(slug)
	}
	return anchors
}

/* -------------------------------------------------------------------------- */
/* Frontmatter, code, imports, inline code, tables, components                */
/* -------------------------------------------------------------------------- */

function frontmatterLines(frontmatter) {
	return frontmatter.split('\n').map((raw, index) => ({
		raw: raw.replace(/[ \t]+$/, ''),
		line: index + 2, // line 1 is the opening ---
	}))
}

function structuralFrontmatterLines(frontmatter) {
	return frontmatterLines(frontmatter).filter(({ raw }) => {
		const trimmed = raw.trim()
		return trimmed.length > 0 && !trimmed.startsWith('#')
	})
}

function parseFrontmatterLine(raw) {
	const indentMatch = raw.match(/^([ \t]*)(- )?(.*)$/)
	const indent = (indentMatch?.[1] ?? '').replace(/\t/g, '  ')
	const dash = indentMatch?.[2] ?? ''
	const rest = indentMatch?.[3] ?? raw
	const keyMatch = rest.match(/^([A-Za-z0-9_-]+):(?:\s*(.*))?$/)
	if (keyMatch) {
		return {
			indent,
			dash,
			key: keyMatch[1],
			value: keyMatch[2] ?? '',
			hasKey: true,
		}
	}
	return { indent, dash, key: null, value: rest, hasKey: false }
}

function unquoteScalar(value) {
	const trimmed = value.trim()
	if (
		trimmed.length >= 2 &&
		((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
			(trimmed.startsWith("'") && trimmed.endsWith("'")))
	) {
		return trimmed.slice(1, -1)
	}
	return trimmed
}

function resolveAssetPath(filePath, value) {
	const scalar = unquoteScalar(value)
	if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(scalar) || scalar.startsWith('/')) return scalar
	return toPosix(path.relative(ROOT, path.resolve(path.dirname(filePath), scalar)))
}

function validateFrontmatter(englishFile, englishText, localizedFile, localizedText, localizedRel) {
	const en = splitFrontmatter(englishText)
	const loc = splitFrontmatter(localizedText)
	if (loc.frontmatter === null) {
		addError('frontmatter', `${localizedRel}: missing YAML frontmatter delimiters`)
		return
	}
	if (en.frontmatter === null) return
	const enLines = structuralFrontmatterLines(en.frontmatter)
	const locLines = structuralFrontmatterLines(loc.frontmatter)
	if (enLines.length !== locLines.length) {
		addError(
			'frontmatter',
			`${localizedRel}: frontmatter structure line count differs from English (expected ${enLines.length}, got ${locLines.length})`
		)
	}
	const count = Math.min(enLines.length, locLines.length)
	for (let i = 0; i < count; i++) {
		const enLine = enLines[i]
		const locLine = locLines[i]
		const enParsed = parseFrontmatterLine(enLine.raw)
		const locParsed = parseFrontmatterLine(locLine.raw)
		if (!enParsed.hasKey || !locParsed.hasKey) {
			if (enLine.raw !== locLine.raw) {
				addError(
					'frontmatter',
					`${localizedRel}: frontmatter line ${locLine.line} differs from English (expected ${short(enLine.raw)}, got ${short(locLine.raw)})`
				)
			}
			continue
		}
		if (
			enParsed.indent !== locParsed.indent ||
			enParsed.dash !== locParsed.dash ||
			enParsed.key !== locParsed.key ||
			(enParsed.value.trim() === '') !== (locParsed.value.trim() === '')
		) {
			addError(
				'frontmatter',
				`${localizedRel}: frontmatter structure at line ${locLine.line} differs from English (expected ${short(enLine.raw)}, got ${short(locLine.raw)})`
			)
			continue
		}
		const key = enParsed.key
		if (TRANSLATABLE_FRONTMATTER_KEYS.has(key)) {
			const scalar = unquoteScalar(locParsed.value)
			if (!scalar.trim()) {
				addError(
					'frontmatter',
					`${localizedRel}: translatable frontmatter field "${key}" is empty at line ${locLine.line}`
				)
			}
		} else if (ASSET_FRONTMATTER_KEYS.has(key)) {
			const enResolved = resolveAssetPath(englishFile, enParsed.value)
			const locResolved = resolveAssetPath(localizedFile, locParsed.value)
			if (enResolved !== locResolved) {
				addError(
					'frontmatter',
					`${localizedRel}: frontmatter asset path "${enParsed.key}" resolves to ${short(locResolved)} instead of ${short(enResolved)} (line ${locLine.line})`
				)
			}
		} else if (FRONTMATTER_LINK_KEYS.has(key)) {
			if (!unquoteScalar(locParsed.value).trim()) {
				addError(
					'frontmatter',
					`${localizedRel}: frontmatter link at line ${locLine.line} is empty`
				)
			}
		} else if (enLine.raw !== locLine.raw) {
			addError(
				'frontmatter',
				`${localizedRel}: non-translatable frontmatter line ${locLine.line} differs from English (expected ${short(enLine.raw)}, got ${short(locLine.raw)})`
			)
		}
	}
}

function extractImports(body, bodyLineOffset) {
	const { maskedBody } = extractFencedBlocks(body, bodyLineOffset)
	const commentsMasked = maskComments(maskedBody)
	const imports = []
	const lines = commentsMasked.split('\n')
	for (let i = 0; i < lines.length; i++) {
		if (/^\s*import\s+/.test(lines[i])) {
			imports.push({ value: lines[i].trim(), line: bodyLineOffset + i + 1 })
		}
	}
	return imports.map((item) => item.value)
}

function extractInlineCodeList(body, bodyLineOffset) {
	const { maskedBody } = extractFencedBlocks(body, bodyLineOffset)
	const commentsMasked = maskComments(maskedBody)
	return extractInlineCode(commentsMasked).spans.map((span) => span.value)
}

function splitTableRow(line) {
	let value = line.trim()
	if (value.startsWith('|')) value = value.slice(1)
	if (value.endsWith('|') && value[value.length - 2] !== '\\') value = value.slice(0, -1)
	const cells = []
	let current = ''
	for (let i = 0; i < value.length; i++) {
		const char = value[i]
		if (char === '\\' && i + 1 < value.length) {
			current += char + value[i + 1]
			i++
		} else if (char === '|') {
			cells.push(current.trim())
			current = ''
		} else {
			current += char
		}
	}
	cells.push(current.trim())
	return cells
}

function extractTables(body, bodyLineOffset) {
	const { maskedBody } = extractFencedBlocks(body, bodyLineOffset)
	const commentsMasked = maskComments(maskedBody)
	const withoutInlineCode = extractInlineCode(commentsMasked).masked
	const lines = withoutInlineCode.split('\n')
	const tables = []
	let current = null
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i]
		if (/^\s*\|/.test(line)) {
			if (!current) {
				current = { startLine: bodyLineOffset + i + 1, rows: [] }
				tables.push(current)
			}
			const cells = splitTableRow(line)
			const isSeparator = cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell.trim()))
			current.rows.push({ cells: cells.length, isSeparator, line: bodyLineOffset + i + 1 })
		} else {
			current = null
		}
	}
	return tables
}

function validateTables(localizedRel, enTables, locTables) {
	if (enTables.length !== locTables.length) {
		addError(
			'tables',
			`${localizedRel}: table count differs from English (expected ${enTables.length}, got ${locTables.length})`
		)
	}
	const tableCount = Math.min(enTables.length, locTables.length)
	for (let t = 0; t < tableCount; t++) {
		const enTable = enTables[t]
		const locTable = locTables[t]
		if (enTable.rows.length !== locTable.rows.length) {
			addError(
				'tables',
				`${localizedRel}: table #${t + 1} row count differs from English (expected ${enTable.rows.length}, got ${locTable.rows.length}, starts line ${locTable.startLine})`
			)
		}
		const rows = Math.min(enTable.rows.length, locTable.rows.length)
		for (let r = 0; r < rows; r++) {
			const enRow = enTable.rows[r]
			const locRow = locTable.rows[r]
			if (enRow.cells !== locRow.cells || enRow.isSeparator !== locRow.isSeparator) {
				addError(
					'tables',
					`${localizedRel}: table #${t + 1} row ${r + 1} structure differs from English (expected ${enRow.cells} columns${enRow.isSeparator ? ' separator' : ''}, got ${locRow.cells} columns${locRow.isSeparator ? ' separator' : ''}, line ${locRow.line})`
				)
			}
		}
	}
}

function isExternalLink(value) {
	return /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)
}

function parseAttributes(raw) {
	const attrs = []
	let i = 0
	while (i < raw.length) {
		while (i < raw.length && /\s/.test(raw[i])) i++
		if (i >= raw.length) break
		if (raw[i] === '/' && raw[i + 1] === '>') break
		if (raw[i] === '/' || raw[i] === '>') break
		if (raw[i] === '{') {
			// Spread attribute / expression; skip it.
			let depth = 0
			let quote = null
			while (i < raw.length) {
				const char = raw[i]
				if (quote) {
					if (char === quote && raw[i - 1] !== '\\') quote = null
				} else if (char === '"' || char === "'" || char === '`') {
					quote = char
				} else if (char === '{') depth++
				else if (char === '}') {
					depth--
					if (depth === 0) {
						i++
						break
					}
				}
				i++
			}
			continue
		}
		const nameStart = i
		while (i < raw.length && !/[\s=/>]/.test(raw[i])) i++
		const name = raw.slice(nameStart, i)
		if (!name) {
			i++
			continue
		}
		while (i < raw.length && /\s/.test(raw[i])) i++
		let valueRaw = null
		let value = null
		let quoted = false
		let braced = false
		if (raw[i] === '=') {
			i++
			while (i < raw.length && /\s/.test(raw[i])) i++
			const quote = raw[i]
			if (quote === '"' || quote === "'") {
				quoted = true
				i++
				const valueStart = i
				while (i < raw.length) {
					if (raw[i] === quote && raw[i - 1] !== '\\') break
					i++
				}
				valueRaw = raw.slice(valueStart, i)
				value = valueRaw
				if (raw[i] === quote) i++
			} else if (quote === '{') {
				braced = true
				const start = i
				let depth = 0
				let innerQuote = null
				while (i < raw.length) {
					const char = raw[i]
					if (innerQuote) {
						if (char === innerQuote && raw[i - 1] !== '\\') innerQuote = null
					} else if (char === '"' || char === "'" || char === '`') {
						innerQuote = char
					} else if (char === '{') depth++
					else if (char === '}') {
						depth--
						if (depth === 0) {
							i++
							break
						}
					}
					i++
				}
				valueRaw = raw.slice(start, i).trim()
				value = valueRaw
			} else {
				const start = i
				while (i < raw.length && !/[\s>]/.test(raw[i])) i++
				valueRaw = raw.slice(start, i)
				value = valueRaw
			}
		}
		attrs.push({ name, valueRaw, value, quoted, braced })
	}
	return attrs
}

function staticLiteralAttrValue(attr) {
	if (attr.value === null || attr.value === undefined) return null
	if (attr.quoted) return attr.value
	if (!attr.braced) return null
	const inner = attr.value.slice(1, -1).trim()
	const literal = inner.match(/^(?:"([^"]*)"|'([^']*)')$/)
	if (!literal) return null
	return literal[1] ?? literal[2] ?? ''
}

function removePureAnchorTags(text) {
	// Stable anchor declarations like `<a id="getting-started"></a>` (or
	// self-closing) may be added in localized content to keep hashes stable when
	// headings are translated. They participate in anchor checks, not component
	// structure parity.
	return text.replace(/<a\b([^>]*?)(?:\/>|>\s*<\/a>)/gi, (match, attrs) => {
		if (!/\bid\s*=/i.test(attrs)) return match
		const stripped = attrs
			.replace(/\bid\s*=\s*(?:"[^"]*"|'[^']*'|\{[^}]*\})/i, '')
			.trim()
		if (stripped !== '') return match
		return match.replace(/[^\n]/g, ' ')
	})
}

function extractTags(body, bodyLineOffset) {
	const { maskedBody } = extractFencedBlocks(body, bodyLineOffset)
	const commentsMasked = maskComments(maskedBody)
	const withoutInlineCode = extractInlineCode(commentsMasked).masked
	const text = removePureAnchorTags(withoutInlineCode)
	const tokens = []
	let i = 0
	while (i < text.length) {
		if (text[i] !== '<') {
			i++
			continue
		}
		if (/^<(?:https?:\/\/|mailto:)/i.test(text.slice(i)) || /^<[a-z][a-z0-9+.-]*:/i.test(text.slice(i))) {
			const end = text.indexOf('>', i + 1)
			i = end === -1 ? text.length : end + 1
			continue
		}
		let j = i + 1
		let closing = false
		if (text[j] === '/') {
			closing = true
			j++
		}
		const nameMatch = text.slice(j).match(/^[A-Za-z][\w.:-]*/)
		if (!nameMatch) {
			i++
			continue
		}
		const name = nameMatch[0]
		j += name.length
		let quote = null
		let braceDepth = 0
		while (j < text.length) {
			const char = text[j]
			if (quote) {
				if (char === quote && text[j - 1] !== '\\') quote = null
			} else if (char === '"' || char === "'" || char === '`') {
				quote = char
			} else if (char === '{') {
				braceDepth++
			} else if (char === '}') {
				if (braceDepth > 0) braceDepth--
			} else if (char === '>' && braceDepth === 0) {
				break
			}
			j++
		}
		if (j >= text.length) {
			i++
			continue
		}
		const full = text.slice(i, j + 1)
		const innerRaw = full.slice(closing ? name.length + 2 : name.length + 1, full.endsWith('/>') ? -2 : -1)
		const selfClosing = !closing && full.endsWith('/>')
		const kind = closing ? 'close' : selfClosing ? 'self' : 'open'
		const attrs = closing ? [] : parseAttributes(innerRaw)
		tokens.push({
			kind,
			name,
			attrs,
			line: bodyLineOffset + lineAt(text, i),
		})
		i = j + 1
	}
	return tokens
}

function quoteAttrValue(value) {
	if (value === null || value === undefined) return ''
	if (value.startsWith('{') && value.endsWith('}')) {
		const inner = value.slice(1, -1).trim()
		if (
			(inner.startsWith('"') && inner.endsWith('"')) ||
			(inner.startsWith("'") && inner.endsWith("'"))
		) {
			return inner.slice(1, -1)
		}
	}
	return value
}

function validateComponents(localizedRel, enTokens, locTokens, englishRel) {
	if (enTokens.length !== locTokens.length) {
		addError(
			'components',
			`${localizedRel}: component/markup tag count differs from English (expected ${enTokens.length}, got ${locTokens.length})`
		)
	}
	const count = Math.min(enTokens.length, locTokens.length)
	for (let i = 0; i < count; i++) {
		const en = enTokens[i]
		const loc = locTokens[i]
		if (en.kind !== loc.kind || en.name !== loc.name) {
			addError(
				'components',
				`${localizedRel}: component/markup tag #${i + 1} differs from English (expected <${en.kind === 'close' ? '/' : ''}${en.name}>, got <${loc.kind === 'close' ? '/' : ''}${loc.name}> at line ${loc.line})`
			)
			continue
		}
		const enAttrs = new Map(en.attrs.map((attr) => [attr.name, attr]))
		const locAttrs = new Map(loc.attrs.map((attr) => [attr.name, attr]))
		for (const enAttr of en.attrs) {
			const locAttr = locAttrs.get(enAttr.name)
			if (!locAttr) {
				addError(
					'components',
					`${localizedRel}: <${en.name}> missing attribute "${enAttr.name}" (line ${loc.line})`
				)
				continue
			}
			if (TRANSLATABLE_COMPONENT_ATTRS.has(enAttr.name)) {
				if (locAttr.value === null || !quoteAttrValue(locAttr.value).trim()) {
					addError(
						'components',
						`${localizedRel}: <${en.name}> translatable attribute "${enAttr.name}" is empty (line ${loc.line})`
					)
				}
				continue
			}
			if (ID_ATTRS.has(enAttr.name)) {
				if (locAttr.value === null || !quoteAttrValue(locAttr.value).trim()) {
					addError(
						'components',
						`${localizedRel}: <${en.name}> identifier attribute "${enAttr.name}" is empty (line ${loc.line})`
					)
				}
				continue
			}
			if (LINK_ATTRS.has(enAttr.name)) {
				const enValue = quoteAttrValue(enAttr.value ?? '')
				const locValue = quoteAttrValue(locAttr.value ?? '')
				if (isExternalLink(enValue) && enValue !== locValue) {
					addError(
						'components',
						`${localizedRel}: <${en.name}> external "${enAttr.name}" changed (expected ${short(enValue)}, got ${short(locValue)}, line ${loc.line})`
					)
				}
				continue
			}
			if (ASSET_ATTRS.has(enAttr.name)) {
				const enValue = quoteAttrValue(enAttr.value ?? '')
				const locValue = quoteAttrValue(locAttr.value ?? '')
				if (isExternalLink(enValue)) {
					if (enValue !== locValue) {
						addError(
							'components',
							`${localizedRel}: <${en.name}> external "${enAttr.name}" changed (expected ${short(enValue)}, got ${short(locValue)}, line ${loc.line})`
						)
					}
				} else {
					// Component asset values are relative to the document that contains
					// them, so resolve English and localized paths from their own files.
					const localizedFile = path.join(DOCS_DIR, localizedRel)
					const englishFile = path.join(DOCS_DIR, englishRel ?? localizedRel)
					const enResolved = resolveAssetPath(englishFile, enValue)
					const locResolved = resolveAssetPath(localizedFile, locValue)
					if (enResolved !== locResolved) {
						addError(
							'components',
							`${localizedRel}: <${en.name}> asset "${enAttr.name}" resolves to ${short(locResolved)} instead of ${short(enResolved)} (line ${loc.line})`
						)
					}
				}
				continue
			}
			const enValue = enAttr.value === null ? null : quoteAttrValue(enAttr.value)
			const locValue = locAttr.value === null ? null : quoteAttrValue(locAttr.value)
			if (enValue !== locValue) {
				addError(
					'components',
					`${localizedRel}: <${en.name}> attribute "${enAttr.name}" differs from English (expected ${short(enValue)}, got ${short(locValue)}, line ${loc.line})`
				)
			}
		}
		for (const locAttr of loc.attrs) {
			if (!enAttrs.has(locAttr.name)) {
				addError(
					'components',
					`${localizedRel}: <${en.name}> has unexpected attribute "${locAttr.name}" (line ${loc.line})`
				)
			}
		}
	}
}

/* -------------------------------------------------------------------------- */
/* Link and anchor checks                                                     */
/* -------------------------------------------------------------------------- */

function extractLinks(fullText, bodyOffsetIgnored) {
	const { frontmatter, body, bodyLineOffset } = splitFrontmatter(fullText)
	const links = []
	if (frontmatter !== null) {
		const lines = frontmatter.split('\n')
		for (let i = 0; i < lines.length; i++) {
			const match = lines[i].match(/^\s*(?:-\s*)?link:\s*(.+)$/)
			if (!match) continue
			const value = unquoteScalar(match[1]).trim()
			if (value) {
				links.push({
					value,
					line: i + 2,
					source: 'frontmatter',
				})
			}
		}
	}
	const { maskedBody } = extractFencedBlocks(body, bodyLineOffset)
	const commentsMasked = maskComments(maskedBody)
	const withoutInlineCode = extractInlineCode(commentsMasked).masked

	const markdownLinkRegex = /(!?)\[[^\]]*\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g
	let match
	while ((match = markdownLinkRegex.exec(withoutInlineCode))) {
		if (match[1] === '!') continue
		const value = match[2].trim()
		if (!value) continue
		links.push({
			value,
			line: bodyLineOffset + lineAt(withoutInlineCode, match.index),
			source: 'markdown',
		})
	}
	const refLinkRegex = /^\s*\[[^\]]+\]:\s*(\S+)/gm
	while ((match = refLinkRegex.exec(withoutInlineCode))) {
		links.push({
			value: match[1].trim(),
			line: bodyLineOffset + lineAt(withoutInlineCode, match.index),
			source: 'reference',
		})
	}
	const hrefRegex = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*["'`]([^"'`]*)["'`]\s*\})/g
	while ((match = hrefRegex.exec(withoutInlineCode))) {
		const value = (match[1] ?? match[2] ?? match[3] ?? '').trim()
		if (!value) continue
		links.push({
			value,
			line: bodyLineOffset + lineAt(withoutInlineCode, match.index),
			source: 'href',
		})
	}
	for (const tag of extractTags(body, bodyLineOffset)) {
		if (tag.kind === 'close') continue
		for (const attr of tag.attrs) {
			if (attr.name !== 'link' && attr.name !== 'to') continue
			const value = staticLiteralAttrValue(attr)
			if (value === null) continue
			const trimmed = value.trim()
			if (!trimmed) continue
			links.push({
				value: trimmed,
				line: tag.line,
				source: attr.name,
			})
		}
	}
	return links
}

function routeFromRelativeDocPath(relToDocsRoot) {
	const withoutExt = relToDocsRoot.replace(/\.(?:md|mdx|mdoc|markdown|mdown|mkdn|mkd|mdwn)$/i, '')
	if (withoutExt === 'index') return ''
	if (withoutExt.endsWith('/index')) return withoutExt.slice(0, -'/index'.length)
	return withoutExt
}

function buildDocsIndex(englishRelFiles, docsTextByLocale) {
	const index = new Map()
	for (const locale of LOCALES) {
		const map = new Map()
		for (const rel of englishRelFiles) {
			const localizedRel = locale.dir ? `${locale.dir}/${rel}` : rel
			const filePath = path.join(DOCS_DIR, localizedRel)
			if (!fs.existsSync(filePath)) continue
			const route = routeFromRelativeDocPath(rel)
			map.set(route, {
				rel: localizedRel,
				filePath,
				text: docsTextByLocale.get(localizedRel),
				anchors: collectAnchors(docsTextByLocale.get(localizedRel)),
			})
		}
		// Include unexpected localized files too, so links to them resolve if present.
		if (locale.dir) {
			for (const [rel, text] of docsTextByLocale) {
				if (!rel.startsWith(`${locale.dir}/`)) continue
				const sub = rel.slice(locale.dir.length + 1)
				if (englishRelFiles.includes(sub)) continue
				const filePath = path.join(DOCS_DIR, rel)
				const route = routeFromRelativeDocPath(sub)
				map.set(route, { rel, filePath, text, anchors: collectAnchors(text) })
			}
		}
		index.set(locale.slug, map)
	}
	return index
}

function stripUrlSuffix(link) {
	const hashIndex = link.indexOf('#')
	const queryIndex = link.indexOf('?')
	let splitIndex = -1
	if (hashIndex !== -1 && queryIndex !== -1) splitIndex = Math.min(hashIndex, queryIndex)
	else if (hashIndex !== -1) splitIndex = hashIndex
	else if (queryIndex !== -1) splitIndex = queryIndex
	const pathname = splitIndex === -1 ? link : link.slice(0, splitIndex)
	const hash = hashIndex === -1 ? null : link.slice(hashIndex + 1)
	const query = queryIndex === -1 ? null : link.slice(queryIndex + 1).split('#')[0]
	return { pathname, query, hash }
}

function decodeFragment(fragment) {
	try {
		return decodeURIComponent(fragment)
	} catch {
		return fragment
	}
}

function validateLinksForFile(rel, localeSlug, links, docsIndex) {
	const isLocalized = localeSlug !== 'root'
	const locale = isLocalized ? LOCALE_BY_DIR.get(localeSlug) : null
	for (const linkInfo of links) {
		let value = linkInfo.value
		if (!value) continue
		if (isExternalLink(value)) continue
		if (value.startsWith('{')) continue
		const display = `${rel}:${linkInfo.line} link ${short(value)}`
		if (value.startsWith('#')) {
			const fragment = decodeFragment(value.slice(1))
			if (!fragment) continue
			const subRel = locale?.dir ? rel.slice(locale.dir.length + 1) : rel
			const ownDoc = docsIndex.get(localeSlug)?.get(routeFromRelativeDocPath(subRel))
			if (ownDoc && !ownDoc.anchors.has(fragment)) {
				addError(
					'anchors',
					`${display}: same-page anchor "#${fragment}" not found in ${rel}`
				)
			}
			continue
		}
		if (!value.startsWith('/')) {
			addError(
				'internal-links',
				`${display}: relative/internal link must be absolute and locale-prefixed`
			)
			continue
		}
		const { pathname, hash } = stripUrlSuffix(value)
		let targetLocaleSlug = 'root'
		let routePath = ''
		if (isLocalized) {
			const prefix = `/${localeSlug}`
			if (pathname !== prefix && !pathname.startsWith(`${prefix}/`)) {
				addError(
					'internal-links',
					`${display}: internal link must be prefixed with /${localeSlug}`
				)
				continue
			}
			targetLocaleSlug = localeSlug
			routePath = pathname.slice(prefix.length).replace(/^\/+|\/+$/g, '')
		} else {
			if (pathname !== '/' && pathname !== '') {
				routePath = pathname.replace(/^\/+|\/+$/g, '')
			}
		}
		const targetMap = docsIndex.get(targetLocaleSlug)
		const targetDoc = targetMap?.get(routePath)
		if (!targetDoc) {
			const expectedTarget = isLocalized
				? `/${localeSlug}${routePath ? `/${routePath}` : ''}`
				: `/${routePath}`
			addError(
				'internal-links',
				`${display}: internal link target route ${short(expectedTarget)} does not exist in localized docs`
			)
			continue
		}
		if (hash !== null) {
			const fragment = decodeFragment(hash)
			if (fragment && !targetDoc.anchors.has(fragment)) {
				addError(
					'anchors',
					`${display}: anchor "#${fragment}" not found in target ${targetDoc.rel}`
				)
			}
		}
	}
}

/* -------------------------------------------------------------------------- */
/* i18n JSON checks                                                           */
/* -------------------------------------------------------------------------- */

function normalizePlaceholder(token) {
	if (token.startsWith('{{') && token.endsWith('}}')) {
		return `{{${token.slice(2, -2).trim()}}}`
	}
	return token
}

function extractPlaceholders(value) {
	const tokens = []
	for (const match of value.matchAll(/\{\{[^{}]+\}\}|\[[A-Z][A-Z0-9_]*\]/g)) {
		tokens.push(normalizePlaceholder(match[0]))
	}
	return tokens.sort()
}

function arraysEqual(a, b) {
	return a.length === b.length && a.every((value, index) => value === b[index])
}

function expectedPlaceholdersFor(key) {
	return [...(EXPECTED_PLACEHOLDERS[key] ?? [])].map(normalizePlaceholder).sort()
}

function validateI18nFile(rel, data, { isTemplate }) {
	if (typeof data !== 'object' || data === null || Array.isArray(data)) {
		addError('i18n-json', `${rel}: expected a JSON object with string values`)
		return null
	}
	const keys = Object.keys(data)
	const missing = EXPECTED_I18N_KEYS.filter((key) => !Object.prototype.hasOwnProperty.call(data, key))
	const extra = keys.filter((key) => !EXPECTED_I18N_KEY_SET.has(key))
	if (missing.length) {
		addError('i18n-json', `${rel}: missing ${missing.length} key(s): ${missing.join(', ')}`)
	}
	if (extra.length) {
		addError('i18n-json', `${rel}: unexpected ${extra.length} key(s): ${extra.join(', ')}`)
	}
	for (const key of EXPECTED_I18N_KEYS) {
		if (!Object.prototype.hasOwnProperty.call(data, key)) continue
		const value = data[key]
		if (typeof value !== 'string') {
			addError('i18n-json', `${rel}: value for "${key}" must be a string`)
			continue
		}
		if (!value.trim()) {
			addError('i18n-json', `${rel}: value for "${key}" is empty`)
			continue
		}
		const expectedPlaceholders = expectedPlaceholdersFor(key)
		const actualPlaceholders = extractPlaceholders(value)
		if (!arraysEqual(expectedPlaceholders, actualPlaceholders)) {
			addError(
				'placeholders',
				`${rel}: "${key}" placeholders differ from English (expected ${expectedPlaceholders.length ? expectedPlaceholders.map(short).join(', ') : 'none'}, got ${actualPlaceholders.length ? actualPlaceholders.map(short).join(', ') : 'none'})`
			)
		}
	}
	if (isTemplate) {
		const missingPlaceholderKeys = Object.keys(EXPECTED_PLACEHOLDERS).filter((key) => {
			const actual = extractPlaceholders(String(data[key] ?? ''))
			return !arraysEqual(expectedPlaceholdersFor(key), actual)
		})
		for (const key of missingPlaceholderKeys) {
			// Avoid duplicate if already reported above; this is a template sanity check.
			const msg = `${rel}: template key "${key}" must contain placeholder(s) ${expectedPlaceholdersFor(key).map(short).join(', ')}`
			if (!errors.get('placeholders').includes(msg)) addError('placeholders', msg)
		}
	}
	return data
}

function checkI18nJson() {
	const expectedFiles = LOCALES.map((locale) => locale.json)
	const expectedSet = new Set(expectedFiles)
	const present = new Set()
	let templateData = null
	const dirExists = fs.existsSync(I18N_DIR)
	if (!dirExists) {
		addError('i18n-json', `missing directory src/content/i18n (expected ${expectedFiles.length} JSON files)`)
	} else {
		const entries = fs.readdirSync(I18N_DIR, { withFileTypes: true })
		const entryNames = entries.map((entry) => entry.name)
		for (const expected of expectedFiles) {
			const full = path.join(I18N_DIR, expected)
			if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
				const locale = LOCALES.find((item) => item.json === expected)
				addError(
					'i18n-json',
					`missing ${locale && locale.dir ? `locale ${locale.slug} ` : ''}i18n JSON: src/content/i18n/${expected}`
				)
				continue
			}
			present.add(expected)
			let parsed
			try {
				parsed = JSON.parse(readText(full))
			} catch (error) {
				addError('i18n-json', `src/content/i18n/${expected}: invalid JSON (${error.message})`)
				continue
			}
			const validated = validateI18nFile(`src/content/i18n/${expected}`, parsed, {
				isTemplate: expected === 'en.json',
			})
			if (expected === 'en.json') templateData = validated
		}
		for (const name of entryNames) {
			if (expectedSet.has(name)) continue
			const lower = name.toLowerCase()
			const normalizedMatch = expectedFiles.find((expected) => expected.toLowerCase() === lower)
			if (normalizedMatch) {
				addError(
					'i18n-json',
					`src/content/i18n/${name}: non-normalized filename, expected ${normalizedMatch}`
				)
			} else {
				addError(
					'i18n-json',
					`src/content/i18n/${name}: unexpected file (expected only en.json + 17 normalized locale JSON files)`
				)
			}
		}
	}

	// Placeholder preservation for any additional existing locale files against template values.
	if (templateData) {
		for (const locale of NON_ROOT_LOCALES) {
			const full = path.join(I18N_DIR, locale.json)
			if (!fs.existsSync(full)) continue
			let data
			try {
				data = JSON.parse(readText(full))
			} catch {
				continue
			}
			for (const key of EXPECTED_I18N_KEYS) {
				if (typeof templateData[key] !== 'string' || typeof data[key] !== 'string') continue
				const expected = extractPlaceholders(templateData[key])
				const actual = extractPlaceholders(data[key])
				if (!arraysEqual(expected, actual)) {
					// validateI18nFile already reports against the canonical expected map;
					// report here too if the template itself differs.
					const canonical = expectedPlaceholdersFor(key)
					if (!arraysEqual(expected, canonical)) {
						addError(
							'placeholders',
							`src/content/i18n/${locale.json}: "${key}" must preserve template placeholders ${expected.map(short).join(', ')}`
						)
					}
				}
			}
		}
	}

	return {
		presentCount: present.size,
		missingCount: expectedFiles.length - present.size,
		templateKeyCount: templateData ? Object.keys(templateData).length : 0,
	}
}

/* -------------------------------------------------------------------------- */
/* Forbidden tokens                                                           */
/* -------------------------------------------------------------------------- */

function checkForbiddenTokens(allDocFiles) {
	const targets = []
	for (const [rel, text] of allDocFiles) {
		targets.push({ rel: `src/content/docs/${rel}`, text })
	}
	const i18nFiles = fs.existsSync(I18N_DIR)
		? fs
				.readdirSync(I18N_DIR, { withFileTypes: true })
				.filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
				.map((entry) => path.join(I18N_DIR, entry.name))
		: []
	for (const full of i18nFiles) {
		targets.push({ rel: relPosix(ROOT, full), text: readText(full) })
	}
	for (const rel of ['astro.config.ts', 'src/content.config.ts']) {
		const full = path.join(ROOT, rel)
		if (fs.existsSync(full) && fs.statSync(full).isFile()) {
			targets.push({ rel, text: readText(full) })
		}
	}
	const componentsDir = path.join(ROOT, 'src', 'components')
	for (const full of walkFiles(componentsDir)) {
		if (!full.endsWith('.astro')) continue
		targets.push({ rel: relPosix(ROOT, full), text: readText(full) })
	}
	for (const { rel, text } of targets) {
		const lines = text.split('\n')
		for (let i = 0; i < lines.length; i++) {
			for (const token of FORBIDDEN_TOKENS) {
				if (token.regex.test(lines[i])) {
					addError(
						'forbidden-tokens',
						`${rel}:${i + 1}: forbidden token "${token.label}"`
					)
				}
			}
		}
	}
}

/* -------------------------------------------------------------------------- */
/* Built HTML checks                                                          */
/* -------------------------------------------------------------------------- */

function expectedHtmlPathForDocRel(rel) {
	const route = routeFromRelativeDocPath(rel)
	return route ? `${route}/index.html` : 'index.html'
}

const HTML_ENTITY_NAMES = {
	amp: '&',
	lt: '<',
	gt: '>',
	quot: '"',
	apos: "'",
	nbsp: ' ',
	lsquo: '‘',
	rsquo: '’',
	ldquo: '“',
	rdquo: '”',
	laquo: '«',
	raquo: '»',
	hellip: '…',
	mdash: '—',
	ndash: '–',
}

function decodeHtmlEntities(value) {
	return value.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z][a-z0-9]+));/gi, (match, hex, dec, name) => {
		if (hex !== undefined || dec !== undefined) {
			const code = Number.parseInt(hex ?? dec, hex !== undefined ? 16 : 10)
			if (!Number.isFinite(code) || code < 0 || code > 0x10ffff) return match
			try {
				return String.fromCodePoint(code)
			} catch {
				return match
			}
		}
		const named = HTML_ENTITY_NAMES[name.toLowerCase()]
		return named ?? match
	})
}

function normalizeVisibleText(value) {
	return decodeHtmlEntities(value)
		.replace(/[\u00a0\u202f\u200b\u200c\u200d\ufeff]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim()
}

function extractVisibleHtmlText(html) {
	const withoutPayloads = html
		.replace(/<!--[\s\S]*?-->/g, ' ')
		.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
	const withoutTags = withoutPayloads.replace(/<[^>]+>/g, ' ')
	return normalizeVisibleText(withoutTags)
}

function loadFallbackPhrases() {
	const phrases = new Map()
	for (const locale of NON_ROOT_LOCALES) {
		const full = path.join(I18N_DIR, locale.json)
		if (!fs.existsSync(full)) continue
		try {
			const data = JSON.parse(readText(full))
			const phrase = data?.['i18n.untranslatedContent']
			if (typeof phrase !== 'string') continue
			const normalized = normalizeVisibleText(phrase)
			if (normalized) phrases.set(locale.dir, normalized)
		} catch {
			// Missing/invalid JSON: retain the visual fallback pattern check only.
		}
	}
	return phrases
}

function checkBuiltHtml(englishRelFiles) {
	if (!fs.existsSync(DIST_DIR)) {
		notes.push('dist/ is not present; built-HTML checks skipped (run `npm run build` first to enable them).')
		return { present: false, htmlCount: 0 }
	}
	const fallbackPhrases = loadFallbackPhrases()
	const expected = new Map()
	expected.set('404.html', { lang: 'en', locale: null })
	for (const locale of LOCALES) {
		for (const rel of englishRelFiles) {
			const htmlRel = expectedHtmlPathForDocRel(rel)
			const fullRel = locale.dir ? `${locale.dir}/${htmlRel}` : htmlRel
			expected.set(fullRel, {
				lang: locale.lang,
				locale: locale.dir ? locale : null,
			})
		}
	}
	const actualFiles = walkFiles(DIST_DIR)
		.filter((file) => file.endsWith('.html'))
		.map((file) => relPosix(DIST_DIR, file))
	actualFiles.sort()
	const actualSet = new Set(actualFiles)
	if (actualFiles.length !== expected.size) {
		addError(
			'built-html',
			`dist/: expected ${EXPECTED_HTML_ROUTES} HTML routes (${EXPECTED_DOCS_TOTAL} docs + 404.html), found ${actualFiles.length}`
		)
	}
	for (const [rel, meta] of expected) {
		if (!actualSet.has(rel)) {
			addError('built-html', `dist/${rel}: expected HTML route is missing`)
			continue
		}
		const html = fs.readFileSync(path.join(DIST_DIR, rel), 'utf8')
		const htmlTag = html.match(/<html\b([^>]*)>/i)
		const htmlLangMatch = htmlTag?.[1]?.match(/\blang\s*=\s*(?:"([^"]*)"|'([^']*)')/i)
		const htmlLang = htmlLangMatch ? (htmlLangMatch[1] ?? htmlLangMatch[2]) : null
		if (htmlLang !== meta.lang) {
			addError(
				'built-html',
				`dist/${rel}: <html lang> is ${short(htmlLang)}; expected normalized locale ${short(meta.lang)}`
			)
		}
		const mainTag = html.match(/<main\b([^>]*)>/i)
		const mainLangMatch = mainTag?.[1]?.match(/\blang\s*=\s*(?:"([^"]*)"|'([^']*)')/i)
		const mainLang = mainLangMatch ? (mainLangMatch[1] ?? mainLangMatch[2]) : null
		if (mainLang !== meta.lang) {
			addError(
				'built-html',
				`dist/${rel}: <main lang> is ${short(mainLang)}; expected normalized locale ${short(meta.lang)}`
			)
		}
		const fallbackNotice = /--sl-icon-color:\s*var\(--sl-color-orange-high\);\s*--sl-icon-size:\s*1\.5em/.test(
			html
		)
		if (fallbackNotice) {
			addError('built-html', `dist/${rel}: fallback/untranslated content notice detected`)
		}
		const fallbackPhrase = meta.locale ? fallbackPhrases.get(meta.locale.dir) : null
		if (fallbackPhrase && extractVisibleHtmlText(html).includes(fallbackPhrase)) {
			addError('built-html', `dist/${rel}: fallback/untranslated content phrase detected`)
		}
	}
	for (const rel of actualFiles) {
		if (!expected.has(rel)) {
			addError('built-html', `dist/${rel}: unexpected HTML route (expected ${EXPECTED_HTML_ROUTES} routes)`)
		}
	}
	return { present: true, htmlCount: actualFiles.length }
}

/* -------------------------------------------------------------------------- */
/* Main                                                                       */
/* -------------------------------------------------------------------------- */

function main() {
	const allDocFullPaths = walkFiles(DOCS_DIR)
	const allDocTexts = new Map()
	for (const full of allDocFullPaths) {
		const rel = relPosix(DOCS_DIR, full)
		allDocTexts.set(rel, readText(full))
	}
	const allDocRels = [...allDocTexts.keys()].sort()
	const englishRelFiles = allDocRels.filter((rel) => {
		const first = rel.split('/')[0]
		return !LOCALE_BY_DIR.has(first)
	})
	const localizedRels = allDocRels.filter((rel) => {
		const first = rel.split('/')[0]
		return LOCALE_BY_DIR.has(first)
	})

	// Category: source path parity
	if (englishRelFiles.length !== EXPECTED_ENGLISH_FILES) {
		addError(
			'source-path-parity',
			`expected ${EXPECTED_ENGLISH_FILES} English source pages, found ${englishRelFiles.length}`
		)
	}
	const englishSet = new Set(englishRelFiles)
	const englishTopDirs = new Set(
		englishRelFiles
			.filter((rel) => rel.includes('/'))
			.map((rel) => rel.split('/')[0])
	)
	const topLevelDirs = fs.existsSync(DOCS_DIR)
		? fs
				.readdirSync(DOCS_DIR, { withFileTypes: true })
				.filter((entry) => entry.isDirectory())
				.map((entry) => entry.name)
		: []
	const presentLocaleDirs = []
	const unexpectedDirs = []
	for (const dir of topLevelDirs) {
		if (LOCALE_BY_DIR.has(dir)) presentLocaleDirs.push(dir)
		else if (!englishTopDirs.has(dir)) unexpectedDirs.push(dir)
	}
	if (unexpectedDirs.length) {
		addError(
			'source-path-parity',
			`unexpected top-level docs director${unexpectedDirs.length === 1 ? 'y' : 'ies'}: ${unexpectedDirs.join(', ')}`
		)
	}
	if (presentLocaleDirs.length !== EXPECTED_LOCALE_COUNT) {
		addError(
			'source-path-parity',
			`expected exactly ${EXPECTED_LOCALE_COUNT} locale directories, found ${presentLocaleDirs.length} (missing: ${NON_ROOT_LOCALES.filter((locale) => !presentLocaleDirs.includes(locale.dir)).map((locale) => locale.dir).join(', ') || 'none'})`
		)
	}
	for (const locale of NON_ROOT_LOCALES) {
		const localeDir = path.join(DOCS_DIR, locale.dir)
		if (!fs.existsSync(localeDir)) {
			addError(
				'source-path-parity',
				`locale directory "${locale.dir}" is missing (expected ${EXPECTED_ENGLISH_FILES} files)`
			)
			continue
		}
		const expectedForLocale = englishRelFiles.map((rel) => `${locale.dir}/${rel}`)
		const actualForLocale = allDocRels.filter((rel) => rel.startsWith(`${locale.dir}/`))
		const actualSet = new Set(actualForLocale)
		const expectedSet = new Set(expectedForLocale)
		const missing = expectedForLocale.filter((rel) => !actualSet.has(rel))
		const extra = actualForLocale.filter((rel) => !expectedSet.has(rel))
		if (missing.length) {
			addError(
				'source-path-parity',
				`locale ${locale.dir}: missing ${missing.length} file(s): ${missing.map((rel) => rel.slice(locale.dir.length + 1)).join(', ')}`
			)
		}
		if (extra.length) {
			addError(
				'source-path-parity',
				`locale ${locale.dir}: unexpected extra file(s): ${extra.map((rel) => rel.slice(locale.dir.length + 1)).join(', ')}`
			)
		}
	}
	const expectedLocalizedCount = englishRelFiles.length * NON_ROOT_LOCALES.length
	if (localizedRels.length !== expectedLocalizedCount) {
		addError(
			'source-path-parity',
			`localized docs parity: expected ${expectedLocalizedCount} localized files (${englishRelFiles.length} x ${NON_ROOT_LOCALES.length}), found ${localizedRels.length} (${expectedLocalizedCount - localizedRels.length} missing)`
		)
	}
	// Old/removed English paths still count as docs; report exact total when wrong.
	if (allDocRels.length !== EXPECTED_DOCS_TOTAL) {
		addError(
			'source-path-parity',
			`expected ${EXPECTED_DOCS_TOTAL} total docs files (${EXPECTED_ENGLISH_FILES} English + ${EXPECTED_LOCALIZED_FILES} localized), found ${allDocRels.length}`
		)
	}

	// Category: forbidden tokens across all docs text
	checkForbiddenTokens(allDocTexts)

	// Category checks for each localized file against its English counterpart.
	for (const rel of localizedRels) {
		const first = rel.split('/')[0]
		const locale = LOCALE_BY_DIR.get(first)
		const subRel = rel.slice(locale.dir.length + 1)
		const englishRel = subRel
		const localizedText = allDocTexts.get(rel)
		if (!englishSet.has(englishRel)) {
			// Already reported as extra parity file; nothing to compare against.
			continue
		}
		const englishText = allDocTexts.get(englishRel)
		validateFrontmatter(
			path.join(DOCS_DIR, englishRel),
			englishText,
			path.join(DOCS_DIR, rel),
			localizedText,
			rel
		)
		const enBody = splitFrontmatter(englishText)
		const locBody = splitFrontmatter(localizedText)
		const enFences = extractFencedBlocks(enBody.body, enBody.bodyLineOffset)
		const locFences = extractFencedBlocks(locBody.body, locBody.bodyLineOffset)
		if (enFences.blocks.length !== locFences.blocks.length) {
			addError(
				'fenced-code',
				`${rel}: fenced code block count differs from English (expected ${enFences.blocks.length}, got ${locFences.blocks.length})`
			)
		}
		const blockCount = Math.min(enFences.blocks.length, locFences.blocks.length)
		for (let i = 0; i < blockCount; i++) {
			const enBlock = enFences.blocks[i]
			const locBlock = locFences.blocks[i]
			if (!locBlock.closed) {
				addError('fenced-code', `${rel}: unclosed fenced code block starting at line ${locBlock.startLine}`)
			}
			if (enBlock.info !== locBlock.info || enBlock.content !== locBlock.content) {
				const enLines = enBlock.content.split('\n')
				const locLines = locBlock.content.split('\n')
				const enBodyLines = ['```' + enBlock.info, ...enLines]
				const locBodyLines = ['```' + locBlock.info, ...locLines]
				const diff = firstDifference(enBodyLines, locBodyLines)
				addError(
					'fenced-code',
					`${rel}: fenced code block #${i + 1} (line ${locBlock.startLine}) is not byte-identical to English` +
						(diff
							? ` (first difference at block line ${diff.index + 1}: expected ${short(diff.expected)}, got ${short(diff.actual)})`
							: ` (fence info expected ${short(enBlock.info)}, got ${short(locBlock.info)})`)
				)
			}
		}

		compareStringLists(
			'imports',
			rel,
			extractImports(enBody.body, enBody.bodyLineOffset),
			extractImports(locBody.body, locBody.bodyLineOffset),
			'import'
		)
		compareStringLists(
			'inline-code',
			rel,
			extractInlineCodeList(enBody.body, enBody.bodyLineOffset),
			extractInlineCodeList(locBody.body, locBody.bodyLineOffset),
			'inline code span'
		)
		validateTables(
			rel,
			extractTables(enBody.body, enBody.bodyLineOffset),
			extractTables(locBody.body, locBody.bodyLineOffset)
		)
		validateComponents(
			rel,
			extractTags(enBody.body, enBody.bodyLineOffset),
			extractTags(locBody.body, locBody.bodyLineOffset),
			englishRel
		)
	}

	// Link/anchor checks for English and all existing localized files.
	const docsIndex = buildDocsIndex(englishRelFiles, allDocTexts)
	for (const rel of allDocRels) {
		const first = rel.split('/')[0]
		const locale = LOCALE_BY_DIR.get(first)
		const localeSlug = locale ? locale.slug : 'root'
		const links = extractLinks(allDocTexts.get(rel))
		validateLinksForFile(rel, localeSlug, links, docsIndex)
	}

	// Category: i18n JSON
	const i18nStats = checkI18nJson()

	// Category: built HTML (optional)
	const builtStats = checkBuiltHtml(englishRelFiles)

	// Report
	const totalErrors = [...errors.values()].reduce((sum, list) => sum + list.length, 0)
	const maxPrintPerCategory = 100
	for (const category of CATEGORY_ORDER) {
		const list = errors.get(category)
		if (!list || list.length === 0) continue
		console.log(`\n[${category}] ${list.length} error(s)`)
		for (const message of list.slice(0, maxPrintPerCategory)) {
			console.log(`  - ${message}`)
		}
		if (list.length > maxPrintPerCategory) {
			console.log(`  ... and ${list.length - maxPrintPerCategory} more error(s) in [${category}]`)
		}
	}

	console.log('\n=== i18n check summary ===')
	console.log('Expected final counts:')
	console.log(`  English docs:       ${EXPECTED_ENGLISH_FILES}`)
	console.log(`  Locale dirs:        ${EXPECTED_LOCALE_COUNT}`)
	console.log(`  Localized docs:     ${EXPECTED_LOCALE_COUNT} x ${EXPECTED_ENGLISH_FILES} = ${EXPECTED_LOCALIZED_FILES}`)
	console.log(`  Total docs files:   ${EXPECTED_DOCS_TOTAL}`)
	console.log(
		`  i18n JSON files:    ${LOCALES.length} (en.json template + ${NON_ROOT_LOCALES.length} locale JSONs)`
	)
	console.log(
		`  Template keys:      ${EXPECTED_I18N_KEYS.length} (${STARLIGHT_CORE_KEYS.length} Starlight core + ${PAGEFIND_KEYS.length} Pagefind + ${EXPRESSIVE_CODE_KEYS.length} Expressive Code + ${SPONSOR_KEYS.length} sponsors)`
	)
	console.log(`  Built HTML routes:  ${EXPECTED_HTML_ROUTES} (${EXPECTED_DOCS_TOTAL} docs + 404.html)`)
	console.log('Current:')
	console.log(`  English docs:       ${englishRelFiles.length} / ${EXPECTED_ENGLISH_FILES}`)
	console.log(
		`  Locale dirs:        ${presentLocaleDirs.length} / ${EXPECTED_LOCALE_COUNT} (${EXPECTED_LOCALE_COUNT - presentLocaleDirs.length} missing)`
	)
	console.log(
		`  Localized docs:     ${localizedRels.length} / ${EXPECTED_LOCALIZED_FILES} present (${Math.max(0, EXPECTED_LOCALIZED_FILES - localizedRels.length)} missing)`
	)
	console.log(
		`  Total docs files:   ${allDocRels.length} / ${EXPECTED_DOCS_TOTAL}`
	)
	console.log(
		`  i18n JSON files:    ${i18nStats.presentCount} / ${LOCALES.length} present (${i18nStats.missingCount} missing; template keys ${i18nStats.templateKeyCount}/${EXPECTED_I18N_KEYS.length})`
	)
	if (builtStats.present) {
		console.log(`  Built HTML routes:  ${builtStats.htmlCount} / ${EXPECTED_HTML_ROUTES}`)
	} else {
		console.log('  Built HTML routes:  skipped (dist/ not present)')
	}
	for (const note of notes) console.log(`Note: ${note}`)
	console.log(`Errors: ${totalErrors}`)
	if (totalErrors > 0) {
		console.log('i18n check FAILED')
		process.exitCode = 1
	} else {
		console.log('i18n check PASSED')
		process.exitCode = 0
	}
}

main()
