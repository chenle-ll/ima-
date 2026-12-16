import { useState } from 'react';
import {
  Sparkles,
  Database,
  NotebookPen,
  Compass,
  Globe,
  Settings,
  BadgeCheck,
  HardDrive,
  Monitor,
  Cpu,
  Bell,
} from 'lucide-react';
import { cx } from './ui';
import type { SectionKey } from './data';
import NotesView from './views/NotesView';
import ChatView from './views/ChatView';
import KbView from './views/KbView';
import DiscoverView from './views/DiscoverView';
import BrowserView from './views/BrowserView';
import SettingsView from './views/SettingsView';

const railItems: { key: SectionKey; label: string; icon: typeof Sparkles }[] = [
  { key: 'chat', label: '对话', icon: Sparkles },
  { key: 'kb', label: '知识库', icon: Database },
  { key: 'notes', label: '笔记', icon: NotebookPen },
  { key: 'discover', label: '发现', icon: Compass },
  { key: 'browser', label: '浏览', icon: Globe },
];

const profileItems = [
  { label: '知识号', icon: BadgeCheck },
  { label: '存储空间', icon: HardDrive },
  { label: '设备管理', icon: Monitor },
  { label: 'Claw 配置', icon: Cpu },
  { label: '消息中心', icon: Bell },
];

export default function ImaApp() {
  const [section, setSection] = useState<SectionKey>(() => {
    const param = new URLSearchParams(window.location.search).get('s');
    const allowed: SectionKey[] = ['chat', 'kb', 'notes', 'discover', 'browser', 'settings'];
    return allowed.includes(param as SectionKey) ? (param as SectionKey) : 'notes';
  });
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className={cx('im-app', section === 'settings' && 'no-panel')}>
      <nav className="im-rail">
        <button
          type="button"
          className="im-rail-logo"
          title="ima"
          onClick={() => setSection('chat')}
        >
          ima
        </button>

        {railItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              type="button"
              className={cx('im-rail-item', section === item.key && 'is-active')}
              onClick={() => {
                setSection(item.key);
                setProfileOpen(false);
              }}
            >
              <Icon size={20} strokeWidth={1.8} />
              <span>{item.label}</span>
            </button>
          );
        })}

        <div className="im-rail-spacer" />

        <button
          type="button"
          className={cx('im-rail-item', section === 'settings' && 'is-active')}
          onClick={() => {
            setSection('settings');
            setProfileOpen(false);
          }}
        >
          <Settings size={20} strokeWidth={1.8} />
          <span>设置</span>
        </button>

        <button
          type="button"
          className="im-rail-avatar"
          title="浪迹走天涯"
          onClick={() => setProfileOpen((v) => !v)}
        >
          熊
        </button>

        {profileOpen && (
          <>
            <div className="im-backdrop" onClick={() => setProfileOpen(false)} />
            <div className="im-profile-menu">
              <div className="im-profile-head">
                <span className="ava">熊</span>
                <div>
                  <strong>浪迹走天涯</strong>
                  <p>ima 个人版 · 已登录</p>
                </div>
              </div>
              {profileItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button key={item.label} type="button" className="im-menu-item">
                    <Icon size={16} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </nav>

      {section === 'chat' && <ChatView />}
      {section === 'kb' && <KbView />}
      {section === 'notes' && <NotesView />}
      {section === 'discover' && <DiscoverView />}
      {section === 'browser' && <BrowserView />}
      {section === 'settings' && <SettingsView />}
    </div>
  );
}
