/**
 * Host half of Muse side chats.
 *
 * The side chat itself is a real DSH Session forked with `origin: 'side'`; its
 * history and UI are handled by the browser half. This half adds the
 * model-facing explanation for a side fork and gives blank side chats a short,
 * readable title from the first human message.
 */

/** System prompt policy and the title service used by blank side chats. */
export const inject = ['systemPrompt', 'sessionTitle']

const POLICY = [
  'This is a Muse side chat: an independent conversation forked from the main conversation at the point above.',
  'Messages, tool calls and conclusions here stay out of the main conversation\'s history, while the shared workspace and its files remain the same.',
  'Treat this as a focused parallel conversation with the user. Answer their side questions directly and use tools normally when they are useful; do not mention this notice.',
].join('\n')

const RETIREMENT = 'The earlier Muse side-chat guidance no longer applies; handle this conversation under its normal instructions and permissions.'

/** Titles the browser half gives a new blank side chat before any message exists. */
const BLANK_TITLES = new Set(['新旁聊', 'New side chat'])

/** First readable line of the first human prompt, shortened for the side-chat list. */
function titleFromText(text) {
  const line = String(text ?? '')
    .split(/\r?\n/)
    .map((value) => value.trim())
    .find((value) => value !== '') ?? ''
  const cleaned = line
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`~()[\]{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (cleaned === '') return ''
  const characters = Array.from(cleaned)
  return characters.length > 32 ? `${characters.slice(0, 32).join('').trimEnd()}…` : cleaned
}

/** Extract human text from one `user/message` payload. */
function userText(data) {
  const content = Array.isArray(data?.content) ? data.content : Array.isArray(data?.message?.content) ? data.message.content : []
  return content
    .filter((block) => block?.type === 'text' && typeof block.text === 'string')
    .map((block) => block.text)
    .join('\n')
}

/** Register the side-conversation policy and blank-chat title fallback. */
export function apply(ctx) {
  ctx.effect(() => ctx.systemPrompt.section({
    name: 'muse-sidechat:policy',
    order: 1000,
    interpolate: false,
    text: ({ session }) => (session?.header?.origin === 'side' ? POLICY : ''),
    replacement: RETIREMENT,
    retirement: RETIREMENT,
  }), 'muse-sidechat: policy')

  // A blank side chat starts with the browser-supplied marker title and no
  // inherited history. Name it from the first human message, like Muse does.
  // Context forks and explicit renames already carry a real title and are left
  // alone.
  ctx.on('session/event', (session, event) => {
    if (session?.header?.origin !== 'side' || event?.type !== 'user/message') return
    if (event.data?.source?.kind !== 'user') return
    let snapshot
    try { snapshot = ctx.sessionTitle.get(session) } catch (_unavailable) { return }
    const current = snapshot?.title
    if (current !== undefined && !BLANK_TITLES.has(current)) return
    const next = titleFromText(userText(event.data))
    if (next === '' || next === current) return
    try {
      ctx.sessionTitle.rename(session, next)
    } catch (error) {
      ctx.logger?.warn?.('muse-sidechat: could not title a blank side chat', error)
    }
  })
}
