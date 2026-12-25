/** 言戏自由扩展插件 SDK 类型定义（Cordis 风格：一切可挂载、可魔改、卸载自动撤回） */
export type Dispose = () => void | Promise<void>;

export type PluginSlotName =
  | 'titlebar.actions'
  | 'home.header.actions'
  | 'home.top'
  | 'home.bottom'
  | 'work.header.actions'
  | 'work.top'
  | 'work.bottom'
  | 'episode.header.actions'
  | 'episode.top'
  | 'script.toolbar'
  | 'script.side'
  | 'storyboard.toolbar'
  | 'storyboard.top'
  | 'storyboard.bottom'
  | 'storyboard.row.actions'
  | 'storyboard.row.footer'
  | 'statusbar'
  | 'app.overlay';

export interface SlotRegistration {
  id?: string;
  mode?: 'append' | 'prepend' | 'replace';
  order?: number;
  render: (context: Record<string, any>) => any;
}

export interface PluginStorage {
  get(key: string): string | undefined;
  getAll(): Record<string, string>;
  set(key: string, value: string): Promise<void>;
  delete(key: string): Promise<void>;
  getJSON<T = unknown>(key: string, fallback: T): T;
  setJSON(key: string, value: unknown): Promise<void>;
}

export interface YanscePluginContext {
  readonly pluginId: string;
  readonly version: string;
  readonly React: typeof import('react');
  readonly ReactDOM: typeof import('react-dom');
  readonly components: Record<string, any>;
  readonly toast: {
    success(msg: string): void;
    error(msg: string): void;
    info(msg: string): void;
  };
  onDispose(dispose: Dispose): Dispose;
  assets: {
    get(path: string): string | undefined;
    list(): string[];
  };
  storage: PluginStorage;
  ui: {
    registerSlot(slot: PluginSlotName, reg: SlotRegistration | SlotRegistration['render']): Dispose;
    registerPage(page: {
      id: string;
      title: string;
      showInTitlebar?: boolean;
      order?: number;
      render: () => any;
    }): Dispose;
    registerPanel(panel: {
      id: string;
      title: string;
      defaultWidth?: number;
      render: () => any;
    }): Dispose;
    openPanel(panelId: string): void;
    closePanel(panelId?: string): void;
    togglePanel(panelId: string): void;
    isPanelOpen(panelId: string): boolean;
    openModal(options: {
      id?: string;
      title: string;
      description?: string;
      width?: number | string;
      dismissOnBackdrop?: boolean;
      render: (close: () => void) => any;
    }): () => void;
    registerContextMenu(
      target: 'shot' | 'work' | 'episode',
      provider: (ctx: Record<string, any>) => {
        label: string;
        danger?: boolean;
        disabled?: boolean;
        separatorBefore?: boolean;
        onClick: () => void;
      }[],
    ): Dispose;
    addStyle(css: string): Dispose;
  };
  commands: {
    register(command: {
      id: string;
      title: string;
      shortcut?: string;
      run: () => void | Promise<void>;
    }): Dispose;
    execute(id: string): Promise<void>;
    list(): { id: string; pluginId: string; title: string; shortcut?: string }[];
  };
  router: {
    navigate(to: string): void;
    getPath(): string;
    openPluginPage(pageId: string, pluginId?: string): void;
  };
  workspace: {
    getSnapshot(): any;
    getSettings(): any;
    getSkills(): any;
    getSelection(): { workId?: string; episodeId?: string; selectedShotIds: string[] };
    subscribe(listener: () => void): Dispose;
    on(event: string, handler: (detail: any) => void): Dispose;
    save(kind: string, entity: any): Promise<any>;
    saveBatch(items: { kind: string; entity: any }[]): Promise<boolean>;
    remove(kind: string, id: string): Promise<boolean>;
    refresh(): Promise<void>;
  };
  studio: {
    get(key: string): any;
    call(key: string, ...args: any[]): any;
  };
  services: {
    provide<T>(name: string, service: T): Dispose;
    get<T = unknown>(name: string): T | undefined;
    override<T>(name: string, wrap: (previous: T | undefined) => T): Dispose;
  };
  workflow: {
    readCheckpoint(id: string, workId: string, episodeId: string): Promise<Record<string, string> | null>;
    launch(options: {
      id: string;
      title: string;
      workId: string;
      episodeId: string;
      budget?: number;
      values?: Record<string, string>;
      resume?: boolean;
      restart?: boolean;
      usesVideoCompose?: boolean;
      run: (flow: any) => Promise<string | void>;
    }): string;
  };
}
