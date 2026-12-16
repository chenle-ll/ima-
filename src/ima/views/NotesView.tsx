import { useMemo, useState } from 'react';
import {
  ChevronDown,
  Plus,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Image as ImageIcon,
  Table,
  Sparkles,
  X,
} from 'lucide-react';
import { notesData, type NoteItem } from '../data';
import { SearchBox, cx } from '../ui';

const groups: NoteItem['group'][] = ['今天', '过去7天', '过去30天'];

const formatTools = [
  { icon: Bold, label: '加粗' },
  { icon: Italic, label: '倾斜' },
  { icon: Underline, label: '下划线' },
  { icon: Strikethrough, label: '删除线' },
  { icon: Heading1, label: '标题1' },
  { icon: Heading2, label: '标题2' },
  { icon: List, label: '无序列表' },
  { icon: ListOrdered, label: '有序列表' },
  { icon: Quote, label: '引用' },
  { icon: ImageIcon, label: '插入图片' },
  { icon: Table, label: '插入表格' },
];

interface AiMsg {
  role: 'bot' | 'user';
  text: string;
}

export default function NotesView() {
  const [items, setItems] = useState<NoteItem[]>(notesData);
  const [selectedId, setSelectedId] = useState<string>(notesData[0].id);
  const [query, setQuery] = useState('');
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiMsgs, setAiMsgs] = useState<AiMsg[]>([
    { role: 'bot', text: '我是你的创作助手ima，寻找灵感、创作内容、润色文字，全都可以帮你做！' },
  ]);

  const selected = items.find((n) => n.id === selectedId) ?? items[0];

  const filtered = useMemo(() => {
    const k = query.trim();
    if (!k) return items;
    return items.filter((n) => `${n.title} ${n.snippet}`.toLowerCase().includes(k.toLowerCase()));
  }, [items, query]);

  const update = (patch: Partial<NoteItem>) => {
    setItems((prev) => prev.map((n) => (n.id === selectedId ? { ...n, ...patch } : n)));
  };

  const createNote = () => {
    const id = `new-${Date.now()}`;
    const note: NoteItem = {
      id,
      title: '',
      snippet: '无附加文本',
      time: '刚刚',
      group: '今天',
      body: '',
    };
    setItems((prev) => [note, ...prev]);
    setSelectedId(id);
  };

  const sendAi = () => {
    const text = aiInput.trim();
    if (!text) return;
    setAiMsgs((prev) => [
      ...prev,
      { role: 'user', text },
      {
        role: 'bot',
        text: `好的，我会围绕「${text}」为你提供写作建议与润色方案，可继续补充更多细节让我写得更贴合。`,
      },
    ]);
    setAiInput('');
  };

  return (
    <>
      <aside className="im-panel">
        <div className="im-panel-head">
          <div className="im-panel-title">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              全部 <ChevronDown size={15} style={{ color: 'var(--text-3)' }} />
            </h2>
            <div className="im-head-actions">
              <button type="button" className="im-icon-btn" title="新建笔记" onClick={createNote}>
                <Plus size={18} />
              </button>
            </div>
          </div>
          <SearchBox value={query} onChange={setQuery} placeholder="搜索笔记" />
        </div>

        <div className="im-body">
          {groups.map((g) => {
            const list = filtered.filter((n) => n.group === g);
            if (list.length === 0) return null;
            return (
              <div key={g}>
                <div className="im-note-group-title">{g}</div>
                {list.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    className={cx('im-note-item', n.id === selectedId && 'is-active')}
                    onClick={() => setSelectedId(n.id)}
                  >
                    <div className="t">{n.title || '未命名笔记'}</div>
                    <div className="s">{n.snippet}</div>
                    <div className="m">{n.time}</div>
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </aside>

      <main className="im-main">
        <div className="im-notes-layout">
          <div className="im-editor">
            <div className="im-editor-toolbar">
              {formatTools.slice(0, 4).map((tool) => (
                <button key={tool.label} type="button" className="im-icon-btn" title={tool.label}>
                  <tool.icon size={16} />
                </button>
              ))}
              <span className="im-tool-sep" />
              {formatTools.slice(4, 9).map((tool) => (
                <button key={tool.label} type="button" className="im-icon-btn" title={tool.label}>
                  <tool.icon size={16} />
                </button>
              ))}
              <span className="im-tool-sep" />
              {formatTools.slice(9).map((tool) => (
                <button key={tool.label} type="button" className="im-icon-btn" title={tool.label}>
                  <tool.icon size={16} />
                </button>
              ))}
              <span className="im-tool-sep" />
              <button
                type="button"
                className={cx('im-btn', 'sm', aiOpen && 'primary')}
                onClick={() => setAiOpen((v) => !v)}
              >
                <Sparkles size={14} />
                AI 帮写
              </button>
            </div>

            <div className="im-editor-body">
              <div className="im-editor-inner">
                <input
                  className="im-note-title"
                  placeholder="请输入标题"
                  value={selected?.title ?? ''}
                  onChange={(e) => update({ title: e.target.value })}
                />
                <textarea
                  className="im-note-text"
                  placeholder={'请输入正文，「/」快速呼出 ima 帮助写作'}
                  value={selected?.body ?? ''}
                  onChange={(e) =>
                    update({
                      body: e.target.value,
                      snippet: e.target.value.replace(/\s+/g, ' ').slice(0, 28) || '无附加文本',
                    })
                  }
                />
              </div>
            </div>
          </div>

          {aiOpen && (
            <aside className="im-ai-panel">
              <div className="im-ai-head">
                <strong>AI 帮写</strong>
                <button type="button" className="im-icon-btn" onClick={() => setAiOpen(false)}>
                  <X size={16} />
                </button>
              </div>
              <div className="im-ai-body">
                {aiMsgs.map((m, i) =>
                  m.role === 'bot' ? (
                    <div className="im-ai-msg" key={i}>
                      <span className="im-ai-avatar">i</span>
                      <div className="im-ai-bubble">{m.text}</div>
                    </div>
                  ) : (
                    <div className="im-ai-msg" key={i} style={{ justifyContent: 'flex-end' }}>
                      <div className="im-ai-bubble" style={{ background: 'var(--accent-soft)' }}>
                        {m.text}
                      </div>
                    </div>
                  ),
                )}

                <div style={{ marginTop: 12 }}>
                  {[
                    '生成一个创意故事开头',
                    '根据最近大事件创作一篇新闻报道风格的稿',
                    '帮我写一篇关于AI发展的原创文章，结构清晰、有吸引力',
                  ].map((s) => (
                    <button
                      key={s}
                      type="button"
                      className="im-suggest"
                      onClick={() => {
                        setAiMsgs((prev) => [
                          ...prev,
                          { role: 'user', text: s },
                          { role: 'bot', text: `已为你生成「${s}」的初稿草案，可在右侧编辑区继续调整。` },
                        ]);
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="im-ai-input">
                <textarea
                  placeholder="告诉 ima 你的创作要求"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendAi();
                    }
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
                  <button type="button" className="im-btn primary sm" onClick={sendAi}>
                    发送
                  </button>
                </div>
              </div>
            </aside>
          )}
        </div>
      </main>
    </>
  );
}
