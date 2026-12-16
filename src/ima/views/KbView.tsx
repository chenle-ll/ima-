import { useEffect, useState } from 'react';
import {
  Plus,
  FolderOpen,
  Folder,
  MessageSquare,
  Database,
  Link2,
  FileText,
  Mic,
  FolderPlus,
  FileCode,
  Image as ImageIcon,
  ArrowUp,
  ChevronDown,
  Upload,
  Sparkles,
} from 'lucide-react';
import { kbData, kbTree, type KbFile, type KnowledgeBase } from '../data';
import { cx } from '../ui';

const addMenu = [
  { label: '本地文件', icon: FileText },
  { label: '本地文件夹', icon: Folder },
  { label: '微信文件', icon: MessageSquare },
  { label: '个人知识库', icon: Database },
  { label: '网页链接', icon: Link2 },
  { label: '笔记', icon: FileText },
  { label: '腾讯文档', icon: FileText },
  { label: '录音纪要', icon: Mic },
  { label: '新建文件夹', icon: FolderPlus },
];

const kindIcon = (kind: KbFile['kind']) => {
  if (kind === '图片') return { icon: ImageIcon, color: '#e0566e' };
  if (kind === 'HTML') return { icon: FileCode, color: '#e08a2c' };
  if (kind === '公众号') return { icon: MessageSquare, color: '#0fa37f' };
  if (kind === '录音') return { icon: Mic, color: '#7c5cff' };
  if (kind === 'PDF' || kind === 'MD') return { icon: FileText, color: '#3b82c4' };
  return { icon: FileText, color: '#6b7280' };
};

interface AskMsg {
  role: 'user' | 'bot';
  text: string;
  table?: boolean;
}

export default function KbView() {
  const [kb, setKb] = useState<KnowledgeBase>(kbData.kaixiang);
  const [addOpen, setAddOpen] = useState(false);
  const [ask, setAsk] = useState('');
  const [msgs, setMsgs] = useState<AskMsg[]>([]);

  useEffect(() => {
    if (kb.id === 'default') {
      setMsgs([
        {
          role: 'bot',
          text: '根据我检索到的资料，这里为你梳理「个人知识库」与「共享知识库」的区别：',
          table: true,
        },
      ]);
    } else {
      setMsgs([
        { role: 'bot', text: `已连接「${kb.name}」（${kb.count} 个内容），你可以基于该知识库提问。` },
      ]);
    }
  }, [kb]);

  const pickNode = (node: { name: string; kbId?: keyof typeof kbData }) => {
    if (node.kbId && kbData[node.kbId]) {
      setKb(kbData[node.kbId]);
    } else {
      setKb({ ...kbData.default, name: node.name });
    }
  };

  const sendAsk = () => {
    const text = ask.trim();
    if (!text) return;
    setMsgs((prev) => [
      ...prev,
      { role: 'user', text },
      {
        role: 'bot',
        text: `基于「${kb.name}」检索到相关内容。综合来看，可以围绕你的问题从背景、关键结论与落地建议三方面展开，需要我进一步补充细节吗？`,
      },
    ]);
    setAsk('');
  };

  return (
    <>
      <aside className="im-panel">
        <div className="im-panel-head">
          <div className="im-panel-title">
            <h2>知识库</h2>
            <div className="im-head-actions">
              <button type="button" className="im-icon-btn" title="新建知识库">
                <Plus size={18} />
              </button>
            </div>
          </div>
        </div>
        <div className="im-body">
          <div className="im-kb-tree">
            {kbTree.map((group) => (
              <div key={group.title}>
                <div className="im-section-label">{group.title}</div>
                {group.nodes.map((node) => (
                  <div key={node.id}>
                    <button
                      type="button"
                      className={cx('im-tree-item', kb.name === node.name && 'is-active')}
                      onClick={() => pickNode(node)}
                    >
                      <span className="im-tree-emoji">{node.emoji}</span>
                      <span
                        style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                      >
                        {node.name}
                      </span>
                    </button>
                    {node.children?.map((child) => (
                      <button
                        key={child.id}
                        type="button"
                        className={cx('im-tree-item child', kb.name === child.name && 'is-active')}
                        onClick={() => pickNode(child)}
                      >
                        <span className="im-tree-emoji">{child.emoji}</span>
                        <span
                          style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                        >
                          {child.name}
                        </span>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </aside>

      <main className="im-main">
        <div className="im-main-header">
          <span className="im-tree-emoji" style={{ fontSize: 18 }}>
            📁
          </span>
          <h1>{kb.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 8 }}>
            <span className="im-cat is-active" style={{ padding: '4px 10px' }}>
              内容
            </span>
            <span className="im-cat" style={{ padding: '4px 10px' }}>
              评论
            </span>
          </div>
          <span style={{ flex: 1 }} />
          <div className="im-menu-anchor">
            <button
              type="button"
              className="im-btn primary"
              onClick={() => setAddOpen((v) => !v)}
            >
              <Upload size={15} /> 添加文件
            </button>
            {addOpen && (
              <>
                <div className="im-backdrop" onClick={() => setAddOpen(false)} />
                <div className="im-menu" style={{ right: 0, top: 42 }} onClick={(e) => e.stopPropagation()}>
                  {addMenu.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        className="im-menu-item"
                        onClick={() => setAddOpen(false)}
                      >
                        <Icon size={16} /> {item.label}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="im-kb-layout">
          <div className="im-kb-main">
            <div className="im-kb-files">
              <div className="im-file-group">
                <div className="im-file-group-head">
                  <FolderOpen size={16} style={{ color: '#e0a53a' }} />
                  <strong style={{ color: 'var(--text)' }}>参考资料</strong>
                  <span>{kb.files.length} 项</span>
                </div>
                <div className="im-file-grid">
                  {kb.files.map((f) => {
                    const { icon: Icon, color } = kindIcon(f.kind);
                    return (
                      <button key={f.name} type="button" className="im-file">
                        <span className="im-file-icon" style={{ color }}>
                          <Icon size={18} />
                        </span>
                        <span className="im-file-name">{f.name}</span>
                        <span className="im-file-meta">
                          {f.kind}
                          <span>·</span>
                          {f.meta}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="im-empty">没有更多内容了</div>
            </div>
          </div>

          <aside className="im-kb-ask">
            <div className="im-kb-ask-head">
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Sparkles size={16} style={{ color: 'var(--accent)' }} /> 基于知识库提问
              </span>
              <button type="button" className="im-icon-btn" title="快速">
                <ChevronDown size={16} />
              </button>
            </div>
            <div className="im-kb-ask-body">
              {msgs.map((m, i) =>
                m.role === 'user' ? (
                  <div className="im-bubble-user" key={i}>
                    {m.text}
                  </div>
                ) : (
                  <div className="im-bubble-bot" key={i}>
                    {m.text}
                    {m.table && (
                      <table className="im-cmp-table">
                        <thead>
                          <tr>
                            <th>维度</th>
                            <th>个人知识库</th>
                            <th>共享知识库</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>定位</td>
                            <td>个人专属知识空间，私有"第二大脑"</td>
                            <td>与他人协作、共享的知识空间</td>
                          </tr>
                          <tr>
                            <td>创建</td>
                            <td>默认拥有，无需创建</td>
                            <td>可自行创建，也可加入他人创建的</td>
                          </tr>
                          <tr>
                            <td>可见性</td>
                            <td>仅自己可见</td>
                            <td>可分享给他人，支持链接/二维码</td>
                          </tr>
                          <tr>
                            <td>成员管理</td>
                            <td>不涉及</td>
                            <td>可管理成员、设置查看权限</td>
                          </tr>
                        </tbody>
                      </table>
                    )}
                  </div>
                ),
              )}
            </div>
            <div className="im-kb-input">
              <textarea
                placeholder="输入 # 可指定标签问答"
                value={ask}
                onChange={(e) => setAsk(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendAsk();
                  }
                }}
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                <span className="im-quick" style={{ height: 28 }}>
                  DS 快速 <ChevronDown size={13} />
                </span>
                <span style={{ flex: 1 }} />
                <button
                  type="button"
                  className="im-round-send"
                  disabled={!ask.trim()}
                  onClick={sendAsk}
                >
                  <ArrowUp size={16} />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
