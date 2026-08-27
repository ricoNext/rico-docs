import fs from "node:fs";
import path from "node:path";
import { defineConfig, type DefaultTheme } from "vitepress";

type SidebarItem = DefaultTheme.SidebarItem;

function readTitle(filePath: string): string {
	const content = fs.readFileSync(filePath, "utf-8");
	return (
		content.match(/^#\s+(.+)$/m)?.[1]?.trim() ??
		path.basename(filePath, ".md")
	);
}

/** 按文件名排序的系列目录；index.md 固定在最前 */
function seriesItems(
	dir: string,
	exclude: string[] = [],
): SidebarItem[] {
	const abs = path.resolve(dir);
	const files = fs
		.readdirSync(abs)
		.filter(
			name =>
				name.endsWith(".md") &&
				!exclude.includes(name) &&
				fs.statSync(path.join(abs, name)).isFile(),
		);

	return files
		.map(name => {
			const slug = name.replace(/\.md$/, "");
			return {
				text: readTitle(path.join(abs, name)),
				link: slug === "index" ? `/${dir}/` : `/${dir}/${slug}`,
				name,
			};
		})
		.sort((a, b) => {
			if (a.name === "index.md") {
				return -1;
			}
			if (b.name === "index.md") {
				return 1;
			}
			return a.name.localeCompare(b.name, "en", { numeric: true });
		})
		.map(({ text, link }) => ({ text, link }));
}

const aiProgrammingSidebar: SidebarItem[] = [
	{
		text: "AI 编程",
		items: [
			{
				text: "01 AI 应用层演进：从基础调用到自主智能体",
				link: "/articles/AI/",
			},
			{
				text: "02 AI 基础调用实现：从原理到代码实践",
				link: "/articles/AI/02",
			},
			{ text: "Prompt 角色的概念", link: "/articles/AI/03" },
			{
				text: "大模型是如何实现多轮对话的",
				link: "/articles/AI/04",
			},
			{ text: "AI原生应用及其架构", link: "/articles/AI/05" },
			{
				text: "AI原生应用的11个关键要素分析",
				link: "/articles/AI/06",
			},
			{
				text: "加速构建AI原生应用！全新组件库AI Elements来袭",
				link: "/articles/AI/07",
			},
			{
				text: "Vercel AI 全栈解决方案深度剖析",
				link: "/articles/AI/08",
			},
			{ text: "通用 AI 大模型架构", link: "/articles/AI/architecture" },
			{
				text: "Cursor Commands: 一种编程范式的转变",
				link: "/articles/AI/09",
			},
			{
				text: "Cursor 2.0 Generate Cursor Rules 替代方案",
				link: "/articles/AI/11",
			},
			{
				text: "深入解析 Cursor 规则",
				link: "/notes/cursorRules",
			},
			{ text: "使用 Context7", link: "/notes/context7" },
			{
				text: "SDD 正在让 Vibe Coding 走在正确的方向上",
				link: "/articles/AI/12",
			},
			{
				text: "OpenSpec 规范驱动开发(SDD)详解",
				link: "/articles/AI/13",
			},
			{
				text: "OpenSpec 避坑实战",
				link: "/articles/AI/14",
			},
			{
				text: "OpenSpec 最新 OPSX 工作流使用教程",
				link: "/notes/openspec-tutorial",
			},
			{ text: "SpecKit 入手指南-概念篇", link: "/articles/AI/17" },
			{
				text: "SpecKit 的概念讲解和实战指南",
				link: "/articles/AI/18",
			},
			{
				text: "Agent Skills：你的“AI斩杀线”生存指南",
				link: "/articles/AI/15",
			},
			{
				text: "写代码用到的前置思考类 Skill",
				link: "/notes/code-before-skill",
			},
			{
				text: "大模型名字后面的后缀，到底啥意思？",
				link: "/articles/AI/llm-name-suffix",
			},
			{
				text: "是否你还在骑自行车上班？",
				link: "/articles/AI/16",
			},
			{
				text: "2025 程序员最常用的 AI Prompt",
				link: "/articles/AI/10",
			},
		],
	},
];

const frontendSidebar: SidebarItem[] = [
	{
		text: "前端工程",
		items: [
			{ text: "文章列表", link: "/notes/" },
			{
				text: "前端渲染模式演进与选型指南",
				link: "/notes/rendering",
			},
			{
				text: "前端异步状态交互为什么需要 TanStack Query?",
				link: "/notes/reactQuery01",
			},
			{ text: "乐观更新", link: "/notes/OptimisticUpdates" },
			{ text: "为什么是 pnpm", link: "/notes/pnpm" },
			{
				text: "使用 Ultracite 告别 ESLint 和 Prettier 的配置地狱",
				link: "/notes/ultracite",
			},
			{ text: "json-schema", link: "/notes/json-schema" },
			{ text: "容器化", link: "/notes/docker" },
			{ text: "GC 垃圾回收", link: "/notes/GC" },
		],
	},
];

const helloAgentCliCourseItems = seriesItems("hello-agent-cli");

export default defineConfig({
	title: "Rico Next",
	lang: "zh-CN",
	titleTemplate: ":title - Rico Next",
	description: "Rico 的技术博客：AI 编程、前端工程与开源项目",
	head: [["link", { rel: "icon", href: "/favicon.ico" }]],
	themeConfig: {
		logo: "/logo.png",
		search: {
			provider: "local",
		},
		nav: [
			{
				text: "文章",
				activeMatch: "^/(articles/AI|notes)(/|$)",
				items: [
					{ text: "AI 编程", link: "/articles/AI/" },
					{ text: "前端工程", link: "/notes/" },
				],
			},
			{
				text: "课程",
				activeMatch: "^/(hello-agent-cli|articles/OAuth)(/|$)",
				items: [
					{ text: "AI Agent 101", link: "https://agent101.riconext.cn/" },
					{ text: "从零打造 Agent CLI", link: "/hello-agent-cli/" },
					{ text: "OAuth 2.0", link: "/articles/OAuth/" },
				],
			},
			{
				text: "开源项目",
				activeMatch:
					"^/(ts-enum-next|aicode-ratio|hermes-repo|projects)(/|$)",
				items: [
					{ text: "hermes-repo", link: "/hermes-repo/01-product-intro" },
					{ text: "aicode-ratio", link: "/aicode-ratio/" },
					{ text: "hello-agent-cli", link: "/projects/hello-agent-cli" },
					{ text: "ts-enum-next", link: "/ts-enum-next" },
				],
			},
			{
				text: "译文",
				activeMatch: "^/fanyi(/|$)",
				link: "/fanyi/",
			},
		],
		sidebar: {
			"/articles/AI/": aiProgrammingSidebar,
			"/notes/cursorRules": aiProgrammingSidebar,
			"/notes/context7": aiProgrammingSidebar,
			"/notes/openspec-tutorial": aiProgrammingSidebar,
			"/notes/code-before-skill": aiProgrammingSidebar,
			"/notes/": frontendSidebar,
			"/articles/OAuth/": [
				{
					text: "OAuth 2.0（专栏整理）",
					items: seriesItems("articles/OAuth"),
				},
			],
			"/hello-agent-cli/": [
				{ text: "项目主页", link: "/projects/hello-agent-cli" },
				{
					text: "教程",
					items: helloAgentCliCourseItems,
				},
			],
			"/projects/": [
				{
					text: "hello-agent-cli",
					items: [
						{ text: "项目介绍", link: "/projects/hello-agent-cli" },
						{ text: "进入教程", link: "/hello-agent-cli/" },
					],
				},
			],
			"/hermes-repo/": [
				{
					text: "hermes-repo",
					items: seriesItems("hermes-repo"),
				},
			],
			"/aicode-ratio/": [
				{
					text: "aicode-ratio",
					items: [
						{ text: "使用说明", link: "/aicode-ratio/" },
						{
							text: "为什么要做这个工具",
							link: "/aicode-ratio/why",
						},
					],
				},
			],
			"/ts-enum-next": [
				{ text: "ts-enum-next", link: "/ts-enum-next" },
			],
			"/fanyi/": [
				{
					text: "译文",
					items: [
						{ text: "译文列表", link: "/fanyi/" },
						{
							text: "CLI正在成为新的API",
							link: "/fanyi/TheCLIisthenewAPI",
						},
						{
							text: "AI Agent 陷阱",
							link: "/fanyi/ai-agent-traps",
						},
						{
							text: "你在用 AI 做事情，还是在让 AI 替你思考？",
							link: "/fanyi/cognitive-surrender",
						},
					],
				},
			],
		},
		socialLinks: [{ icon: "github", link: "https://github.com/ricoNext" }],
	},
});
