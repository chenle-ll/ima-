import { useState } from 'react';
import {
  Plus,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Home,
  Globe,
  X,
} from 'lucide-react';
import { cx } from '../ui';

const shortcuts = [
  { emoji: '🔎', name: '百度' },
  { emoji: '📘', name: '知乎' },
  { emoji: '🐦', name: '微博' },
  { emoji: '🎬', name: '哔哩哔哩' },
  { emoji: '🐙', name: 'GitHub' },
  { emoji: '📖', name: '豆瓣' },
];

export default function BrowserView() {
  const [tabs, setTabs] = useState<{ id: number; title: string }[]>([{ id: 1, title: '新标签页' }]);
  const [activeTab, setActiveTab] = useState(1);
  const [url, setUrl] = useState('');

  const addTab = () => {
    const id = Date.now();
    setTabs((prev) => [...prev, { id, title: '新标签页' }]);
    setActiveTab(id);
    setUrl('');
  };

  const closeTab = (id: number) => {
    setTabs((prev) => {
      const next = prev.filter((t) => t.id !== id);
      if (next.length === 0) {
        const fresh = { id: Date.now(), title: '新标签页' };
        setActiveTab(fresh.id);
        return [fresh];
      }
      if (id === activeTab) setActiveTab(next[0].id);
      return next;
    });
  };

  return (
    <>
      <aside className="im-panel">
        <div className="im-panel-head">
          <div className="im-panel-title">
            <h2>浏览</h2>
            <div className="im-head-actions">
              <button type="button" className="im-icon-btn" title="新建标签页" onClick={addTab}>
                <Plus size={18} />
              </button>
            </div>
          </div>
        </div>
        <div className="im-body">
          <button type="button" className="im-nav-item" onClick={addTab}>
            <Plus size={16} /> 新建标签页
          </button>
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              className={cx('im-nav-item', activeTab === t.id && 'is-active')}
              onClick={() => setActiveTab(t.id)}
            >
              <Globe size={16} /> {t.title}
            </button>
          ))}
        </div>
      </aside>

      <main className="im-main">
        <div className="im-browser">
          <div className="im-browser-tabs">
            {tabs.map((t) => (
              <div
                key={t.id}
                className={cx('im-tab', activeTab === t.id && 'is-active')}
                onClick={() => setActiveTab(t.id)}
                role="button"
                tabIndex={0}
              >
                <Globe size={13} />
                {t.title}
                {tabs.length > 1 && (
                  <X
                    size={12}
                    onClick={(e) => {
                      e.stopPropagation();
                      closeTab(t.id);
                    }}
                  />
                )}
              </div>
            ))}
            <button type="button" className="im-icon-btn" onClick={addTab} title="新建标签页">
              <Plus size={15} />
            </button>
          </div>

          <div className="im-browser-bar">
            <button type="button" className="im-icon-btn">
              <ArrowLeft size={16} />
            </button>
            <button type="button" className="im-icon-btn">
              <ArrowRight size={16} />
            </button>
            <button type="button" className="im-icon-btn">
              <RotateCw size={15} />
            </button>
            <button type="button" className="im-icon-btn">
              <Home size={16} />
            </button>
            <label className="im-url">
              <Globe size={14} />
              <input
                placeholder="搜索或输入网址"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </label>
          </div>

          <div className="im-browser-empty">
            <h2>浏览</h2>
            <p style={{ color: 'var(--text-3)', margin: 0 }}>在搜索框输入网址，或从下方快速进入</p>
            <div className="im-shortcuts">
              {shortcuts.map((s) => (
                <button
                  key={s.name}
                  type="button"
                  className="im-shortcut"
                  onClick={() => setUrl(`https://www.${s.name}.com`)}
                >
                  <span className="sq">{s.emoji}</span>
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
