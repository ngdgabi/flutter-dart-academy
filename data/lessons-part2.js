window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "28-impeller-60-120fps",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Impeller Renderelő, `RepaintBoundary` és 120 FPS Profilozás",
      "en": "Impeller Engine, `RepaintBoundary` & 120 FPS Profiling",
      "zh": "Impeller 渲染引擎、`RepaintBoundary` 与 120 FPS 性能调优"
    },
    "summary": {
      "hu": "Zárd `RepaintBoundary`-ba az élőben frissülő ágens-animációkat, hogy a statikus háttér ne rajzolódjon újra minden képkockán!",
      "en": "Isolate rapidly animating streaming widgets inside `RepaintBoundary` so static surroundings stay cached on GPU.",
      "zh": "用 `RepaintBoundary` 隔离高频刷新动画组件，让静态背景稳驻 GPU 缓存。"
    },
    "agenticNote": {
      "hu": "Élő LLM token-streamelés közben a `RepaintBoundary` drasztikusan csökkenti a mobil akkumulátor-fogyasztást!",
      "en": "During live LLM token streaming, `RepaintBoundary` dramatically lowers mobile GPU and battery drain!",
      "zh": "大模型流式吐字期间用 `RepaintBoundary` 可显著降低移动设备 GPU 与电量消耗！"
    },
    "code": "RepaintBoundary(\n  child: StreamingAgentBubble(stream: tokenStream),\n)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "gpu_layer",
            "v": "isolated Impeller texture layer"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az Impeller előre fordított shaderekkel megszünteti a shader-compilation akadásokat iOS-en és Androidon.",
          "en": "Impeller pre-compiles shaders ahead of time, eliminating first-run jank on iOS and Android.",
          "zh": "Impeller 预编译着色器，彻底消除 iOS/安卓首次动画掉帧。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "fps",
            "v": "120 FPS locked (< 4ms raster)"
          }
        ],
        "out": [
          "Raster thread: 2.1ms / 8.3ms budget"
        ],
        "explain": {
          "hu": "Csak a streamelő buborék festődik újra, a teljes chat-lista raszter-rétege érintetlen marad!",
          "en": "Only the streaming bubble repaints while the rest of the chat viewport stays cached!",
          "zh": "仅流式气泡局部重绘，其余视口内容直接复用 GPU 图层！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen teljesítményproblémát szüntet meg a Flutter új alapértelmezett `Impeller` renderelő motorja?",
        "en": "What classic rendering issue does Flutter's `Impeller` engine eliminate?",
        "zh": "Flutter 默认的 `Impeller` 引擎彻底消灭了哪类经典渲染卡顿？"
      },
      "opts": [
        {
          "hu": "Futásidejű shader-fordítási akadások (shader compilation jank)",
          "en": "Runtime shader compilation jank during first-time animations",
          "zh": "首次触发动画时的运行时着色器编译卡顿（Jank）"
        },
        {
          "hu": "Hálózati késleltetés",
          "en": "Network latency",
          "zh": "网络延迟"
        },
        {
          "hu": "SQLite zárolás",
          "en": "SQLite locks",
          "zh": "SQLite 锁"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az Impeller build időben előre lefordítja az összes Metal/Vulkan shadert a selymes 120 FPS-ért.",
        "en": "Impeller precompiles Metal and Vulkan shaders at build time for buttery 120 FPS.",
        "zh": "Impeller 在构建阶段预编译全部 Metal/Vulkan 着色器，实现丝滑 120 FPS。"
      }
    }
  },
  {
    "id": "29-dart-define-env",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Környezeti konfiguráció: `--dart-define-from-file`",
      "en": "Environment Config with `--dart-define-from-file`",
      "zh": "多环境配置：`--dart-define-from-file`"
    },
    "summary": {
      "hu": "Különítsd el a dev, staging és prod végpontokat tiszta `String.fromEnvironment` konstansokkal, titkok beégetése nélkül!",
      "en": "Switch dev, staging, and prod API base URLs cleanly using `String.fromEnvironment` and JSON env files.",
      "zh": "通过 `String.fromEnvironment` 与 JSON 配置文件优雅切换开发/预发/生产端点。"
    },
    "agenticNote": {
      "hu": "Soha ne tegyél fizetős privát LLM mesterkulcsot kliens `--dart-define`-ba — a kliens csak a saját backend proxy URL-jét kapja meg!",
      "en": "Never bake master LLM API keys into client `--dart-define` — point the Flutter app at your authenticated backend proxy!",
      "zh": "切勿将主大模型密钥打包进客户端 `--dart-define`，客户端仅配置受鉴权的后端代理地址！"
    },
    "code": "abstract final class AppConfig {\n  static const apiBaseUrl = String.fromEnvironment(\n    'API_BASE_URL',\n    defaultValue: 'http://127.0.0.1:8080',\n  );\n}\n// flutter build ipa --dart-define-from-file=env/prod.json",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "compile_const",
            "v": "String.fromEnvironment"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `String.fromEnvironment` fordítási idejű `const`, így a Dart tree-shaker kiejti a nem használt dev kódokat!",
          "en": "`String.fromEnvironment` is compile-time `const`, enabling tree-shaking of debug code in release builds!",
          "zh": "`String.fromEnvironment` 是编译期常量，Release 构建时自动 Tree-Shake 剔除调试分支！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "security",
            "v": "public URL only, zero master secrets"
          }
        ],
        "out": [
          "Built IPA with prod API_BASE_URL"
        ],
        "explain": {
          "hu": "Az `env/prod.json` a `.gitignore`-ban marad; a CI tölti be biztonságosan buildkor.",
          "en": "Keep `env/*.json` out of Git and inject public config cleanly in CI.",
          "zh": "环境文件加入 `.gitignore`，在 CI 构建期安全注入。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért NEM szabad privát OpenAI/Stripe titkos kulcsot tenni `--dart-define`-ba egy Flutter appban?",
        "en": "Why must you NEVER put private OpenAI or Stripe secret keys in `--dart-define` for a Flutter client?",
        "zh": "为什么绝不能把 OpenAI 或 Stripe 私钥写进 Flutter 客户端的 `--dart-define`？"
      },
      "opts": [
        {
          "hu": "Mert a fordítási konstansok egyszerűen kiolvashatók a lefordított APK/IPA/JS fájlból",
          "en": "Because compile-time constants can be extracted directly from the shipped APK/IPA/JS bundle",
          "zh": "因为编译期常量会明文打入 APK/IPA/JS 包，极易被逆向提取"
        },
        {
          "hu": "Mert a Dart nem támogatja a sztringeket",
          "en": "Dart doesn't support strings",
          "zh": "Dart 不支持字符串"
        },
        {
          "hu": "Mert lelassítja az appot",
          "en": "Slows down the app",
          "zh": "会拖慢应用"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A titkos kulcsok mindig szerveroldali proxy-ban (vagy a felhasználó saját helyi BYOK Keychain-jében) élnek!",
        "en": "Master secrets belong strictly on your backend proxy (or user-entered local BYOK Keychain)!",
        "zh": "主密钥只应驻留在后端代理，或由用户自行在本地安全输入 BYOK！"
      }
    }
  },
  {
    "id": "30-i18n-trilingual-l10n",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Többnyelvű (HU / EN / 中文) Lokalizáció `flutter_localizations`-szel",
      "en": "Trilingual (HU / EN / 中文) Localization with ARB & `l10n`",
      "zh": "三语国际化（HU / EN / 中文）：ARB 与 `l10n`"
    },
    "summary": {
      "hu": "Generálj típusos, fordítási időben ellenőrzött többnyelvű szövegeket `.arb` fájlokból `flutter gen-l10n` segítségével.",
      "en": "Generate compile-time type-safe trilingual strings from `.arb` files via `flutter gen-l10n`.",
      "zh": "用 `.arb` 与 `flutter gen-l10n` 生成编译期强类型三语本地化代码。"
    },
    "agenticNote": {
      "hu": "Ha egy ágens elgépeli a fordítási kulcsot (`l10n.warmst`), a `dart analyze` azonnal hibát dob még build előtt!",
      "en": "If an agent typos a localization key (`l10n.warmst`), `dart analyze` fails the build immediately!",
      "zh": "智能体拼错本地化键名时，`dart analyze` 会在构建前立刻报错！"
    },
    "code": "// Usage in Widget with generated AppLocalizations:\nfinal l10n = AppLocalizations.of(context)!;\nText(l10n.warmestStationReport('Park', -2));\n// HU: \"Legmelegebb: Park (-2°C)\" | EN: \"Warmest: Park (-2°C)\" | 中文: \"最温暖：Park (-2°C)\"",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "type_safe",
            "v": "generated method(String, int)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `gen-l10n` paraméterezett Dart metódusokat generál, beleértve a többesszámokat és dátumformátumokat is.",
          "en": "`gen-l10n` generates typed Dart methods supporting plurals, numbers, and locale-aware dates.",
          "zh": "`gen-l10n` 生成强类型方法，原生支持复数与地区格式。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "locales",
            "v": "hu, en, zh supported"
          }
        ],
        "out": [
          "Rendered trilingual UI seamlessly"
        ],
        "explain": {
          "hu": "Minden hiányzó fordítási kulcs figyelmeztetést ad `gen-l10n` futásakor.",
          "en": "Missing translations surface immediately during `flutter gen-l10n`.",
          "zh": "任何缺失的翻译词条在代码生成阶段立即暴露。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő előnye a `flutter gen-l10n` `.arb` rendszerének a kézi `Map<String, String>` szótárakkal szemben?",
        "en": "What is the key advantage of `flutter gen-l10n` `.arb` files over manual `Map<String, String>` lookups?",
        "zh": "`flutter gen-l10n` 相比手工维护 `Map<String, String>` 字典的最大优势是什么？"
      },
      "opts": [
        {
          "hu": "Fordítási idejű típus- és paraméter-ellenőrzés, nulla elgépelt kulcs futásidőben",
          "en": "Compile-time key and placeholder type checking with zero runtime typo bugs",
          "zh": "编译期校验词条键名与占位符类型，杜绝运行期拼写失误"
        },
        {
          "hu": "Automatikusan fordít internet nélkül",
          "en": "Auto-translates without AI",
          "zh": "离线自动翻译"
        },
        {
          "hu": "Kisebb betűméret",
          "en": "Smaller font size",
          "zh": "字体更小"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Teljes trilingvális minőségbiztosítás, amely tökéletesen illeszkedik a `dart analyze` kapuba.",
        "en": "Type-safe localization plugs right into your `dart analyze` quality gate.",
        "zh": "强类型本地化无缝融入 `dart analyze` 自动化质量门禁。"
      }
    }
  },
  {
    "id": "31-platform-channels-native",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Platform Channels & Pigeon: Típusos iOS/Android Híd",
      "en": "Platform Channels & Pigeon: Type-Safe Native Bridges",
      "zh": "Platform Channel 与 Pigeon：强类型原生桥接"
    },
    "summary": {
      "hu": "Hívj Swift (iOS/macOS) és Kotlin (Android) rendszer-API-kat típusbiztos, generált `Pigeon` interfészen keresztül.",
      "en": "Call Swift and Kotlin OS APIs cleanly through code-generated, type-safe `Pigeon` contracts.",
      "zh": "用 `Pigeon` 自动生成的强类型契约安全调用 Swift 与 Kotlin 原生系统能力。"
    },
    "agenticNote": {
      "hu": "A Pigeon megszünteti a törékeny `Map<dynamic, dynamic>` csatorna-hibákat biometrikus hitelesítésnél és helyi NPU hívásoknál!",
      "en": "Pigeon eliminates fragile untyped `MethodChannel` maps when calling CoreML/NNAPI or biometrics!",
      "zh": "Pigeon 彻底消灭调用端侧 NPU 或生物识别时的弱类型通道错误！"
    },
    "code": "// Pigeon generates Dart + Swift + Kotlin cleanly from one schema:\n@HostApi()\nabstract class DeviceNpuApi {\n  List<double> embedText(String text);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "codegen",
            "v": "Dart + Swift + Kotlin contracts"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen Dart `@HostApi()` fájlból generálja mindhárom nyelv pontos szignatúráját!",
          "en": "One Dart `@HostApi()` definition generates matching Dart, Swift, and Kotlin bindings!",
          "zh": "单份 Dart `@HostApi()` 定义同步生成三端严格一致的强类型接口！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "native_ai",
            "v": "Apple CoreML / Android NNAPI"
          }
        ],
        "out": [
          "Embedded text on-device NPU in 6ms"
        ],
        "explain": {
          "hu": "Ha megváltoztatod a paraméter típusát, mindhárom platform fordítója azonnal jelzi az eltérést.",
          "en": "Changing any argument type immediately flags mismatches across Dart, Swift, and Kotlin.",
          "zh": "任何参数签名变更都会在三端编译期同步告警。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen hibakategóriát szüntet meg a `Pigeon` a kézi `MethodChannel.invokeMethod('foo', {'a': 1})` hívásokhoz képest?",
        "en": "What bug class does `Pigeon` eliminate compared to manual `MethodChannel.invokeMethod('foo', {...})`?",
        "zh": "`Pigeon` 相比手写 `MethodChannel.invokeMethod` 消灭了哪类缺陷？"
      },
      "opts": [
        {
          "hu": "Elgépelt metódusnevek és futásidejű Dart ↔ Swift/Kotlin típus-eltérések",
          "en": "Misspelled method strings and runtime Dart ↔ Swift/Kotlin type mismatches",
          "zh": "方法名拼写错误以及 Dart 与 Swift/Kotlin 之间的运行时类型错配"
        },
        {
          "hu": "Hálózati hibák",
          "en": "HTTP errors",
          "zh": "网络错误"
        },
        {
          "hu": "CSS hibák",
          "en": "CSS bugs",
          "zh": "CSS 缺陷"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Flutter csapat hivatalos ajánlása minden nem-triviális natív pluginhoz a `Pigeon`!",
        "en": "The Flutter team officially recommends `Pigeon` for production native bridges.",
        "zh": "Flutter 官方强烈推荐在生产级原生桥接中使用 `Pigeon`。"
      }
    }
  },
  {
    "id": "32-app-store-compliance",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "App Store & Google Play Megfelelőség AI Appoknál",
      "en": "App Store & Google Play Compliance for AI Flutter Apps",
      "zh": "AI Flutter 应用上架 App Store 与 Google Play 合规要点"
    },
    "summary": {
      "hu": "Készítsd fel az alkalmazást a review-ra: Privacy Manifest (`PrivacyInfo.xcprivacy`), fióktörlés, tartalom-jelentés és IAP szabályok.",
      "en": "Ship cleanly through App Review: iOS `PrivacyInfo.xcprivacy`, in-app account deletion, AI report buttons, and IAP rules.",
      "zh": "一次通过双端审核：iOS 隐私清单、应用内注销账号、AI 内容举报与内购规范。"
    },
    "agenticNote": {
      "hu": "AI-generált tartalmat megjelenítő mobilappoknál a Google Play és Apple is kötelezővé teszi a beépített 'Jelentés / Flag' gombot!",
      "en": "Both Apple and Google Play require an in-app Report/Flag action on AI-generated content!",
      "zh": "苹果与 Google Play 均强制要求包含 AI 生成内容的应用内置内容举报按钮！"
    },
    "code": "// Required compliance checklist wired into Flutter settings:\nfinal complianceChecks = const [\n  'ios/Runner/PrivacyInfo.xcprivacy present',\n  'In-app account deletion flow active',\n  'AI output Flag/Report button rendered',\n  'No hardcoded secret keys in bundle',\n];",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "ios_rule",
            "v": "PrivacyInfo.xcprivacy API reasons"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az Apple elutasítja az appot, ha hiányzik a `PrivacyInfo.xcprivacy` a `UserDefaults`/időbélyeg API indoklásokkal.",
          "en": "Apple rejects uploads missing required-reason API declarations in `PrivacyInfo.xcprivacy`.",
          "zh": "缺少 `PrivacyInfo.xcprivacy` 隐私原因声明会直接被苹果机审拒稿。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "ai_policy",
            "v": "in-app report + clear disclaimer"
          }
        ],
        "out": [
          "Pre-submission compliance audit: 4/4 PASS"
        ],
        "explain": {
          "hu": "A beépített compliance-ellenőrzést az Autonóm Repo Auditor ágensed minden kiadás előtt lefuttatja!",
          "en": "Your Autonomous Repo Auditor verifies every compliance item automatically before release!",
          "zh": "自主仓库审计智能体可在每次发版前自动核检全部合规项！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik iOS fájl kötelező az App Store beküldéshez a 'Required Reason API'-k (pl. UserDefaults) deklarálására?",
        "en": "Which iOS file is mandatory for App Store submission to declare Required Reason APIs?",
        "zh": "提交 App Store 时必须包含哪个文件以声明受限隐私 API 用途？"
      },
      "opts": [
        {
          "hu": "`PrivacyInfo.xcprivacy`",
          "en": "`PrivacyInfo.xcprivacy`",
          "zh": "`PrivacyInfo.xcprivacy`"
        },
        {
          "hu": "`robots.txt`",
          "en": "`robots.txt`",
          "zh": "`robots.txt`"
        },
        {
          "hu": "`gradle.properties`",
          "en": "`gradle.properties`",
          "zh": "`gradle.properties`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Google Play Data Safety űrlap és az Apple `PrivacyInfo.xcprivacy` együtt biztosítják a gyors jóváhagyást.",
        "en": "Matching `PrivacyInfo.xcprivacy` with Play Console Data Safety avoids review rejections.",
        "zh": "同步对齐苹果隐私清单与 Google Play 数据安全声明可显著提速过审。"
      }
    }
  },
  {
    "id": "33-error-zones-crashlytics",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Globális Hibakezelés: `FlutterError.onError` & `PlatformDispatcher`",
      "en": "Global Error Boundaries: `FlutterError` & `PlatformDispatcher`",
      "zh": "全局错误防线：`FlutterError` 与 `PlatformDispatcher`"
    },
    "summary": {
      "hu": "Fogj el minden kezeletlen UI és aszinkron hibát PII-mentes telemetriával, fehér halálképernyő nélkül!",
      "en": "Capture every uncaught framework and async exception cleanly without white-screen crashes or PII leaks.",
      "zh": "全面捕获未处理框架与异步异常，上报脱敏遥测并呈现优雅降级界面。"
    },
    "agenticNote": {
      "hu": "A `PlatformDispatcher.instance.onError` elkapja az elszabadult `Future` hibákat is, a `ErrorWidget.builder` pedig barátságos kártyát mutat.",
      "en": "`PlatformDispatcher.instance.onError` catches uncaught async failures while `ErrorWidget.builder` renders graceful fallbacks.",
      "zh": "`PlatformDispatcher.instance.onError` 捕获漏网异步错误，`ErrorWidget.builder` 呈现友好降级视图。"
    },
    "code": "void setupErrorBoundaries() {\n  FlutterError.onError = (details) => reportSanitized(details.exception);\n  PlatformDispatcher.instance.onError = (err, stack) {\n    reportSanitized(err);\n    return true; // handled cleanly\n  };\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "ui_errors",
            "v": "FlutterError.onError hooked"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Elkap minden layout- és widget-építési hibát még mielőtt összetörné az élményt.",
          "en": "Captures every widget build and layout exception cleanly.",
          "zh": "捕获所有 Widget 构建与布局异常。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "async_errors",
            "v": "PlatformDispatcher.onError hooked"
          }
        ],
        "out": [
          "Global error boundaries active (PII scrubbed)"
        ],
        "explain": {
          "hu": "Mielőtt Sentry-be vagy Crashlytics-be küldenéd, mindig töröld a promptokban lévő személyes adatokat (PII)!",
          "en": "Always scrub user prompts and API headers before sending crash telemetry!",
          "zh": "上报崩溃日志前务必脱敏用户提示词与鉴权头信息！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik Flutter 3+ kampó kapja el a kezeletlen aszinkron (`Future`) hibákat globálisan?",
        "en": "Which modern Flutter 3+ hook catches uncaught async (`Future`) exceptions globally?",
        "zh": "Flutter 3+ 中哪个全局钩子负责捕获未处理的异步异常？"
      },
      "opts": [
        {
          "hu": "`PlatformDispatcher.instance.onError`",
          "en": "`PlatformDispatcher.instance.onError`",
          "zh": "`PlatformDispatcher.instance.onError`"
        },
        {
          "hu": "`window.onerror`",
          "en": "`window.onerror`",
          "zh": "`window.onerror`"
        },
        {
          "hu": "`try { runApp(); }`",
          "en": "`try { runApp(); }`",
          "zh": "`try { runApp(); }`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `FlutterError.onError` + `PlatformDispatcher.instance.onError` együtt lefedik az alkalmazás 100%-át.",
        "en": "`FlutterError.onError` plus `PlatformDispatcher.instance.onError` cover 100% of app failures.",
        "zh": "双钩子联手实现 100% 全应用异常兜底。"
      }
    }
  },
  {
    "id": "34-wasm-flutter-web",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Flutter Web + WasmGC (`flutter build web --wasm`)",
      "en": "Flutter Web Compiled to WebAssembly (`--wasm`)",
      "zh": "Flutter Web 编译为 WebAssembly（`--wasm`）"
    },
    "summary": {
      "hu": "Fordítsd a Dart 3.7 Flutter alkalmazásodat natív WasmGC bájtkódra 2x–3x gyorsabb webes sebességért!",
      "en": "Compile Dart 3.7 Flutter web apps directly to WasmGC for 2x–3x faster browser frame times.",
      "zh": "用 `--wasm` 将 Flutter Web 编译为 WasmGC，浏览器帧率性能提升 2–3 倍。"
    },
    "agenticNote": {
      "hu": "Használd a modern `package:web` + `dart:js_interop` párost a régi `dart:html` helyett, hogy a Wasm build zöld legyen!",
      "en": "Use `package:web` + `dart:js_interop` instead of legacy `dart:html` so `--wasm` compiles cleanly!",
      "zh": "用现代 `package:web` 替代旧 `dart:html`，确保 `--wasm` 顺利通过编译！"
    },
    "code": "// Modern Wasm-compatible build command:\n// flutter build web --wasm --release\n\nconst bool isWasm = bool.fromEnvironment('dart.tool.dart2wasm');\nvoid main() => print('Running on WasmGC: $isWasm');",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "wasm_flag",
            "v": "dart.tool.dart2wasm"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `dart.tool.dart2wasm` fordítási konstans jelzi, hogy a böngésző natív WebAssembly-ben futtatja-e az appot.",
          "en": "`dart.tool.dart2wasm` detects at compile time whether the app runs on WasmGC.",
          "zh": "`dart.tool.dart2wasm` 在编译期标识当前是否运行于 WasmGC。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "perf",
            "v": "Skwasm renderer + WasmGC"
          }
        ],
        "out": [
          "Running on WasmGC: true"
        ],
        "explain": {
          "hu": "Automatikus JS fallback gondoskodik a régebbi böngészők támogatásáról is!",
          "en": "Flutter automatically falls back to JS on older browsers without WasmGC.",
          "zh": "旧版浏览器自动无缝回退至 JS 产物，兼顾极速与兼容性。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik modern csomag váltotta le a régi `dart:html`-t a WasmGC kompatibilitás érdekében?",
        "en": "Which modern package replaced legacy `dart:html` to support Flutter Web `--wasm`?",
        "zh": "为支持 Flutter Web `--wasm`，哪个现代包替代了旧 `dart:html`？"
      },
      "opts": [
        {
          "hu": "`package:web` (és `dart:js_interop`)",
          "en": "`package:web` (with `dart:js_interop`)",
          "zh": "`package:web`（搭配 `dart:js_interop`）"
        },
        {
          "hu": "`dart:jquery`",
          "en": "`dart:jquery`",
          "zh": "`dart:jquery`"
        },
        {
          "hu": "`dart:io`",
          "en": "`dart:io`",
          "zh": "`dart:io`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `package:web` extension type-okra épül — nulla overhead és teljes Wasm támogatás!",
        "en": "`package:web` uses zero-cost extension types for full WasmGC compatibility.",
        "zh": "`package:web` 基于零开销扩展类型构建，完整支持 WasmGC。"
      }
    }
  },
  {
    "id": "35-golden-visual-regression",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Vizuális Regresszió-tesztelés Golden Képekkel",
      "en": "Visual Regression Testing with Golden Snapshots",
      "zh": "Golden 像素快照视觉回归测试"
    },
    "summary": {
      "hu": "Ellenőrizd pixel-pontossággal, hogy egy ágens-módosítás nem törte-e el a kártyák, sötét mód vagy kínai/magyar szövegek elrendezését!",
      "en": "Verify pixel-by-pixel that UI edits never break card alignment, dark mode, or HU/EN/中文 text wrapping!",
      "zh": "像素级核验界面改动绝不破坏深色模式与三语（HU/EN/中文）排版对齐！"
    },
    "agenticNote": {
      "hu": "A `matchesGoldenFile('goldens/weather_card.png')` megakadályozza a Flutter `RenderFlex overflow` sárga-fekete csíkokat élesben!",
      "en": "Golden tests catch `RenderFlex overflow` regressions automatically before any UI PR merges!",
      "zh": "Golden 测试在合并前自动抓出 `RenderFlex overflow` 溢出错位！"
    },
    "code": "testWidgets('WeatherCard matches golden in dark mode', (tester) async {\n  await tester.pumpWidget(MaterialApp(theme: darkTheme, home: const WeatherCard(station: 'Park', tempC: -2)));\n  await expectLater(find.byType(WeatherCard), matchesGoldenFile('goldens/weather_card.png'));\n});",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "golden",
            "v": "pixel-diff verified against baseline"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `flutter test --update-goldens` frissíti a referenciaképet; CI-ben minden váratlan pixel-eltérés piros lesz!",
          "en": "`flutter test --update-goldens` records baselines; CI fails on any unintended visual regression!",
          "zh": "`--update-goldens` 录制基线，CI 对任何意外像素偏移立即红灯阻断！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "ci",
            "v": "0 overflow errors, 0 visual diffs"
          }
        ],
        "out": [
          "Golden weather_card.png matched 100%"
        ],
        "explain": {
          "hu": "Kiváló kiegészítője a `dart analyze && flutter test` kapunak minden UI-gazdag alkalmazásnál.",
          "en": "Elevates `dart analyze && flutter test` to guarantee visual craft too.",
          "zh": "让自动化验证不仅保功能正确，更保视觉零退化。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik kapcsolóval frissíted a referencia Golden képeket szándékos design-módosítás után?",
        "en": "Which flag updates reference Golden snapshots after an intentional UI redesign?",
        "zh": "有意修改 UI 设计后，用哪个标志更新 Golden 基准快照？"
      },
      "opts": [
        {
          "hu": "`flutter test --update-goldens`",
          "en": "`flutter test --update-goldens`",
          "zh": "`flutter test --update-goldens`"
        },
        {
          "hu": "`flutter clean`",
          "en": "`flutter clean`",
          "zh": "`flutter clean`"
        },
        {
          "hu": "`dart format`",
          "en": "`dart format`",
          "zh": "`dart format`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Érdemes azonos OS/Docker környezetben generálni a goldeneket a betűtípus-renderelési eltérések elkerülésére.",
        "en": "Generate goldens on a consistent OS/CI image so font anti-aliasing matches reliably.",
        "zh": "建议在统一 CI 环境生成快照以避免跨系统字体渲染微差。"
      }
    }
  },
  {
    "id": "36-dependency-hygiene-pubspec",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`pubspec.yaml`, `pubspec.lock` és Minimális Függőségek",
      "en": "`pubspec.yaml`, `pubspec.lock` & Dependency Hygiene",
      "zh": "`pubspec.yaml`、`pubspec.lock` 与依赖精简治理"
    },
    "summary": {
      "hu": "Rögzíts reprodukálható buildet `pubspec.lock`-kal és ellenőrizd az elavult csomagokat `dart pub outdated`-del.",
      "en": "Guarantee reproducible builds with committed `pubspec.lock` and audit upgrades via `dart pub outdated`.",
      "zh": "提交 `pubspec.lock` 锁死可复现构建，定期用 `dart pub outdated` 审计依赖健康。"
    },
    "agenticNote": {
      "hu": "Alkalmazásnál (app) MINDIG commitold a `pubspec.lock` fájlt — így a CI, a csapat és az ágens pontosan ugyanazt a verziót futtatja!",
      "en": "Always commit `pubspec.lock` in applications so CI, developers, and coding agents share identical builds!",
      "zh": "应用项目务必提交 `pubspec.lock`，确保团队、CI 与智能体环境完全一致！"
    },
    "code": "# pubspec.yaml\nname: flutter_agent_academy\nenvironment:\n  sdk: ^3.7.0\ndependencies:\n  flutter: { sdk: flutter }\n  flutter_riverpod: ^2.6.1\n  go_router: ^14.8.0\n  http: ^1.3.0",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "sdk",
            "v": "Dart 3.7+ caret constraint"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `^3.7.0` engedi a visszafelé kompatibilis 3.x javításokat, de blokkolja a törő 4.0-t.",
          "en": "`^3.7.0` accepts safe 3.x updates while blocking breaking 4.0 jumps.",
          "zh": "`^3.7.0` 接受向后兼容小版本更新，阻断破坏性大版本。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "lean",
            "v": "minimal audited dependencies"
          }
        ],
        "out": [
          "Got dependencies! (pubspec.lock verified)"
        ],
        "explain": {
          "hu": "Kevesebb függőség = gyorsabb `flutter test`, kisebb APK/IPA és szűkebb támadási felület.",
          "en": "Fewer dependencies mean faster builds, smaller bundles, and a tighter security footprint.",
          "zh": "依赖越精简，构建越快、包体越小、安全攻击面越窄。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Be kell-e commitolni a `pubspec.lock` fájlt egy Flutter alkalmazás (app) Git tárolójába?",
        "en": "Should you commit `pubspec.lock` into Git for a Flutter application?",
        "zh": "Flutter 应用项目是否应该将 `pubspec.lock` 提交到 Git？"
      },
      "opts": [
        {
          "hu": "Igen — reprodukálható, konzisztens buildeket garantál minden gépen és CI-ben",
          "en": "Yes — guarantees reproducible builds across every developer machine and CI",
          "zh": "应该——确保每台开发机与 CI 构建完全可复现"
        },
        {
          "hu": "Soha",
          "en": "Never",
          "zh": "绝不提交"
        },
        {
          "hu": "Csak iOS-hez",
          "en": "iOS only",
          "zh": "仅限 iOS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Alkalmazásoknál commitold; publikus pub.dev könyvtáraknál hagyd ki.",
        "en": "Commit `pubspec.lock` for apps; omit it for published reusable libraries.",
        "zh": "应用项目提交 `pubspec.lock`，开源公共库则忽略。"
      }
    }
  },
  {
    "id": "37-gemini-openai-dart-client",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "LLM Streaming & Tool Calling Dart/Flutter Kliensben",
      "en": "LLM Streaming & Tool Calling in Dart & Flutter",
      "zh": "Dart/Flutter 对接大模型流式输出与工具调用"
    },
    "summary": {
      "hu": "Köss be Gemini, OpenAI vagy helyi LM Studio SSE streamet tiszta `Stream<AgentChunk>` interfész mögé!",
      "en": "Connect Gemini, OpenAI, or local LM Studio SSE streams behind a clean `Stream<AgentChunk>` repository.",
      "zh": "在统一 `Stream<AgentChunk>` 抽象后接入 Gemini、OpenAI 或本地 LM Studio 流式输出。"
    },
    "agenticNote": {
      "hu": "A `sealed class AgentChunk` tisztán elválasztja a `TextDelta`, `ToolCallRequest` és `Done` eseményeket a Flutter UI-ban!",
      "en": "`sealed class AgentChunk` cleanly separates `TextDelta`, `ToolCallRequest`, and `Done` events in your UI!",
      "zh": "`sealed class AgentChunk` 在界面层清晰拆分文本增量、工具调用与完成事件！"
    },
    "code": "sealed class AgentChunk {}\nfinal class TextDelta extends AgentChunk { final String text; TextDelta(this.text); }\nfinal class ToolRequest extends AgentChunk { final String name; final Map<String, Object?> args; ToolRequest(this.name, this.args); }\nfinal class TurnDone extends AgentChunk {}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "text_delta",
            "v": "streams smoothly to chat bubble"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden `TextDelta` azonnal megjelenik a `StreamingAgentBubble` widgetben.",
          "en": "Each `TextDelta` appends live to the active chat bubble.",
          "zh": "每条 `TextDelta` 即时追加至当前聊天气泡。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "tool_req",
            "v": "triggers local/MCP tool cleanly"
          }
        ],
        "out": [
          "ToolRequest(weather_report) -> executing..."
        ],
        "explain": {
          "hu": "A `ToolRequest` elindítja a típusos eszközt és kis tool-jelvényt mutat a felhasználónak!",
          "en": "`ToolRequest` runs the typed tool and displays an inline tool-status pill in the UI!",
          "zh": "`ToolRequest` 执行强类型工具并在界面展示精巧的工具状态徽章！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért előnyös `sealed class AgentChunk` használata egy sima `Stream<String>`-hez képest ágens alkalmazásban?",
        "en": "Why model streaming LLM responses as `sealed class AgentChunk` instead of plain `Stream<String>`?",
        "zh": "为什么智能体应用要用 `sealed class AgentChunk` 而非纯 `Stream<String>`？"
      },
      "opts": [
        {
          "hu": "Típusosan megkülönbözteti a szöveg-tokeneket, tool-hívásokat és befejezés/hiba eseményeket",
          "en": "Explicitly separates text deltas, tool calls, and completion/error events in one exhaustive stream",
          "zh": "在同一条穷举流中强类型区分文本增量、工具调用与完成/错误事件"
        },
        {
          "hu": "Kevesebb bájtot küld",
          "en": "Sends fewer bytes",
          "zh": "传输字节更少"
        },
        {
          "hu": "Nincs szükség internetre",
          "en": "Needs no network",
          "zh": "无需联网"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így a Flutter UI élőben tudja megjeleníteni a 'Checking Weather Sensors...' tool-kártyát a válasz közben!",
        "en": "This lets your Flutter UI render rich inline tool cards right alongside streamed text!",
        "zh": "这让 Flutter 界面能在流式文字旁实时呈现丰富的内联工具状态卡片！"
      }
    }
  },
  {
    "id": "38-structured-json-schema-dart",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Strukturált LLM JSON Validáció Dart 3 Mintákkal",
      "en": "Validating Structured LLM JSON with Dart 3 Patterns",
      "zh": "用 Dart 3 模式匹配严格校验大模型 JSON"
    },
    "summary": {
      "hu": "Alakítsd át a modell nyers JSON válaszát típusos `Result<ToolInput>`-tá és adj pontos hiba-visszacsatolást retry-hoz!",
      "en": "Parse raw LLM JSON into `Result<ToolInput>` via Dart 3 map patterns with crisp repair feedback on errors.",
      "zh": "用 Dart 3 Map 模式将原始 JSON 解析为 `Result<ToolInput>`，失败时返回精准纠错提示。"
    },
    "agenticNote": {
      "hu": "A `when (temp == null || (temp >= -90 && temp <= 65))` pattern guard egyszerre ellenőrzi a típust ÉS az üzleti tartományt!",
      "en": "A pattern `when` guard checks both type and domain bounds in a single readable line!",
      "zh": "模式 `when` 守卫一行同步核验类型与业务值域边界！"
    },
    "code": "Result<Station> parseLlmStation(Object? json) => switch (json) {\n  {'station': String s, 'temp_c': int? t} when s.isNotEmpty && (t == null || (t >= -90 && t <= 65)) =>\n    Ok(Station(s, t)),\n  _ => Err('Expected {station: non-empty String, temp_c: int? in -90..65}'),\n};",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "guard",
            "v": "non-empty name + null or [-90, 65]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `when` őrfeltétel elfogadja az offline `null`-t és a `0°C`-t, de elutasítja az üres nevet vagy a `999°C` hallucinációt!",
          "en": "The `when` guard accepts offline `null` and `0°C` while rejecting empty names and `999°C` hallucinations!",
          "zh": "`when` 守卫放行离线 `null` 与 `0°C`，同时拒绝空名称和 `999°C` 幻觉数值！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "repair",
            "v": "self-documenting Err schema hint"
          }
        ],
        "out": [
          "Ok(Station('Hill', 0))"
        ],
        "explain": {
          "hu": "Az `Err(...)` üzenet pontosan megmondja az LLM-nek, mit kell javítania a következő körben.",
          "en": "The `Err(...)` string gives the LLM exact schema instructions for auto-repair.",
          "zh": "`Err(...)` 直接告诉大模型下一轮该如何修正。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza `parseLlmStation({'station': 'Hill', 'temp_c': 0})`?",
        "en": "What does `parseLlmStation({'station': 'Hill', 'temp_c': 0})` return?",
        "zh": "`parseLlmStation({'station': 'Hill', 'temp_c': 0})` 返回什么？"
      },
      "opts": [
        {
          "hu": "`Ok(Station('Hill', 0))`",
          "en": "`Ok(Station('Hill', 0))`",
          "zh": "`Ok(Station('Hill', 0))`"
        },
        {
          "hu": "`Err(...)`",
          "en": "`Err(...)`",
          "zh": "`Err(...)`"
        },
        {
          "hu": "`null`",
          "en": "`null`",
          "zh": "`null`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`0` egész szám és `-90..65` tartományban van — pontosan `Ok(Station('Hill', 0))`!",
        "en": "`0` is an `int` inside `-90..65`, yielding `Ok(Station('Hill', 0))`!",
        "zh": "`0` 位于合法整型区间内，精确返回 `Ok(Station('Hill', 0))`！"
      }
    }
  },
  {
    "id": "39-on-device-vector-search",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "On-Device Vektor-keresés: `Isolate.run` + `Float32x4List`",
      "en": "On-Device Vector Retrieval: `Isolate.run` + `Float32x4List`",
      "zh": "端侧离线向量检索：`Isolate.run` + `Float32x4List`"
    },
    "summary": {
      "hu": "Keresd meg a Top-K legrelevánsabb jegyzetet 100%-ban offline a felhasználó telefonján 0 ms hálózati késleltetéssel!",
      "en": "Rank Top-K notes 100% offline right on the user's phone with zero network round-trip and zero UI jank!",
      "zh": "零网络往返、零界面掉帧，在用户手机本地 100% 离线召回 Top-K 相关笔记！"
    },
    "agenticNote": {
      "hu": "A `Float32x4List` SIMD + `Isolate.run()` kombóval privát Flutter jegyzet- és tudás-ágensek repülőgép módban is működnek!",
      "en": "Combining `Float32x4List` SIMD with `Isolate.run()` lets private Flutter knowledge agents work even in Airplane Mode!",
      "zh": "SIMD 叠加后台 Isolate 让隐私 Flutter 知识智能体在飞行模式下依然秒速响应！"
    },
    "code": "Future<List<(int id, double score)>> topKOffline(Float32x4List q, List<Float32x4List> docs, int k) {\n  return Isolate.run(() {\n    final scored = [for (var i = 0; i < docs.length; i++) (i, dotSimd(q, docs[i]))];\n    scored.sort((a, b) => b.$2.compareTo(a.$2));\n    return scored.take(k).toList();\n  });\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "isolate",
            "v": "offloaded off 120 FPS UI thread"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A keresés háttér-szálon fut, így a görgetés és a gépelés vajpuha marad.",
          "en": "Scoring executes on a background Isolate so scrolling stays locked at 120 FPS.",
          "zh": "相似度打分在后台 Isolate 执行，界面滚动始终丝滑。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "record_sort",
            "v": "sorted by score descending"
          }
        ],
        "out": [
          "[(42, 0.96), (17, 0.91)]"
        ],
        "explain": {
          "hu": "Normált embeddingeknél a SIMD `dotSimd` egyenlő a koszinusz-hasonlósággal — villámgyors!",
          "en": "For unit-normalized embeddings, SIMD dot product equals exact cosine similarity!",
          "zh": "对于单位归一化向量，SIMD 点积即精确余弦相似度，速度极快！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért elég egyszerű skalárszorzat (`dotSimd`) a koszinusz-hasonlósághoz, ha az embeddingek előre normáltak (L2 norm = 1)?",
        "en": "Why does a plain dot product equal cosine similarity when embeddings are pre-normalized (L2 norm = 1)?",
        "zh": "当向量已提前做 L2 单位归一化时，为何直接算点积就等于余弦相似度？"
      },
      "opts": [
        {
          "hu": "Mert a nevező (`||a|| * ||b|| = 1 * 1 = 1`), így megspóroljuk a drága négyzetgyököt és osztást",
          "en": "Because the denominator `||a|| * ||b||` equals `1`, skipping expensive `sqrt` and division",
          "zh": "分母模长乘积恒为 `1`，省去昂贵的开方与除法运算"
        },
        {
          "hu": "Mert a koszinusz mindig 1",
          "en": "Cosine is always 1",
          "zh": "余弦恒为 1"
        },
        {
          "hu": "Csak becslés",
          "en": "Just a rough guess",
          "zh": "只是近似"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Előre normált vektorok + `Float32x4List` SIMD = 2–3x gyorsabb on-device RAG keresés!",
        "en": "Pre-normalized vectors + `Float32x4List` SIMD cut on-device RAG latency by 2–3x!",
        "zh": "预归一化叠加 SIMD 让端侧 RAG 检索再提速 2–3 倍！"
      }
    }
  },
  {
    "id": "40-offline-sync-queue",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Offline-First Szinkronizációs Sor (Optimistic UI)",
      "en": "Offline-First Sync Queue & Optimistic UI",
      "zh": "离线优先同步队列与乐观界面更新"
    },
    "summary": {
      "hu": "Mentsd helyben az új méréseket és ágens-utasításokat offline módban, majd szinkronizáld idempotens UUID-val visszatéréskor!",
      "en": "Persist mutations locally when offline and replay them with idempotent client UUIDs once connectivity returns.",
      "zh": "断网时本地落盘并用幂等客户端 UUID 在恢复联网后可靠重放同步。"
    },
    "agenticNote": {
      "hu": "Az idempotens kliens UUID garantálja, hogy fluktuáló metró-hálózaton sem duplikálódik egyetlen ágens-üzenet sem!",
      "en": "Idempotent client UUIDs prevent duplicate agent messages across flaky subway networks!",
      "zh": "客户端幂等 UUID 确保在地铁弱网重连下绝不重复发送智能体指令！"
    },
    "code": "final class PendingMutation {\n  const PendingMutation({required this.clientUuid, required this.station, required this.tempC});\n  final String clientUuid;\n  final String station;\n  final int? tempC;\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "idempotency",
            "v": "UUID v7 generated on device"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kliens oldalon generált UUID a szerver `ON CONFLICT (client_uuid) DO NOTHING` kulcsával párosul.",
          "en": "The device-generated UUID pairs with server-side `ON CONFLICT (client_uuid) DO NOTHING`.",
          "zh": "端侧生成的 UUID 与服务端幂等唯一键无缝契合。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "null_safe",
            "v": "tempC: int? survives offline queue"
          }
        ],
        "out": [
          "Queued offline mutation -> synced on reconnect"
        ],
        "explain": {
          "hu": "A felhasználó azonnal látja az optimista frissítést internet nélkül is.",
          "en": "Users enjoy instant optimistic UI responsiveness even completely offline.",
          "zh": "即便完全离线，用户也能享受即时响应的乐观交互体验。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért generálunk `clientUuid`-t még offline állapotban az eszközön minden elküldendő művelethez?",
        "en": "Why generate a `clientUuid` on-device while offline for every queued mutation?",
        "zh": "为什么要在设备离线阶段就为每条待同步变更生成 `clientUuid`？"
      },
      "opts": [
        {
          "hu": "Idempotens szerver-újrapróbálkozás: ha a válasz elvész, az újraküldés nem hoz létre duplikátumot",
          "en": "Enables idempotent retries so resending after a dropped ACK never creates duplicates",
          "zh": "支持服务端幂等去重，丢包重传绝不产生重复记录"
        },
        {
          "hu": "Titkosítja az üzenetet",
          "en": "Encrypts the payload",
          "zh": "加密消息"
        },
        {
          "hu": "Helyettesíti a jelszót",
          "en": "Replaces passwords",
          "zh": "替代密码"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az offline-first + idempotens UUID minta elengedhetetlen minden mobil AI és IoT Flutter alkalmazásban.",
        "en": "Offline-first queues plus idempotent UUIDs make mobile AI and IoT apps feel rock-solid.",
        "zh": "离线队列加幂等 UUID 是高品质移动 AI 与物联网应用的标配。"
      }
    }
  },
  {
    "id": "41-riverpod-family-dispose",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Riverpod `.family` Record kulcsokkal és `keepAlive` cache",
      "en": "Riverpod `.family` with Record Keys & Timed Cache",
      "zh": "Riverpod `.family` 复合 Record 键与定时保活缓存"
    },
    "summary": {
      "hu": "Paraméterezz providereket Dart 3 Recorddal `(station: 'Hill', hours: 24)` és tartsd melegen a cache-t 60 másodpercig!",
      "en": "Parameterize Riverpod providers with typed Dart 3 Records and cache results for 60s via `ref.keepAlive()`.",
      "zh": "用强类型 Dart 3 Record 作为 `.family` 参数键，并结合 `ref.keepAlive()` 实现 60 秒热缓存。"
    },
    "agenticNote": {
      "hu": "Ha a felhasználó visszalép majd újra megnyitja a kártyát 10 mp múlva, 0 új LLM/API hívás történik!",
      "en": "Navigating back and returning within 60s serves cached results instantly with zero extra API calls!",
      "zh": "60 秒内返回重进页面直接命中热缓存，零多余 API 消耗！"
    },
    "code": "final stationProvider = FutureProvider.autoDispose.family<int?, ({String code, int hours})>((ref, args) async {\n  final link = ref.keepAlive();\n  final timer = Timer(const Duration(seconds: 60), link.close);\n  ref.onDispose(timer.cancel);\n  return fetchAvg(args.code, args.hours);\n});",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "key",
            "v": "Record value-equality key!"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Record automatikus `==` egyenlősége miatt `(code: 'HILL', hours: 24)` nem okoz végtelen újraépítést `.family`-ben!",
          "en": "Records' built-in value equality prevents infinite rebuild loops in `.family` providers!",
          "zh": "Record 原生按值相等彻底避免 `.family` 陷入无限重建死循环！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "ttl",
            "v": "60s cached then auto-disposed"
          }
        ],
        "out": [
          "Cached ('HILL', 24h) for 60s -> 0 duplicate fetches"
        ],
        "explain": {
          "hu": "A `ref.onDispose(timer.cancel)` tisztán takarítja az időzítőt.",
          "en": "`ref.onDispose(timer.cancel)` keeps memory spotless.",
          "zh": "`ref.onDispose(timer.cancel)` 自动收尾定时器零泄漏。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért ideális egy Dart 3 Record a Riverpod `.family` több-paraméteres kulcsának egy sima `List` vagy `Map` helyett?",
        "en": "Why is a Dart 3 Record ideal as a Riverpod `.family` multi-parameter key instead of a `List` or `Map`?",
        "zh": "为什么 Dart 3 Record 比 `List`/`Map` 更适合做 Riverpod `.family` 复合键？"
      },
      "opts": [
        {
          "hu": "Mert értékalapú `==` és `hashCode` tartozik hozzá — egy új `List` minden `build`-ben más kulcs lenne!",
          "en": "Because Records have value equality (`==`) — a new `List` literal creates a new key every `build()`!",
          "zh": "因为 Record 按值相等——每次 `build()` 新建 `List` 会导致键变化引发无限请求！"
        },
        {
          "hu": "Mert a Map nem támogatja a sztringet",
          "en": "Maps don't support strings",
          "zh": "Map 不支持字符串"
        },
        {
          "hu": "Mert gyorsabb a JSON",
          "en": "Faster JSON",
          "zh": "JSON 更快"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a klasszikus Riverpod `.family` csapda — a Dart 3 Record teljesen megszüntette!",
        "en": "Dart 3 Records completely solved the classic Riverpod `.family` key equality trap!",
        "zh": "Dart 3 Record 彻底终结了经典的 Riverpod `.family` 键相等陷阱！"
      }
    }
  },
  {
    "id": "42-custom-painter-charts",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`CustomPainter` Élő Hőmérséklet- és Token-grafikon",
      "en": "`CustomPainter` for Live Telemetry & Agent Sparklines",
      "zh": "`CustomPainter` 绘制 120 FPS 实时温度与指标折线图"
    },
    "summary": {
      "hu": "Rajzolj egyedi 120 FPS sparkline grafikonokat közvetlenül a Flutter Canvas-ra, ahol az offline `null` szakaszok láthatóan megszakadnak!",
      "en": "Paint crisp 120 FPS telemetry sparklines directly onto Flutter's Canvas, breaking the path honestly on offline `null` gaps.",
      "zh": "直接在 Canvas 上绘制 120 FPS 遥测折线图，并在离线 `null` 处如实断线。"
    },
    "agenticNote": {
      "hu": "A `null` mérésnél `path.moveTo(...)` új szakaszt kezd (nem húz hamis vonalat 0°C-ra!) — őszinte adatvizualizáció!",
      "en": "Breaking the `Path` on `null` readings instead of plotting `0°C` keeps telemetry charts 100% honest!",
      "zh": "遇到 `null` 时断开路径而非错误连线至 `0°C`，保证数据可视化绝对真实！"
    },
    "code": "void drawSeries(Canvas canvas, List<int?> temps, Paint paint) {\n  final path = Path();\n  var penDown = false;\n  for (var i = 0; i < temps.length; i++) {\n    final t = temps[i];\n    if (t == null) { penDown = false; continue; }\n    if (!penDown) { path.moveTo(i * 20.0, 50.0 - t); penDown = true; }\n    else { path.lineTo(i * 20.0, 50.0 - t); }\n  }\n  canvas.drawPath(path, paint);\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "null_gap",
            "v": "penDown = false (lifts pen on offline!)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha `t == null`, felemeljük a tollat (`penDown = false`), így látható rés marad az offline időszakban — sosem rajzol hamis 0°C-t!",
          "en": "Lifting the pen (`penDown = false`) on `null` shows an honest gap instead of a false dip to `0°C`!",
          "zh": "遇到离线 `null` 时抬笔留白，绝不画向 `0°C` 伪造虚假回暖！"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "impeller",
            "v": "single GPU drawPath call"
          }
        ],
        "out": [
          "Rendered honest gap-aware sparkline"
        ],
        "explain": {
          "hu": "Egyetlen GPU `drawPath` rajzolás 120 FPS-en.",
          "en": "Renders in a single hardware-accelerated `drawPath` pass.",
          "zh": "单次硬件加速 `drawPath` 丝滑渲染。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan jelenít meg helyesen egy hőmérsékleti vonaldiagram egy offline (`null`) mérést?",
        "en": "How should a temperature line chart render an offline (`null`) reading?",
        "zh": "温度折线图遇到离线 `null` 读数应如何正确呈现？"
      },
      "opts": [
        {
          "hu": "Megszakítja a vonalat (rés) — sosem helyettesíti 0°C-val",
          "en": "Breaks the line with a visible gap — never plots `0°C`",
          "zh": "断开折线留出空白，绝不画成 0°C"
        },
        {
          "hu": "0°C-ra húzza le a vonalat",
          "en": "Plots a spike to 0°C",
          "zh": "画到 0°C"
        },
        {
          "hu": "Törli az egész diagramot",
          "en": "Erases the whole chart",
          "zh": "清空整张图"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `penDown = false` minta az egész akadémia `null` vs `0°C` elvét viszi át a vizuális rétegbe!",
        "en": "Lifting the pen carries the `null` vs `0°C` discipline straight into visual craft!",
        "zh": "抬笔断线将 `null` 与 `0°C` 的工程严谨贯彻到可视化每一像素！"
      }
    }
  },
  {
    "id": "43-ci-github-actions-flutter",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "CI/CD Automatizálás: `dart format`, `dart analyze`, `flutter test`",
      "en": "CI/CD Quality Pipeline: Format, Analyze & Test",
      "zh": "CI/CD 质量流水线：格式化、静态分析与测试"
    },
    "summary": {
      "hu": "Állíts be gyors GitHub Actions kaput, amely minden PR-nél ellenőrzi a formázást, elemzőt és teszteket.",
      "en": "Configure a fast GitHub Actions workflow checking formatting, analyzer rules, and widget tests on every PR.",
      "zh": "配置高速 GitHub Actions 门禁，在每次 PR 自动验证格式、分析器与全部测试。"
    },
    "agenticNote": {
      "hu": "Ugyanezt a 3 parancsot kapja meg az `AGENTS.md` is — így a lokális önjavító ágens és a távoli CI 100%-ban azonos!",
      "en": "Putting the exact same 3 commands in `AGENTS.md` aligns your local coding agent with remote CI 100%!",
      "zh": "将完全相同的三条命令写入 `AGENTS.md`，让本地智能体与远端 CI 标准百分百对齐！"
    },
    "code": "# Deterministic 3-step verification gate:\n# 1) dart format --output=none --set-exit-if-changed .\n# 2) dart analyze --fatal-infos\n# 3) flutter test --reporter=compact",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "gate_1",
            "v": "dart format check"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Garantálja az egységes Dart 3.7 tall-style formázást minden fájlban.",
          "en": "Enforces consistent Dart 3.7 formatting across every file.",
          "zh": "全仓库强制统一 Dart 3.7 格式化规范。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "gate_2_3",
            "v": "dart analyze --fatal-infos && flutter test"
          }
        ],
        "out": [
          "No issues found! · +54: All tests passed!"
        ],
        "explain": {
          "hu": "Nulla lint figyelmeztetés + 100% zöld unit/widget teszt = biztonságos merge.",
          "en": "Zero analyzer issues + 100% green unit & widget tests = safe merge.",
          "zh": "零分析告警加全绿单元与 Widget 测试方可安全合入。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ér el a `--fatal-infos` zászló a `dart analyze --fatal-infos` parancsban?",
        "en": "What does `--fatal-infos` do in `dart analyze --fatal-infos`?",
        "zh": "`dart analyze --fatal-infos` 中的 `--fatal-infos` 起什么作用？"
      },
      "opts": [
        {
          "hu": "Még az info-szintű lint figyelmeztetések (pl. `unawaited_futures`) is sikertelen kilépési kódot adnak",
          "en": "Makes even info-level lints (like `unawaited_futures`) exit non-zero in CI",
          "zh": "连 info 级 Lint 提示（如漏 `await`）也会返回非零失败退出码"
        },
        {
          "hu": "Elrejti az infókat",
          "en": "Hides info messages",
          "zh": "隐藏提示"
        },
        {
          "hu": "Kijavítja a kódot",
          "en": "Auto-fixes code",
          "zh": "自动改代码"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így egyetlen ágens-PR sem tudja megkerülni a projekt lint szabályait!",
        "en": "Ensures no human or agent PR ever bypasses your `analysis_options.yaml` rules.",
        "zh": "确保任何人工或智能体 PR 都无法绕过静态检查规则。"
      }
    }
  },
  {
    "id": "44-animations-implicit-hero",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Mikrointerakciók: `AnimatedSwitcher` és `TweenAnimationBuilder`",
      "en": "Micro-Interactions: `AnimatedSwitcher` & Implicit Motion",
      "zh": "精致微交互：`AnimatedSwitcher` 与隐式动效"
    },
    "summary": {
      "hu": "Készíts selymes állapot-átmeneteket (Loading → Warmest Winner → Outage) manuális `AnimationController` boilerplate nélkül!",
      "en": "Animate state transitions (Loading → Warmest → Outage) smoothly without manual `AnimationController` boilerplate.",
      "zh": "无需手写 `AnimationController`，轻松实现丝滑状态过渡动效。"
    },
    "agenticNote": {
      "hu": "A `ValueKey` megadása az `AnimatedSwitcher` gyermekén garantálja, hogy a Flutter felismerje az új hőmérsékletet és áttűnéssel frissítsen!",
      "en": "Giving the child a `ValueKey` lets `AnimatedSwitcher` cross-fade smoothly whenever the winner changes!",
      "zh": "为子组件绑定 `ValueKey`，冠军站点变化时自动平滑淡入淡出切换！"
    },
    "code": "AnimatedSwitcher(\n  duration: const Duration(milliseconds: 240),\n  child: Text(\n    label,\n    key: ValueKey(label),\n    style: Theme.of(context).textTheme.headlineSmall,\n  ),\n)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "duration",
            "v": "240ms crisp micro-interaction"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A 200–250 ms-os átmenet reszponzív és prémium érzetet ad anélkül, hogy lassítaná a felhasználót.",
          "en": "200–250 ms transitions feel responsive and tactile without slowing users down.",
          "zh": "200–250ms 过渡既精致顺滑又绝不拖慢操作节奏。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "key",
            "v": "ValueKey(label) triggers transition"
          }
        ],
        "out": [
          "Cross-faded: Hill (-7°C) -> Park (-2°C)"
        ],
        "explain": {
          "hu": "`ValueKey(label)` nélkül az `AnimatedSwitcher` azt hinné, ugyanaz a `Text` widget maradt, és nem animálna!",
          "en": "Without `ValueKey(label)`, `AnimatedSwitcher` sees the same `Text` type and skips animating!",
          "zh": "不加 `ValueKey(label)` 时组件类型相同，动画不会触发！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező `ValueKey(label)` az `AnimatedSwitcher` `Text` gyermekén, ha két különböző szöveg között animálsz?",
        "en": "Why is `ValueKey(label)` required on the `Text` child of `AnimatedSwitcher` when switching strings?",
        "zh": "用 `AnimatedSwitcher` 在两段文字间切换时为何必须给 `Text` 加 `ValueKey`？"
      },
      "opts": [
        {
          "hu": "Mert azonos widget-típusnál (`Text` → `Text`) csak a `Key` változása jelzi az új tartalmat",
          "en": "When the widget type (`Text`) stays the same, only a changed `Key` triggers the transition",
          "zh": "同为 `Text` 类型时，只有 `Key` 发生变化才会触发切换动效"
        },
        {
          "hu": "Mert különben fordítási hiba",
          "en": "Compile error otherwise",
          "zh": "否则编译报错"
        },
        {
          "hu": "Színt állít be",
          "en": "Sets text color",
          "zh": "用于设色"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kis, elegáns Flutter részlet, ami azonnal professzionálisabbá teszi az alkalmazást.",
        "en": "A tiny Flutter detail that elevates every live telemetry and AI status transition.",
        "zh": "这个小细节瞬间让所有实时状态切换更具高级质感。"
      }
    }
  },
  {
    "id": "45-weather-capstone",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather Report Capstone: Sound `int?` (`null` vs `0°C`) Dart 3-ban",
      "en": "Weather Report Capstone: Sound `int?` (`null` vs `0°C`) in Dart 3",
      "zh": "气象站综合实战：Dart 3 健全空安全 `int?` 区分 `null` 与 `0°C`"
    },
    "summary": {
      "hu": "Egyesítsd a Dart 3 `sealed class`-t, Recordokat, `if (t != null)` típus-előléptetést és holtverseny-megőrzést egyetlen hibabiztos Weather motorban!",
      "en": "Unite Dart 3 `sealed class`, Records, flow-promoted `int?`, and tie preservation into one bulletproof Weather engine!",
      "zh": "融合 Dart 3 `sealed class`、Records、空安全提升与并列保留，打造零缺陷气象站核心引擎！"
    },
    "agenticNote": {
      "hu": "Ez a tiszta Dart modul fut egyszerre a Flutter UI-ban, a `flutter test` tesztekben ÉS a natív Dart MCP szerverben!",
      "en": "This single pure-Dart module runs identically in Flutter mobile/web UI, `flutter test`, and native Dart MCP servers!",
      "zh": "这套纯 Dart 模块同时无缝运行于全端 Flutter 界面、单元测试与原生 Dart MCP 服务器！"
    },
    "code": "sealed class WeatherReport {}\nfinal class Warmest extends WeatherReport { final int tempC; final List<String> stations; const Warmest(this.tempC, this.stations); }\nfinal class NoActiveSensors extends WeatherReport { const NoActiveSensors(); }\n\nWeatherReport warmestReport(List<({String name, int? tempC})> readings) {\n  final active = [for (final r in readings) if (r.tempC case final int t) (name: r.name, tempC: t)];\n  if (active.isEmpty) return const NoActiveSensors();\n  final maxT = active.map((r) => r.tempC).reduce((a, b) => a > b ? a : b);\n  return Warmest(maxT, [for (final r in active) if (r.tempC == maxT) r.name]);\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "pattern_filter",
            "v": "if (r.tempC case final int t)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Dart 3 `if (r.tempC case final int t)` minta pontosan kiszűri az offline `null`-t, míg a valódi `0°C` megmarad nem-null `int`-ként!",
          "en": "Dart 3's `if (r.tempC case final int t)` drops offline `null` while preserving genuine `0°C` as non-null `int`!",
          "zh": "Dart 3 模式 `if (r.tempC case final int t)` 精准滤除离线 `null`，同时将真实 `0°C` 提升为非空 `int`！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "outage",
            "v": "active.isEmpty -> NoActiveSensors()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Teljes kimaradásnál `const NoActiveSensors()` érkezik — sosem dob `StateError`-t üres `.reduce()`-ra!",
          "en": "Total outages cleanly return `const NoActiveSensors()` instead of throwing `StateError` on `.reduce()`!",
          "zh": "全站离线返回 `const NoActiveSensors()`，绝不触发空集合 `.reduce()` 异常！"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "ties",
            "v": "all stations matching maxT kept"
          }
        ],
        "out": [
          "Warmest(-2, ['Park'])"
        ],
        "explain": {
          "hu": "Döntetlen esetén (pl. Hill=18, Park=18) mindkét állomás neve bekerül a `Warmest(18, ['Hill', 'Park'])` eredménybe!",
          "en": "Ties like Hill=18 & Park=18 both appear cleanly in `Warmest(18, ['Hill', 'Park'])`!",
          "zh": "温度并列时所有冠军站点完整保留在 `stations` 列表中！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza `warmestReport([(name: 'Hill', tempC: 0), (name: 'Park', tempC: -4), (name: 'Lake', tempC: null)])`?",
        "en": "What does `warmestReport([(name: 'Hill', tempC: 0), (name: 'Park', tempC: -4), (name: 'Lake', tempC: null)])` return?",
        "zh": "传入 Hill=0、Park=-4、Lake=null 时，`warmestReport` 返回什么？"
      },
      "opts": [
        {
          "hu": "`Warmest(0, ['Hill'])`",
          "en": "`Warmest(0, ['Hill'])`",
          "zh": "`Warmest(0, ['Hill'])`"
        },
        {
          "hu": "`NoActiveSensors()`",
          "en": "`NoActiveSensors()`",
          "zh": "`NoActiveSensors()`"
        },
        {
          "hu": "`Warmest(0, ['Lake'])`",
          "en": "`Warmest(0, ['Lake'])`",
          "zh": "`Warmest(0, ['Lake'])`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `0` illeszkedik a `final int t` mintára, `Lake` (`null`) kimarad, így `Hill (0°C)` jogosan nyer!",
        "en": "`0` matches `final int t` while offline `Lake` is excluded, so `Hill (0°C)` wins legitimately!",
        "zh": "`0` 匹配 `final int t`，离线 `Lake` 被过滤，`Hill (0°C)` 准确胜出！"
      }
    }
  },
  {
    "id": "46-react-agent-service",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct Ágens ciklus: `Stream<AgentEvent>` + Lépéskorlát",
      "en": "ReAct Agent Loop: Streaming `AgentEvent` + Step Budget",
      "zh": "ReAct 智能体闭环：流式事件与步数上限"
    },
    "summary": {
      "hu": "Írj reaktív `async*` ReAct ciklust, amely minden Thought/Action/Observation lépést élőben streamel a Flutter UI-ba!",
      "en": "Build an `async*` ReAct loop that streams every Thought, ToolCall, and Observation live into Riverpod UI.",
      "zh": "用 `async*` 实现 ReAct 循环，将每步思考、工具调用与观察结果实时流式推送至 Flutter 界面。"
    },
    "agenticNote": {
      "hu": "A `for (var step = 0; step < maxSteps; step++)` korlát és a `yield` események élő, megszakítható ágens-élményt adnak!",
      "en": "Bounded `maxSteps` plus `async*` yielding gives Flutter users transparent, cancellable agent runs!",
      "zh": "有界步数加 `async*` 流式产出，赋予移动端用户透明且可随时取消的智能体体验！"
    },
    "code": "Stream<AgentEvent> runReAct(String prompt, {int maxSteps = 5}) async* {\n  for (var step = 1; step <= maxSteps; step++) {\n    final action = await llm.decide(prompt, step);\n    switch (action) {\n      case FinalAnswer(:final text): yield DoneEvent(text); return;\n      case InvokeTool(:final name, :final args):\n        yield ToolStarted(name);\n        final obs = await tools.call(name, args);\n        yield ToolObserved(name, obs);\n    }\n  }\n  yield const ErrorEvent('Max steps exceeded');\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "exhaustive",
            "v": "sealed AgentAction switch"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `sealed` akció-osztály kimerítő `switch`-e garantálja minden ágens-lépés tiszta kezelését.",
          "en": "Exhaustive switching over sealed actions guarantees every ReAct transition is handled.",
          "zh": "对封闭动作类的穷举 `switch` 确保每一步迁移无遗漏。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "live_ui",
            "v": "yield ToolStarted -> Flutter chip"
          }
        ],
        "out": [
          "ToolStarted(weather_report)",
          "ToolObserved(Park -2°C)",
          "DoneEvent(Park is warmest)"
        ],
        "explain": {
          "hu": "A felhasználó minden eszköz-hívást valós időben követhet a telefonján vagy desktopon.",
          "en": "Users watch each tool invocation unfold live on mobile, web, and desktop.",
          "zh": "用户在全端界面实时追踪每次工具调用进展。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kiváló az `async*` generátor egy Flutter ReAct ágens-szolgáltatáshoz?",
        "en": "Why is an `async*` stream generator ideal for a Flutter ReAct agent service?",
        "zh": "为什么 `async*` 流生成器极适合实现 Flutter ReAct 智能体？"
      },
      "opts": [
        {
          "hu": "Minden köztes lépést azonnal kiad (`yield`) az UI-nak, és `cancel()`-lel bármikor leállítható",
          "en": "Yields every intermediate step live to the UI and stops cleanly when the user cancels",
          "zh": "实时 `yield` 每个中间步骤到界面，且支持用户随时取消中断"
        },
        {
          "hu": "Szemétgyűjtés nélkül fut",
          "en": "Runs without GC",
          "zh": "无 GC 运行"
        },
        {
          "hu": "Csak offline működik",
          "en": "Offline only",
          "zh": "仅限离线"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az `async*` + `sealed class AgentEvent` a legtisztább Flutter agentic architektúra!",
        "en": "`async*` + `sealed class AgentEvent` is the cleanest agentic pattern in Flutter!",
        "zh": "`async*` 搭配 `sealed class AgentEvent` 是 Flutter 智能体架构的最佳范式！"
      }
    }
  },
  {
    "id": "47-mcp-dart-stdio-server",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Dart 3.7 MCP Stdio Szerver: Natív AOT Bináris",
      "en": "Dart 3.7 MCP Stdio Server Compiled to Native AOT",
      "zh": "Dart 3.7 原生 AOT MCP Stdio 服务器"
    },
    "summary": {
      "hu": "Építs zéró-függőségű JSON-RPC 2.0 MCP szervert Dart 3 map-mintákkal és `dart compile exe` natív fordítással!",
      "en": "Build a zero-dependency JSON-RPC 2.0 MCP server with Dart 3 map patterns compiled via `dart compile exe`.",
      "zh": "用 Dart 3 模式匹配编写零依赖 MCP 服务器，并编译为极速原生可执行文件。"
    },
    "agenticNote": {
      "hu": "Ugyanaz a `warmestReport` Dart függvény szolgálja ki a Flutter appot ÉS a desktop MCP szervert — 100% kód-újrahasznosítás!",
      "en": "Share the exact same `warmestReport` Dart logic across your Flutter app AND native MCP server!",
      "zh": "完全共享同一份 `warmestReport` 核心逻辑于 Flutter 全端与原生 MCP 服务！"
    },
    "code": "Map<String, Object?> handleRpc(Object? raw) => switch (raw) {\n  {'id': final id, 'method': 'tools/list'} =>\n    {'jsonrpc': '2.0', 'id': id, 'result': {'tools': [{'name': 'weather_report'}]}},\n  {'id': final id, 'method': 'tools/call', 'params': {'name': 'weather_report'}} =>\n    {'jsonrpc': '2.0', 'id': id, 'result': {'content': [{'type': 'text', 'text': 'Park (-2°C)'}]}},\n  {'id': final id} =>\n    {'jsonrpc': '2.0', 'id': id, 'error': {'code': -32601, 'message': 'Method not found'}},\n  _ => {'jsonrpc': '2.0', 'id': null, 'error': {'code': -32600, 'message': 'Invalid Request'}},\n};",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "dispatch",
            "v": "deep JSON-RPC pattern matching"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A beágyazott Dart 3 map-minták egyetlen elegáns `switch`-ben ellenőrzik a `method`, `id` és `params` struktúrát!",
          "en": "Nested Dart 3 map patterns validate `id`, `method`, and `params` in one expressive `switch`!",
          "zh": "嵌套 Map 模式在单个 `switch` 内优雅完成协议校验与路由分发！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "errors",
            "v": "-32601 / -32600 spec compliant"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"tools\":[...]}}"
        ],
        "explain": {
          "hu": "Szabványos JSON-RPC 2.0 hibakódokkal válaszol minden ismeretlen vagy hibás keretre.",
          "en": "Replies with spec-compliant JSON-RPC 2.0 error codes for malformed or unknown requests.",
          "zh": "对畸形或未知请求规范返回 JSON-RPC 2.0 标准错误码。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit érünk el azzal, hogy a Dart MCP szerverben `{'id': final id, 'method': 'tools/call', 'params': {'name': 'weather_report'}}` mintát használunk?",
        "en": "What does matching `{'id': final id, 'method': 'tools/call', 'params': {'name': 'weather_report'}}` accomplish in one step?",
        "zh": "单条嵌套 Map 模式匹配一步完成了什么工作？"
      },
      "opts": [
        {
          "hu": "Egyszerre ellenőrzi a JSON-RPC alakot, a megengedett tool nevet és kibontja az `id`-t biztonságosan",
          "en": "Validates JSON-RPC shape, enforces the tool allowlist, and extracts `id` safely in one expression",
          "zh": "一步同时完成协议结构校验、工具白名单匹配与 `id` 安全提取"
        },
        {
          "hu": "SQL-t generál",
          "en": "Generates SQL",
          "zh": "生成 SQL"
        },
        {
          "hu": "UI-t rajzol",
          "en": "Renders UI",
          "zh": "渲染界面"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Dart 3 mintaillesztés az egyik legtisztább módja a JSON-RPC protokollok írásának!",
        "en": "Dart 3 pattern matching makes JSON-RPC protocol handlers extraordinarily concise and safe.",
        "zh": "Dart 3 模式匹配让 JSON-RPC 协议处理代码兼具极致简洁与强安全性。"
      }
    }
  },
  {
    "id": "48-multi-agent-isolate-swarm",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Multi-Agent Orkesztráció: Párhuzamos `Isolate.run` + Record `.wait`",
      "en": "Multi-Agent Orchestration: Parallel `Isolate.run` + Record `.wait`",
      "zh": "多智能体并发编排：多核 `Isolate.run` 与 Record `.wait`"
    },
    "summary": {
      "hu": "Indíts külön OS szálakon futó Security, A11y és Performance auditor ágenseket párhuzamosan egyetlen `(a, b, c).wait` hívással!",
      "en": "Launch Security, Accessibility, and Performance auditor agents in parallel Isolates with typed `(a, b, c).wait`!",
      "zh": "在独立多核 Isolate 上并行拉起安全、无障碍与性能审计智能体，并以强类型 `.wait` 汇总！"
    },
    "agenticNote": {
      "hu": "Valódi többmagos párhuzamosság adatverseny nélkül, miközben a Flutter UI 120 FPS-en mutatja a haladást!",
      "en": "True multi-core parallelism with zero data races while Flutter UI animates at a silky 120 FPS!",
      "zh": "真多核无数据竞争并行计算，同时 Flutter 界面稳居 120 FPS！"
    },
    "code": "Future<AuditSummary> runSwarm(List<String> files) async {\n  final (sec, a11y, perf) = await (\n    Isolate.run(() => scanSecurity(files)),\n    Isolate.run(() => scanSemantics(files)),\n    Isolate.run(() => scanConstWidgets(files)),\n  ).wait;\n  return AuditSummary(security: sec, a11y: a11y, perf: perf);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "cores",
            "v": "3 parallel worker Isolates"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mindhárom elemző saját CPU magon és saját memóriaterületen fut egyszerre.",
          "en": "All three auditors execute concurrently on separate CPU cores with isolated heaps.",
          "zh": "三大审计员在独立 CPU 核心与隔离堆内存上并发运行。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "typed_join",
            "v": "AuditSummary(sec, a11y, perf)"
          }
        ],
        "out": [
          "Swarm completed 120 files across 3 Isolates in 28ms"
        ],
        "explain": {
          "hu": "A Record `.wait` típusbiztosan összefűzi a 3 eltérő jelentéstípust egyetlen `AuditSummary`-ba.",
          "en": "Record `.wait` joins three distinct finding types cleanly into `AuditSummary`.",
          "zh": "Record `.wait` 将三份异构审计报告强类型汇聚为 `AuditSummary`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért biztonságos a 3 párhuzamos `Isolate.run` ágens közös zárak (Mutex) nélkül?",
        "en": "Why do 3 parallel `Isolate.run` agents need zero mutex locks?",
        "zh": "为什么 3 个并行 `Isolate.run` 智能体不需要任何互斥锁？"
      },
      "opts": [
        {
          "hu": "Mert a Dart Isolate-ok nem osztanak meg mutálható memóriát (share-nothing modell)",
          "en": "Because Dart Isolates share no mutable heap memory (share-nothing concurrency)",
          "zh": "因为 Dart Isolate 采用无共享内存模型，互不干扰"
        },
        {
          "hu": "Mert ugyanazon a szálon futnak",
          "en": "Same thread",
          "zh": "同线程运行"
        },
        {
          "hu": "Mert csak 1 fájlt olvasnak",
          "en": "Read 1 file only",
          "zh": "只读单文件"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A share-nothing Isolate modell az Erlang/Elixir-hez hasonlóan zármentes, biztonságos többmagos párhuzamosságot ad.",
        "en": "Share-nothing Isolates deliver lock-free multi-core safety right inside Dart.",
        "zh": "无共享 Isolate 为 Dart 带来媲美 Erlang 的无锁多核并发安全。"
      }
    }
  },
  {
    "id": "49-compiler-in-the-loop",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Compiler/Test-in-the-Loop: `dart analyze && flutter test` önjavítás",
      "en": "Compiler/Test-in-the-Loop Self-Healing: `dart analyze && flutter test`",
      "zh": "静态分析与测试闭环自修复智能体"
    },
    "summary": {
      "hu": "Futtass automatikus `Process.run('dart', ['analyze', '--format=machine'])` + `flutter test` ellenőrzést minden ágens-folt után!",
      "en": "Run `dart analyze --format=machine` and `flutter test` via shell-free `Process.run` to drive automated self-healing.",
      "zh": "用无 Shell `Process.run` 执行机器可读 `dart analyze` 与 `flutter test`，驱动闭环自修复。"
    },
    "agenticNote": {
      "hu": "A `dart analyze --format=machine` csővel (`|`) tagolt `SEVERITY|TYPE|CODE|FILE|LINE|COL|MSG` sorokat ad — tökéletes LLM visszacsatolás!",
      "en": "`dart analyze --format=machine` emits exact `FILE|LINE|COL|MSG` diagnostics that agents fix in one turn!",
      "zh": "`--format=machine` 输出精确到文件行列的机器诊断，智能体一轮即可精准修复！"
    },
    "code": "Future<({bool ok, String diag})> verifyFlutterRepo(String dir) async {\n  final an = await Process.run('dart', ['analyze', '--fatal-infos'], workingDirectory: dir);\n  if (an.exitCode != 0) return (ok: false, diag: an.stdout.toString());\n  final ts = await Process.run('flutter', ['test', '--reporter=compact'], workingDirectory: dir);\n  return (ok: ts.exitCode == 0, diag: ts.stdout.toString());\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "shell_safe",
            "v": "runInShell: false (default)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Dart `Process.run` alapértelmezésben `runInShell: false`, tehát közvetlenül, parancsinjekció nélkül futtat!",
          "en": "Dart's `Process.run` defaults to `runInShell: false`, blocking shell injection automatically!",
          "zh": "Dart `Process.run` 默认 `runInShell: false`，天然免疫命令注入！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "gate",
            "v": "dart analyze + flutter test"
          }
        ],
        "out": [
          "(ok: true, diag: 'All 54 tests passed!')"
        ],
        "explain": {
          "hu": "Fast-fail sorrend: ha a gyors `dart analyze` elbukik, azonnal visszajelez még a tesztek előtt.",
          "en": "Fast-fail ordering catches static type and null issues before running widget tests.",
          "zh": "快速失败顺序先由分析器秒级拦截类型与空值错误，再执行测试。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi az alapértelmezett `runInShell` beállítás a Dart `Process.run('dart', ['analyze'])` hívásban?",
        "en": "What is the default `runInShell` value in Dart's `Process.run('dart', ['analyze'])`?",
        "zh": "Dart `Process.run` 中 `runInShell` 的默认值是什么？"
      },
      "opts": [
        {
          "hu": "`false` (biztonságos közvetlen végrehajtás shell-injekció nélkül)",
          "en": "`false` (safe direct execution without spawning a shell)",
          "zh": "`false`（直接安全执行，不启动 Shell）"
        },
        {
          "hu": "`true`",
          "en": "`true`",
          "zh": "`true`"
        },
        {
          "hu": "Csak Windows-on `false`",
          "en": "Only false on Windows",
          "zh": "仅 Windows 为 false"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig tartsd `runInShell: false` értéken és adj át explicit `List<String>` argumentumokat!",
        "en": "Always keep `runInShell: false` with explicit `List<String>` arguments.",
        "zh": "始终保持 `runInShell: false` 并传递显式字符串参数列表。"
      }
    }
  },
  {
    "id": "50-pro-on-device-rag",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] 100% On-Device Vector RAG: Drift + `Float32x4List` + Isolate",
      "en": "[PRO] 100% On-Device Vector RAG: Drift SQLite + `Float32x4List` + Isolate",
      "zh": "[PRO] 100% 端侧本地向量 RAG：Drift SQLite + SIMD + Isolate"
    },
    "summary": {
      "hu": "Építs teljesen offline, adatvédelmi szempontból zárt Flutter RAG tudásbázist SQLite BLOB vektorokkal és SIMD Isolate kereséssel!",
      "en": "Build an offline-first private Flutter RAG vault storing quantized/float32 BLOBs in SQLite and ranking via SIMD Isolates.",
      "zh": "在手机本地用 SQLite BLOB 存储向量并借 SIMD Isolate 实现零云端出流的私密 RAG。"
    },
    "agenticNote": {
      "hu": "A `Uint8List.buffer.asFloat32x4List()` nulla másolással alakítja át az SQLite BLOB-ot SIMD vektorrá — ezredmásodperces mobilos keresés!",
      "en": "`blob.buffer.asFloat32x4List()` turns SQLite BLOBs straight into zero-copy SIMD vectors on-device!",
      "zh": "`blob.buffer.asFloat32x4List()` 零拷贝将 SQLite BLOB 转为硬件 SIMD 向量，移动端毫秒级检索！"
    },
    "code": "Float32x4List decodeBlobZeroCopy(Uint8List blob) {\n  if (blob.offsetInBytes % 16 != 0 || blob.lengthInBytes % 16 != 0) {\n    return Float32x4List.fromList(Float32List.fromList(blob.buffer.asFloat32List()).buffer.asFloat32x4List());\n  }\n  return blob.buffer.asFloat32x4List(blob.offsetInBytes, blob.lengthInBytes ~/ 16);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "alignment",
            "v": "16-byte SIMD alignment guard"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A 16 bájtos igazítás-ellenőrzés megelőzi az `ArgumentError`-t, ha az SQLite puffer nem 16-tal osztható címen kezdődik!",
          "en": "Checking 16-byte alignment guarantees zero `ArgumentError` on unaligned SQLite byte views!",
          "zh": "16 字节对齐校验避免非对齐 SQLite 字节视图抛出 `ArgumentError`！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "zero_copy",
            "v": "O(1) Float32x4List view"
          }
        ],
        "out": [
          "Decoded 384-dim vector (96 SIMD lanes) in 0.2µs"
        ],
        "explain": {
          "hu": "100% lokális, repülőgép módban is villámgyors RAG keresés iOS, Android és macOS eszközökön.",
          "en": "100% offline, airplane-mode-ready RAG search across iOS, Android, and macOS.",
          "zh": "全端支持飞行模式离线秒级私有 RAG 检索。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hány bájtos igazítást igényel egy `Float32x4List` nézet létrehozása egy `ByteBuffer`-en?",
        "en": "What byte alignment does `buffer.asFloat32x4List()` require?",
        "zh": "在 `ByteBuffer` 上创建 `Float32x4List` 零拷贝视图要求多少字节对齐？"
      },
      "opts": [
        {
          "hu": "16 bájtot (4 × 4 bájt = 128 bit SIMD)",
          "en": "16 bytes (4 × 4 bytes = 128-bit SIMD lane)",
          "zh": "16 字节（4 × 4 字节 = 128 位 SIMD 宽度）"
        },
        {
          "hu": "2 bájtot",
          "en": "2 bytes",
          "zh": "2 字节"
        },
        {
          "hu": "1 bájtot",
          "en": "1 byte",
          "zh": "1 字节"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Egy `Float32x4` pontosan 16 bájt (128 bit), ezért `offsetInBytes % 16 == 0` biztosítja a hibamentes zero-copy nézetet.",
        "en": "Each `Float32x4` is 16 bytes (128 bits), so checking `% 16 == 0` keeps zero-copy views crash-free.",
        "zh": "每个 `Float32x4` 恰好占 16 字节，校验 `% 16 == 0` 确保零拷贝视图绝不报错。"
      }
    }
  },
  {
    "id": "51-pro-sandboxed-isolate",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Sandboxed Ágens Végrehajtás: Izolált `Isolate.spawn` + Timeout Kill",
      "en": "[PRO] Sandboxed Execution: Isolated `Isolate.spawn` + Immediate Kill",
      "zh": "[PRO] 沙箱化执行：隔离 `Isolate.spawn` 与超时强杀"
    },
    "summary": {
      "hu": "Futtass nem megbízható számításokat külön Isolate-ban szigorú időkorláttal és `isolate.kill(priority: Isolate.immediate)` leállítással!",
      "en": "Contain untrusted agent computations in a spawned Isolate with hard wall-clock deadlines and `Isolate.immediate` termination.",
      "zh": "在独立 `Isolate.spawn` 中运行不可信计算，超时即用 `Isolate.immediate` 瞬间强杀。"
    },
    "agenticNote": {
      "hu": "Ellentétben a `Future.timeout()`-tal (ami nem állítja le a háttér-ciklust!), az `isolate.kill(priority: Isolate.immediate)` azonnal felszabadítja a CPU-t!",
      "en": "Unlike `Future.timeout()` (which leaves CPU loops spinning!), `isolate.kill(priority: Isolate.immediate)` halts runaway code instantly!",
      "zh": "不同于只抛异常不杀循环的 `Future.timeout()`，`isolate.kill(priority: Isolate.immediate)` 瞬间终止失控 CPU 死循环！"
    },
    "code": "Future<Result<T>> runCaged<T>(T Function() job, Duration limit) async {\n  final rp = ReceivePort();\n  final iso = await Isolate.spawn((SendPort sp) => sp.send(job()), rp.sendPort);\n  try {\n    final res = await rp.first.timeout(limit) as T;\n    return Ok(res);\n  } on TimeoutException {\n    iso.kill(priority: Isolate.immediate);\n    return Err('Sandbox timeout exceeded');\n  } finally { rp.close(); }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "sandbox",
            "v": "fresh isolated heap + OS thread"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `ReceivePort` + `Isolate.spawn` pontos kontrollt ad a folyamat életciklusa felett.",
          "en": "`Isolate.spawn` hands you an explicit handle to terminate runaway execution deterministically.",
          "zh": "`Isolate.spawn` 提供显式句柄，精准掌控沙箱进程生死。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "kill",
            "v": "Isolate.immediate stops infinite loops!"
          }
        ],
        "out": [
          "Timeout -> killed runaway isolate in 0.1ms"
        ],
        "explain": {
          "hu": "Végtelen ciklus esetén az `Isolate.immediate` azonnal megszakítja a szálat és védi a mobil akkumulátorát!",
          "en": "Infinite loops terminate immediately on timeout, protecting battery and CPU responsiveness!",
          "zh": "遇死循环超时即秒杀线程，保护 CPU 与设备续航！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért NEM állít meg egy végtelen `while (true) {}` ciklust a sima `Isolate.run(...).timeout(...)`?",
        "en": "Why does `Isolate.run(...).timeout(...)` fail to stop an infinite `while (true) {}` loop?",
        "zh": "为什么普通 `Isolate.run(...).timeout(...)` 无法终止 `while (true) {}` 死循环？"
      },
      "opts": [
        {
          "hu": "A `.timeout()` csak a Future-t buktatja el; az `Isolate.spawn` + `iso.kill(priority: Isolate.immediate)` öli meg ténylegesen a szálat",
          "en": "`.timeout()` rejects the Future but leaves the background Isolate spinning; `iso.kill(priority: Isolate.immediate)` terminates it",
          "zh": "`.timeout()` 只让 Future 超时，后台线程仍在空转；必须 `iso.kill(priority: Isolate.immediate)` 才能真正终止"
        },
        {
          "hu": "Mert a Dartban nincs `while`",
          "en": "No `while` in Dart",
          "zh": "Dart 没有 `while`"
        },
        {
          "hu": "Mert 1 óra a limit",
          "en": "1-hour limit",
          "zh": "上限 1 小时"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kritikus biztonsági különbség, amikor nem megbízható vagy AI-generált kódokat futtatsz!",
        "en": "A crucial safety distinction whenever sandboxing untrusted or AI-generated computations!",
        "zh": "沙箱运行不可信或 AI 生成计算时极其关键的安全差异！"
      }
    }
  },
  {
    "id": "52-pro-custom-lint-analyzer",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Natív Dart `analyzer` AST Vizsgálat (Regex nélkül)",
      "en": "[PRO] Native Dart `analyzer` AST Inspection (Zero Regex)",
      "zh": "[PRO] 官方 Dart `analyzer` AST 静态代码审计"
    },
    "summary": {
      "hu": "Elemezz Dart/Flutter fájlokat a hivatalos `package:analyzer` AST látogatóval (`RecursiveAstVisitor`)!",
      "en": "Inspect Dart & Flutter source trees using the official `package:analyzer` `RecursiveAstVisitor`!",
      "zh": "使用官方 `package:analyzer` 的 `RecursiveAstVisitor` 零误报审计 Dart/Flutter 源码树！"
    },
    "agenticNote": {
      "hu": "A hivatalos AST-vel 100%-os pontossággal találod meg a `SharedPreferences`-be írt kulcsokat, `runInShell: true` hívásokat és hiányzó `const`-okat!",
      "en": "Official AST visiting catches `runInShell: true`, hardcoded keys, and unsafe `dynamic` casts with zero regex noise!",
      "zh": "官方 AST 精准识别 `runInShell: true`、硬编码密钥与危险强转，彻底告别正则误报！"
    },
    "code": "import 'package:analyzer/dart/analysis/utilities.dart';\nimport 'package:analyzer/dart/ast/visitor.dart';\n\nclass ShellAuditVisitor extends RecursiveAstVisitor<void> {\n  final hits = <int>[];\n  @override\n  void visitNamedExpression(NamedExpression node) {\n    if (node.name.label.name == 'runInShell' && node.expression.toSource() == 'true') hits.add(node.offset);\n    super.visitNamedExpression(node);\n  }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "visitor",
            "v": "official Dart RecursiveAstVisitor"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `parseString(content: src).unit.visitChildren(visitor)` nem igényel teljes SDK buildet, milliszekundumok alatt parszol!",
          "en": "`parseString(content: src).unit` parses any `.dart` file cleanly in milliseconds!",
          "zh": "`parseString` 毫秒级解析任意 `.dart` 源文件生成完整语法树！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "rule",
            "v": "flags runInShell: true accurately"
          }
        ],
        "out": [
          "Flagged lib/runner.dart offset 412: runInShell: true"
        ],
        "explain": {
          "hu": "A kommentekben lévő szövegeket teljesen figyelmen kívül hagyja.",
          "en": "Comments and string literals never trigger false positives.",
          "zh": "注释与字符串字面量绝不会引发误报。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik hivatalos Dart csomag ad hozzáférést a nyelv teljes AST (szintaxisfa) elemzőjéhez?",
        "en": "Which official Dart package exposes the complete Dart AST parser and visitor API?",
        "zh": "哪个官方 Dart 包提供完整的语法树解析与遍历 API？"
      },
      "opts": [
        {
          "hu": "`package:analyzer`",
          "en": "`package:analyzer`",
          "zh": "`package:analyzer`"
        },
        {
          "hu": "`package:http`",
          "en": "`package:http`",
          "zh": "`package:http`"
        },
        {
          "hu": "`package:path`",
          "en": "`package:path`",
          "zh": "`package:path`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ugyanez a `package:analyzer` motor hajtja a `dart analyze`-t és a VS Code / Antigravity Dart LSP-t is!",
        "en": "`package:analyzer` is the exact engine powering `dart analyze` and IDE tooling!",
        "zh": "`package:analyzer` 正是驱动 `dart analyze` 与 IDE 智能补全的同款核心引擎！"
      }
    }
  },
  {
    "id": "53-pro-multi-platform-ci-release",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] 6-Platformos Kiadási Pipeline: iOS, Android, macOS, Web Wasm",
      "en": "[PRO] 6-Platform Release Matrix: iOS, Android, macOS & Web Wasm",
      "zh": "[PRO] 六端统一发布矩阵：iOS、Android、macOS 与 Web Wasm"
    },
    "summary": {
      "hu": "Automatizáld a kód-aláírt APK/AAB, IPA, macOS dmg és `--wasm` Web buildeket szimbólum-feltöltéssel (`--obfuscate --split-debug-info`)!",
      "en": "Automate release builds across Android AAB, iOS IPA, macOS, and `--wasm` Web with `--obfuscate --split-debug-info`.",
      "zh": "用 `--obfuscate --split-debug-info` 自动化构建六端混淆加固发版包与符号表。"
    },
    "agenticNote": {
      "hu": "Az `--obfuscate --split-debug-info=build/symbols` csökkenti az APK/IPA méretét és védi a szellemi tulajdont, miközben olvasható marad a crash stack trace!",
      "en": "`--obfuscate --split-debug-info` shrinks binary size and protects IP while keeping Crashlytics stack traces symbolicated!",
      "zh": "混淆加分离调试符号既缩包保护源码，又确保线上崩溃堆栈可精准还原！"
    },
    "code": "# Production hardened release commands:\n# flutter build appbundle --release --obfuscate --split-debug-info=build/symbols/android\n# flutter build ipa --release --obfuscate --split-debug-info=build/symbols/ios\n# flutter build web --wasm --release",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "hardening",
            "v": "--obfuscate + split-debug-info"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A szimbólumtábla (`build/symbols`) feltölthető Sentry/Crashlytics-be, de nem kerül bele a publikus APK/IPA-ba.",
          "en": "Debug symbols upload privately to Sentry/Crashlytics instead of shipping inside the store binary.",
          "zh": "调试符号私有上传至监控平台，不随商店包体分发。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "platforms",
            "v": "6 targets from 1 codebase"
          }
        ],
        "out": [
          "AAB + IPA + WasmGC release matrix GREEN"
        ],
        "explain": {
          "hu": "Egyetlen Dart 3.7 kódbázisból minden platformra konzisztens, aláírt és ellenőrzött kiadás készül.",
          "en": "Consistent, signed releases across every platform from one Dart 3.7 repository.",
          "zh": "单份 Dart 3.7 仓库一键交付全端签名加固产物。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik két zászló szükséges együtt a Flutter kiadási bináris obfuszkálásához?",
        "en": "Which two flags must be passed together to obfuscate a Flutter release binary?",
        "zh": "对 Flutter 正式包启用代码混淆时必须成对传入哪两个标志？"
      },
      "opts": [
        {
          "hu": "`--obfuscate` és `--split-debug-info=<dir>`",
          "en": "`--obfuscate` and `--split-debug-info=<dir>`",
          "zh": "`--obfuscate` 与 `--split-debug-info=<dir>`"
        },
        {
          "hu": "`--debug` és `--hot`",
          "en": "`--debug` and `--hot`",
          "zh": "`--debug` 与 `--hot`"
        },
        {
          "hu": "`--wasm` és `--no-sound`",
          "en": "`--wasm` and `--no-sound`",
          "zh": "`--wasm` 与 `--no-sound`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig mentsd el a `--split-debug-info` mappát CI artifactként, hogy később visszafejthesd az éles hibajelentéseket!",
        "en": "Archive `--split-debug-info` as a CI artifact so production crash traces remain readable!",
        "zh": "务必把符号目录归档为 CI 产物，便于日后还原线上崩溃栈！"
      }
    }
  },
  {
    "id": "54-pro-autonomous-repo-auditor",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Capstone: Autonóm Dart & Flutter Repo Auditor",
      "en": "[PRO] Capstone: Autonomous Dart & Flutter Repo Auditor",
      "zh": "[PRO] 终极实战：自主 Dart & Flutter 仓库审计智能体"
    },
    "summary": {
      "hu": "Egyesítsd a `package:analyzer` AST auditort, a 3-Isolate párhuzamos swarmot, az App Store compliance ellenőrzést és a `dart analyze && flutter test` önjavító PR kaput!",
      "en": "Unite `package:analyzer` AST auditing, parallel Isolate workers, App Store compliance checks, and `dart analyze && flutter test` self-healing!",
      "zh": "融合官方 `package:analyzer` AST 扫描、多核 Isolate 并发、商店合规核查与 `dart analyze && flutter test` 自修复门禁！"
    },
    "agenticNote": {
      "hu": "Ez a záró Capstone egyetlen AOT-fordított Dart binárisból átvizsgál bármely Flutter repót, javítást javasol és 100%-osan zöld `dart analyze && flutter test` után PR-t nyit!",
      "en": "One native AOT Dart binary audits any Flutter repo in milliseconds, flags Store/security issues, and verifies patches via `dart analyze && flutter test`!",
      "zh": "单个 AOT 原生 Dart 程序毫秒级审计任意 Flutter 仓库、排查商店合规与安全隐患，并经 `dart analyze && flutter test` 验真提 PR！"
    },
    "code": "Future<Map<String, Object?>> runAutonomousAudit(String repoDir) async {\n  final files = Directory(repoDir).listSync(recursive: true)\n      .whereType<File>().where((f) => f.path.endsWith('.dart')).map((f) => f.path).toList();\n  final (astHits, privacyOk, gate) = await (\n    Isolate.run(() => auditDartAst(files)),\n    File('$repoDir/ios/Runner/PrivacyInfo.xcprivacy').exists(),\n    verifyFlutterRepo(repoDir),\n  ).wait;\n  return {'files': files.length, 'ast_issues': astHits, 'ios_privacy_ok': privacyOk, 'gate_ok': gate.ok};\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "parallel_1",
            "v": "AST security & const scan (Isolate)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `package:analyzer` AST látogató párhuzamos Isolate-ban ellenőrzi a `runInShell: true`, beégetett kulcsok és `SharedPreferences` hibákat.",
          "en": "Official AST scanning runs in a worker Isolate flagging `runInShell: true` and unsafe secrets.",
          "zh": "后台 Isolate 并行执行官方 AST 安全与性能扫描。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "parallel_2",
            "v": "iOS PrivacyInfo.xcprivacy check"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Automatikusan ellenőrzi az App Store megfelelőségi fájlok meglétét még a feltöltés előtt!",
          "en": "Verifies App Store `PrivacyInfo.xcprivacy` compliance automatically before upload!",
          "zh": "发版前自动核验 App Store 隐私合规文件是否就位！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "parallel_3",
            "v": "dart analyze && flutter test"
          }
        ],
        "out": [
          "Audit GREEN: 64 files, 0 AST issues, PrivacyInfo OK, 54 tests PASSED"
        ],
        "explain": {
          "hu": "Mindhárom ellenőrzés egyszerre fut le a Dart 3 Record `.wait` segítségével — villámgyors, determinisztikus PR-kapu!",
          "en": "All three verifiers run concurrently via Dart 3 Record `.wait` for a blazing PR gate!",
          "zh": "三路检查通过 Dart 3 Record `.wait` 并发执行，秒级完成全套验真！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen 3 párhuzamos ellenőrzést egyesít a `runAutonomousAudit` a Dart 3 Record `.wait` segítségével?",
        "en": "Which 3 concurrent checks does `runAutonomousAudit` unite via Dart 3 Record `.wait`?",
        "zh": "`runAutonomousAudit` 用 Dart 3 Record `.wait` 并行整合了哪三项核查？"
      },
      "opts": [
        {
          "hu": "AST biztonsági elemzés (Isolate), iOS `PrivacyInfo.xcprivacy` megléte és `dart analyze && flutter test`",
          "en": "Isolate AST audit, iOS `PrivacyInfo.xcprivacy` compliance check, and `dart analyze && flutter test`",
          "zh": "Isolate AST 安全审计、iOS 隐私合规检查以及 `dart analyze && flutter test`"
        },
        {
          "hu": "Csak formázás",
          "en": "Formatting only",
          "zh": "仅格式化"
        },
        {
          "hu": "Csak színek",
          "en": "Colors only",
          "zh": "仅颜色"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Teljes körű, 6-platformra kész autonóm Flutter minőségkapu!",
        "en": "A complete, 6-platform-ready autonomous Flutter quality gate!",
        "zh": "面向六端发布的全方位自主 Flutter 工程质量门禁！"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
