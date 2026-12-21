function run({ shots }) {
  const seconds = shots.reduce((sum, shot) => sum + shot.durationMs, 0) / 1000;
  return {
    title: '本集分镜统计',
    rows: [
      { label: '分镜数量', value: shots.length + ' 镜' },
      { label: '预计总时长', value: Number(seconds.toFixed(3)) + ' 秒' },
      { label: '已采用图片', value: shots.filter(shot => shot.hasImage).length + ' 镜' },
      { label: '已采用视频', value: shots.filter(shot => shot.hasVideo).length + ' 镜' },
    ],
  };
}
