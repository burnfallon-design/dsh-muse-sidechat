# dsh-muse-sidechat

Muse-style side chats for **DeepSeek Harness (DSH)**. Keep the main conversation in view while you explore a question in a separate conversation in the right sidebar. Side chats share the workspace, model and permissions with the main conversation, but keep their own message history.

## Highlights

- **Global side-chat drawer** — one list for every non-archived side chat, with search, pin, rename and archive controls.
- **Start blank or from context** — start a clean side chat, or fork the current main conversation so the new chat inherits its history up to that point.
- **Beside the main conversation** — open any side chat in a native right-sidebar tab; the main thread stays visible and unchanged.
- **Readable titles** — a blank side chat is named locally from the first human message. Numbered titles are used for context forks, and explicit renames are kept.
- **Native conversation surface** — side chats use DSH's own chat, composer, tools, approvals and model selection.

## Install

Once listed in the community plugin market, search for **dsh-muse-sidechat** in DSH and install it there.

To install directly from GitHub, use the DSH plugin CLI with the profile you want to change:

```sh
dsh plugin --profile <your-profile> add github:burnfallon-design/dsh-muse-sidechat
```

Then enable **Muse side chat** on the Plugins page. The plugin is a plain JavaScript bundle with no dependencies, build step or install scripts. It targets DSH `^0.3.0-rc.4`.

## Use

1. Open a main conversation. The **旁聊** / **Side chats** entry is at the foot of the left sidebar, and a **旁聊** / **Side chat** button also sits beside the composer.
2. Open the side-chat drawer and choose:
   - **新旁聊** / **New side chat** — start a blank side chat with no main-conversation history.
   - **从当前对话分叉** / **Fork current conversation** — start a side chat that carries the main conversation's history up to its current point.
3. Click a side chat to open it as a tab in the **right sidebar**. Its **全部旁聊** / **All side chats** action brings back the global list.
4. From the drawer, search the list, pin or unpin a chat, rename it with the pencil button, or archive it. Archiving hides the chat from the list and closes its open tabs.

The **Muse 旁聊** / **Muse side chat** right-sidebar guide is an optional launcher that shows the same list in the right sidebar.

## How side chats behave

- **Separate history.** A blank side chat is a real DSH Session with `origin: 'side'`. It is seeded only with the source's initial permission, sandbox and approval setup, so it starts without the main conversation's messages. A context fork instead receives the main history up to the fork point.
- **Shared workspace and policy.** Side chats use the same workspace files, model and permissions as their source. Tools and approvals work normally and have the same reach as in the main conversation.
- **One list across workspaces.** The drawer lists every non-archived `origin: 'side'` Session from DSH's live Session catalog, regardless of which main conversation created it. Side chats cannot be nested inside other side chats.
- **Model context.** The Host half adds a short policy section for side-origin Sessions so the model understands that it is in a focused side conversation whose turns stay out of the main history.
- **Titles are local.** Blank side chats get their title from the first human message: the first non-empty line, cleaned and limited to 32 characters, with no model request. Renaming pins a title. Context forks get numbered titles such as **旁聊 1** / **Side chat 1**.
- **Local preferences.** Pinned state is stored in this browser under `dsh.muse-sidechat.pinned.v1`. The plugin adds no external service, credential or network request of its own.

## Current limitations

- A context fork inherits history only as of its fork point; later main-conversation turns are not copied automatically. A blank side chat receives none of the main history.
- A side chat shares the workspace, model and permissions with its source. Only the conversation history is separate.
- The list is global and may include side chats created from other main conversations.
- Archiving is one-way in version 0.1.0: there is no unarchive control. Stop a running side chat before archiving it.
- Side chats open in right-sidebar tabs and do not replace the main conversation. Collapse the right sidebar or close the tab to free screen space.
- The plugin is designed for the DSH Web client. DSH's plugin API is evolving; the manifest declares the supported `engines.dsh` range.

## Files

| File | Purpose |
| --- | --- |
| `index.js` | Host half: the side-conversation policy section and first-prompt title derivation. |
| `client.js` | Client half: drawer, global list, search/pin/rename/archive, composer/footer launchers, right-sidebar home and side-chat tabs. |
| `cordis.patch.yml` | Bundle patch that inserts the `muse-sidechat` row. |
| `locale/en.json`, `locale/zh.json` | Plugin Manager title and description. |
| `icon.svg`, `assets/icon-180.png` | Original plugin artwork; the raster copy is used by the community catalog. |

## License

[MIT](LICENSE). This is a community plugin and is not affiliated with or endorsed by Meta or the Muse product.
