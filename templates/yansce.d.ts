/** 言戏分镜命令 SDK v1. 仅供编辑器类型提示，不会在运行时导入。 */
export interface ShotInfo {
  id: string;
  order: number;
  selected: boolean;
  locked: boolean;
  description: string;
  durationMs: number;
  imagePrompt: string;
  videoPrompt: string;
  hasImage: boolean;
  hasVideo: boolean;
}

export interface CommandInput {
  /** 仅 shots:read。按当前剧集的分镜顺序排列，包含筛选外的镜头。 */
  shots?: readonly ShotInfo[];
  /** 仅 skills:read。用户在本次运行中勾选的技能，可能为空数组。 */
  skills?: readonly { id: string; name: string; instructions: string }[];
}

export interface CommandResult {
  title?: string;
  text?: string;
  rows?: { label: string; value: string | number }[];
  /** 仅 shots:edit 和 shots:read。由宿主复核并请求用户确认。 */
  changes?: { shotId: string; field: 'imagePrompt' | 'videoPrompt'; value: string }[];
}

export type Run = (input: CommandInput) => CommandResult;
