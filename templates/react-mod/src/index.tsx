import { useEffect, useState } from 'react';
import type { YanscePluginContext } from '../yansce-plugin';

export function activate(ctx: YanscePluginContext) {
  const { Button } = ctx.components;

  function ModDashboard() {
    const [, bump] = useState(0);
    const [accent, setAccent] = useState(() => ctx.storage.get('accent') || '');

    useEffect(() => ctx.workspace.subscribe(() => bump((n) => n + 1)), []);

    useEffect(() => {
      if (!accent) return;
      return ctx.ui.addStyle(`:root { --primary: ${accent}; }`);
    }, [accent]);

    const snap = ctx.workspace.getSnapshot();
    return (
      <div style={{ display: 'grid', gap: 16, maxWidth: 720 }}>
        <h2>自由魔改工作台</h2>
        <p className="muted">
          当前工作区共有 {snap.works.length} 部作品、{snap.episodes.length} 集、{snap.shots.length} 个镜头。
        </p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Button
            variant="primary"
            onClick={async () => {
              const next = accent ? '' : '#0f766e';
              setAccent(next);
              if (next) await ctx.storage.set('accent', next);
              else await ctx.storage.delete('accent');
            }}
          >
            {accent ? '恢复默认主题色' : '切换青绿主题色'}
          </Button>
          <Button onClick={() => ctx.ui.togglePanel('quick-drawer')}>切换右侧抽屉</Button>
        </div>
      </div>
    );
  }

  ctx.ui.registerPage({
    id: 'dashboard',
    title: '魔改台',
    showInTitlebar: true,
    render: () => <ModDashboard />,
  });

  ctx.ui.registerPanel({
    id: 'quick-drawer',
    title: '快捷抽屉',
    defaultWidth: 360,
    render: () => (
      <div style={{ display: 'grid', gap: 10 }}>
        <strong>不锁屏侧栏</strong>
        <p className="muted">可以在右侧开着这个面板的同时，在左侧正常编辑分镜表。</p>
      </div>
    ),
  });

  ctx.ui.registerContextMenu('shot', ({ shot }) =>
    shot
      ? [
          {
            label: `提示镜头 #${shot.order}`,
            onClick: () => ctx.toast.info(`已选中镜头 #${shot.order}`),
          },
        ]
      : [],
  );
}
