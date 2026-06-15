import { Effect, ManagedRuntime, Layer } from "effect"
import { Command } from "./src/command/index.ts"

const rt = ManagedRuntime.make(Command.defaultLayer)
const list = await rt.runPromise(Command.Service.pipe(Effect.flatMap(svc => svc.list())))
console.log("Commands:", list.map(c => c.name))
const goal = list.find(c => c.name === "goal")
console.log("Goal found:", !!goal)
if (goal) console.log("Goal details:", { name: goal.name, description: goal.description, source: goal.source })
rt.dispose()
