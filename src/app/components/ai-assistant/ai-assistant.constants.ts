/** Public address of the Tibia Cacau MCP server (proxied by Apache to tibia-damage-mcp). */
export const MCP_SERVER_URL = 'https://tibiacacau.com.br/mcp';

export interface ConnectionGuide {
	readonly id: string;
	readonly app: string;
	readonly icon: string;
	readonly steps: readonly string[];
	/** Command or config to copy, when the app takes one. */
	readonly snippet?: string;
}

export interface ReferenceItem {
	readonly name: string;
	readonly description: string;
}

export interface CreditItem {
	readonly name: string;
	readonly url: string;
	readonly author: string;
	readonly role: string;
}

export const CONNECTION_GUIDES: readonly ConnectionGuide[] = [
	{
		id: 'claude',
		app: 'Claude (site e app de desktop)',
		icon: '🟠',
		steps: [
			'Abra Configurações → Conectores.',
			'Clique em "Adicionar conector personalizado".',
			'Dê um nome (ex.: Tibia Cacau) e cole o endereço do servidor.',
			'Numa conversa, ative o conector no menu de ferramentas e peça "monte minha build".',
		],
	},
	{
		id: 'chatgpt',
		app: 'ChatGPT',
		icon: '🟢',
		steps: [
			'Em Configurações → Apps e conectores → Avançado, ative o modo desenvolvedor.',
			'Crie um conector com o endereço do servidor, sem autenticação.',
			'Numa conversa, escolha o conector e faça a sua pergunta.',
		],
	},
	{
		id: 'claude-code',
		app: 'Claude Code (terminal)',
		icon: '⌨️',
		steps: ['Rode o comando abaixo e reinicie a sessão.'],
		snippet: `claude mcp add --transport http tibia-cacau ${MCP_SERVER_URL}`,
	},
	{
		id: 'vscode',
		app: 'VS Code',
		icon: '🧩',
		steps: ['Crie o arquivo .vscode/mcp.json com o conteúdo abaixo e inicie o servidor pelo próprio arquivo.'],
		snippet: JSON.stringify({ servers: { 'tibia-cacau': { type: 'http', url: MCP_SERVER_URL } } }, null, 2),
	},
];

export const USAGE_STEPS: readonly string[] = [
	'Peça "monte minha build" (ou use o comando /montar_build). Em apps com janelas, abre um formulário dentro da conversa.',
	'Se já tiver um link da calculadora do TibiaTools, cole no primeiro passo: a build vem preenchida.',
	'Use os valores FINAIS da ficha do personagem (skill, magic level, crit) — sem somar buffs de novo.',
	'No passo da Wheel, cole o link do planner oficial do tibia.com (Community → Wheel of Destiny Planner). Os perks entram no cálculo e os estágios das Revelations (Spiritual Outburst, Executioner\'s Throw, beams, bursts) já vão para a rotação.',
	'Monte UM ciclo da sua rotação (ou escolha um preset) e confira quantas criaturas cada magia pega por cast.',
	'Calcule: o resultado mostra dano por turno, dano por hit e quanto cada magia contribui.',
];

export const EXAMPLE_QUESTIONS: readonly string[] = [
	'Quanto meu EK tira com Fierce Berserk pegando 6?',
	'Qual spell rende mais pegando 5 criaturas?',
	'Compare minha build com essa roda: https://www.tibia.com/community/?subtopic=wheelofdestinyplanner&code=…',
	'Vale trocar minha arma pela Falcon Bow?',
	'Quanto eu dou nessa hunt? (cole o Hunt Analyser)',
];

export const PROMPTS: readonly ReferenceItem[] = [
	{ name: '/montar_build', description: 'monta a build passo a passo (formulário ou entrevista), calcula e gera o link da calculadora' },
	{ name: '/analisar_hunt', description: 'Hunt Analyser → criaturas da hunt → alvos por magia → dano' },
	{ name: '/melhor_spell', description: 'ranqueia as magias para um número de alvos' },
	{ name: '/comparar_equipamento', description: 'compara a build atual com a mesma build usando outro item' },
	{ name: '/medir_alvos', description: 'guia a medição de alvos com o Classificador e importa o resultado' },
];

export const TOOLS: readonly ReferenceItem[] = [
	{ name: 'tibia_open_build_form', description: 'abre o formulário de build dentro da conversa' },
	{ name: 'tibia_calculate_damage', description: 'calcula DPT, DPH e a contribuição de cada magia' },
	{ name: 'tibia_import_wheel', description: 'lê a roda do planner do tibia.com e traduz em perks e estágios' },
	{ name: 'tibia_build_rotation', description: 'monta a rotação a partir do seu ciclo ou de um preset' },
	{ name: 'tibia_rank_spells', description: 'ranqueia as magias pelo dano por turno' },
	{ name: 'tibia_estimate_creatures_hit', description: 'sugere criaturas atingidas por magia, sempre com a origem' },
	{ name: 'tibia_measure_creatures_hit', description: 'importa a tabela do Classificador' },
	{ name: 'tibia_parse_hunt_analyser', description: 'lê o Hunt Analyser e devolve as criaturas da hunt' },
	{ name: 'tibia_decode_share_link', description: 'lê um link da calculadora do TibiaTools' },
	{ name: 'tibia_encode_share_link', description: 'gera o link da calculadora para conferir a build no site' },
	{ name: 'tibia_search_game_data', description: 'busca armas, perks, magias, criaturas e charms por nome' },
];

export const LIMITATIONS: readonly string[] = [
	'O número de criaturas atingidas é a maior fonte de erro: errar 1 alvo numa magia que pega 6 muda ~17% da contribuição dela. A origem de cada valor sempre aparece na resposta.',
	'O motor trabalha em turnos de 2 s e não considera prey, talisman, leech, block da criatura nem buffs ativáveis. Monk é aproximado.',
	'Na Wheel, reduções de cooldown e saltos extras aparecem como aviso: ajuste o ratio e o número de alvos se fizer sentido.',
	'O link do planner do tibia.com não guarda o grau das gems: o padrão é grau IV, e você pode trocar no formulário.',
];

export const PRIVACY_NOTES: readonly string[] = [
	'O servidor calcula tudo em memória e não guarda builds, tabelas ou textos colados.',
	'O que você escreve no chat vai para o provedor da sua IA, conforme os termos dele.',
	'Não cole nomes, chats ou logs de outros jogadores.',
	'Limite de 30 requisições por minuto por IP, para o serviço continuar de pé para todo mundo.',
];

export const CREDITS: readonly CreditItem[] = [
	{ name: 'TibiaTools', url: 'https://tibiatools.io', author: 'Kikaro', role: 'motor de dano e dados do jogo (EUPL-1.2), usados com permissão' },
	{ name: 'TibiaPal', url: 'https://tibiapal.com/damage-calculator', author: 'Kusnier', role: 'presets de rotação e médias de alvos por magia, usados com permissão' },
	{ name: 'Classificador', url: 'https://lucasporfz.github.io/classificador/', author: 'Porfz', role: 'estudo e ferramenta de medição de alvos por magia' },
	{ name: 'TibiaWiki', url: 'https://tibia.fandom.com', author: 'comunidade', role: 'dados de criaturas, itens e perks da Wheel (CC BY-SA)' },
];
