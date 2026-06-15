import type { TuiPlugin, TuiPluginApi } from "@opencode-ai/plugin/tui"
import type { BuiltinTuiPlugin } from "../builtins"
import { createMemo, Show, For } from "solid-js"

const id = "internal:sidebar-goal"

function View(props: { api: TuiPluginApi; session_id: string }) {
  const theme = () => props.api.theme.current
  const goals = createMemo(() => props.api.state.session.goal(props.session_id))
  const show = createMemo(() => goals().length > 0)

  return (
    <Show when={show()}>
      <box>
        <text fg={theme().text}>
          <b>Goal</b>
        </text>
        <For each={goals()}>
          {(item) => (
            <text fg={theme().textMuted}>{item.condition}</text>
          )}
        </For>
      </box>
    </Show>
  )
}

const tui: TuiPlugin = async (api) => {
  api.slots.register({
    order: 150,
    slots: {
      sidebar_content(_ctx, props) {
        return <View api={api} session_id={props.session_id} />
      },
    },
  })
}

const plugin: BuiltinTuiPlugin = {
  id,
  tui,
}

export default plugin
