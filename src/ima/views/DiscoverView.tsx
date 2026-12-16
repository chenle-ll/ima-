import { useMemo, useState } from 'react';
import {
  Compass,
  Database,
  Sparkles,
  Plug,
  Users,
  Mountain,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import {
  kbCards,
  skillCards,
  mcpCards,
  contentCards,
  discoverCategories,
  skillCategories,
  type DiscoverCard,
} from '../data';
import { SearchBox, Logo, cx } from '../ui';

type DiscoverTab = 'content' | 'knowledge' | 'skills' | 'mcp';

const navItems: { key: DiscoverTab; label: string; icon: typeof Compass }[] = [
  { key: 'content', label: '发现内容', icon: Compass },
  { key: 'knowledge', label: '知识库', icon: Database },
  { key: 'skills', label: 'Skills', icon: Sparkles },
  { key: 'mcp', label: 'MCP', icon: Plug },
];

export default function DiscoverView() {
  const [tab, setTab] = useState<DiscoverTab>('knowledge');
  const [category, setCategory] = useState('推荐');
  const [query, setQuery] = useState('');

  const config = useMemo(() => {
    if (tab === 'skills')
      return {
        title: 'Skills',
        placeholder: '搜索 Skill',
        cards: skillCards,
        cats: skillCategories,
        feature: { title: '自媒体/创作者行业应用案例', desc: '精选图文写作、公众号运营、知识库沉淀、短视频与社媒运营等场景必备 Skills。' },
      };
    if (tab === 'mcp')
      return { title: 'MCP', placeholder: '搜索 MCP', cards: mcpCards, cats: [], feature: null };
    if (tab === 'content')
      return { title: '发现内容', placeholder: '搜索内容', cards: contentCards, cats: [], feature: null };
    return {
      title: '知识库',
      placeholder: '搜索知识库',
      cards: kbCards,
      cats: discoverCategories,
      feature: { title: '最全研报知识库（持续更新）', desc: '一站式呈现超百家主流券商等研究机构与智库最新深度研究内容，助你快速掌握市场动态。' },
    };
  }, [tab]);

  const cards = useMemo(() => {
    const k = query.trim().toLowerCase();
    if (!k) return config.cards;
    return config.cards.filter((c) =>
      `${c.title} ${c.desc} ${c.author ?? ''}`.toLowerCase().includes(k),
    );
  }, [config.cards, query]);

  const goTab = (key: DiscoverTab) => {
    setTab(key);
    setCategory(key === 'skills' ? '全部' : '推荐');
    setQuery('');
  };

  return (
    <>
      <aside className="im-panel">
        <div className="im-panel-head">
          <div className="im-panel-title">
            <h2>发现</h2>
          </div>
        </div>
        <div className="im-body">
          <div className="im-discover-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  className={cx('im-nav-item', tab === item.key && 'is-active')}
                  onClick={() => goTab(item.key)}
                >
                  <Icon size={16} /> {item.label}
                </button>
              );
            })}
            <div className="im-section-label">我的</div>
            <button type="button" className="im-nav-item" onClick={() => goTab('knowledge')}>
              <Users size={16} /> 我参与
            </button>
            <button type="button" className="im-nav-item" onClick={() => goTab('knowledge')}>
              <Mountain size={16} /> 高山流水
            </button>
          </div>
        </div>
      </aside>

      <main className="im-main">
        <div className="im-main-header">
          <h1>{config.title}</h1>
          <div style={{ marginLeft: 'auto', width: 260 }}>
            <SearchBox value={query} onChange={setQuery} placeholder={config.placeholder} />
          </div>
        </div>

        <div className="im-main-scroll">
          <div className="im-content">
            {config.feature && (
              <div className="im-feature">
                <Logo emoji="✨" bg="#ffffff" size={52} />
                <div className="ft">
                  <strong>{config.feature.title}</strong>
                  <p>{config.feature.desc}</p>
                </div>
                <button type="button" className="im-btn">
                  <RefreshCw size={14} /> 换一换
                </button>
              </div>
            )}

            {config.cats.length > 0 && (
              <div className="im-cat-row">
                {config.cats.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={cx('im-cat', category === c && 'is-active')}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            {cards.length === 0 ? (
              <div className="im-empty">没有找到相关内容</div>
            ) : (
              <div className="im-grid">
                {cards.map((c: DiscoverCard) => (
                  <button key={c.id} type="button" className="im-card">
                    <div className="im-card-top">
                      <Logo emoji={c.emoji} bg={c.bg} />
                      <div className="ct">
                        <strong>{c.title}</strong>
                        {c.safety && (
                          <span className="im-safety">
                            <ShieldCheck size={11} /> 安全认证
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="im-card-desc">{c.desc}</p>
                    <div className="im-card-meta">
                      {c.subscribers && <span>{c.subscribers}</span>}
                      {c.contents && (
                        <>
                          <span className="dot" />
                          <span>{c.contents}</span>
                        </>
                      )}
                      {c.author && (
                        <>
                          <span className="dot" />
                          <span>{c.author}</span>
                        </>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
