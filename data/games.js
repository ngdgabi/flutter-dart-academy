window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "Sound Null Safety: `0` vs `null`",
        "en": "Sound Null Safety: `0` vs `null`",
        "zh": "健全空安全：`0` 对比 `null`"
      },
      "prompt": {
        "hu": "Mit ír ki ez a Dart 3.7 kifejezés?",
        "en": "What does this Dart 3.7 snippet print?",
        "zh": "这段 Dart 3.7 代码输出什么？"
      },
      "code": "const int? t = 0;\nprint(t ?? -999);",
      "options": [
        {
          "hu": "`0` (mert a `??` CSAK `null` esetén ad alapértéket!)",
          "en": "`0` (`??` falls back strictly on `null`, keeping `0`!)",
          "zh": "`0`（`??` 仅在 `null` 时回退，完好保留 `0`！）"
        },
        {
          "hu": "`-999`",
          "en": "`-999`",
          "zh": "`-999`"
        },
        {
          "hu": "Fordítási hiba",
          "en": "Compile error",
          "zh": "编译报错"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `0` érvényes `int`, ezért a `??` változatlanul visszaadja `0`-t!",
        "en": "`0` is a valid non-null `int`, so `??` returns `0` cleanly!",
        "zh": "`0` 是有效非空整型，`??` 原样返回 `0`！"
      }
    },
    {
      "title": {
        "hu": "Dart 3 Record értékalapú egyenlőség",
        "en": "Dart 3 Record Value Equality",
        "zh": "Dart 3 Record 按值相等"
      },
      "prompt": {
        "hu": "Mit ír ki az alábbi kifejezés?",
        "en": "What does this expression print?",
        "zh": "下面代码输出什么？"
      },
      "code": "final a = (name: 'Park', tempC: -2);\nfinal b = (name: 'Park', tempC: -2);\nprint(a == b);",
      "options": [
        {
          "hu": "`true` (a Recordok automatikusan érték szerint hasonlítanak!)",
          "en": "`true` (Records have automatic structural equality!)",
          "zh": "`true`（Record 原生自带按值相等！）"
        },
        {
          "hu": "`false`",
          "en": "`false`",
          "zh": "`false`"
        },
        {
          "hu": "Kivételt dob",
          "en": "Throws error",
          "zh": "抛出异常"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Ezért biztonságosak a Recordok Riverpod `.family` kulcsként!",
        "en": "That is why Records are rock-solid Riverpod `.family` keys!",
        "zh": "这正是 Record 极适合作为 Riverpod `.family` 参数键的原因！"
      }
    },
    {
      "title": {
        "hu": "Dart 3 Pattern `case final int t`",
        "en": "Dart 3 Pattern `case final int t`",
        "zh": "Dart 3 模式 `case final int t`"
      },
      "prompt": {
        "hu": "Hány eleme lesz az `active` listának?",
        "en": "How many items end up in `active`?",
        "zh": "`active` 列表最终有几个元素？"
      },
      "code": "final list = <int?>[0, -4, null];\nfinal active = [for (final x in list) if (x case final int t) t];",
      "options": [
        {
          "hu": "2 elem (`[0, -4]` — típusa nem-null `List<int>`!)",
          "en": "2 items (`[0, -4]` — typed as non-null `List<int>`!)",
          "zh": "2 个元素（`[0, -4]`，类型为非空 `List<int>`！）"
        },
        {
          "hu": "1 elem (`[-4]`)",
          "en": "1 item (`[-4]`)",
          "zh": "1 个元素（`[-4]`）"
        },
        {
          "hu": "3 elem",
          "en": "3 items",
          "zh": "3 个元素"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `case final int t` pontosan kizárja a `null`-t és megtartja mind a `0`-t, mind a `-4`-et!",
        "en": "`case final int t` filters `null` while keeping `0` and `-4` as non-null `int`!",
        "zh": "`case final int t` 过滤 `null` 并保留 `0` 和 `-4` 为非空 `int`！"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "Weather Capstone Dart 3 összeállítása",
        "en": "Assemble the Dart 3 Weather Capstone",
        "zh": "拼装 Dart 3 气象站实战代码"
      },
      "correctLines": [
        "final active = [for (final r in readings) if (r.tempC case final int t) (name: r.name, tempC: t)];",
        "if (active.isEmpty) return const NoActiveSensors();",
        "final maxT = active.map((r) => r.tempC).reduce((a, b) => a > b ? a : b);",
        "return Warmest(maxT, [for (final r in active) if (r.tempC == maxT) r.name]);"
      ],
      "scrambledOrder": [
        2,
        0,
        3,
        1
      ],
      "hint": {
        "hu": "Szűrj `case final int t`-vel, kezeld `active.isEmpty`-t, keresd meg `maxT`-t, majd add vissza a `Warmest`-et.",
        "en": "Filter with `case final int t`, guard `active.isEmpty`, compute `maxT`, then return `Warmest`.",
        "zh": "先过滤非空，再守卫空列表，求 `maxT`，最后返回 `Warmest`。"
      }
    },
    {
      "title": {
        "hu": "Párhuzamos 3-Isolate Swarm",
        "en": "Parallel 3-Isolate Agent Swarm",
        "zh": "三核并发 Isolate 智能体群"
      },
      "correctLines": [
        "final (sec, a11y, perf) = await (",
        "  Isolate.run(() => scanSecurity(files)),",
        "  Isolate.run(() => scanSemantics(files)),",
        "  Isolate.run(() => scanConstWidgets(files)),",
        ").wait;"
      ],
      "scrambledOrder": [
        4,
        1,
        0,
        3,
        2
      ],
      "hint": {
        "hu": "Nyisd meg a `final (sec, a11y, perf) = await (` sort, sorold a 3 Isolate-ot sorrendben, majd zárd `).wait;`-tel.",
        "en": "Open `final (sec, a11y, perf) = await (`, list the 3 Isolates in order, close with `).wait;`.",
        "zh": "先声明解构变量与 `await (`，按顺序放入 3 个 `Isolate.run`，以 `).wait;` 收尾。"
      }
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "Flutter Aréna — 120 FPS megőrzése nehéz RAG keresésnél",
        "en": "Flutter Arena — Keeping 120 FPS During Local RAG",
        "zh": "Flutter 竞技场 — 本地 RAG 检索保持 120 FPS"
      },
      "prompt": {
        "hu": "20 000 helyi embedding vektor pontozása 45 ms-ot vesz igénybe és megakasztja a görgetést. Mi a helyes megoldás?",
        "en": "Scoring 20,000 local embeddings takes 45 ms and drops frames while scrolling. Fix it!",
        "zh": "本地 2 万条向量打分耗时 45ms 导致滑动掉帧，如何解决？"
      },
      "options": [
        {
          "hu": "`Isolate.run()` + `Float32x4List` SIMD háttérszálon",
          "en": "Offload to `Isolate.run()` with `Float32x4List` SIMD",
          "zh": "移入 `Isolate.run()` 并用 `Float32x4List` SIMD 加速"
        },
        {
          "hu": "Csak `async`/`await` a fő UI szálon",
          "en": "Just add `async`/`await` on the main UI thread",
          "zh": "仅在主 UI 线程加 `async`/`await`"
        },
        {
          "hu": "Kisebb betűméret",
          "en": "Shrink font size",
          "zh": "调小字号"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az `async`/`await` ugyanazon a szálon marad; a CPU-munkát az `Isolate.run()` + `Float32x4List` gyorsítja és választja le!",
        "en": "`async`/`await` stays on the UI thread; `Isolate.run()` + `Float32x4List` moves compute off-thread AND speeds it up 4x!",
        "zh": "`async`/`await` 仍在主线程，只有 `Isolate.run()` 叠加 SIMD 才能零掉帧且 4 倍加速！"
      }
    },
    {
      "title": {
        "hu": "Flutter Aréna — Riverpod `ref.watch` vs `ref.read`",
        "en": "Flutter Arena — Riverpod `ref.watch` vs `ref.read`",
        "zh": "Flutter 竞技场 — Riverpod 正确读取姿势"
      },
      "prompt": {
        "hu": "Egy `ElevatedButton` `onPressed` callbackjében frissíteni akarod a `weatherProvider` adatát. Melyiket hívod?",
        "en": "Inside an `ElevatedButton`'s `onPressed` callback, you want to trigger `refresh()`. Which method do you use?",
        "zh": "在按钮 `onPressed` 回调中触发 `weatherProvider` 刷新，应调用哪个方法？"
      },
      "options": [
        {
          "hu": "`ref.read(weatherProvider.notifier).refresh()`",
          "en": "`ref.read(weatherProvider.notifier).refresh()`",
          "zh": "`ref.read(weatherProvider.notifier).refresh()`"
        },
        {
          "hu": "`ref.watch(weatherProvider.notifier).refresh()`",
          "en": "`ref.watch(weatherProvider.notifier).refresh()`",
          "zh": "`ref.watch(weatherProvider.notifier).refresh()`"
        },
        {
          "hu": "`setState(() {})`",
          "en": "`setState(() {})`",
          "zh": "`setState(() {})`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Eseménykezelőkben (`onPressed`) mindig `ref.read`; a `build()` metódusban `ref.watch`!",
        "en": "Always use `ref.read` in event callbacks and `ref.watch` inside `build()`.",
        "zh": "事件回调一律 `ref.read`，渲染方法一律 `ref.watch`。"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router — Offline privát mobil tudás-asszisztens",
        "en": "Agent Router — Airplane-Mode Mobile Knowledge Agent",
        "zh": "智能体路由 — 飞行模式私密移动知识助手"
      },
      "scenario": {
        "hu": "Egy iOS/Android Flutter jegyzet-alkalmazás repülőgép módban is szemantikus keresést kínál 10 000 magánjegyzetben.",
        "en": "An iOS/Android Flutter notes app needs instant semantic search over 10,000 private notes in Airplane Mode.",
        "zh": "一款跨端 Flutter 笔记应用需要在飞行模式下秒速语义检索 1 万条私密笔记。"
      },
      "options": [
        {
          "hu": "Drift SQLite BLOB + `Float32x4List` SIMD + `Isolate.run()`",
          "en": "Drift SQLite BLOB + `Float32x4List` SIMD + `Isolate.run()`",
          "zh": "Drift SQLite BLOB + `Float32x4List` SIMD + `Isolate.run()`"
        },
        {
          "hu": "Folyamatos felhős API hívás",
          "en": "Cloud API polling",
          "zh": "依赖云端接口"
        },
        {
          "hu": "`SharedPreferences` JSON szöveg",
          "en": "`SharedPreferences` JSON blob",
          "zh": "存进 `SharedPreferences`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Teljes adatvédelem, nulla hálózati függőség és 120 FPS reszponzivitás!",
        "en": "Total privacy, zero network dependency, and silky 120 FPS scrolling!",
        "zh": "100% 隐私本地闭环、零联网依赖且稳居 120 FPS！"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP Biztonsági Lab — Elszabadult kód leállítása",
        "en": "MCP Safety Lab — Halting Runaway Sandbox Loops",
        "zh": "MCP 安全实验 — 强杀沙箱死循环"
      },
      "prompt": {
        "hu": "Egy sandboxolt Dart eszköz végtelen ciklusba kerülhet rossz bemenetre. Hogyan garantálod a CPU felszabadítását 1.5 mp után?",
        "en": "A sandboxed Dart computation might infinite-loop on adversarial input. How do you guarantee CPU release after 1.5s?",
        "zh": "沙箱内 Dart 计算可能遭遇死循环，如何确保 1.5 秒后真正释放 CPU？"
      },
      "options": [
        {
          "hu": "`Isolate.spawn(...)` + `rp.first.timeout(1.5s)` + `iso.kill(priority: Isolate.immediate)`",
          "en": "`Isolate.spawn(...)` + `rp.first.timeout(1.5s)` + `iso.kill(priority: Isolate.immediate)`",
          "zh": "`Isolate.spawn` + `timeout` + `iso.kill(priority: Isolate.immediate)`"
        },
        {
          "hu": "Sima `Future.delayed`",
          "en": "Plain `Future.delayed`",
          "zh": "普通 `Future.delayed`"
        },
        {
          "hu": "`try/catch` a fő szálon",
          "en": "`try/catch` on UI thread",
          "zh": "主线程 `try/catch`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az `Isolate.immediate` azonnal megszakítja a szálat, így egyetlen rossz bemenet sem fagyaszthatja le a szervert vagy telefont!",
        "en": "`Isolate.immediate` terminates runaway code immediately, protecting both servers and mobile batteries!",
        "zh": "`Isolate.immediate` 瞬间斩断死循环，保护服务器与移动设备电池！"
      }
    }
  ]
};
