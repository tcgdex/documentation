import starlight from '@astrojs/starlight'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

const sidebarTranslations = {
	assetsManagement: {
		fr: 'Gestion des images',
		es: 'Gestión de imágenes',
		'es-MX': 'Gestión de imágenes',
		it: 'Gestione delle immagini',
		pt: 'Gestão de imagens',
		'pt-BR': 'Gerenciamento de imagens',
		'pt-PT': 'Gestão de imagens',
		de: 'Bildverwaltung',
		nl: 'Afbeeldingsbeheer',
		pl: 'Zarządzanie zasobami',
		ru: 'Управление изображениями',
		ja: '画像管理',
		ko: '이미지 관리',
		'zh-TW': '圖片管理',
		id: 'Manajemen Gambar',
		th: 'การจัดการรูปภาพ',
		'zh-CN': '图片管理'
	},
	commonQuestions: {
		fr: 'Questions fréquentes',
		es: 'Preguntas frecuentes',
		'es-MX': 'Preguntas frecuentes',
		it: 'Domande frequenti',
		pt: 'Perguntas frequentes',
		'pt-BR': 'Perguntas frequentes',
		'pt-PT': 'Perguntas frequentes',
		de: 'Häufige Fragen',
		nl: 'Veelgestelde vragen',
		pl: 'Najczęstsze pytania',
		ru: 'Частые вопросы',
		ja: 'よくある質問',
		ko: '자주 묻는 질문',
		'zh-TW': '常見問題',
		id: 'Pertanyaan Umum',
		th: 'คำถามที่พบบ่อย',
		'zh-CN': '常见问题'
	},
	integrations: {
		fr: 'Intégrations',
		es: 'Integraciones',
		'es-MX': 'Integraciones',
		it: 'Integrazioni',
		pt: 'Integrações',
		'pt-BR': 'Integrações',
		'pt-PT': 'Integrações',
		de: 'Integrationen',
		nl: 'Integraties',
		pl: 'Integracje',
		ru: 'Интеграции',
		ja: '連携',
		ko: '연동',
		'zh-TW': '整合',
		id: 'Integrasi',
		th: 'การผสานรวม',
		'zh-CN': '集成'
	},
	tcgMarkets: {
		fr: 'Intégration des marchés TCG',
		es: 'Integración de mercados TCG',
		'es-MX': 'Integración de mercados TCG',
		it: 'Integrazione dei mercati TCG',
		pt: 'Integração de mercados TCG',
		'pt-BR': 'Integração de mercados TCG',
		'pt-PT': 'Integração de mercados TCG',
		de: 'TCG-Marktintegration',
		nl: 'TCG-marktintegratie',
		pl: 'Integracja rynków TCG',
		ru: 'Интеграция рынков TCG',
		ja: 'TCGマーケット連携',
		ko: 'TCG 마켓 연동',
		'zh-TW': 'TCG 市場整合',
		id: 'Integrasi Pasar TCG',
		th: 'การผสานรวมตลาด TCG',
		'zh-CN': 'TCG 市场集成'
	},
	tcgPocket: {
		fr: 'Pokémon TCG Pocket',
		es: 'Pokémon TCG Pocket',
		'es-MX': 'Pokémon TCG Pocket',
		it: 'Pokémon TCG Pocket',
		pt: 'Pokémon TCG Pocket',
		'pt-BR': 'Pokémon TCG Pocket',
		'pt-PT': 'Pokémon TCG Pocket',
		de: 'Pokémon TCG Pocket',
		nl: 'Pokémon TCG Pocket',
		pl: 'Pokémon TCG Pocket',
		ru: 'Pokémon TCG Pocket',
		ja: 'Pokémon TCG Pocket',
		ko: 'Pokémon TCG Pocket',
		'zh-TW': 'Pokémon TCG Pocket',
		id: 'Pokémon TCG Pocket',
		th: 'Pokémon TCG Pocket',
		'zh-CN': 'Pokémon TCG Pocket'
	},
	tcgLive: {
		fr: 'Pokémon TCG Live',
		es: 'Pokémon TCG Live',
		'es-MX': 'Pokémon TCG Live',
		it: 'Pokémon TCG Live',
		pt: 'Pokémon TCG Live',
		'pt-BR': 'Pokémon TCG Live',
		'pt-PT': 'Pokémon TCG Live',
		de: 'Pokémon TCG Live',
		nl: 'Pokémon TCG Live',
		pl: 'Pokémon TCG Live',
		ru: 'Pokémon TCG Live',
		ja: 'Pokémon TCG Live',
		ko: 'Pokémon TCG Live',
		'zh-TW': 'Pokémon TCG Live',
		id: 'Pokémon TCG Live',
		th: 'Pokémon TCG Live',
		'zh-CN': 'Pokémon TCG Live'
	},
	sdks: {
		fr: 'Les SDKs',
		es: 'SDKs',
		'es-MX': 'SDKs',
		it: 'SDK',
		pt: 'SDKs',
		'pt-BR': 'SDKs',
		'pt-PT': 'SDKs',
		de: 'SDKs',
		nl: "SDK's",
		pl: 'SDK',
		ru: 'SDK',
		ja: 'SDK',
		ko: 'SDK',
		'zh-TW': 'SDK',
		id: 'SDK',
		th: 'SDK',
		'zh-CN': 'SDK'
	},
	restApi: {
		fr: 'API JSON REST',
		es: 'API REST JSON',
		'es-MX': 'API REST JSON',
		it: 'API REST JSON',
		pt: 'API REST JSON',
		'pt-BR': 'API REST JSON',
		'pt-PT': 'API REST JSON',
		de: 'JSON-REST-API',
		nl: 'JSON REST-API',
		pl: 'API JSON REST',
		ru: 'JSON REST API',
		ja: 'JSON REST API',
		ko: 'JSON REST API',
		'zh-TW': 'JSON REST API',
		id: 'API REST JSON',
		th: 'API REST JSON',
		'zh-CN': 'JSON REST API'
	},
	graphqlApi: {
		fr: 'API GraphQL',
		es: 'API GraphQL',
		'es-MX': 'API GraphQL',
		it: 'API GraphQL',
		pt: 'API GraphQL',
		'pt-BR': 'API GraphQL',
		'pt-PT': 'API GraphQL',
		de: 'GraphQL-API',
		nl: 'GraphQL-API',
		pl: 'API GraphQL',
		ru: 'API GraphQL',
		ja: 'GraphQL API',
		ko: 'GraphQL API',
		'zh-TW': 'GraphQL API',
		id: 'API GraphQL',
		th: 'API GraphQL',
		'zh-CN': 'GraphQL API'
	},
	references: {
		fr: 'Références',
		es: 'Referencias',
		'es-MX': 'Referencias',
		it: 'Riferimenti',
		pt: 'Referências',
		'pt-BR': 'Referências',
		'pt-PT': 'Referências',
		de: 'Referenzen',
		nl: 'Referenties',
		pl: 'Referencje',
		ru: 'Справочники',
		ja: 'リファレンス',
		ko: '레퍼런스',
		'zh-TW': '參考資料',
		id: 'Referensi',
		th: 'เอกสารอ้างอิง',
		'zh-CN': '参考资料'
	},
	serverErrors: {
		fr: 'Erreurs du serveur',
		es: 'Errores del servidor',
		'es-MX': 'Errores del servidor',
		it: 'Errori del server',
		pt: 'Erros do servidor',
		'pt-BR': 'Erros do servidor',
		'pt-PT': 'Erros do servidor',
		de: 'Serverfehler',
		nl: 'Serverfouten',
		pl: 'Błędy serwera',
		ru: 'Ошибки сервера',
		ja: 'サーバーエラー',
		ko: '서버 오류',
		'zh-TW': '伺服器錯誤',
		id: 'Kesalahan Server',
		th: 'ข้อผิดพลาดของเซิร์ฟเวอร์',
		'zh-CN': '服务器错误'
	},
	newBadge: {
		fr: 'Nouveau',
		es: 'Nuevo',
		'es-MX': 'Nuevo',
		it: 'Nuovo',
		pt: 'Novo',
		'pt-BR': 'Novo',
		'pt-PT': 'Novo',
		de: 'Neu',
		nl: 'Nieuw',
		pl: 'Nowość',
		ru: 'Новое',
		ja: '新着',
		ko: '신규',
		'zh-TW': '新增',
		id: 'Baru',
		th: 'ใหม่',
		'zh-CN': '新'
	}
}

// https://astro.build/config
export default defineConfig({
	integrations: [starlight({
		title: 'TCGdex API',
		components: {
			TableOfContents: './src/components/TableOfContents.astro',
		},
		logo: {
			dark: './src/assets/logo-dark.svg',
			light: './src/assets/logo-light.svg',
			replacesTitle: true,
			alt: 'TCGdex logo'
		},
		customCss: [
			"./src/style/index.css",
			'@fontsource-variable/lexend'
		],
		favicon: '/favicon.svg',
		head: [{
			tag: 'script',
			attrs: {
				defer: '',
				'data-domain': 'tcgdex.dev',
				src: '/js/script.js'
			}
		}, {
			tag: 'script',
			content: 'window.plausible = window.plausible || function() { (window.plausible.q = window.plausible.q || []).push(arguments) }'
		}, {
			tag: 'meta',
			attrs: {
				property: 'og:image',
				content: '/og.png'
			}
		}, {
			tag: 'meta',
			attrs: {
				property: 'twitter:image',
				content: '/og.png'
			}
		}, {
			tag: 'link',
			attrs: {
				rel: 'apple-touch-icon',
				sizes: '180x180',
				href: '/apple-touch-icon.png'
			}
		}, {
			tag: 'link',
			attrs: {
				rel: 'icon',
				type: 'image/png',
				sizes: '32x32',
				href: '/favicon-32x32.png'
			}
		}, {
			tag: 'link',
			attrs: {
				rel: 'icon',
				type: 'image/png',
				sizes: '16x16',
				href: '/favicon-16x16.png'
			}
		}, {
			tag: 'link',
			attrs: {
				href: '/site.webmanifest'
			}
		}],
		social: [
			{ icon: 'discord', label: 'Discord', href: 'https://tcgdex.dev/discord' },
			{ icon: 'github', label: 'Github', href: 'https://github.com/tcgdex/cards-database' },
		],
		editLink: {
			baseUrl: 'https://github.com/tcgdex/documentation/edit/master/'
		},
		defaultLocale: 'root',
		locales: {
			root: {
				label: 'English',
				lang: 'en'
			},
			fr: {
				label: 'Français',
				lang: 'fr'
			},
			es: {
				label: 'Español',
				lang: 'es'
			},
			'es-mx': {
				label: 'Español (Latinoamérica)',
				lang: 'es-MX'
			},
			it: {
				label: 'Italiano',
				lang: 'it'
			},
			pt: {
				label: 'Português',
				lang: 'pt'
			},
			'pt-br': {
				label: 'Português (Brasil)',
				lang: 'pt-BR'
			},
			'pt-pt': {
				label: 'Português (Portugal)',
				lang: 'pt-PT'
			},
			de: {
				label: 'Deutsch',
				lang: 'de'
			},
			nl: {
				label: 'Nederlands',
				lang: 'nl'
			},
			pl: {
				label: 'Polski',
				lang: 'pl'
			},
			ru: {
				label: 'Русский',
				lang: 'ru'
			},
			ja: {
				label: '日本語',
				lang: 'ja'
			},
			ko: {
				label: '한국어',
				lang: 'ko'
			},
			'zh-tw': {
				label: '繁體中文',
				lang: 'zh-TW'
			},
			id: {
				label: 'Bahasa Indonesia',
				lang: 'id'
			},
			th: {
				label: 'ไทย',
				lang: 'th'
			},
			'zh-cn': {
				label: '简体中文',
				lang: 'zh-CN'
			}
		},
		titleDelimiter: '-',
		sidebar: [{
			label: 'Assets Management',
			slug: 'assets',
			translations: sidebarTranslations.assetsManagement
		}, {
			label: 'Common Questions',
			slug: 'faq',
			translations: sidebarTranslations.commonQuestions
		}, {
			label: 'Integrations',
			items: [{
				label: 'TCG Markets Integration',
				slug: 'markets-prices',
				badge: {
					text: {
						en: 'New',
						...sidebarTranslations.newBadge
					}
				},
				translations: sidebarTranslations.tcgMarkets
			}, {
				label: 'Pokémon TCG Pocket',
				slug: 'tcg-pocket',
				translations: sidebarTranslations.tcgPocket
			}, {
				label: 'Pokémon TCG Live',
				slug: 'tcg-live',
				translations: sidebarTranslations.tcgLive
			}],
			translations: sidebarTranslations.integrations
		}, {
			label: 'SDKs',
			translations: sidebarTranslations.sdks,
			autogenerate: {
				directory: 'sdks'
			}
		}, {
			label: 'JSON REST API',
			autogenerate: {
				directory: 'rest'
			},
			translations: sidebarTranslations.restApi
		}, {
			label: 'GraphQL API',
			slug: 'graphql',
			translations: sidebarTranslations.graphqlApi
		}, {
			label: 'References',
			collapsed: true,
			autogenerate: {
				directory: 'reference',
			},
			translations: sidebarTranslations.references
		}, {
			label: 'Server Errors',
			collapsed: true,
			autogenerate: {
				directory: 'errors',
			},
			translations: sidebarTranslations.serverErrors
		}],
		lastUpdated: true
	})],

	// some settings to the build output
	build: {
		// the asset path
		assets: 'assets',

		// inline the stylesheet if it is small enough
		inlineStylesheets: 'auto'
	},

	// Compress the HTML output
	compressHTML: true,

	// prefetch links
	prefetch: {
		defaultStrategy: 'hover'
	},

	// the Output server
	server: {
		host: true,
		port: 3000
	},

	// Remove the trailing slash by default
	trailingSlash: 'never',

	// Dev Server
	vite: {
		plugins: [tailwindcss()],
		server: {
			watch: {
				// Ignore some paths
				ignored: [],
				// support polling and WSL
				usePolling: !!(process.env.USE_POLLING ?? process.env.WSL_DISTRO_NAME)
			}
		}
	},

	site: 'https://tcgdex.dev'
})
