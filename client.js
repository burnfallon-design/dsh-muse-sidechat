window.__ModuleLoader__.load({
  id: 'dsh-muse-sidechat',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { Fragment, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } = React

    const NS = 'museSidechat'
    const PIN_STORAGE_KEY = 'dsh.muse-sidechat.pinned.v1'
    const HOME_KIND = 'muse-sidechat-home'
    const HOME_ID = 'dsh-muse-sidechat/home'
    const SIDE_KIND = 'muse-sidechat'
    const SIDE_ID = 'dsh-muse-sidechat/chat'
    const CONVERSATION_SLOT = 'muse-sidechat.conversation'
    const RESOURCE_PROTOCOL = 'muse-sidechat'
    const ADDRESS_PREFIX = 'dsh-resource://muse-sidechat/chat/'

    const ZH = {
      'composer.label': '旁聊',
      'composer.hint': '打开旁聊列表：像 Muse 一样管理独立旁聊',
      'guide.title': 'Muse 旁聊',
      'guide.description': '在右侧栏查看和打开旁聊',
      'home.title': 'Muse 旁聊',
      'home.subtitle': '右侧栏里的旁聊列表。点任意旁聊会在右侧栏打开；新旁聊从空白开始，带主对话历史可用左侧栏「旁聊」里的「从当前对话分叉」。',
      'home.new': '新旁聊',
      'home.creating': '正在开启…',
      'home.listTitle': '全部旁聊',
      'home.count': '{count} 条',
      'home.emptyTitle': '还没有旁聊',
      'home.emptyBody': '点「新旁聊」开一条；它会从空白开始，不占用主对话的上下文。',
      'home.hint': '旁聊与主对话共享工作区、模型和权限；旁聊内容不会写回主对话。',
      'home.error.noTurn': '没能在这里创建旁聊：先回到主对话聊一轮，再试。',
      'home.error.notAllowed': '这个对话不能作为旁聊的来源；请回到主对话再试。',
      'home.error.create': '没能开启旁聊，请稍后再试。',
      'home.error.open': '旁聊已经创建，但没能打开。',
      'home.error.archive': '没能归档这条旁聊；如果它还在运行，请先停止它再试。',
      'home.error.rename': '没能重命名这条旁聊，请稍后再试。',
      'home.error.renameEmpty': '名称不能为空。',
      'header.back': '返回主对话',
      'header.backTitle': '回到 {title}',
      'footer.label': '旁聊',
      'drawer.title': 'Muse 旁聊',
      'drawer.subtitle': '在主线旁开小灶。新旁聊从空白开始，也可以从当前主对话分叉。',
      'drawer.new': '新旁聊',
      'drawer.creating': '正在开启…',
      'drawer.fork': '从当前对话分叉',
      'drawer.forking': '正在分叉…',
      'drawer.forkHint': '新旁聊从空白开始；需要延续主对话上下文时，用「从当前对话分叉」。',
      'drawer.search': '搜索旁聊',
      'drawer.emptyTitle': '还没有旁聊',
      'drawer.emptyBody': '点「新旁聊」开一条。每条旁聊都有自己的上下文，可以同时开很多条。',
      'drawer.hint': '旁聊与主对话共享工作区、模型和权限；旁聊内容不会写回主对话。',
      'drawer.close': '关闭旁聊列表',
      'drawer.pin': '置顶旁聊',
      'drawer.unpin': '取消置顶',
      'drawer.rename': '重命名旁聊',
      'drawer.renameHint': 'Enter 保存，Esc 取消',
      'drawer.noMatches': '没有匹配的旁聊',
      'drawer.error.noMain': '没有可用的主对话：先打开任意主对话，再新建旁聊。',
      'side.archive': '归档旁聊',
      'side.label': '旁聊',
      'side.tabTitle': '旁聊',
      'side.all': '全部旁聊',
      'side.running': '运行中',
      'side.idle': '空闲',
      'side.updatedAt': '更新于 {time}',
      'side.untitled': '新旁聊',
      'side.loading': '正在打开旁聊…',
      'side.missing': '这条旁聊暂时打不开。',
      'common.untitled': '未命名对话',
    }

    const EN = {
      'composer.label': 'Side chat',
      'composer.hint': 'Open side chats: manage independent Muse-style side chats',
      'guide.title': 'Muse side chat',
      'guide.description': 'View and open side chats in the right sidebar',
      'home.title': 'Muse side chat',
      'home.subtitle': 'The side-chat list in the right sidebar. Click any side chat to open it in the right sidebar; new side chats start blank, or use Fork current conversation in the left-sidebar Side chats panel to carry the main history.',
      'home.new': 'New side chat',
      'home.creating': 'Starting…',
      'home.listTitle': 'All side chats',
      'home.count': '{count}',
      'home.emptyTitle': 'No side chats yet',
      'home.emptyBody': 'Choose New side chat to start one; it starts blank and does not consume the main conversation context.',
      'home.hint': 'Side chats share the workspace, model and permissions. Their turns never write back into the main conversation.',
      'home.error.noTurn': 'Could not create a side chat here. Return to the main conversation for a turn and try again.',
      'home.error.notAllowed': 'This conversation cannot be the source of a side chat. Return to the main conversation and try again.',
      'home.error.create': 'Could not start a side chat. Please try again.',
      'home.error.open': 'The side chat was created but could not be opened.',
      'home.error.archive': 'Could not archive this side chat. If it is still running, stop it and try again.',
      'home.error.rename': 'Could not rename this side chat. Please try again.',
      'home.error.renameEmpty': 'A title is required.',
      'header.back': 'Back to main',
      'header.backTitle': 'Back to {title}',
      'footer.label': 'Side chats',
      'drawer.title': 'Muse side chat',
      'drawer.subtitle': 'A focused chat beside the main line. Start blank, or fork the current main conversation.',
      'drawer.new': 'New side chat',
      'drawer.creating': 'Starting…',
      'drawer.fork': 'Fork current conversation',
      'drawer.forking': 'Forking…',
      'drawer.forkHint': 'New side chats start blank; fork the current conversation when you want to carry its context.',
      'drawer.search': 'Search side chats',
      'drawer.emptyTitle': 'No side chats yet',
      'drawer.emptyBody': 'Choose New side chat to start one. Each side chat keeps its own context, and you can open as many as you like.',
      'drawer.hint': 'Side chats share the workspace, model and permissions. Their turns never write back into the main conversation.',
      'drawer.close': 'Close side-chat list',
      'drawer.pin': 'Pin side chat',
      'drawer.unpin': 'Unpin side chat',
      'drawer.rename': 'Rename side chat',
      'drawer.renameHint': 'Press Enter to save, Esc to cancel',
      'drawer.noMatches': 'No matching side chats',
      'drawer.error.noMain': 'No main conversation is available. Open a main conversation, then start a side chat.',
      'side.archive': 'Archive side chat',
      'side.label': 'Side chat',
      'side.tabTitle': 'Side chat',
      'side.all': 'All side chats',
      'side.running': 'Running',
      'side.idle': 'Idle',
      'side.updatedAt': 'Updated {time}',
      'side.untitled': 'New side chat',
      'side.loading': 'Opening side chat…',
      'side.missing': 'This side chat cannot be opened right now.',
      'common.untitled': 'Untitled conversation',
    }

    const CSS = `
.muse-sc-root { color: var(--dsw-alias-label-primary); font: 13px/1.5 inherit; -webkit-font-smoothing: antialiased; }
.muse-sc-root *, .muse-sc-root *::before, .muse-sc-root *::after { box-sizing: border-box; }
.muse-sc-root button { font-family: inherit; }
.muse-sc-home { display: flex; flex-direction: column; gap: 16px; height: 100%; min-width: 0; overflow: auto; padding: 18px 16px 20px; background: var(--dsw-alias-bg-base); }
.muse-sc-home-hero { display: flex; align-items: flex-start; gap: 12px; }
.muse-sc-home-mark { display: flex; flex: none; align-items: center; justify-content: center; width: 38px; height: 38px; border-radius: 12px; color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-bg-layer-2); }
.muse-sc-home-copy { min-width: 0; }
.muse-sc-home-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: 16px; font-weight: 600; line-height: 24px; letter-spacing: -0.01em; }
.muse-sc-home-subtitle { margin: 3px 0 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.55; }
.muse-sc-primary { display: inline-flex; align-items: center; justify-content: center; gap: 7px; width: 100%; height: 36px; padding: 0 14px; border: 0; border-radius: 10px; color: var(--dsw-alias-bg-base); background: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 500; cursor: pointer; transition: opacity 120ms ease, filter 120ms ease; }
.muse-sc-primary:hover:not(:disabled) { filter: brightness(0.94); }
.muse-sc-primary:active:not(:disabled) { filter: brightness(0.88); }
.muse-sc-primary:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.muse-sc-primary:disabled { opacity: 0.65; cursor: default; }
.muse-sc-primary-icon { display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 14px; }
.muse-sc-plus { display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 14px; font-size: 18px; font-weight: 400; line-height: 1; }
.muse-sc-spinner { display: inline-block; width: 13px; height: 13px; border: 2px solid currentColor; border-top-color: transparent; border-radius: 50%; animation: muse-sc-spin 750ms linear infinite; }
@keyframes muse-sc-spin { to { transform: rotate(360deg); } }
.muse-sc-alert { padding: 9px 11px; border: 1px solid var(--dsw-alias-state-warn-primary); border-radius: 9px; color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); font-size: 12.5px; line-height: 1.55; }
.muse-sc-section { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.muse-sc-section-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.muse-sc-section-title { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 11.5px; font-weight: 500; letter-spacing: 0.02em; }
.muse-sc-count { flex: none; padding: 0 6px; border-radius: 999px; color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-layer-2); font-size: 11px; line-height: 18px; font-variant-numeric: tabular-nums; }
.muse-sc-list { display: flex; flex-direction: column; gap: 6px; }
.muse-sc-row { display: flex; align-items: center; width: 100%; min-width: 0; padding: 0; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; color: inherit; background: var(--dsw-alias-bg-layer-1); transition: background 120ms ease, border-color 120ms ease; }
.muse-sc-row:hover { border-color: var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-2); }
.muse-sc-row-main { display: flex; flex: 1; align-items: center; gap: 9px; min-width: 0; padding: 9px 4px 9px 10px; border: 0; border-radius: 10px; color: inherit; text-align: left; background: transparent; cursor: pointer; font: inherit; }
.muse-sc-row-main:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
.muse-sc-archive { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 26px; height: 26px; margin-right: 4px; border: 0; border-radius: 7px; color: var(--dsw-alias-label-secondary); background: transparent; cursor: pointer; opacity: 0.55; transition: background 120ms ease, color 120ms ease, opacity 120ms ease; }
.muse-sc-row:hover .muse-sc-archive { opacity: 0.85; }
.muse-sc-archive:hover:not(:disabled) { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); opacity: 1; }
.muse-sc-archive:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; opacity: 1; }
.muse-sc-archive:disabled { cursor: default; opacity: 0.3; }
.muse-sc-row-dot { width: 7px; height: 7px; flex: none; border-radius: 50%; background: var(--dsw-alias-state-idle-primary); opacity: 0.55; }
.muse-sc-row-dot.is-running { background: var(--dsw-alias-state-success-primary); opacity: 1; box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-success-primary) 18%, transparent); }
.muse-sc-row-copy { display: flex; flex-direction: column; gap: 1px; min-width: 0; flex: 1; }
.muse-sc-row-title { overflow: hidden; color: var(--dsw-alias-label-primary); font-size: 12.5px; font-weight: 500; line-height: 18px; text-overflow: ellipsis; white-space: nowrap; }
.muse-sc-row-meta { overflow: hidden; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; text-overflow: ellipsis; white-space: nowrap; }
.muse-sc-row-chevron { flex: none; color: var(--dsw-alias-label-secondary); opacity: 0.65; }
.muse-sc-empty { padding: 14px 12px; border: 1px dashed var(--dsw-alias-border-l1); border-radius: 10px; color: var(--dsw-alias-label-secondary); }
.muse-sc-empty-title { margin: 0 0 3px; color: var(--dsw-alias-label-primary); font-size: 12.5px; font-weight: 500; }
.muse-sc-empty-body { margin: 0; font-size: 12px; line-height: 1.55; }
.muse-sc-hint { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.55; }
.muse-sc-trigger { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 7px; border: 0; border-radius: 8px; color: var(--dsw-alias-label-secondary); background: transparent; font-size: 12px; line-height: 1; white-space: nowrap; cursor: pointer; transition: background 120ms ease, color 120ms ease; }
.muse-sc-trigger:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.muse-sc-trigger:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.muse-sc-trigger-count { margin-left: 1px; padding: 0 4px; border-radius: 999px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); font-size: 10px; line-height: 16px; font-variant-numeric: tabular-nums; }
.muse-sc-tab { display: flex; flex-direction: column; width: 100%; height: 100%; min-width: 0; min-height: 0; background: var(--dsw-alias-bg-base); }
.muse-sc-tabbar { display: flex; flex: none; align-items: center; gap: 8px; height: 38px; padding: 0 8px 0 12px; border-bottom: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base); }
.muse-sc-tabbar-label { display: inline-flex; flex: none; align-items: center; gap: 5px; color: var(--dsw-alias-label-primary); font-size: 12.5px; font-weight: 600; white-space: nowrap; }
.muse-sc-tabbar-title { flex: 1; min-width: 0; overflow: hidden; color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 18px; text-overflow: ellipsis; white-space: nowrap; }
.muse-sc-ghost { display: inline-flex; flex: none; align-items: center; gap: 4px; height: 26px; padding: 0 7px; border: 0; border-radius: 7px; color: var(--dsw-alias-label-secondary); background: transparent; font-size: 11.5px; white-space: nowrap; cursor: pointer; transition: background 120ms ease, color 120ms ease; }
.muse-sc-ghost:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.muse-sc-ghost:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.muse-sc-conv { display: flex; flex: 1; width: 100%; min-width: 0; min-height: 0; }
.muse-sc-conv > * { flex: 1 1 0; min-width: 0; min-height: 0; }
.muse-sc-loading { display: flex; flex: 1; align-items: center; justify-content: center; gap: 8px; padding: 24px; color: var(--dsw-alias-label-secondary); font-size: 12.5px; }
.muse-sc-title-chip { display: inline-flex; align-items: center; gap: 5px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.muse-sc-footer { display: flex; align-items: center; gap: 10px; width: 100%; height: 36px; padding: 0 10px; border: 0; border-radius: 9px; color: var(--dsw-alias-label-primary); background: transparent; font: inherit; font-size: 13px; text-align: left; cursor: pointer; transition: background 120ms ease; }
.muse-sc-footer:hover { background: var(--dsw-alias-bg-layer-2); }
.muse-sc-footer:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.muse-sc-footer.is-narrow { justify-content: center; padding: 0; }
.muse-sc-footer-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.muse-sc-footer-count { margin-left: auto; padding: 0 5px; border-radius: 999px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); font-size: 10px; line-height: 16px; font-variant-numeric: tabular-nums; }
.muse-sc-footer-dot { position: absolute; margin: -16px 0 0 15px; width: 6px; height: 6px; border-radius: 50%; background: var(--dsw-alias-brand-primary); }
.muse-sc-back { display: inline-flex; align-items: center; gap: 4px; height: 25px; padding: 0 7px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 7px; color: var(--dsw-alias-label-secondary); background: transparent; font: inherit; font-size: 11.5px; white-space: nowrap; cursor: pointer; transition: background 120ms ease, color 120ms ease; }
.muse-sc-back:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.muse-sc-back:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.muse-sc-drawer-layer { position: fixed; top: var(--dsh-windows-titlebar-height, 0px); right: 0; bottom: 0; left: 0; z-index: 1200; display: flex; background: rgba(0, 0, 0, 0.34); }
.muse-sc-drawer { display: flex; flex-direction: column; width: min(360px, 92vw); height: 100%; min-height: 0; color: var(--dsw-alias-label-primary); background: var(--dsw-specific-sidebar-fill); border-right: 1px solid var(--dsw-alias-border-l1); box-shadow: 16px 0 48px rgba(0, 0, 0, 0.18); outline: none; animation: muse-sc-drawer-in 170ms ease-out; }
@keyframes muse-sc-drawer-in { from { transform: translateX(-14px); opacity: 0.4; } to { transform: none; opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .muse-sc-drawer { animation: none; } .muse-sc-spinner { animation-duration: 1.4s; } }
.muse-sc-drawer-inner { display: flex; flex-direction: column; gap: 12px; height: 100%; min-height: 0; padding: 14px 14px 12px; }
.muse-sc-drawer-head { display: flex; flex: none; align-items: center; gap: 8px; }
.muse-sc-drawer-brand { display: flex; flex: 1; align-items: center; gap: 8px; min-width: 0; font-size: 14px; font-weight: 600; letter-spacing: -0.01em; }
.muse-sc-drawer-mark { display: flex; flex: none; align-items: center; justify-content: center; width: 30px; height: 30px; border-radius: 9px; color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-bg-layer-2); }
.muse-sc-drawer-subtitle { margin: -4px 0 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.55; }
.muse-sc-iconbtn { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 8px; color: var(--dsw-alias-label-secondary); background: transparent; cursor: pointer; transition: background 120ms ease, color 120ms ease; }
.muse-sc-iconbtn:hover:not(:disabled) { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.muse-sc-iconbtn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.muse-sc-iconbtn:disabled { opacity: 0.3; cursor: default; }
.muse-sc-drawer-actions { display: flex; flex: none; flex-direction: column; gap: 7px; }
.muse-sc-fork { display: inline-flex; align-self: flex-start; align-items: center; gap: 5px; margin: -1px 2px 0; padding: 2px 0; border: 0; border-radius: 6px; color: var(--dsw-alias-label-secondary); background: transparent; font: inherit; font-size: 12px; text-align: left; cursor: pointer; }
.muse-sc-fork:hover:not(:disabled) { color: var(--dsw-alias-label-primary); text-decoration: underline; text-underline-offset: 2px; }
.muse-sc-fork:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.muse-sc-fork:disabled { opacity: 0.55; cursor: default; }
.muse-sc-drawer-note { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.5; }
.muse-sc-search-wrap { position: relative; display: flex; flex: none; align-items: center; }
.muse-sc-search-icon { position: absolute; left: 10px; display: inline-flex; color: var(--dsw-alias-label-secondary); pointer-events: none; }
.muse-sc-search { width: 100%; height: 32px; padding: 0 10px 0 31px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px; color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); font: inherit; font-size: 12.5px; outline: none; transition: border-color 120ms ease; }
.muse-sc-search::placeholder { color: var(--dsw-alias-label-secondary); }
.muse-sc-search:focus { border-color: var(--dsw-alias-brand-primary); }
.muse-sc-drawer-section { display: flex; flex: 1; flex-direction: column; gap: 5px; min-height: 0; }
.muse-sc-drawer-list { display: flex; flex: 1; flex-direction: column; gap: 1px; min-height: 0; margin: 0 -4px; padding: 0 4px 4px; overflow: auto; }
.muse-sc-drow { display: flex; align-items: center; min-width: 0; border-radius: 9px; transition: background 120ms ease; }
.muse-sc-drow:hover { background: var(--dsw-alias-bg-layer-2); }
.muse-sc-drow.is-current { background: var(--dsw-alias-bg-layer-2); }
.muse-sc-drow-main { display: flex; flex: 1; align-items: center; gap: 7px; min-width: 0; padding: 8px 4px 8px 10px; border: 0; border-radius: 9px; color: inherit; background: transparent; font: inherit; text-align: left; cursor: pointer; }
.muse-sc-drow-main:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
.muse-sc-drow-title { flex: 1; min-width: 0; overflow: hidden; color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 19px; text-overflow: ellipsis; white-space: nowrap; }
.muse-sc-run-dot { flex: none; width: 6px; height: 6px; border-radius: 50%; background: var(--dsw-alias-brand-primary); }
.muse-sc-row-action { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 26px; height: 26px; padding: 0; border: 0; border-radius: 7px; color: var(--dsw-alias-label-secondary); background: transparent; cursor: pointer; opacity: 0.5; transition: background 120ms ease, color 120ms ease, opacity 120ms ease; }
.muse-sc-drow:hover .muse-sc-row-action, .muse-sc-row-action:focus-visible { opacity: 0.9; }
.muse-sc-row-action:hover:not(:disabled) { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); opacity: 1; }
.muse-sc-row-action:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; opacity: 1; }
.muse-sc-row-action:disabled { opacity: 0.22; cursor: default; }
.muse-sc-row-action.is-pinned { opacity: 1; color: var(--dsw-alias-label-primary); }
.muse-sc-drow-actions { display: flex; flex: none; align-items: center; gap: 0; padding-right: 2px; }
.muse-sc-rename-input { flex: 1; min-width: 0; height: 28px; margin: 5px 4px 5px 6px; padding: 0 8px; border: 1px solid var(--dsw-alias-brand-primary); border-radius: 7px; color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-base); font: inherit; font-size: 13px; outline: none; }
.muse-sc-drawer-empty { padding: 14px 8px; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.55; }
.muse-sc-drawer-empty-title { margin: 0 0 3px; color: var(--dsw-alias-label-primary); font-size: 12.5px; font-weight: 500; }
.muse-sc-drawer-foot { flex: none; margin: 0; padding-top: 9px; border-top: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.55; }
html[data-muse-sidechat-blank] [role="separator"][aria-label="以上为继承的历史消息"], html[data-muse-sidechat-blank] [role="separator"][aria-label="Inherited history above"] { display: none !important; }
.muse-sc-tab [role="separator"][aria-label="以上为继承的历史消息"], .muse-sc-tab [role="separator"][aria-label="Inherited history above"] { display: none !important; }
`

    function MuseGlyph({ size = 18 }) {
      return h('svg', {
        viewBox: '0 0 24 24', width: size, height: size, fill: 'none',
        'aria-hidden': true, style: { display: 'block', flex: 'none' },
      },
      h('path', {
        d: 'M13.6 9.1h2.5a3.4 3.4 0 0 1 3.4 3.4v3.1a3.4 3.4 0 0 1-3.4 3.4h-1.5V21l-3.2-2h-1.6a3.4 3.4 0 0 1-3.4-3.4v-.8',
        stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round',
      }),
      h('path', {
        d: 'M6.7 3.4h6a3.3 3.3 0 0 1 3.3 3.3v3.4a3.3 3.3 0 0 1-3.3 3.3H9.9L6.8 15.8v-2.4h-.1A3.3 3.3 0 0 1 3.4 10V6.7a3.3 3.3 0 0 1 3.3-3.3Z',
        fill: 'currentColor',
      }),
      h('path', { d: 'M6.9 7.3h5.3M6.9 9.8h3.4', stroke: 'var(--dsw-alias-bg-base)', strokeWidth: 1.35, strokeLinecap: 'round', opacity: 0.92 }))
    }

    function ListGlyph({ size = 14 }) {
      return h('svg', { viewBox: '0 0 16 16', width: size, height: size, fill: 'none', 'aria-hidden': true, style: { display: 'block', flex: 'none' } },
        h('path', { d: 'M3 4h10M3 8h10M3 12h7', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round' }))
    }

    function ChevronGlyph({ size = 13 }) {
      return h('svg', { viewBox: '0 0 16 16', width: size, height: size, fill: 'none', 'aria-hidden': true, style: { display: 'block' } },
        h('path', { d: 'm6 3.7 4.2 4.3L6 12.3', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function ArchiveGlyph({ size = 14 }) {
      return h('svg', { viewBox: '0 0 16 16', width: size, height: size, fill: 'none', 'aria-hidden': true, style: { display: 'block', flex: 'none' } },
        h('path', {
          d: 'M2.8 4.5h10.4M6.1 4.5V2.9h3.8v1.6M4.3 4.5l.6 8.1a1 1 0 0 0 1 .9h4.2a1 1 0 0 0 1-.9l.6-8.1M6.6 7v3.7M9.4 7v3.7',
          stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round',
        }))
    }

    function PinGlyph({ size = 14, filled = false }) {
      return h('svg', { viewBox: '0 0 24 24', width: size, height: size, fill: filled ? 'currentColor' : 'none', 'aria-hidden': true, style: { display: 'block', flex: 'none' } },
        h('path', { d: 'M12 17v5', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' }),
        h('path', {
          d: 'M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.8l-1.8-.9A2 2 0 0 1 15 10.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z',
          stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round',
        }))
    }

    function PanelRightGlyph({ size = 14 }) {
      return h('svg', { viewBox: '0 0 16 16', width: size, height: size, fill: 'none', 'aria-hidden': true, style: { display: 'block', flex: 'none' } },
        h('rect', { x: 1.8, y: 2.3, width: 12.4, height: 11.4, rx: 2.2, stroke: 'currentColor', strokeWidth: 1.3 }),
        h('path', { d: 'M9.5 2.5v11', stroke: 'currentColor', strokeWidth: 1.3 }),
        h('path', { d: 'm11.2 6.2 1.8 1.8-1.8 1.8', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function PencilGlyph({ size = 13 }) {
      return h('svg', { viewBox: '0 0 16 16', width: size, height: size, fill: 'none', 'aria-hidden': true, style: { display: 'block', flex: 'none' } },
        h('path', { d: 'm10.7 2.8 2.5 2.5M3.2 9.8l7.5-7.3a1.4 1.4 0 0 1 2 0l.7.7a1.4 1.4 0 0 1 0 2l-7.5 7.3-3.3.9.1-3.6Z', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function CloseGlyph({ size = 14 }) {
      return h('svg', { viewBox: '0 0 16 16', width: size, height: size, fill: 'none', 'aria-hidden': true, style: { display: 'block', flex: 'none' } },
        h('path', { d: 'm3.7 3.7 8.6 8.6M12.3 3.7l-8.6 8.6', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }))
    }

    function SearchGlyph({ size = 14 }) {
      return h('svg', { viewBox: '0 0 16 16', width: size, height: size, fill: 'none', 'aria-hidden': true, style: { display: 'block', flex: 'none' } },
        h('circle', { cx: 7, cy: 7, r: 4.1, stroke: 'currentColor', strokeWidth: 1.35 }),
        h('path', { d: 'm10.2 10.2 2.9 2.9', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round' }))
    }

    function BackGlyph({ size = 13 }) {
      return h('svg', { viewBox: '0 0 16 16', width: size, height: size, fill: 'none', 'aria-hidden': true, style: { display: 'block', flex: 'none' } },
        h('path', { d: 'M9.5 3.2 4.7 8l4.8 4.8M5 8h7', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function MuseGuideIcon({ size = 26 }) {
      return h(MuseGlyph, { size })
    }

    function sideChatAddress(childId, parentId) {
      const base = `${ADDRESS_PREFIX}${encodeURIComponent(childId)}`
      return parentId ? `${base}?parent=${encodeURIComponent(parentId)}` : base
    }

    function parseSideChatAddress(value) {
      let url
      try { url = new URL(value) } catch (_invalid) { return undefined }
      if (url.protocol !== 'dsh-resource:' || url.hostname.toLowerCase() !== RESOURCE_PROTOCOL) return undefined
      const parts = url.pathname.split('/').filter(Boolean)
      if (parts.length !== 2 || parts[0] !== 'chat') return undefined
      let childId
      try { childId = decodeURIComponent(parts[1]) } catch (_invalid) { return undefined }
      if (!childId) return undefined
      const parentId = url.searchParams.get('parent')
      return { childId, parentId: parentId || undefined }
    }

    function sideChatsOf(state, parentId) {
      return Object.values(state.byId)
        .filter((summary) => summary && summary.origin === 'side' && (parentId === undefined || summary.parentId === parentId))
        .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
    }

    function sideChatTitle(chat, t) {
      return chat?.title || t('side.untitled')
    }

    function currentMainSummary(state) {
      return Object.values(state.byId).find((summary) => (summary?.retainedBy?.mainView ?? 0) > 0)
    }

    function mainSourceId(state, archivedIds) {
      const archived = new Set(archivedIds || [])
      const main = currentMainSummary(state)
      if (main !== undefined) {
        if (main.origin === 'side') return main.parentId
        if (main.origin === 'subagent') return main.parentId
        return main.id
      }
      return Object.values(state.byId)
        .filter((summary) => summary && summary.origin !== 'side' && summary.origin !== 'subagent' && !archived.has(summary.id))
        .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))[0]?.id
    }

    // One process-wide flag shared by the composer button, footer entry and the
    // overlay so any entry can open the same Muse-style side-chat drawer. Keep
    // it on globalThis so a client HMR reload does not split old buttons from
    // the freshly registered overlay.
    const drawerState = globalThis.__dshMuseSidechatDrawer
      || (globalThis.__dshMuseSidechatDrawer = { open: false, listeners: new Set() })
    function subscribeDrawer(listener) {
      drawerState.listeners.add(listener)
      return () => { drawerState.listeners.delete(listener) }
    }
    function setDrawerOpen(open) {
      if (drawerState.open === open) return
      drawerState.open = open
      for (const listener of drawerState.listeners) listener()
    }
    function useDrawerOpen() {
      return useSyncExternalStore(subscribeDrawer, () => drawerState.open)
    }

    function readPinned() {
      try {
        const raw = localStorage.getItem(PIN_STORAGE_KEY)
        const parsed = raw ? JSON.parse(raw) : []
        return new Set(Array.isArray(parsed) ? parsed : [])
      } catch (_unavailable) {
        return new Set()
      }
    }

    function savePinned(pinned) {
      try { localStorage.setItem(PIN_STORAGE_KEY, JSON.stringify([...pinned])) } catch (_unavailable) {}
    }

    function latestDurableSeq(ctx, sessionId) {
      const binding = ctx.sessions.binding(sessionId)
      const window = binding?.eventSource?.getSnapshot?.()
      const entries = window?.entries
      if (!Array.isArray(entries)) return undefined
      let latest
      let started = false
      for (const entry of entries) {
        if (!entry || entry.type !== 'event' || !entry.event) continue
        if (typeof entry.event.seq === 'number') latest = entry.event.seq
        if (entry.event.type === 'turn/start' || entry.event.type === 'user/message') started = true
      }
      return started ? latest : undefined
    }

    function forkFailureReason(error) {
      const code = error?.rpcError?.code ?? error?.code ?? ''
      if (code === 'session/fork-unavailable') return 'noTurn'
      if (code === 'gateway/bad-request') return 'notAllowed'
      return 'create'
    }

    function formatUpdatedAt(updatedAt) {
      if (!updatedAt) return ''
      try {
        return new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(new Date(updatedAt))
      } catch (_invalid) {
        return ''
      }
    }

    function MuseComposerButton({ t, useSideSessions, openDrawer, useWorkspaces }) {
      const state = useSideSessions((snapshot) => snapshot)
      const archivedIds = useWorkspaces((snapshot) => snapshot.archivedSessionIds)
      const count = useMemo(() => {
        const archived = new Set(archivedIds)
        return sideChatsOf(state).filter((chat) => !archived.has(chat.id)).length
      }, [state, archivedIds])
      return h('button', {
        type: 'button',
        className: 'muse-sc-trigger',
        title: t('composer.hint'),
        'aria-label': t('composer.hint'),
        onClick: () => { openDrawer() },
      },
      h(MuseGlyph, { size: 15 }),
      h('span', null, t('composer.label')),
      count > 0 ? h('span', { className: 'muse-sc-trigger-count' }, String(count)) : null)
    }

    function SideChatFooterAction({ wide, t, useSideSessions, useSideWorkspaces, openDrawer }) {
      const state = useSideSessions((snapshot) => snapshot)
      const archivedIds = useSideWorkspaces((snapshot) => snapshot.archivedSessionIds)
      const count = useMemo(() => {
        const archived = new Set(archivedIds)
        return sideChatsOf(state).filter((chat) => !archived.has(chat.id)).length
      }, [state, archivedIds])
      return h('button', {
        type: 'button',
        className: `muse-sc-footer${wide === false ? ' is-narrow' : ''}`,
        title: t('composer.hint'),
        'aria-label': t('composer.hint'),
        onClick: () => { openDrawer() },
      },
      h(MuseGlyph, { size: 18 }),
      wide === false ? null : h('span', { className: 'muse-sc-footer-label' }, t('footer.label')),
      wide === false
        ? (count > 0 ? h('span', { className: 'muse-sc-footer-dot', 'aria-hidden': true }) : null)
        : (count > 0 ? h('span', { className: 'muse-sc-footer-count' }, String(count)) : null))
    }

    function SideChatBackAction({ sessionId, t, useBackSessions, openSession }) {
      const parentId = useBackSessions((snapshot) => {
        const summary = snapshot.byId[sessionId]
        return summary?.origin === 'side' ? summary.parentId : undefined
      })
      const parentTitle = useBackSessions((snapshot) => (parentId ? snapshot.byId[parentId]?.displayTitle : undefined))
      const sideTitle = useBackSessions((snapshot) => (parentId ? snapshot.byId[sessionId]?.title : undefined))
      useEffect(() => {
        const root = document.documentElement
        const blank = Boolean(parentId) && (sideTitle === '新旁聊' || sideTitle === 'New side chat')
        if (blank) root.setAttribute('data-muse-sidechat-blank', 'true')
        else root.removeAttribute('data-muse-sidechat-blank')
        return () => { root.removeAttribute('data-muse-sidechat-blank') }
      }, [parentId, sideTitle])
      if (!parentId) return null
      return h('button', {
        type: 'button',
        className: 'muse-sc-back',
        title: parentTitle ? t('header.backTitle', { title: parentTitle }) : t('header.back'),
        onClick: () => { openSession(parentId) },
      }, h(BackGlyph, { size: 13 }), h('span', null, t('header.back')))
    }

    function MuseDrawer(props) {
      const open = useDrawerOpen()
      if (!open) return null
      return h(DrawerPanel, props)
    }

    function DrawerPanel({
      t, closeDrawer, useDrawerSessions, useDrawerWorkspaces,
      openSideInSidebar, createBlankSide, createForkSide,
      archiveSide, renameSide,
    }) {
      const sessions = useDrawerSessions((snapshot) => snapshot)
      const archivedIds = useDrawerWorkspaces((snapshot) => snapshot.archivedSessionIds)
      const archived = useMemo(() => new Set(archivedIds), [archivedIds])
      const [pinned, setPinned] = useState(readPinned)
      const [query, setQuery] = useState('')
      const [creating, setCreating] = useState('')
      const [archivingId, setArchivingId] = useState(undefined)
      const [editingId, setEditingId] = useState(undefined)
      const [editingTitle, setEditingTitle] = useState('')
      const [error, setError] = useState('')
      const searchRef = useRef(null)
      const renameRef = useRef(null)
      const skipRenameBlur = useRef(false)

      const main = currentMainSummary(sessions)
      const currentSideId = main?.origin === 'side' ? main.id : undefined
      const sourceId = mainSourceId(sessions, archivedIds)
      const allChats = useMemo(() => sideChatsOf(sessions).filter((chat) => !archived.has(chat.id)), [sessions, archived])
      const chats = useMemo(() => {
        const needle = query.trim().toLowerCase()
        const rows = needle === '' ? allChats : allChats.filter((chat) => sideChatTitle(chat, t).toLowerCase().includes(needle))
        return [...rows].sort((a, b) => {
          const pinA = pinned.has(a.id) ? 0 : 1
          const pinB = pinned.has(b.id) ? 0 : 1
          if (pinA !== pinB) return pinA - pinB
          return (b.updatedAt || 0) - (a.updatedAt || 0)
        })
      }, [allChats, query, pinned, t])

      useEffect(() => {
        const previous = document.activeElement
        searchRef.current?.focus()
        return () => {
          if (previous && typeof previous.focus === 'function' && document.contains(previous)) {
            try { previous.focus() } catch (_unexpected) {}
          }
        }
      }, [])

      useEffect(() => {
        const onKeyDown = (event) => {
          if (event.defaultPrevented) return
          if (event.key === 'Escape') {
            event.preventDefault()
            closeDrawer()
          }
        }
        document.addEventListener('keydown', onKeyDown)
        return () => { document.removeEventListener('keydown', onKeyDown) }
      }, [closeDrawer])

      useEffect(() => {
        if (editingId === undefined) return
        const input = renameRef.current
        if (input) {
          input.focus()
          input.select()
        }
      }, [editingId])

      const togglePin = useCallback((id) => {
        setPinned((previous) => {
          const next = new Set(previous)
          if (next.has(id)) next.delete(id)
          else next.add(id)
          savePinned(next)
          return next
        })
      }, [])

      const startRename = useCallback((chat) => {
        skipRenameBlur.current = false
        setEditingId(chat.id)
        setEditingTitle(chat.title || '')
        setError('')
      }, [])

      const cancelRename = useCallback(() => {
        skipRenameBlur.current = true
        setEditingId(undefined)
        setEditingTitle('')
      }, [])

      const commitRename = useCallback(async () => {
        if (editingId === undefined) return
        const value = editingTitle.trim()
        if (value === '') {
          setError(t('home.error.renameEmpty'))
          return
        }
        const result = await renameSide(editingId, value)
        if (!result || result.ok !== true) {
          setError(t('home.error.rename'))
          return
        }
        skipRenameBlur.current = true
        setEditingId(undefined)
        setEditingTitle('')
        setError('')
      }, [editingId, editingTitle, renameSide, t])

      const archive = useCallback(async (chatId) => {
        if (archivingId !== undefined) return
        setArchivingId(chatId)
        setError('')
        try {
          const result = await archiveSide(chatId)
          if (!result || result.ok !== true) setError(t('home.error.archive'))
        } catch (_unexpected) {
          setError(t('home.error.archive'))
        } finally {
          setArchivingId(undefined)
        }
      }, [archiveSide, archivingId, t])

      const runCreate = useCallback(async (mode) => {
        if (creating !== '') return
        if (!sourceId) {
          setError(t('drawer.error.noMain'))
          return
        }
        setCreating(mode)
        setError('')
        try {
          const result = mode === 'fork' ? await createForkSide(sourceId) : await createBlankSide(sourceId)
          if (!result.ok) {
            setError(t(`home.error.${result.reason}`))
            return
          }
          if (openSideInSidebar(result.childId, sourceId)) closeDrawer()
          else setError(t('home.error.open'))
        } catch (_unexpected) {
          setError(t('home.error.create'))
        } finally {
          setCreating('')
        }
      }, [closeDrawer, createBlankSide, createForkSide, creating, openSideInSidebar, sourceId, t])

      const openChat = useCallback((chat) => {
        if (openSideInSidebar(chat.id, chat.parentId)) closeDrawer()
      }, [closeDrawer, openSideInSidebar])

      const empty = allChats.length === 0
      return h('div', {
        className: 'muse-sc-root muse-sc-drawer-layer',
        onMouseDown: (event) => { if (event.target === event.currentTarget) closeDrawer() },
      },
      h('aside', {
        className: 'muse-sc-drawer', role: 'dialog', 'aria-modal': true,
        'aria-label': t('drawer.title'), tabIndex: -1,
      },
      h('div', { className: 'muse-sc-drawer-inner' },
        h('div', { className: 'muse-sc-drawer-head' },
          h('div', { className: 'muse-sc-drawer-brand' },
            h('span', { className: 'muse-sc-drawer-mark', 'aria-hidden': true }, h(MuseGlyph, { size: 18 })),
            h('span', null, t('drawer.title'))),
          h('button', {
            type: 'button', className: 'muse-sc-iconbtn', title: t('drawer.close'),
            'aria-label': t('drawer.close'), onClick: closeDrawer,
          }, h(CloseGlyph, { size: 15 }))),
        h('p', { className: 'muse-sc-drawer-subtitle' }, t('drawer.subtitle')),
        h('div', { className: 'muse-sc-drawer-actions' },
          h('button', {
            type: 'button', className: 'muse-sc-primary', disabled: creating !== '',
            'aria-busy': creating === 'blank', onClick: () => { void runCreate('blank') },
          },
          h('span', { className: 'muse-sc-primary-icon', 'aria-hidden': true },
            creating === 'blank' ? h('span', { className: 'muse-sc-spinner' }) : h('span', { className: 'muse-sc-plus' }, '+')),
          h('span', null, creating === 'blank' ? t('drawer.creating') : t('drawer.new'))),
          h('button', {
            type: 'button', className: 'muse-sc-fork', disabled: creating !== '',
            onClick: () => { void runCreate('fork') },
          },
          h('span', { 'aria-hidden': true }, '↳'),
          h('span', null, creating === 'fork' ? t('drawer.forking') : t('drawer.fork'))),
          h('p', { className: 'muse-sc-drawer-note' }, t('drawer.forkHint'))),
        error ? h('div', { className: 'muse-sc-alert', role: 'alert' }, error) : null,
        h('div', { className: 'muse-sc-search-wrap' },
          h('span', { className: 'muse-sc-search-icon', 'aria-hidden': true }, h(SearchGlyph, { size: 14 })),
          h('input', {
            ref: searchRef, type: 'search', className: 'muse-sc-search',
            value: query, placeholder: t('drawer.search'), 'aria-label': t('drawer.search'),
            onChange: (event) => { setQuery(event.target.value) },
          })),
        h('div', { className: 'muse-sc-drawer-section' },
          h('div', { className: 'muse-sc-section-head' },
            h('h3', { className: 'muse-sc-section-title' }, t('side.label')),
            h('span', { className: 'muse-sc-count' }, t('home.count', { count: chats.length }))),
          chats.length === 0
            ? h('div', { className: 'muse-sc-drawer-empty' },
              empty
                ? h(Fragment, null,
                  h('p', { className: 'muse-sc-drawer-empty-title' }, t('drawer.emptyTitle')),
                  h('p', { className: 'muse-sc-empty-body' }, t('drawer.emptyBody')))
                : h('p', { className: 'muse-sc-empty-body' }, t('drawer.noMatches')))
            : h('div', { className: 'muse-sc-drawer-list' }, chats.map((chat) => {
              if (editingId === chat.id) {
                return h('div', { key: chat.id, className: 'muse-sc-drow' },
                  h('input', {
                    ref: renameRef, className: 'muse-sc-rename-input', value: editingTitle,
                    title: t('drawer.renameHint'), 'aria-label': t('drawer.rename'),
                    onChange: (event) => { setEditingTitle(event.target.value) },
                    onKeyDown: (event) => {
                      if (event.key === 'Enter') {
                        event.preventDefault()
                        void commitRename()
                      } else if (event.key === 'Escape') {
                        event.preventDefault()
                        event.stopPropagation()
                        cancelRename()
                      }
                    },
                    onBlur: () => {
                      if (skipRenameBlur.current) {
                        skipRenameBlur.current = false
                        return
                      }
                      void commitRename()
                    },
                  }))
              }
              const title = sideChatTitle(chat, t)
              const isPinned = pinned.has(chat.id)
              return h('div', {
                key: chat.id,
                className: `muse-sc-drow${currentSideId === chat.id ? ' is-current' : ''}`,
              },
              h('button', {
                type: 'button', className: 'muse-sc-drow-main',
                title: chat.running ? `${title} · ${t('side.running')}` : title,
                onClick: () => { openChat(chat) },
              },
              h('span', { className: 'muse-sc-drow-title' }, title),
              chat.running ? h('span', { className: 'muse-sc-run-dot', title: t('side.running'), 'aria-hidden': true }) : null),
              h('div', { className: 'muse-sc-drow-actions' },
                h('button', {
                  type: 'button', className: `muse-sc-row-action${isPinned ? ' is-pinned' : ''}`,
                  title: isPinned ? t('drawer.unpin') : t('drawer.pin'),
                  'aria-label': isPinned ? t('drawer.unpin') : t('drawer.pin'),
                  'aria-pressed': isPinned,
                  onClick: () => { togglePin(chat.id) },
                }, h(PinGlyph, { size: 13, filled: isPinned })),
                h('button', {
                  type: 'button', className: 'muse-sc-row-action', title: t('drawer.rename'),
                  'aria-label': `${t('drawer.rename')}: ${title}`,
                  onClick: () => { startRename(chat) },
                }, h(PencilGlyph, { size: 13 })),
                h('button', {
                  type: 'button', className: 'muse-sc-row-action', title: t('side.archive'),
                  'aria-label': `${t('side.archive')}: ${title}`,
                  disabled: archivingId !== undefined,
                  onClick: () => { void archive(chat.id) },
                }, h(ArchiveGlyph, { size: 13 }))),
              )
            })),
        ),
        h('p', { className: 'muse-sc-drawer-foot' }, t('drawer.hint')),
      )))
    }

    function SideChatHome({ sessionId, t, useSideSessions, useWorkspaces, createSide, openSide, archiveSide }) {
      const state = useSideSessions((snapshot) => snapshot)
      const archivedIds = useWorkspaces((snapshot) => snapshot.archivedSessionIds)
      const ownSummary = state.byId[sessionId]
      const parentId = ownSummary?.origin === 'side' ? ownSummary.parentId : sessionId
      const chats = useMemo(() => {
        const archived = new Set(archivedIds)
        return sideChatsOf(state).filter((chat) => !archived.has(chat.id))
      }, [state, archivedIds])
      const [busy, setBusy] = useState(false)
      const [archivingId, setArchivingId] = useState(undefined)
      const [error, setError] = useState('')
      const mounted = useRef(true)
      useEffect(() => {
        mounted.current = true
        return () => { mounted.current = false }
      }, [])

      const create = useCallback(async () => {
        if (busy || !parentId) return
        setBusy(true)
        setError('')
        try {
          const result = await createSide(parentId)
          if (!mounted.current) return
          if (!result.ok) {
            setError(t(`home.error.${result.reason}`))
            return
          }
        } catch (_unexpected) {
          if (mounted.current) setError(t('home.error.create'))
        } finally {
          if (mounted.current) setBusy(false)
        }
      }, [busy, createSide, parentId, t])

      const archive = useCallback(async (chatId) => {
        if (archivingId !== undefined) return
        setArchivingId(chatId)
        setError('')
        try {
          const result = await archiveSide(chatId)
          if (!mounted.current) return
          if (!result.ok) setError(t('home.error.archive'))
        } catch (_unexpected) {
          if (mounted.current) setError(t('home.error.archive'))
        } finally {
          if (mounted.current) setArchivingId(undefined)
        }
      }, [archiveSide, archivingId, t])

      return h('div', { className: 'muse-sc-root muse-sc-home', 'data-muse-sidechat': 'home' },
        h('div', { className: 'muse-sc-home-hero' },
          h('div', { className: 'muse-sc-home-mark' }, h(MuseGlyph, { size: 22 })),
          h('div', { className: 'muse-sc-home-copy' },
            h('h2', { className: 'muse-sc-home-title' }, t('home.title')),
            h('p', { className: 'muse-sc-home-subtitle' }, t('home.subtitle')),
          ),
        ),
        h('button', {
          type: 'button', className: 'muse-sc-primary', disabled: busy,
          'aria-busy': busy, onClick: create,
        },
        h('span', { className: 'muse-sc-primary-icon', 'aria-hidden': true },
          busy ? h('span', { className: 'muse-sc-spinner' }) : h('span', { className: 'muse-sc-plus' }, '+')),
        h('span', null, busy ? t('home.creating') : t('home.new'))),
        error ? h('div', { className: 'muse-sc-alert', role: 'alert' }, error) : null,
        h('section', { className: 'muse-sc-section' },
          h('div', { className: 'muse-sc-section-head' },
            h('h3', { className: 'muse-sc-section-title' }, t('home.listTitle')),
            chats.length > 0 ? h('span', { className: 'muse-sc-count' }, t('home.count', { count: chats.length })) : null,
          ),
          chats.length > 0
            ? h('div', { className: 'muse-sc-list' }, chats.map((chat) => {
              const title = sideChatTitle(chat, t)
              const time = formatUpdatedAt(chat.updatedAt)
              const meta = chat.running
                ? t('side.running')
                : (time ? t('side.updatedAt', { time }) : t('side.idle'))
              return h('div', { key: chat.id, className: 'muse-sc-row' },
                h('button', {
                  type: 'button', className: 'muse-sc-row-main',
                  title, onClick: () => { openSide(chat.id, chat.parentId ?? parentId) },
                },
                h('span', { className: `muse-sc-row-dot${chat.running ? ' is-running' : ''}`, 'aria-hidden': true }),
                h('span', { className: 'muse-sc-row-copy' },
                  h('span', { className: 'muse-sc-row-title' }, title),
                  h('span', { className: 'muse-sc-row-meta' }, meta),
                ),
                h('span', { className: 'muse-sc-row-chevron' }, h(ChevronGlyph, { size: 13 }))),
                h('button', {
                  type: 'button', className: 'muse-sc-archive',
                  title: t('side.archive'), 'aria-label': `${t('side.archive')}: ${title}`,
                  disabled: archivingId !== undefined,
                  onClick: () => { void archive(chat.id) },
                }, h(ArchiveGlyph, { size: 14 })),
              )
            }))
            : h('div', { className: 'muse-sc-empty' },
              h('p', { className: 'muse-sc-empty-title' }, t('home.emptyTitle')),
              h('p', { className: 'muse-sc-empty-body' }, t('home.emptyBody')),
            ),
        ),
        h('p', { className: 'muse-sc-hint' }, t('home.hint')),
      )
    }

    function SideChatTitle({ useTabInfo, t, useSideSessions }) {
      const { tab } = useTabInfo()
      const parsed = parseSideChatAddress(tab.contentId)
      const liveTitle = useSideSessions((snapshot) => (parsed ? (snapshot.byId[parsed.childId]?.title || undefined) : undefined))
      const base = t('side.label')
      const label = liveTitle
        ? (liveTitle.toLowerCase().includes(base.toLowerCase()) ? liveTitle : `${base} · ${liveTitle}`)
        : t('side.tabTitle')
      return h('span', { className: 'muse-sc-title-chip', title: label }, label)
    }

    function SideChatTab({ useTabInfo, useResource, SessionProvider, renderSlot, useSideSessions, t, openHome }) {
      const { tab } = useTabInfo()
      const resource = useResource(tab.contentId)
      const parsed = parseSideChatAddress(tab.contentId)
      const state = useSideSessions((snapshot) => snapshot)
      const childSummary = parsed ? state.byId[parsed.childId] : undefined
      const parentId = parsed?.parentId ?? childSummary?.parentId
      const parentTitle = parentId ? (state.byId[parentId]?.displayTitle ?? '') : ''
      const openAll = useCallback(() => { openHome() }, [openHome])

      if (!parsed || resource.value === undefined) {
        return h('div', { className: 'muse-sc-root muse-sc-tab', 'data-muse-sidechat': 'chat' },
          h('div', { className: 'muse-sc-loading' }, parsed ? t('side.loading') : t('side.missing')))
      }

      return h('div', { className: 'muse-sc-root muse-sc-tab', 'data-muse-sidechat': 'chat' },
        h('div', { className: 'muse-sc-tabbar' },
          h('span', { className: 'muse-sc-tabbar-label' }, h(MuseGlyph, { size: 15 }), h('span', null, t('side.label'))),
          parentTitle ? h('span', { className: 'muse-sc-tabbar-title', title: parentTitle }, parentTitle) : h('span', { className: 'muse-sc-tabbar-title' }),
          h('button', { type: 'button', className: 'muse-sc-ghost', title: t('side.all'), onClick: openAll },
            h(ListGlyph, { size: 14 }), h('span', null, t('side.all'))),
        ),
        h('div', { className: 'muse-sc-conv' },
          h(SessionProvider, { session: resource.value.reference },
            renderSlot(CONVERSATION_SLOT, {}))),
      )
    }

    function FixedChatConversationView({ renderSlot }) {
      return h(Fragment, null, renderSlot('conversation.session', { view: 'chat' }))
    }

    function SideChatConversation({ sessionId, useSession, useConversation, useSessions, renderFactorySlot, openWorkspace }) {
      const session = useSession((value) => value)
      const conversation = useConversation((value) => value)
      const active = conversation.activeTargets.size > 0
        || (!session.blank && !session.awaitingFirstTurn)
        || session.running
      const shellPhase = active ? 'active' : session.promptAttempted ? 'engaging' : 'blank'
      const summaryBlank = useSessions((value) => value.byId[sessionId]?.blank)
      const settling = shellPhase === 'blank' && session.openState === 'loading' && summaryBlank !== true
      const hero = shellPhase === 'blank' && (session.openState === 'open' || summaryBlank === true)
      const phase = settling ? 'settling' : hero ? 'hero' : 'active'
      return renderFactorySlot(
        'conversation.content',
        { variant: 'embedded', phase, hero, onWorkspaceSelected: openWorkspace },
        { slots: { views: FixedChatConversationView } },
      )
    }

    function waitForAbort(signal) {
      if (signal.aborted) return Promise.resolve()
      return new Promise((resolve) => {
        signal.addEventListener('abort', () => { resolve() }, { once: true })
      })
    }

    function providerFor(ctx) {
      return {
        protocol: RESOURCE_PROTOCOL,
        async *open(resourceAddress, { signal }) {
          const parsed = parseSideChatAddress(resourceAddress)
          if (!parsed) throw new Error(`muse-sidechat: invalid chat resource address "${resourceAddress}"`)
          if (signal.aborted) return
          const reference = ctx.sessions.retain(parsed.childId, {
            source: 'sidebarChat',
            facets: { conversation: true },
            signal,
          })
          try {
            yield { ok: true, value: { address: resourceAddress, reference, ...parsed } }
            await waitForAbort(signal)
          } finally {
            reference.release()
          }
        },
      }
    }

    function installStyles() {
      if (typeof document === 'undefined') return () => {}
      const style = document.createElement('style')
      style.dataset.museSidechatStyles = 'true'
      style.textContent = CSS
      document.head.appendChild(style)
      return () => { style.remove() }
    }

    return {
      inject: ['sessions', 'uiWorkspace', 'slots', 'locale', 'sidebarRight', 'sidebarRightTabs', 'resources', 'workspaces'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh: ZH, en: EN }), 'muse-sidechat: dictionaries')
        ctx.effect(() => installStyles(), 'muse-sidechat: styles')
        const t = ctx.locale.bind(NS)

        const openDrawer = () => { setDrawerOpen(true) }
        const closeDrawer = () => { setDrawerOpen(false) }

        const openSide = (childId, parentId) => {
          try {
            ctx.sidebarRight.openResource(sideChatAddress(childId, parentId), { kind: SIDE_KIND })
            return true
          } catch (error) {
            console.warn('[muse-sidechat] could not open a side chat in the right sidebar', error)
            return false
          }
        }

        const openSession = (sessionId) => {
          try {
            ctx.uiWorkspace.openSession(sessionId)
            return true
          } catch (error) {
            console.warn('[muse-sidechat] could not open the session', error)
            return false
          }
        }

        const closeSideTabs = (childId) => {
          try {
            const tabs = ctx.sidebarRight.openTabs?.getSnapshot?.() ?? []
            for (const tab of tabs) {
              if (tab.kind !== SIDE_KIND) continue
              if (parseSideChatAddress(tab.contentId)?.childId !== childId) continue
              try { ctx.sidebarRight.close(tab.tabId) } catch (_unexpected) {}
            }
          } catch (_unexpected) {}
        }

        const archiveSide = async (childId) => {
          try {
            await ctx.uiWorkspace.archiveSession(childId)
            closeSideTabs(childId)
            return { ok: true }
          } catch (error) {
            console.warn('[muse-sidechat] could not archive a side chat', error)
            return { ok: false, reason: 'archive' }
          }
        }

        const renameSide = async (childId, nextTitle) => {
          const title = String(nextTitle ?? '').trim()
          if (title === '') return { ok: false, reason: 'empty' }
          try {
            await ctx.sessions.using(childId, { source: 'sidebarChat', connection: false }, async (reference) => {
              await reference.ready
              const result = await reference.binding.session.rename(title)
              if (result && result.ok === false) throw new Error(result.error?.message ?? 'rename failed')
            })
            return { ok: true }
          } catch (error) {
            console.warn('[muse-sidechat] could not rename a side chat', error)
            return { ok: false, reason: 'rename' }
          }
        }

        // A Muse-style new side chat is blank: fork at the source's initial
        // permission/sandbox/approval events (seq 2), not at the latest turn.
        // This keeps the source's workspace and preset while leaving no main
        // conversation history in the child. The browser half adds a blank
        // title marker and the Host half derives a title from the first prompt.
        const createBlankSide = async (sourceId) => {
          let childId
          try {
            childId = await ctx.sessions.fork({ sessionId: sourceId, origin: 'side', atSeq: 2 })
          } catch (error) {
            return { ok: false, reason: forkFailureReason(error) }
          }
          try {
            await renameSide(childId, t('side.untitled'))
          } catch (_unexpected) {}
          return { ok: true, childId }
        }

        // The optional fork path keeps the earlier behavior: a real side child
        // that inherits the main conversation up to its current latest event.
        const createForkSide = async (sourceId) => {
          const atSeq = latestDurableSeq(ctx, sourceId)
          let childId
          try {
            childId = await ctx.sessions.fork({
              sessionId: sourceId,
              origin: 'side',
              ...(atSeq === undefined ? {} : { atSeq }),
            })
          } catch (error) {
            return { ok: false, reason: forkFailureReason(error) }
          }
          try {
            const siblings = sideChatsOf(ctx.sessions.list.getSnapshot(), sourceId).filter((chat) => chat.id !== childId)
            const taken = new Set(siblings.map((chat) => chat.title).filter(Boolean))
            const base = t('side.label')
            let number = 1
            while (taken.has(`${base} ${number}`)) number += 1
            await renameSide(childId, `${base} ${number}`)
          } catch (error) {
            console.warn('[muse-sidechat] could not title the forked side chat', error)
          }
          return { ok: true, childId }
        }

        // Side chats open as tabs in the right Sidebar, next to the main
        // conversation. Both the global drawer and the right-sidebar list use
        // this path; the main conversation stays visible beside the side chat.
        const createSide = async (parentId) => {
          const result = await createBlankSide(parentId)
          if (!result.ok) return result
          return openSide(result.childId, parentId)
            ? { ok: true, childId: result.childId }
            : { ok: false, reason: 'open' }
        }

        ctx.effect(() => ctx.sidebarRightTabs.register({
          id: HOME_ID,
          kind: HOME_KIND,
          priority: 'extension',
          title: () => t('guide.title'),
          guide: [{
            id: 'open',
            order: 45,
            title: () => t('guide.title'),
            description: () => t('guide.description'),
            icon: MuseGuideIcon,
          }],
        }), 'muse-sidechat: home tab type')

        ctx.effect(() => ctx.sidebarRightTabs.register({
          id: SIDE_ID,
          kind: SIDE_KIND,
          patterns: [`${ADDRESS_PREFIX}**`],
          priority: 'extension',
          keepMounted: true,
          canOpen: (address) => parseSideChatAddress(address) !== undefined,
          title: () => t('side.tabTitle'),
        }), 'muse-sidechat: side tab type')

        ctx.effect(() => ctx.resources.register(providerFor(ctx)), 'muse-sidechat: resource protocol')

        ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab',
          key: HOME_ID,
          locale: NS,
          inject: () => ({
            hooks: { sideSessions: ctx.sessions.list },
            createSide,
            openSide,
            archiveSide,
          }),
        }, SideChatHome))

        ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab',
          key: SIDE_ID,
          locale: NS,
          inject: () => ({
            hooks: { sideSessions: ctx.sessions.list },
            openHome: openDrawer,
          }),
          children: {
            [CONVERSATION_SLOT]: {
              kind: 'single',
              scope: 'session',
              inject: {
                openWorkspace: (workspaceId, adopt) => ctx.uiWorkspace.openWorkspace(workspaceId, adopt),
              },
            },
          },
        }, SideChatTab))

        ctx.slots.inject(CONVERSATION_SLOT, () => ctx.slots.register({
          name: CONVERSATION_SLOT,
        }, SideChatConversation))

        ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab.title',
          key: SIDE_ID,
          locale: NS,
          inject: () => ({ hooks: { sideSessions: ctx.sessions.list } }),
        }, SideChatTitle))

        ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
          name: 'conversation.input.left',
          id: 'muse-sidechat',
          order: 12,
          locale: NS,
          inject: () => ({
            hooks: { sideSessions: ctx.sessions.list },
            openDrawer,
          }),
        }, MuseComposerButton))

        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'muse-sidechat',
          order: 0,
          locale: NS,
          inject: () => ({
            hooks: { sideSessions: ctx.sessions.list, sideWorkspaces: ctx.workspaces.list },
            openDrawer,
          }),
        }, SideChatFooterAction))

        ctx.slots.inject('conversation.session.header.actions', () => ctx.slots.register({
          name: 'conversation.session.header.actions',
          id: 'muse-sidechat-back',
          order: 20,
          locale: NS,
          inject: () => ({
            hooks: { backSessions: ctx.sessions.list },
            openSession,
          }),
        }, SideChatBackAction))

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'muse-sidechat-drawer',
          locale: NS,
          inject: () => ({
            hooks: {
              drawerSessions: ctx.sessions.list,
              drawerWorkspaces: ctx.workspaces.list,
            },
            closeDrawer,
            openSideInSidebar: openSide,
            createBlankSide,
            createForkSide,
            archiveSide,
            renameSide,
          }),
        }, MuseDrawer))
      },
    }
  },
})
