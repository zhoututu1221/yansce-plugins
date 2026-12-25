/** @param {import('../yansce-plugin').YanscePluginContext} ctx */
export function activate(ctx) {
  const { React } = ctx;
  const h = React.createElement;
  const { Button } = ctx.components;

  function Banner({ shots }) {
    const [pinnedNote, setPinnedNote] = React.useState(() => ctx.storage.get('bannerNote') || '拍摄检查已就绪');
    return h(
      'div',
      { className: 'inline-widget-banner' },
      h('span', null, `${pinnedNote} · 当前共 ${shots.length} 个镜头`),
      h(
        Button,
        {
          size: 'small',
          variant: 'ghost',
          onClick: async () => {
            const next = pinnedNote === '拍摄检查已就绪' ? '已标记重点复核' : '拍摄检查已就绪';
            setPinnedNote(next);
            await ctx.storage.set('bannerNote', next);
          },
        },
        '切换状态',
      ),
    );
  }

  ctx.ui.registerSlot('storyboard.top', (slotCtx) =>
    h(Banner, { shots: slotCtx.shots ?? [] }),
  );
}
