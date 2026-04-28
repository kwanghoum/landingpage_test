import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight,
  Target,
  BarChart3,
  Cpu,
  Zap,
  Globe,
  ShieldCheck,
  LayoutDashboard,
  Menu,
  X,
  ArrowUp,
  FileText,
  Building2,
  Users,
  Lightbulb,
  Search,
  Network,
  Bot
} from 'lucide-react';

// --- Components ---

const SectionTitle = ({ children, icon: Icon, id }: { children: React.ReactNode; icon?: any; id?: string }) => (
  <motion.div
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="mb-8 flex items-center gap-3 border-b border-blue-100 pb-4"
  >
    {Icon && <Icon className="h-8 w-8 text-blue-600" />}
    <h2 className="text-3xl font-bold tracking-tight text-gray-900">{children}</h2>
  </motion.div>
);

const Card = ({ title, children, icon: Icon, className = "" }: { title: string; children: React.ReactNode; icon?: any; className?: string }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className={`rounded-2xl border border-gray-100 bg-white p-6 shadow-sm shadow-blue-50/50 transition-all hover:shadow-xl hover:shadow-blue-100/50 ${className}`}
  >
    <div className="mb-4 flex items-center gap-3">
      {Icon && <div className="rounded-lg bg-blue-50 p-2 text-blue-600"><Icon size={20} /></div>}
      <h3 className="text-xl font-bold text-gray-800">{title}</h3>
    </div>
    <div className="text-gray-600 leading-relaxed">{children}</div>
  </motion.div>
);

const Badge = ({ children, color = "blue" }: { children: React.ReactNode; color?: string }) => {
  const colors: Record<string, string> = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    purple: "bg-purple-100 text-purple-700",
    orange: "bg-orange-100 text-orange-700",
    red: "bg-red-100 text-red-700",
  };
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${colors[color] || colors.blue}`}>
      {children}
    </span>
  );
};

// --- Main App ---

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      const sections = ['overview', 'methodology', 'analysis', 'conclusion'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: 'overview', label: 'Ⅰ. 개요', icon: FileText },
    { id: 'methodology', label: 'Ⅱ. 연구방법론', icon: Search },
    { id: 'analysis', label: 'Ⅲ. 기업 분석', icon: Building2 },
    { id: 'conclusion', label: 'Ⅳ. 결론 및 시사점', icon: Target },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/20 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('hero')}>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">AX</div>
            <span className="text-lg font-bold tracking-tight text-blue-900 hidden sm:block">IT & FUTURE STRATEGY</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  activeSection === item.id ? 'text-blue-600' : 'text-gray-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-20 px-4 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="flex items-center gap-4 rounded-xl p-4 text-left text-lg font-bold text-gray-800 hover:bg-blue-50 hover:text-blue-600"
                >
                  <item.icon className="text-blue-600" />
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 pt-16">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-[-10%] left-[-10%] h-[40%] w-[40%] rounded-full bg-blue-400 blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] h-[50%] w-[50%] rounded-full bg-indigo-500 blur-[150px]"></div>
        </div>
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold tracking-wide text-blue-100 backdrop-blur-md">
              2025 IT & FUTURE STRATEGY REPORT (NO. 05)
            </div>
            <h1 className="mb-8 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl leading-tight">
              글로벌 AI·디지털 혁신 사례로 본<br />
              <span className="text-blue-300">국내기업 AX 전략</span>
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-blue-100/80 sm:text-xl">
              미래 지능화 시대의 주요 이슈를 전망하고, 글로벌 빅테크 기업들의 성공 사례 분석을 통해 국내 기업의 자립과 성장을 위한 전략을 제시합니다.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => scrollTo('overview')}
                className="flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-blue-900 shadow-xl transition-all hover:scale-105 hover:bg-blue-50"
              >
                보고서 시작하기 <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
          <ArrowUp className="rotate-180" size={32} />
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 space-y-32">
        {/* I. 개요 Section */}
        <section id="overview" className="scroll-mt-24">
          <SectionTitle icon={FileText} id="overview-title">Ⅰ. 개요</SectionTitle>

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="mb-6 text-2xl font-bold text-blue-900 flex items-center gap-2">
                <Zap className="h-6 w-6" /> 추진배경
              </h3>
              <div className="space-y-6">
                <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    AI 기술의 급진전에 따른 AX(AI Transformation) 시대 도래 등 급변하는 디지털 환경 속에서 <span className="font-bold text-blue-700 underline underline-offset-4 decoration-2">국내기업의 생존과 성장을 위한 특화 전략 수립</span>의 필요성이 제기되고 있습니다.
                  </p>
                  <ul className="space-y-3 text-sm text-gray-600">
                    <li className="flex gap-2 items-start text-gray-700">
                      <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"></div>
                      <span><strong>기술 주도권 양분:</strong> 미국과 중국으로 양분된 상황에서 특정 국가/기업에 편중 심화</span>
                    </li>
                    <li className="flex gap-2 items-start text-gray-700">
                      <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"></div>
                      <span><strong>민간 투자 격차:</strong> 2024년 미국 민간 AI 투자는 약 1,090억 달러(세계 1위), 한국은 약 1.2% 수준</span>
                    </li>
                    <li className="flex gap-2 items-start text-gray-700">
                      <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"></div>
                      <span><strong>빅테크 독주:</strong> 'Magnificent 7'으로 불리는 소수 빅테크 기업이 상업화 및 인프라 주도</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
                <Target className="h-6 w-6" /> 연구목적
              </h3>
              <div className="grid gap-4">
                {[
                  { title: "산업별 현주소 파악", desc: "12대 디지털 트렌드별 국내외 기업의 기술 활용 실태 및 투자 동향 분석" },
                  { title: "성공 요인 분석", desc: "트렌드 선도 기업(Top Tier) 선정 및 기술 개발, 시장 접근 방식 심층 분석" },
                  { title: "경쟁력 강화 방안 제시", desc: "SWOT 분석을 통한 구체적이고 실효성 있는 정책 및 제도적 대응 방향 도출" }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 rounded-xl bg-orange-50/50 p-4 border border-orange-100"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-600">0{i+1}</div>
                    <div>
                      <h4 className="font-bold text-gray-800">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h3 className="mb-8 text-2xl font-bold text-slate-800 text-center">NIA 선정 2025년 12대 디지털 트렌드</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[
                { id: 1, title: "에이전트로 변신한 AI", desc: "맞춤형 AI 에이전트 도입으로 서비스 효율화", key: "AI 에이전트" },
                { id: 2, title: "혁신과 신뢰, AI 거버넌스", desc: "개인정보 보호 및 투명성 확보 필요성 확대", key: "AI 거버넌스" },
                { id: 3, title: "인공지능 초강대국 경쟁", desc: "공급망 및 시장의 블록화 전망", key: "AI 반도체" },
                { id: 4, title: "다중작업 범용 로봇", desc: "휴머노이드 로봇의 제조/물류 도입 확대", key: "AI 첨단로봇" },
                { id: 5, title: "AI 주도형 자율주행", desc: "자율주행버스, 로보택시 등 모빌리티 혁신", key: "AI 자율주행" },
                { id: 6, title: "AI와 디지털트윈의 융합", desc: "제조업 생산성 극대화의 새 지평", key: "AI 디지털트윈" },
                { id: 7, title: "감정노동의 해방", desc: "인간적 상호작용의 중요성 재조명", key: "AI 감정노동 비서" },
                { id: 8, title: "디지털 창작의 르네상스", desc: "크리에이터 경제 및 콘텐츠 시장 폭발적 성장", key: "AI 디지털 창작" },
                { id: 9, title: "AI와 보안의 공존", desc: "보안기술 강화와 새로운 사이버 위협 대두", key: "AI 보안, 양자 보안" },
                { id: 10, title: "초고속 포스트 5G", desc: "스마트시티 등 미래 혁신 가속화", key: "5G, 차세대 통신" },
                { id: 11, title: "엣지 컴퓨팅 & 온디바이스 AI", desc: "개인화된 서비스 및 지역 기반 접근성 확대", key: "온디바이스 AI" },
                { id: 12, title: "딥페이크와의 전쟁", desc: "디지털 신뢰의 위기 및 규제 강화", key: "AI 범죄, 딥페이크" }
              ].map((trend) => (
                <div key={trend.id} className="group relative rounded-2xl bg-white p-5 shadow-sm border border-slate-100 hover:border-blue-200 transition-all hover:shadow-md">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xl font-black text-slate-200 group-hover:text-blue-100 transition-colors">#{trend.id}</span>
                    <span className="rounded-lg bg-blue-50 px-2 py-1 text-[10px] font-bold text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">{trend.key}</span>
                  </div>
                  <h4 className="font-bold text-slate-800 mb-1">{trend.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{trend.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-8 text-white shadow-2xl">
            <h4 className="mb-8 text-xl font-bold text-center flex items-center justify-center gap-2">
              <Globe className="text-blue-400" /> AI Index Report 2025: 미국 vs 중국
            </h4>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "민간투자", val1: "美 1위 (1,091억 $)", val2: "中 (93억 $)", ratio: "11.7배 차이", color: "blue" },
                { label: "AI 특허", val1: "中 전체의 69.7%", val2: "美 14.2%", ratio: "중국 압도적 우위", color: "red" },
                { label: "생성형 AI 투자", val1: "美 1위 (290.4억 $)", val2: "中 (21.1억 $)", ratio: "13.8배 차이", color: "blue" },
                { label: "AI 논문 인용", val1: "中 22.6%", val2: "美 13.0%", ratio: "중국 질적 성장", color: "red" }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="mb-2 text-sm text-slate-400">{stat.label}</div>
                  <div className="text font-bold text-white">{stat.val1}</div>
                  <div className="text-xs text-slate-500">{stat.val2}</div>
                  <div className={`mt-2 text-xs font-bold ${stat.color === 'blue' ? 'text-blue-400' : 'text-red-400'}`}>{stat.ratio}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* II. 연구방법론 Section */}
        <section id="methodology" className="scroll-mt-24">
          <SectionTitle icon={Search} id="methodology-title">Ⅱ. 연구방법론</SectionTitle>

          <div className="mb-12">
            <h3 className="mb-4 text-2xl font-bold text-slate-800">디지털 트렌드 유형화</h3>
            <p className="mb-8 text-gray-600">산업·구조적 관점에서 2025년 12대 디지털 트렌드를 4개의 핵심 영역으로 구분하였습니다.</p>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "AI 인프라", sub: "Infrastructure & Platform", desc: "반도체, 통신망, 컴퓨팅 환경 자체의 혁신", color: "blue", trends: ["인공지능 초강대국", "포스트 5G", "온디바이스 AI"] },
                { title: "피지컬 AI", sub: "Physical AI & Robot", desc: "AI 기술과 물리적 객체의 결합 및 작업 수행", color: "indigo", trends: ["범용 AI 로봇", "자율주행 혁신", "디지털트윈"] },
                { title: "디지털 서비스", sub: "Digital Service & Experience", desc: "소프트웨어, 서비스, 창작물 영역의 가치 창출", color: "purple", trends: ["AI 에이전트", "감정노동 해방", "디지털 창작"] },
                { title: "신뢰·보안·거버넌스", sub: "Trust, Security & Governance", desc: "사회적 위험, 윤리 문제, 사이버 위협 관리", color: "slate", trends: ["AI 거버넌스", "양자 보안", "딥페이크 대응"] }
              ].map((cat, i) => (
                <Card key={i} title={cat.title} className={`border-t-4 border-t-${cat.color}-500`}>
                  <p className="mb-4 text-sm italic text-gray-400">{cat.sub}</p>
                  <p className="mb-6 text-sm text-gray-700">{cat.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {cat.trends.map(t => <span key={t} className="rounded bg-gray-100 px-2 py-1 text-[10px] font-bold text-gray-500 uppercase">{t}</span>)}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-2xl font-bold text-slate-800">글로벌 핵심 기업 선정 방식</h3>
            <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 font-bold">753</div>
                    <span className="text-sm font-medium text-gray-600">글로벌 언론 기사 수집</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 font-bold">146</div>
                    <span className="text-sm font-medium text-gray-600">기술·투자 동향 보고서 분석</span>
                  </div>
                </div>
                <div className="h-px w-full bg-gray-100 md:h-20 md:w-px"></div>
                <div className="flex-1">
                  <h4 className="mb-4 font-bold text-gray-800">텍스트 마이닝 기반 혼합형 분석</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2"><ChevronRight size={14} className="text-blue-500" /> 키워드-기업 매칭 (40%)</li>
                    <li className="flex items-center gap-2"><ChevronRight size={14} className="text-blue-500" /> 텍스트 네트워크 중심성 (40%)</li>
                    <li className="flex items-center gap-2"><ChevronRight size={14} className="text-blue-500" /> 토픽 모델링 대표성 (20%)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* III. 기업 분석 Section */}
        <section id="analysis" className="scroll-mt-24">
          <SectionTitle icon={Building2} id="analysis-title">Ⅲ. 글로벌 핵심 기업 분석 & 국내 전략</SectionTitle>

          <div className="space-y-20">
            {/* Category 1: AI Infra */}
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                  <Cpu size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-gray-900 uppercase">AI Infrastructure & Platform</h3>
                  <p className="text-blue-600 font-medium">하드웨어 및 컴퓨팅 인프라 시장 주도</p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <Card title="NVIDIA" className="border-l-4 border-l-green-500">
                  <Badge color="green">글로벌 리더</Badge>
                  <p className="mt-4 text-sm">GPU 시장 점유율 92% 이상 차지. CUDA 기반의 강력한 생태계(Lock-in) 구축 및 풀스택 컴퓨팅 기업으로 전환 추진.</p>
                </Card>
                <Card title="Apple" className="border-l-4 border-l-slate-800">
                  <Badge color="slate">온디바이스 AI</Badge>
                  <p className="mt-4 text-sm">자체 칩(Silicon) 기반의 폐쇄형/보안 중심 AI 전략. 'Apple Intelligence'를 통해 방대한 사용자 기반 생태계 선점.</p>
                </Card>
                <Card title="Qualcomm" className="border-l-4 border-l-blue-400">
                  <Badge color="blue">무선/엣지 혁신</Badge>
                  <p className="mt-4 text-sm">스냅드래곤 칩셋 기반 모바일 엣지 AI 지배력 강화. 데이터센터용 칩 시장 진출 본격화 및 하이브리드 플랫폼 구축.</p>
                </Card>
              </div>

              <div className="rounded-3xl bg-blue-50 p-8 border border-blue-100">
                <h4 className="mb-4 font-bold text-blue-900 flex items-center gap-2">
                  <Lightbulb size={20} /> 국내 인프라 기업 전략 (K-Infra)
                </h4>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-white p-4 rounded-xl border border-blue-100">
                    <p className="font-bold text-blue-700 text-sm mb-2">벤치마킹 포인트</p>
                    <p className="text-sm text-gray-600">풀스택 인프라 자립화 및 하드웨어-소프트웨어 통합 전략 수립 필요</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-blue-100">
                    <p className="font-bold text-blue-700 text-sm mb-2">핵심 추진 방향</p>
                    <p className="text-sm text-gray-600 text-slate-500">
                      - HBM 메모리 초격차 유지 및 첨단 패키징 솔루션 고도화<br />
                      - NPU 중심 전력 효율성 극대화 및 온디바이스 AI 특화
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Category 2: Physical AI */}
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200 text-3xl">
                  <Bot size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-gray-900 uppercase">Physical AI & Robot</h3>
                  <p className="text-indigo-600 font-medium">현실 세계와 디지털의 융합</p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <Card title="Tesla" className="border-l-4 border-l-red-600">
                  <Badge color="red">자율주행·봇</Badge>
                  <p className="mt-4 text-sm">Vision-only 기반 자율주행과 휴머노이드(Optimus) 통합. 실주행 데이터 기반의 수직 통합 생태계 구축.</p>
                </Card>
                <Card title="Waymo" className="border-l-4 border-l-blue-500">
                  <Badge color="blue">Level 4 상용화</Badge>
                  <p className="mt-4 text-sm">로보택시 서비스 선구자. 고정밀 센서 융합(Lidar + Vision)과 시뮬레이션 기반 안전성 확보 주력.</p>
                </Card>
                <Card title="Siemens" className="border-l-4 border-l-emerald-600">
                  <Badge color="green">디지털트윈</Badge>
                  <p className="mt-4 text-sm">산업용 자동화 리더. 'Siemens Xcelerator'를 통해 설계-제조-운영 전주기 가상화 및 최적화 지원.</p>
                </Card>
              </div>

              <div className="rounded-3xl bg-indigo-50 p-8 border border-indigo-100">
                <h4 className="mb-4 font-bold text-indigo-900 flex items-center gap-2">
                  <Lightbulb size={20} /> 국내 피지컬 AI 전략 (K-Robot)
                </h4>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-white p-4 rounded-xl border border-indigo-100">
                    <p className="font-bold text-indigo-700 text-sm mb-2">핵심 과제</p>
                    <p className="text-sm text-gray-600">개방형 '서비스형 피지컬 AI(AIaaS)' 플랫폼 전환 및 자본-데이터 유동성 확보</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-indigo-100">
                    <p className="font-bold text-indigo-700 text-sm mb-2">추진 전략</p>
                    <p className="text-sm text-gray-600 text-slate-500">
                      - 제조 도메인 특화 데이터 기반의 모델 훈련 강화<br />
                      - 글로벌 표준 참여로 규제 리스크 선제 대응 및 실증 확대
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Category 3: Digital Service */}
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-lg shadow-purple-200">
                  <Globe size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-gray-900 uppercase">Digital Service & Experience</h3>
                  <p className="text-purple-600 font-medium">생성형 AI 모델 및 에이전틱 생태계</p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <Card title="Google" className="border-l-4 border-l-blue-600">
                  <Badge color="blue">멀티모달 팩토리</Badge>
                  <p className="mt-4 text-sm">Gemini 모델과 TPU 통합으로 전 단계 가속화. 검색-유튜브-광고로 이어지는 독보적 데이터 생태계 활용 및 에이전트화 추진.</p>
                </Card>
                <Card title="OpenAI" className="border-l-4 border-l-purple-500">
                  <Badge color="purple">범용 지능 개척</Badge>
                  <p className="mt-4 text-sm">GPT 시리즈를 통한 기술적 리더십 유지. 'AgentKit' 등으로 플랫폼화 전략 가속화 및 AGI 선점 목표.</p>
                </Card>
                <Card title="Amazon" className="border-l-4 border-l-orange-500">
                  <Badge color="orange">AWS 통합 시너지</Badge>
                  <p className="mt-4 text-sm">강력한 인프라(AWS)와 쇼핑-미디어 콘텐츠 플랫폼 결합. 자체 칩(Trainium) 기반 비용 효율적 AI 서비스 공급.</p>
                </Card>
              </div>

              <div className="rounded-3xl bg-purple-50 p-8 border border-purple-100">
                <h4 className="mb-4 font-bold text-purple-900 flex items-center gap-2">
                  <Lightbulb size={20} /> 국내 디지털 서비스 전략 (K-Service)
                </h4>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-white p-4 rounded-xl border border-purple-100">
                    <p className="font-bold text-purple-700 text-sm mb-2">시장 대응</p>
                    <p className="text-sm text-gray-600 font-medium">한국어 특화 AI 강점을 바탕으로 인프라 효율성 및 개방적 혁신 생태계 확보</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-purple-100">
                    <p className="font-bold text-purple-700 text-sm mb-2">실행 방안</p>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      - 맞춤형 AX 솔루션 개발 및 글로벌 버티컬 시장(금융/공공 등) 공략<br />
                      - UI/UX 개편을 통한 핵심 서비스 경험 고도화 및 광고 모델 다각화
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Category 4: Trust, Security & Governance */}
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-700 text-white shadow-lg shadow-slate-200">
                  <ShieldCheck size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-gray-900 uppercase">Trust, Security & Governance</h3>
                  <p className="text-slate-600 font-medium">지속 가능한 AI를 위한 신뢰 기반 조성</p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <Card title="Microsoft" className="border-l-4 border-l-blue-400">
                  <Badge color="blue">보안 거버넌스 리더</Badge>
                  <p className="mt-4 text-sm">Azure AI Trust Stack을 통해 보안/규제준수 통합. 'Security Copilot' 기반 자동화된 보안 위협 대응 인프라 구축.</p>
                </Card>
                <Card title="Meta" className="border-l-4 border-l-indigo-500">
                  <Badge color="indigo">오픈소스 투명성</Badge>
                  <p className="mt-4 text-sm">Llama 모델 오픈소스 공개를 통해 투명성 선도. 'Llama Guard' 등 기술적 안전장치 고도화로 몰입형 플랫폼 생태계 보호.</p>
                </Card>
                <Card title="Anthropic" className="border-l-4 border-l-slate-400">
                  <Badge color="slate">헌법적 AI</Badge>
                  <p className="mt-4 text-sm">'Constitutional AI' 원칙 기반의 위험 감축 및 거버넌스 지향. 빅테크 파트너십을 통한 기업용 안전 지능 공급.</p>
                </Card>
              </div>

              <div className="rounded-3xl bg-slate-100 p-8 border border-slate-200">
                <h4 className="mb-4 font-bold text-slate-900 flex items-center gap-2">
                  <Lightbulb size={20} /> 국내 보안·거버넌스 전략 (K-Trust)
                </h4>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 text-sm mb-2">가치 제언</p>
                    <p className="text-sm text-gray-600 flex items-center gap-2 font-medium">통합 플랫폼 선점, 핵심기술 자원 집중, 클라우드 전환 가속화</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 text-sm mb-2">실행 방향</p>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      - 한국형 통합 거버넌스 플랫폼(윤리+데이터보안+운영) 표준 제시<br />
                      - 규제 특화형 서비스(SaaS) 기반 틈새시장 방어 및 플랫폼 독립성 강화
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* IV. 결론 및 시사점 Section */}
        <section id="conclusion" className="scroll-mt-24">
          <SectionTitle icon={Target} id="conclusion-title">Ⅳ. 종합 결론 및 시사점</SectionTitle>

          <div className="grid gap-8 lg:grid-cols-3">
            <Card title="종합 결론" icon={Network} className="lg:col-span-3 bg-blue-900 text-white border-none shadow-blue-200">
              <div className="space-y-4 text-blue-100">
                <p className="text-lg font-medium">"글로벌 AI 전면전 심화 속, 더 이상 늦출 수 없는 국가적 AX 과제"</p>
                <p>글로벌 빅테크들은 이미 '풀스택 기반 수직통합'을 통해 전 산업의 플랫폼 기업으로 전환 중입니다. 국내 역량은 메모리 반도체와 특화 기술에 강점이 있으나, 플랫폼 역량 부재와 글로벌 종속 위험이 상존합니다.</p>
              </div>
            </Card>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex flex-col rounded-3xl bg-white p-8 shadow-sm border border-slate-100 shadow-xl shadow-blue-50/50"
            >
              <div className="mb-6 rounded-2xl bg-blue-600 p-3 text-white w-fit"><Building2 /></div>
              <h4 className="mb-4 text-xl font-bold text-gray-900 border-b pb-2">기업 시사점</h4>
              <ul className="space-y-4 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <ChevronRight size={16} className="mt-0.5 text-blue-600 shrink-0" />
                  <span><strong>K-기업 AX 로드맵:</strong> 단기적으로 특화 솔루션 상용화, 중장기적으로 풀스택 플랫폼 전환 필요</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight size={16} className="mt-0.5 text-blue-600 shrink-0" />
                  <span><strong>생태계 락인:</strong> 자체 기술 확보와 전략적 파트너십을 병행하여 글로벌 시장 내 독자적 입지 구축</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex flex-col rounded-3xl bg-white p-8 shadow-sm border border-slate-100 shadow-xl shadow-blue-50/50"
            >
              <div className="mb-6 rounded-2xl bg-orange-600 p-3 text-white w-fit"><ShieldCheck /></div>
              <h4 className="mb-4 text-xl font-bold text-gray-900 border-b pb-2">정책 시사점</h4>
              <ul className="space-y-4 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <ChevronRight size={16} className="mt-0.5 text-orange-600 shrink-0" />
                  <span><strong>인프라 지원:</strong> GPU 등 컴퓨팅 자원 확충 및 중소기업 대상 GPUaaS(Service) 공급 확대</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight size={16} className="mt-0.5 text-orange-600 shrink-0" />
                  <span><strong>AI 안전지대:</strong> 규제 혁신과 함께 신뢰·보안 기반 조성을 통해 기업의 불확실성 제거</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex flex-col rounded-3xl bg-white p-8 shadow-sm border border-slate-100 shadow-xl shadow-blue-50/50"
            >
              <div className="mb-6 rounded-2xl bg-indigo-600 p-3 text-white w-fit"><Users /></div>
              <h4 className="mb-4 text-xl font-bold text-gray-900 border-b pb-2">인재 시사점</h4>
              <ul className="space-y-4 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <ChevronRight size={16} className="mt-0.5 text-indigo-600 shrink-0" />
                  <span><strong>융합인재 양성:</strong> AX 기술력과 도메인 지식을 겸비한 실무형 전문가 육성 체계 확립</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight size={16} className="mt-0.5 text-indigo-600 shrink-0" />
                  <span><strong>글로벌 교류:</strong> 해외 선도 연구단과의 공동 프로젝트 및 핵심 인력 유치 환경 조성</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-12 px-4 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div>
              <div className="mb-4 text-2xl font-bold text-blue-900">NIA 한국지능정보사회진흥원</div>
              <p className="text-sm text-gray-500 max-w-md">본 보고서는 방송통신발전기금으로 수행한 정보통신·방송 연구개발 사업의 결과물입니다. 무단 전재와 복제를 금합니다.</p>
            </div>
            <div className="flex gap-8 text-sm font-medium text-gray-600">
              <div className="space-y-2">
                <div className="text-gray-900">문의처</div>
                <div>인공지능정책실 미래전략팀</div>
                <div>이경석 선임연구원 (2ks@nia.or.kr)</div>
              </div>
              <div className="space-y-2">
                <div className="text-gray-900">발행일</div>
                <div>2025년 12월</div>
              </div>
            </div>
          </div>
          <div className="mt-12 text-center text-xs text-gray-400">
            © 2025 NATIONAL INFORMATION SOCIETY AGENCY (NIA). ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>

      {/* Scroll to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => scrollTo('hero')}
            className="fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl hover:bg-blue-700 focus:outline-none"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
