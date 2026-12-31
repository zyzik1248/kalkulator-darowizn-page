import { execFileSync } from "node:child_process"

export default function resolveWidgetRevision() {
  if (process.env.CALCULATOR_DIR) return

  const result = execFileSync("git", [
    "ls-remote", "--exit-code",
    "https://github.com/KlubJagiellonski/kalkulator-darowizn.git",
    "refs/heads/main",
  ], { encoding: "utf8", timeout: 30000 })
  process.env.TEST_WIDGET_REVISION = result.split("\t")[0]
}
