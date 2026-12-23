"use strict";
const $ = (id) => document.getElementById(id),
  form = document.querySelector("form"),
  inputs = [...form.querySelectorAll("input,textarea,select")];
let sequence = 0;
function chooseModels() {
  const protocol = inputs[1].value;
  const ids = catalog.models[protocol];
  const old = $("model").value;
  const selected = ids.includes(old)
    ? old
    : protocol === "Messages"
      ? "claude-sonnet-5-6"
      : "gpt-6.3-astra";
  $("model").replaceChildren(
    ...ids.map((id) => new Option(id, id, id === selected, id === selected)),
  );
}
inputs[1].oninput = chooseModels;
chooseModels();
async function compute([a, b, c, d]) {
  if (!catalog.models[b]?.includes(c))
    throw Error("该模型没有对应的路径记录。");
  const messages = b === "Messages";
  const url = "https://api.modbapi.com" + catalog.paths[b];
  const body = JSON.stringify(
    b === "Responses"
      ? { model: c, input: d }
      : {
          model: c,
          messages: [{ role: "user", content: d }],
          ...(messages ? { max_tokens: 512 } : {}),
        },
  );
  const version = "2023-06-01";
  const literal = JSON.stringify(body);
  const programs = {
    Python: `import os, urllib.request
body = ${literal}.encode('utf-8')
req = urllib.request.Request('${url}', data=body, headers={
    ${messages ? `'x-api-key': os.environ['MODB_API_KEY'], 'anthropic-version': '${version}',` : `'Authorization': 'Bearer ' + os.environ['MODB_API_KEY'],`}
    'Content-Type': 'application/json'
})
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None
with urllib.request.build_opener(NoRedirect).open(req, timeout=60) as res:
    print(res.read().decode())`,
    "Node.js": `const key = process.env.MODB_API_KEY;
if (!key) throw Error('Set MODB_API_KEY');
const response = await fetch('${url}', {
  method:'POST', redirect:'error', signal:AbortSignal.timeout(60000),
  headers:{${messages ? `'x-api-key':key,'anthropic-version':'${version}',` : `Authorization:'Bearer '+key,`}'Content-Type':'application/json'},
  body:${literal}
});
if (!response.ok) throw Error(String(response.status));
console.log(await response.json());`,
    Go: `package main
import ("net/http"; "os"; "io"; "log"; "time"; "strings")
func main() {
  key := os.Getenv("MODB_API_KEY")
  if key == "" {log.Fatal("Set MODB_API_KEY")}
  req, err := http.NewRequest("POST", "${url}", strings.NewReader(${literal}))
  if err != nil {log.Fatal(err)}
  ${messages ? `req.Header.Set("x-api-key",key)\n  req.Header.Set("anthropic-version","${version}")` : `req.Header.Set("Authorization", "Bearer "+key)`}
  req.Header.Set("Content-Type", "application/json")
  client := &http.Client{Timeout:60*time.Second,CheckRedirect:func(*http.Request,[]*http.Request) error{return http.ErrUseLastResponse}}
  res, err := client.Do(req)
  if err != nil {log.Fatal(err)}
  defer res.Body.Close()
  if res.StatusCode >= 300 {log.Fatal(res.Status)}
  if _, err = io.Copy(os.Stdout, res.Body); err != nil {log.Fatal(err)}
}`,
    PHP: `<?php
$key = getenv('MODB_API_KEY') ?: throw new Exception('Set MODB_API_KEY');
$ch = curl_init('${url}');
curl_setopt_array($ch, [
  CURLOPT_POST => true, CURLOPT_TIMEOUT => 60,
  CURLOPT_HTTPHEADER => [${messages ? `'x-api-key: '.$key,'anthropic-version: ${version}',` : `'Authorization: Bearer '.$key,`} 'Content-Type: application/json'],
  CURLOPT_POSTFIELDS => '${body.replaceAll("\\", "\\\\").replaceAll("'", "\\'")}',
  CURLOPT_RETURNTRANSFER => true, CURLOPT_FAILONERROR => true
]);
$result = curl_exec($ch);
if ($result === false) throw new Exception(curl_error($ch));
echo $result;`,
  };
  return [
    a + " · " + b,
    programs[a],
    c + " · " + catalog.paths[b] + " · 示例运行可能计费",
  ];
}
async function render() {
  const run = ++sequence;
  $("status").textContent = "";
  try {
    if (
      !form.checkValidity() ||
      inputs.some((x) => x.required && x.type === "textarea" && !x.value.trim())
    )
      throw Error("请填写必填项，并检查数字范围。");
    const [title, result, note = ""] = await compute(
      inputs.map((x) => (x.type === "number" ? x.valueAsNumber : x.value)),
    );
    if (run !== sequence) return;
    $("headline").textContent = title;
    $("output").textContent = result;
    $("tip").textContent = note;
    $("copy").disabled = false;
  } catch (error) {
    if (run !== sequence) return;
    $("headline").textContent = "请检查输入";
    $("output").textContent = error.message;
    $("tip").textContent = "";
    $("copy").disabled = true;
  }
}
form.addEventListener("input", render);
form.addEventListener("reset", () =>
  setTimeout(() => {
    $("model").replaceChildren();
    chooseModels();
    render();
  }),
);
form.addEventListener("submit", (event) => event.preventDefault());
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("output").textContent);
    $("status").textContent = "已复制";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("output"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("status").textContent = "已选中，请手动复制";
  }
};
render();
