import {
  JavaIcon,
  PythonIcon,
  CSharpIcon,
  DotNetIcon,
  NodeIcon,
  ExpressIcon,
  NestIcon,
  FastAPIIcon,
  ReactIcon as ReactLogo,
  JSIcon,
  TSIcon,
  HTMLIcon,
  CSSIcon,
  TailwindIcon,
  PostgreSQLIcon,
  MySQLIcon,
  SQLServerIcon,
  MongoDBIcon,
  DockerIcon,
  GitIcon,
  AWSIcon,
  FigmaIcon,
  GodotIcon,
  VercelIcon,
  PandasIcon,
  SeleniumIcon,
  JupyterIcon,
  PygameIcon,
  NlayerIcon,
  NextjsIcon,
  ReactNativeIcon,
  ExpoIcon,
  SupabaseIcon,
  DrizzleIcon,
  TurborepoIcon,
  StripeIcon,
  GithubActionsIcon,
  JwtIcon,
  AzureIcon,
  PytestIcon,
  PlaywrightIcon,
  CodeQLIcon,
  SemgrepIcon,
  PyTorchIcon,
  HuggingFaceIcon,
  ScikitLearnIcon,
  ClaudeCodeIcon,
} from '../components/icons/tech';

// Total time with each technology, university included: `years`, or `months` when it is under a year.
// A technology can appear in two categories when it is really used for both.
export const getTechnologies = (t) => ({
  frontend: [
    { name: t('technologies.skills.typescript.name'), description: t('technologies.skills.typescript.description'), years: "2.5+", icon: TSIcon, color: "from-blue-500 to-blue-700" },
    { name: t('technologies.skills.javascript.name'), description: t('technologies.skills.javascript.description'), years: "3.5+", icon: JSIcon, color: "from-yellow-400 to-yellow-600" },
    { name: t('technologies.skills.react.name'), description: t('technologies.skills.react.description'), years: "2.5+", icon: ReactLogo, color: "from-[#1D253A] to-[#1D253A]", tagColor: "from-[#2A3A5C] to-[#2A3A5C]" },
    { name: t('technologies.skills.nextjs.name'), description: t('technologies.skills.nextjs.description'), years: "2.5+", icon: NextjsIcon, color: "from-slate-100 to-slate-200", tagColor: "from-slate-700 to-slate-700", iconColorClass: "text-black" },
    { name: t('technologies.skills.reactnative.name'), description: t('technologies.skills.reactnative.description'), years: "1+", icon: ReactNativeIcon, color: "from-[#62DAFC] to-[#62DAFC]", tagColor: "from-cyan-600 to-cyan-600" },
    { name: t('technologies.skills.tailwind.name'), description: t('technologies.skills.tailwind.description'), years: "2.5+", icon: TailwindIcon, color: "from-cyan-700 to-cyan-800" },
    { name: t('technologies.skills.html.name'), description: t('technologies.skills.html.description'), years: "3.5+", icon: HTMLIcon, color: "from-orange-400 to-orange-500" },
    { name: t('technologies.skills.css.name'), description: t('technologies.skills.css.description'), years: "3.5+", icon: CSSIcon, color: "from-blue-400 to-blue-500" },
    { name: t('technologies.skills.figma.name'), description: t('technologies.skills.figma.description'), years: "3.5+", icon: FigmaIcon, color: "from-purple-700 to-pink-800" }
  ],
  backend: [
    { name: t('technologies.skills.python.name'), description: t('technologies.skills.python.description'), years: "3.5+", icon: PythonIcon, color: "from-blue-400 to-blue-500" },
    { name: t('technologies.skills.fastapi.name'), description: t('technologies.skills.fastapi.description'), years: "2.5+", icon: FastAPIIcon, color: "from-teal-700 to-teal-900" },
    { name: t('technologies.skills.nodejs.name'), description: t('technologies.skills.nodejs.description'), years: "2.5+", icon: NodeIcon, color: "from-green-400 to-green-500" },
    { name: t('technologies.skills.express.name'), description: t('technologies.skills.express.description'), years: "2.5+", icon: ExpressIcon, color: "from-gray-500 to-gray-700" },
    { name: t('technologies.skills.typescriptBackend.name'), description: t('technologies.skills.typescriptBackend.description'), years: "2.5+", icon: TSIcon, color: "from-blue-500 to-blue-700" },
    { name: t('technologies.skills.java.name'), description: t('technologies.skills.java.description'), years: "3.5+", icon: JavaIcon, color: "from-orange-300 to-orange-400" },
    { name: t('technologies.skills.csharp.name'), description: t('technologies.skills.csharp.description'), years: "3.5+", icon: CSharpIcon, color: "from-purple-500 to-purple-700" },
    { name: t('technologies.skills.oauth.name'), description: t('technologies.skills.oauth.description'), years: "2.5+", icon: JwtIcon, color: "from-slate-800 to-slate-900", tagColor: "from-slate-600 to-slate-600" }
  ],
  databases: [
    { name: t('technologies.skills.postgresql.name'), description: t('technologies.skills.postgresql.description'), years: "3.5+", icon: PostgreSQLIcon, color: "from-blue-500 to-blue-700" },
    { name: t('technologies.skills.supabase.name'), description: t('technologies.skills.supabase.description'), years: "1+", icon: SupabaseIcon, color: "from-slate-900 to-black", tagColor: "from-emerald-600 to-emerald-600" },
    { name: t('technologies.skills.mysql.name'), description: t('technologies.skills.mysql.description'), years: "3.5+", icon: MySQLIcon, color: "from-blue-900 to-blue-1000", tagColor: "from-blue-700 to-blue-700" },
    { name: t('technologies.skills.mongodb.name'), description: t('technologies.skills.mongodb.description'), months: "6+", icon: MongoDBIcon, color: "from-green-700 to-green-900" },
    { name: t('technologies.skills.sqlserver.name'), description: t('technologies.skills.sqlserver.description'), years: "3.5+", icon: SQLServerIcon, color: "from-red-500 to-orange-600" },
    { name: t('technologies.skills.aws.name'), description: t('technologies.skills.aws.description'), months: "6+", icon: AWSIcon, color: "from-orange-300 to-yellow-400", tagColor: "from-amber-500 to-amber-500" },
    { name: t('technologies.skills.azure.name'), description: t('technologies.skills.azure.description'), months: "6+", icon: AzureIcon, color: "from-slate-100 to-slate-200", tagColor: "from-sky-600 to-sky-600" },
    { name: t('technologies.skills.vercel.name'), description: t('technologies.skills.vercel.description'), years: "2.5+", icon: VercelIcon, color: "from-slate-100 to-slate-300", tagColor: "from-gray-700 to-gray-700" }
  ],
  ai: [
    { name: t('technologies.skills.pythonAi.name'), description: t('technologies.skills.pythonAi.description'), years: "3.5+", icon: PythonIcon, color: "from-blue-400 to-blue-500" },
    { name: t('technologies.skills.pytorch.name'), description: t('technologies.skills.pytorch.description'), months: "6+", icon: PyTorchIcon, color: "from-slate-800 to-slate-900", tagColor: "from-orange-600 to-orange-600" },
    { name: t('technologies.skills.huggingface.name'), description: t('technologies.skills.huggingface.description'), months: "6+", icon: HuggingFaceIcon, color: "from-amber-100 to-yellow-200", tagColor: "from-amber-600 to-amber-600" },
    { name: t('technologies.skills.scikitlearn.name'), description: t('technologies.skills.scikitlearn.description'), months: "6+", icon: ScikitLearnIcon, color: "from-slate-100 to-slate-200", tagColor: "from-sky-700 to-sky-700" },
    { name: t('technologies.skills.pandas.name'), description: t('technologies.skills.pandas.description'), years: "2.5+", icon: PandasIcon, color: "from-slate-100 to-slate-200", tagColor: "from-indigo-800 to-indigo-800" },
    { name: t('technologies.skills.claudecode.name'), description: t('technologies.skills.claudecode.description'), years: "1.5+", icon: ClaudeCodeIcon, color: "from-orange-50 to-orange-100", tagColor: "from-[#C15F3C] to-[#C15F3C]" }
  ],
  devops: [
    { name: t('technologies.skills.docker.name'), description: t('technologies.skills.docker.description'), years: "2.5+", icon: DockerIcon, color: "from-blue-500 to-blue-700" },
    { name: t('technologies.skills.git.name'), description: t('technologies.skills.git.description'), years: "3.5+", icon: GitIcon, color: "from-orange-700 to-orange-900" },
    { name: t('technologies.skills.githubactions.name'), description: t('technologies.skills.githubactions.description'), years: "2.5+", icon: GithubActionsIcon, color: "from-slate-700 to-slate-900", tagColor: "from-slate-600 to-slate-600" },
    { name: t('technologies.skills.playwright.name'), description: t('technologies.skills.playwright.description'), years: "1.5+", icon: PlaywrightIcon, color: "from-slate-100 to-slate-200", tagColor: "from-green-700 to-green-700" },
    { name: t('technologies.skills.pytest.name'), description: t('technologies.skills.pytest.description'), years: "2.5+", icon: PytestIcon, color: "from-slate-100 to-slate-200", tagColor: "from-cyan-700 to-cyan-700" },
    { name: t('technologies.skills.codeql.name'), description: t('technologies.skills.codeql.description'), years: "2.5+", icon: CodeQLIcon, color: "from-slate-800 to-slate-900", tagColor: "from-blue-600 to-blue-600" },
    { name: t('technologies.skills.semgrep.name'), description: t('technologies.skills.semgrep.description'), years: "1.5+", icon: SemgrepIcon, color: "from-slate-800 to-slate-900", tagColor: "from-emerald-700 to-emerald-700" }
  ]
});

// Static lookup: project tech name → icon component + gradient color.
// Keys match the English names used in projectTranslations.js tech arrays.
export const TECH_ICON_MAP = {
  'React':                { icon: ReactLogo,     color: 'from-cyan-500 to-cyan-700' },
  'TypeScript':           { icon: TSIcon,        color: 'from-blue-500 to-blue-700' },
  'JavaScript':           { icon: JSIcon,        color: 'from-yellow-400 to-yellow-600' },
  'FastAPI':              { icon: FastAPIIcon,    color: 'from-teal-700 to-teal-900' },
  'PostgreSQL':           { icon: PostgreSQLIcon, color: 'from-blue-500 to-blue-700' },
  'Docker':               { icon: DockerIcon,     color: 'from-blue-500 to-blue-700' },
  'Python':               { icon: PythonIcon,     color: 'from-blue-400 to-blue-500' },
  'Node.js':              { icon: NodeIcon,       color: 'from-green-400 to-green-500' },
  'NestJS':               { icon: NestIcon,       color: 'from-red-700 to-red-900' },
  'SQL Server':           { icon: SQLServerIcon,  color: 'from-red-500 to-orange-600' },
  'Godot':                { icon: GodotIcon,      color: 'from-blue-800 to-blue-900' },
  'ASP.NET':              { icon: DotNetIcon,     color: 'from-indigo-300 to-indigo-400' },
  'Pandas':               { icon: PandasIcon,     color: 'from-blue-800 to-indigo-900' },
  'Selenium':             { icon: SeleniumIcon,   color: 'from-red-400 to-red-500' },
  'Jupyter':              { icon: JupyterIcon,    color: 'from-orange-300 to-orange-400' },
  'Pygame':               { icon: PygameIcon,     color: 'from-green-400 to-green-600' },
  'N-Layer architecture': { icon: NlayerIcon,     color: 'from-slate-500 to-slate-700' },
  // New project stacks (Crumb Coach · Connect Invest · The Daily Abide).
  // iconClass: monochrome logos vanish against the transparent chip in one theme.
  // Reuse the IntegrationsMarquee technique — `invert(1) hue-rotate(180deg)` flips
  // black↔white while leaving colored parts intact. Black-fill logos invert only in
  // dark; white-fill logos (Stripe, React Native) are the inverse case, so they invert only in light.
  'Next.js':              { icon: NextjsIcon,      color: 'from-slate-100 to-slate-300', iconClass: 'dark:[filter:invert(1)_hue-rotate(180deg)]' },
  'Tailwind CSS':         { icon: TailwindIcon,    color: 'from-cyan-600 to-cyan-800' },
  'Figma':                { icon: FigmaIcon,       color: 'from-purple-700 to-pink-800' },
  'Turborepo':            { icon: TurborepoIcon,   color: 'from-slate-100 to-white' },
  'Express':              { icon: ExpressIcon,     color: 'from-gray-500 to-gray-700', iconClass: 'dark:[filter:invert(1)_hue-rotate(180deg)]' },
  'Supabase':             { icon: SupabaseIcon,    color: 'from-emerald-500 to-emerald-700' },
  'Drizzle ORM':          { icon: DrizzleIcon,     color: 'from-lime-400 to-lime-600' },
  'Stripe':               { icon: StripeIcon,      color: 'from-indigo-500 to-purple-700', iconClass: '[filter:invert(1)_hue-rotate(180deg)] dark:[filter:none]' },
  'Expo':                 { icon: ExpoIcon,        color: 'from-slate-700 to-slate-900', iconClass: 'dark:[filter:invert(1)_hue-rotate(180deg)]' },
  'React Native':         { icon: ReactNativeIcon, color: 'from-cyan-400 to-cyan-600', iconClass: '[filter:invert(1)_hue-rotate(180deg)] dark:[filter:none]' },
};
