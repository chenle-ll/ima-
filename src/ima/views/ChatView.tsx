import { useState } from 'react';
import {
  Plus,
  ArrowUp,
  Mic,
  Paperclip,
  FileText,
  PenLine,
  Image as ImageIcon,
  Presentation,
  BarChart3,
  TrendingUp,
  AudioLines,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { conversations, quickActions, chatQuickActions } from '../data';
import { cx } from '../ui';

interface Msg {
  role: 'user' | 'bot';
  text: string;
}

const taskIcons = [FileText, Presentation, BarChart3, TrendingUp, AudioLines];
const chatIcons = [FileText, PenLine, ImageIcon];

export default function ChatView() {
  const [mode, setMode] = useState<'chat' | 'task'>('chat');
  const [activeConv, setActiveConv] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [taskInput, setTaskInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMsgs((prev) => [
      ...prev,
      { role: 'user', text },
      {
        role: 'bot',
        text: `收到你的问题：「${text}」。\n\n我可以结合你的个人知识库和相关资料为你解答，也可以联网检索最新信息。需要我进一步展开某一部分吗？`,
      },
    ]);
    setInput('');
  };

  return (
    <>
      <aside className="im-panel">
        <div className="im-panel-head">
          <div className="im-panel-title">
            <h2>问问 ima</h2>
            <div className="im-head-actions">
              <button
                type="button"
                className="im-icon-btn"
                title="新建对话"
                onClick={() => {
                  setMode('chat');
                  setActiveConv(null);
                  setMsgs([]);
                }}
              >
                <Plus size={18} />
              </button>
            </div>
          </div>
        </div>
        <div className="im-body">
          <button
            type="button"
            className={cx('im-nav-item', mode === 'chat' && activeConv === null && 'is-active')}
            onClick={() => {
              setMode('chat');
              setActiveConv(null);
              setMsgs([]);
            }}
          >
            <Sparkles size={16} /> 我的 copilot
          </button>
          <button
            type="button"
            className={cx('im-nav-item', mode === 'task' && 'is-active')}
            onClick={() => setMode('task')}
          >
            <Plus size={16} /> 创建任务
          </button>

          <div className="im-section-label">会话历史</div>
          {conversations.map((c) => (
            <button
              key={c.id}
              type="button"
              className={cx('im-nav-item', activeConv === c.id && 'is-active')}
              onClick={() => {
                setMode('chat');
                setActiveConv(c.id);
                setMsgs([
                  { role: 'user', text: c.title },
                  {
                    role: 'bot',
                    text: '好的，我们一起梳理这个问题。以下是我根据当前对话与知识库整理的要点，你可以继续追问细节。',
                  },
                ]);
              }}
            >
              <span style={{ opacity: 0.6 }}>💬</span>
              <span
                style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
              >
                {c.title}
              </span>
            </button>
          ))}

          <p style={{ fontSize: 11.5, color: 'var(--text-3)', padding: '16px 8px 4px', lineHeight: 1.6 }}>
            为你保留最近 90 天历史记录
          </p>
        </div>
      </aside>

      <main className="im-main">
        {mode === 'task' ? (
          <div className="im-task">
            <div className="im-task-hero">
              <span className="im-logo" style={{ background: 'linear-gradient(135deg,#ffd08a,#ff9f68)', color: '#6b3a12' }}>
                🐻
              </span>
              <strong>小熊</strong>
            </div>
            <p className="im-task-msg">
              哈喽！我会帮你简化重复操作、提升执行效率。接下来，请放心把繁杂工作交给我就好～
            </p>
            <div className="im-task-actions">
              {quickActions.map((a, i) => {
                const Icon = taskIcons[i % taskIcons.length];
                return (
                  <button key={a} type="button" className="im-quick">
                    <Icon size={15} /> {a}
                  </button>
                );
              })}
            </div>
            <div className="im-task-input">
              <textarea
                placeholder="想完成什么任务"
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
              />
              <div className="im-chat-input-bar">
                <button type="button" className="im-icon-btn">
                  <Paperclip size={17} />
                </button>
                <span className="grow" />
                <button
                  type="button"
                  className="im-round-send"
                  disabled={!taskInput.trim()}
                  onClick={() => setTaskInput('')}
                >
                  <ArrowUp size={17} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="im-chat">
            <div className="im-chat-scroll">
              {msgs.length === 0 ? (
                <div className="im-chat-hero">
                  <span className="im-logo" style={{ background: 'linear-gradient(135deg,#12b48a,#0b8a6b)' }}>
                    i
                  </span>
                  <h2>有问题，尽管问 ima</h2>
                  <p>文档解读、智能写作、知识库问答，一句话开始</p>
                </div>
              ) : (
                <div className="im-chat-messages">
                  {msgs.map((m, i) => (
                    <div className={cx('im-msg', m.role)} key={i}>
                      <span className="who">{m.role === 'user' ? '我' : 'i'}</span>
                      <div className="bubble">{m.text}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="im-chat-input-wrap">
              <div className="im-chat-input">
                <textarea
                  placeholder="有问题尽管问 ima"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                />
                <div className="im-chat-input-bar">
                  {chatQuickActions.map((a, i) => {
                    const Icon = chatIcons[i % chatIcons.length];
                    return (
                      <button key={a} type="button" className="im-quick" style={{ height: 28 }}>
                        <Icon size={14} /> {a}
                      </button>
                    );
                  })}
                  <span className="grow" />
                  <button type="button" className="im-icon-btn" title="语音">
                    <Mic size={17} />
                  </button>
                  <button type="button" className="im-quick" style={{ height: 28 }}>
                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)' }} />
                    DS 快速 <ChevronDown size={13} />
                  </button>
                  <button
                    type="button"
                    className="im-round-send"
                    disabled={!input.trim()}
                    onClick={send}
                  >
                    <ArrowUp size={17} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
