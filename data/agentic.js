window.ACADEMY_BLUEPRINTS = [
  {
    "id": "bp-1-riverpod-streaming-agent",
    "tag": "FLUTTER AI UI",
    "tier": "free",
    "title": {
      "hu": "Riverpod + `sealed class` Streaming Ágens Konzol",
      "en": "Riverpod + `sealed class` Streaming Agent Console",
      "zh": "Riverpod 与 `sealed class` 实时流式智能体控制台"
    },
    "summary": {
      "hu": "120 FPS `ListView.builder(reverse: true)`, élő SSE token streaming, Stop gomb és teljes `flutter test` lefedettség.",
      "en": "120 FPS virtualized chat, live SSE token streaming, instant Cancel, and full `flutter test` coverage.",
      "zh": "120 FPS 虚拟聊天列表、实时 SSE 流、一键中止与完整 `flutter test` 覆盖。"
    },
    "manifest": "# pubspec.yaml\nname: flutter_agent_console\nenvironment:\n  sdk: ^3.7.0\ndependencies:\n  flutter: { sdk: flutter }\n  flutter_riverpod: ^2.6.1\n  go_router: ^14.8.0\n  http: ^1.3.0\ndev_dependencies:\n  flutter_test: { sdk: flutter }\n  flutter_lints: ^5.0.0",
    "code": "// lib/agent_service.dart\nimport 'dart:async';\nimport 'dart:convert';\n\nsealed class AgentEvent {}\nfinal class DeltaEvent extends AgentEvent { final String text; const DeltaEvent(this.text); }\nfinal class ToolEvent extends AgentEvent { final String name; const ToolEvent(this.name); }\nfinal class DoneEvent extends AgentEvent { const DoneEvent(); }\n\nclass AgentService {\n  Stream<AgentEvent> run(String prompt, Stream<List<int>> sseBytes) async* {\n    await for (final line in sseBytes.transform(utf8.decoder).transform(const LineSplitter())) {\n      if (line.startsWith('data: ') && line != 'data: [DONE]') {\n        yield DeltaEvent(line.substring(6));\n      }\n    }\n    yield const DoneEvent();\n  }\n}",
    "agentsMd": "# AGENTS.md — Dart 3.7 & Flutter Rules\n- Keep `strict-casts: true` and `unawaited_futures` enabled in `analysis_options.yaml`.\n- Always distinguish `null` (offline) from `0°C` with sound `int?` and `if (t != null)`.\n- Offload CPU work > 5ms to `Isolate.run()`; use `const` widgets everywhere.\n- Verify every edit with: `dart analyze && flutter test`.",
    "flow": {
      "hu": [
        "1. Felhasználó promptot küld a 120 FPS Flutter konzolból",
        "2. `utf8.decoder` + `LineSplitter` hiba nélkül bontja az SSE streamet",
        "3. `sealed class AgentEvent` élőben frissíti a Riverpod állapotot",
        "4. Stop gomb azonnal meghívja `subscription.cancel()`-t"
      ],
      "en": [
        "1. User submits prompt from 120 FPS Flutter UI",
        "2. `utf8.decoder` + `LineSplitter` frames SSE bytes safely",
        "3. `sealed class AgentEvent` drives Riverpod state live",
        "4. Stop button aborts stream cleanly via `subscription.cancel()`"
      ],
      "zh": [
        "1. 用户在 120 FPS Flutter 控制台提交问题",
        "2. `utf8.decoder` + `LineSplitter` 无乱码解析 SSE 流",
        "3. `sealed class AgentEvent` 实时驱动 Riverpod 状态",
        "4. 停止按钮调用 `cancel()` 即刻中断上游生成"
      ]
    }
  },
  {
    "id": "bp-2-dart-aot-mcp-server",
    "tag": "MCP SERVER",
    "tier": "free",
    "title": {
      "hu": "Zero-Dependency Dart 3.7 Natív AOT MCP Szerver",
      "en": "Zero-Dependency Dart 3.7 Native AOT MCP Server",
      "zh": "零依赖 Dart 3.7 原生 AOT MCP 服务器"
    },
    "summary": {
      "hu": "`dart compile exe` 5ms natív bináris, Dart 3 map-minta JSON-RPC router és megosztott Weather logika.",
      "en": "5 ms native AOT binary via `dart compile exe` using Dart 3 map-pattern JSON-RPC routing.",
      "zh": "经 `dart compile exe` 编译为 5ms 启动原生程序，使用 Dart 3 模式匹配路由。"
    },
    "manifest": "# pubspec.yaml\nname: dart_mcp_weather\nenvironment:\n  sdk: ^3.7.0\n# Build native binary:\n# dart compile exe lib/agent_service.dart -o build/dart-mcp",
    "code": "// lib/agent_service.dart (mcp_stdio.dart)\nimport 'dart:convert';\nimport 'dart:io';\n\nMap<String, Object?> dispatch(Object? req) => switch (req) {\n  {'id': final id, 'method': 'tools/list'} =>\n    {'jsonrpc': '2.0', 'id': id, 'result': {'tools': [{'name': 'weather_report'}]}},\n  {'id': final id, 'method': 'tools/call', 'params': {'name': 'weather_report'}} =>\n    {'jsonrpc': '2.0', 'id': id, 'result': {'content': [{'type': 'text', 'text': 'Park (-2°C)'}]}},\n  {'id': final id} => {'jsonrpc': '2.0', 'id': id, 'error': {'code': -32601, 'message': 'Method not found'}},\n  _ => {'jsonrpc': '2.0', 'id': null, 'error': {'code': -32600, 'message': 'Invalid Request'}},\n};\n\nFuture<void> main() async {\n  await for (final line in stdin.transform(utf8.decoder).transform(const LineSplitter())) {\n    stdout.writeln(jsonEncode(dispatch(jsonDecode(line))));\n  }\n}",
    "agentsMd": "# AGENTS.md — Dart MCP Server\n- Log diagnostics strictly to `stderr.writeln(...)`; keep `stdout` 100% JSON-RPC.\n- Validate every payload with Dart 3 map patterns.\n- Verify with `dart analyze && dart test`.",
    "flow": {
      "hu": [
        "1. `dart compile exe` 5 ms indulású natív binárist épít",
        "2. Async `LineSplitter` olvassa a JSON-RPC sorokat",
        "3. Dart 3 `switch` map-minta validál és továbbít",
        "4. `stdout.writeln` visszaküldi a választ, naplók `stderr`-en"
      ],
      "en": [
        "1. `dart compile exe` builds a 5 ms native binary",
        "2. Async `LineSplitter` frames stdio JSON-RPC lines",
        "3. Dart 3 map patterns validate & route requests",
        "4. `stdout.writeln` replies while logs stay on `stderr`"
      ],
      "zh": [
        "1. `dart compile exe` 产出 5ms 启动原生可执行文件",
        "2. 异步 `LineSplitter` 逐行读取 JSON-RPC 请求",
        "3. Dart 3 Map 模式同步校验与分发",
        "4. `stdout` 返回规范响应，日志严格走 `stderr`"
      ]
    }
  },
  {
    "id": "bp-3-offline-sync-riverpod",
    "tag": "OFFLINE-FIRST",
    "tier": "free",
    "title": {
      "hu": "Offline-First Riverpod + SecureStorage + Idempotens Sor",
      "en": "Offline-First Riverpod + SecureStorage + Idempotent Queue",
      "zh": "离线优先 Riverpod + 安全密钥 + 幂等同步队列"
    },
    "summary": {
      "hu": "Keychain/Keystore BYOK kulcskezelés, Record `.family` 60s cache és kliens-UUID szinkronizáció.",
      "en": "OS Keychain BYOK secrets, Record `.family` timed caching, and idempotent client-UUID sync.",
      "zh": "系统钥匙串 BYOK 密钥保护、Record `.family` 热缓存与客户端 UUID 幂等同步。"
    },
    "manifest": "# pubspec.yaml\ndependencies:\n  flutter_riverpod: ^2.6.1\n  flutter_secure_storage: ^9.2.4\n  drift: ^2.24.0",
    "code": "// lib/agent_service.dart (offline_sync.dart)\nfinal class OfflineMutation {\n  const OfflineMutation({required this.clientUuid, required this.station, required this.tempC});\n  final String clientUuid;\n  final String station;\n  final int? tempC;\n  Map<String, Object?> toJson() => {'client_uuid': clientUuid, 'station': station, 'temp_c': tempC};\n}",
    "agentsMd": "# AGENTS.md — Mobile Security\n- Never store API keys in `SharedPreferences` or `--dart-define`; use `FlutterSecureStorage`.\n- Always generate idempotent `clientUuid` on-device for offline mutations.\n- Test offline & reconnect paths with `flutter test`.",
    "flow": {
      "hu": [
        "1. BYOK kulcs biztonságosan Keychain/Keystore-ban",
        "2. Offline módosítások kliens-UUID-val SQLite-ba kerülnek",
        "3. Optimista UI azonnal frissül (0 ms érzet)",
        "4. Hálózat visszatérésekor idempotens szinkron duplikáció nélkül"
      ],
      "en": [
        "1. BYOK secrets locked inside OS Keychain/Keystore",
        "2. Offline writes queue locally with client UUIDs",
        "3. Optimistic UI updates instantaneously",
        "4. Reconnect replays mutations idempotently with zero duplicates"
      ],
      "zh": [
        "1. BYOK 密钥安全锁进系统 Keychain/Keystore",
        "2. 离线写入携带客户端 UUID 落盘本地队列",
        "3. 乐观 UI 零延迟立即响应",
        "4. 恢复联网后幂等重放同步，绝不重复"
      ]
    }
  },
  {
    "id": "bp-4-pro-ondevice-simd-rag",
    "tag": "PRO · ON-DEVICE RAG",
    "tier": "pro",
    "title": {
      "hu": "[PRO] 100% Offline On-Device SIMD RAG + Sandboxed Isolate",
      "en": "[PRO] 100% Offline On-Device SIMD RAG + Sandboxed Isolate",
      "zh": "[PRO] 100% 离线端侧 SIMD RAG + 超时强杀沙箱 Isolate"
    },
    "summary": {
      "hu": "16-bájtra igazított `Float32x4List` zero-copy BLOB kereső + `Isolate.immediate` kemény időkorlátos homokozó.",
      "en": "16-byte aligned zero-copy `Float32x4List` SIMD RAG + `Isolate.immediate` timeout-caged execution.",
      "zh": "16 字节对齐零拷贝 `Float32x4List` 端侧 SIMD 检索与 `Isolate.immediate` 硬超时沙箱。"
    },
    "manifest": "# pubspec.yaml\ndependencies:\n  drift: ^2.24.0\n  sqlite3_flutter_libs: ^0.5.28",
    "code": "// lib/agent_service.dart (ondevice_rag.dart)\nimport 'dart:async';\nimport 'dart:isolate';\nimport 'dart:typed_data';\n\ndouble dotSimd(Float32x4List a, Float32x4List b) {\n  var s = Float32x4.zero();\n  for (var i = 0; i < a.length; i++) { s += a[i] * b[i]; }\n  return s.x + s.y + s.z + s.w;\n}\n\nFuture<List<(int, double)>> searchCaged(Float32x4List q, List<Float32x4List> docs) async {\n  final rp = ReceivePort();\n  final iso = await Isolate.spawn((SendPort sp) {\n    final hits = [for (var i = 0; i < docs.length; i++) (i, dotSimd(q, docs[i]))]..sort((a, b) => b.$2.compareTo(a.$2));\n    sp.send(hits.take(5).toList());\n  }, rp.sendPort);\n  try { return await rp.first.timeout(const Duration(seconds: 2)) as List<(int, double)>; }\n  on TimeoutException { iso.kill(priority: Isolate.immediate); rethrow; }\n  finally { rp.close(); }\n}",
    "agentsMd": "# AGENTS.md — On-Device RAG\n- Verify 16-byte alignment before calling `buffer.asFloat32x4List()`.\n- Always run vector scoring off the UI isolate to hold 120 FPS.\n- Kill runaway sandboxes via `iso.kill(priority: Isolate.immediate)`.",
    "flow": {
      "hu": [
        "1. SQLite BLOB 16-bájtos igazítással `Float32x4List`-té alakul",
        "2. Külön `Isolate.spawn` SIMD-del pontozza a dokumentumokat",
        "3. 2 mp-es kemény timeout + `Isolate.immediate` védőkapcsoló",
        "4. Top-5 találat jank nélkül jelenik meg a Flutter felületen"
      ],
      "en": [
        "1. Aligned SQLite BLOB maps to `Float32x4List` zero-copy",
        "2. Spawned Isolate scores corpus with hardware SIMD",
        "3. Hard 2s timeout + `Isolate.immediate` kills runaway jobs",
        "4. Top-5 citations render smoothly at 120 FPS"
      ],
      "zh": [
        "1. 16 字节对齐 SQLite BLOB 零拷贝转为 `Float32x4List`",
        "2. 独立 Isolate 硬件 SIMD 极速打分",
        "3. 2 秒硬超时触发 `Isolate.immediate` 瞬间熔断",
        "4. Top-5 溯源结果 120 FPS 丝滑呈现"
      ]
    }
  },
  {
    "id": "bp-5-pro-repo-auditor",
    "tag": "PRO · REPO AUDITOR",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Autonóm Dart & Flutter Repo Auditor (`package:analyzer`)",
      "en": "[PRO] Autonomous Dart & Flutter Repo Auditor (`package:analyzer`)",
      "zh": "[PRO] 自主 Dart & Flutter 仓库审计智能体"
    },
    "summary": {
      "hu": "Hivatalos `package:analyzer` AST biztonsági + `const` audit, iOS `PrivacyInfo.xcprivacy` és `dart analyze && flutter test` PR kapu.",
      "en": "Official `package:analyzer` AST scanner, App Store `PrivacyInfo` check, and `dart analyze && flutter test` gate.",
      "zh": "官方 `package:analyzer` AST 安全与性能扫描、iOS 隐私合规核查与 `dart analyze && flutter test` 门禁。"
    },
    "manifest": "# pubspec.yaml\ndev_dependencies:\n  analyzer: ^7.2.0\n  flutter_test: { sdk: flutter }",
    "code": "// lib/agent_service.dart (repo_auditor.dart)\nimport 'dart:io';\n\nFuture<({bool analyzeOk, bool testsOk, bool privacyOk})> auditRepo(String dir) async {\n  final (an, ts, priv) = await (\n    Process.run('dart', ['analyze', '--fatal-infos'], workingDirectory: dir),\n    Process.run('flutter', ['test', '--reporter=compact'], workingDirectory: dir),\n    File('$dir/ios/Runner/PrivacyInfo.xcprivacy').exists(),\n  ).wait;\n  return (analyzeOk: an.exitCode == 0, testsOk: ts.exitCode == 0, privacyOk: priv);\n}",
    "agentsMd": "# AGENTS.md — Autonomous Flutter Auditor\n- Walk AST via `package:analyzer` (never brittle regex) to flag `runInShell: true` and hardcoded keys.\n- Verify `PrivacyInfo.xcprivacy` and AI report buttons before store release.\n- Block merge until `dart analyze && flutter test` exits 0.",
    "flow": {
      "hu": [
        "1. Párhuzamos `Isolate` AST audit a `.dart` fájlokon",
        "2. iOS `PrivacyInfo.xcprivacy` és store-megfelelőség ellenőrzése",
        "3. `dart analyze --fatal-infos && flutter test` futtatása",
        "4. Zöld jelentés után automatikus PR vagy önjavító kör"
      ],
      "en": [
        "1. Parallel Isolate AST audit across all `.dart` files",
        "2. Verify iOS `PrivacyInfo.xcprivacy` & store compliance",
        "3. Run `dart analyze --fatal-infos && flutter test`",
        "4. Green checks clear PR or loop diagnostics for auto-fix"
      ],
      "zh": [
        "1. 多核 Isolate 运行官方 AST 全面扫描",
        "2. 自动校验 iOS `PrivacyInfo.xcprivacy` 商店合规",
        "3. 执行 `dart analyze --fatal-infos && flutter test`",
        "4. 全绿放行 PR，失败则精准回传触发自修复"
      ]
    }
  }
];
