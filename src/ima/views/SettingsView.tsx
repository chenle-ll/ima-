import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { settingsGroups } from '../data';
import { Toggle } from '../ui';

export default function SettingsView() {
  const [toggles, setToggles] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    settingsGroups.forEach((g) =>
      g.rows.forEach((r) => {
        if (r.type === 'toggle') init[r.label] = Boolean(r.enabled);
      }),
    );
    return init;
  });

  const [selects, setSelects] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    settingsGroups.forEach((g) =>
      g.rows.forEach((r) => {
        if (r.type === 'select') init[r.label] = r.value ?? '';
      }),
    );
    return init;
  });

  const [fontSize, setFontSize] = useState(2);

  return (
    <main className="im-main">
      <div className="im-settings">
        <div className="im-settings-inner">
          <h2 className="im-settings-title">设置</h2>

          {settingsGroups.map((group) => (
            <section className="im-set-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="im-set-card">
                {group.rows.map((row) => (
                  <div className="im-set-row" key={row.label}>
                    <span className="label">{row.label}</span>

                    {row.type === 'toggle' && (
                      <Toggle
                        on={toggles[row.label]}
                        onClick={() =>
                          setToggles((prev) => ({ ...prev, [row.label]: !prev[row.label] }))
                        }
                      />
                    )}

                    {row.type === 'select' && (
                      <select
                        value={selects[row.label]}
                        onChange={(e) =>
                          setSelects((prev) => ({ ...prev, [row.label]: e.target.value }))
                        }
                      >
                        {row.options?.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    )}

                    {row.type === 'slider' && (
                      <div className="im-slider">
                        <input
                          type="range"
                          min={1}
                          max={4}
                          value={fontSize}
                          onChange={(e) => setFontSize(Number(e.target.value))}
                        />
                        <span className="hint">{['小', '标准', '大', '特大'][fontSize - 1]}</span>
                      </div>
                    )}

                    {row.type === 'text' && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span className="im-key">{row.value}</span>
                        {row.hint && <span className="hint">{row.hint}</span>}
                      </span>
                    )}

                    {row.type === 'link' && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        {row.hint && <span className="hint">{row.hint}</span>}
                        <ChevronRight size={16} style={{ color: 'var(--text-3)' }} />
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}

          <p className="im-settings-foot">
            <span>服务协议</span>
            <span>开源版权声明</span>
            <span>隐私保护指引</span>
          </p>
        </div>
      </div>
    </main>
  );
}
