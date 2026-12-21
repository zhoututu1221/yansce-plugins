// @ts-check
/** @param {import('../yansce').CommandInput} context
 *  @returns {import('../yansce').CommandResult} */
function run({ shots = [], skills = [] }) {
  const selected = shots.filter((shot) => shot.selected);
  const duration = selected.reduce((total, shot) => total + shot.durationMs, 0);
  return {
    title: '所选镜头',
    text: skills.map((skill) => skill.name).join('、') || '本次没有选用技能',
    rows: [
      { label: '选中数量', value: selected.length },
      { label: '合计时长', value: duration / 1000 + ' 秒' },
    ],
  };
}
