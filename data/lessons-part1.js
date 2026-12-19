window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "01-sound-null-safety",
    "num": 1,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Dart 3.7 Sound Null Safety: `int` vs `int?`",
      "en": "Dart 3.7 Sound Null Safety: `int` vs `int?`",
      "zh": "Dart 3.7 健全空安全：`int` 与 `int?`"
    },
    "summary": {
      "hu": "Ismerd meg a fordítási idejű null-biztonságot: az `int` sosem lehet `null`, csak az `int?`, és a `0°C` mindig biztonságban van!",
      "en": "Master compile-time sound null safety: `int` can never be `null`, only `int?` can — keeping `0°C` completely safe.",
      "zh": "掌握编译期健全空安全：`int` 永不为 `null`，仅 `int?` 可空，彻底保护真实 `0°C`。"
    },
    "agenticNote": {
      "hu": "A `dart analyze` fordítási időben megállít minden nem ellenőrzött `null` hozzáférést az AI-generált Flutter kódban!",
      "en": "`dart analyze` catches every unguarded nullable dereference in agent-written Flutter code before compile time!",
      "zh": "`dart analyze` 在编译前拦截智能体编写的每一处未判空访问！"
    },
    "code": "void main() {\n  const int? hill = 0;\n  const int? lake = null;\n  if (hill != null) print('Hill online: ${hill}°C');\n  print('Lake: ${lake ?? \"OFFLINE\"}');\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "hill",
            "v": "int? = 0 (online!)"
          },
          {
            "k": "lake",
            "v": "int? = null"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `hill` típusa `int?` és értéke `0`; a `lake` értéke `null` (offline szenzor).",
          "en": "`hill` holds genuine `0` while `lake` holds `null` (offline sensor).",
          "zh": "`hill` 存有真实读数 `0`，`lake` 为离线 `null`。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "promotion",
            "v": "hill promoted to non-null int"
          }
        ],
        "out": [
          "Hill online: 0°C",
          "Lake: OFFLINE"
        ],
        "explain": {
          "hu": "A `if (hill != null)` ágban a Dart fordító automatikusan nem-null `int`-té lépteti elő `hill`-t!",
          "en": "Inside `if (hill != null)`, Dart flow analysis automatically promotes `hill` to non-null `int`!",
          "zh": "在 `if (hill != null)` 内，Dart 控制流分析自动将 `hill` 提升为非空 `int`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik Dart 3-ban, ha `int temp = null;` sort írsz?",
        "en": "What happens in Dart 3 if you write `int temp = null;`?",
        "zh": "在 Dart 3 中写 `int temp = null;` 会发生什么？"
      },
      "opts": [
        {
          "hu": "Fordítási hiba (csak `int?` vehet fel `null` értéket)",
          "en": "Compile error (only nullable `int?` may hold `null`)",
          "zh": "编译报错（只有 `int?` 才允许存放 `null`）"
        },
        {
          "hu": "Futásidőben `0` lesz belőle",
          "en": "Coerces to `0` at runtime",
          "zh": "运行时转为 `0`"
        },
        {
          "hu": "NullPointerException futásidőben",
          "en": "Runtime crash only",
          "zh": "仅运行时崩溃"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Sound Null Safety teljesen megszünteti a váratlan null-referencia összeomlásokat iOS-en, Androidon és weben.",
        "en": "Sound null safety eliminates unexpected null-dereference crashes across iOS, Android, web, and desktop.",
        "zh": "健全空安全在跨平台全端消灭意外空指针崩溃。"
      }
    }
  },
  {
    "id": "02-final-const-immutability",
    "num": 2,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`final`, `const` és Flutter kanonizált objektumok",
      "en": "`final`, `const` & Canonicalized Flutter Widgets",
      "zh": "`final`、`const` 与 Flutter 编译期常量复用"
    },
    "summary": {
      "hu": "Különböztesd meg a futásidejű `final`-t és a fordítási idejű `const`-ot — ez a 120 FPS Flutter teljesítmény titka!",
      "en": "Distinguish runtime `final` from compile-time `const` — the secret behind 120 FPS Flutter rebuilds.",
      "zh": "区分运行期 `final` 与编译期 `const`，解锁 120 FPS 丝滑 Flutter 渲染。"
    },
    "agenticNote": {
      "hu": "A `const` widgetek újrarajzoláskor 0 objektumot foglalnak és a Flutter azonnal átugorja az egész részfát!",
      "en": "Marking widgets `const` lets Flutter skip rebuilding entire subtrees with zero allocations!",
      "zh": "为 Widget 加上 `const` 后，Flutter 重绘时直接跳过整棵子树，零内存分配！"
    },
    "code": "class Station {\n  final String name;\n  final int? tempC;\n  const Station(this.name, this.tempC);\n}\n\nconst s1 = Station('Hill', -7);\nconst s2 = Station('Hill', -7);\nvoid main() => print(identical(s1, s2)); // true!",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "ctor",
            "v": "const constructor"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `const` konstruktor lehetővé teszi, hogy az objektum már fordítási időben létrejöjjön.",
          "en": "A `const` constructor enables compile-time instantiation and canonicalization.",
          "zh": "`const` 构造函数允许对象在编译期直接构建并规范化复用。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "identical",
            "v": "true (same memory slot!)"
          }
        ],
        "out": [
          "true"
        ],
        "explain": {
          "hu": "Az `identical(s1, s2)` `true`, mert a Dart egyetlen közös példányban tárolja az azonos `const` értékeket!",
          "en": "`identical(s1, s2)` is `true` — Dart shares one canonical instance across your entire app!",
          "zh": "`identical(s1, s2)` 为 `true`，全应用共享同一份常量内存实例！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért javítja drasztikusan a Flutter képkockasebességét a `const` widgetek használata?",
        "en": "Why do `const` widgets dramatically improve Flutter frame performance?",
        "zh": "为什么使用 `const` Widget 能大幅提升 Flutter 渲染帧率？"
      },
      "opts": [
        {
          "hu": "A Flutter azonnal felismeri az `identical` egyezést és kihagyja a részfa újraépítését",
          "en": "Flutter sees identical canonical instances and skips rebuilding the subtree",
          "zh": "Flutter 识别实例完全一致，直接跳过整棵子树的重绘开销"
        },
        {
          "hu": "GPU shaderre fordítja",
          "en": "Turns into a GPU shader",
          "zh": "编译成着色器"
        },
        {
          "hu": "Letiltja a kattintást",
          "en": "Disables taps",
          "zh": "禁用点击"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ezért érdemes a `prefer_const_constructors` lint szabályt bekapcsolni a `analysis_options.yaml`-ban!",
        "en": "Enable `prefer_const_constructors` in `analysis_options.yaml` so agents write fast Flutter automatically.",
        "zh": "在 `analysis_options.yaml` 中开启 `prefer_const_constructors`，让智能体默认写出高性能 UI。"
      }
    }
  },
  {
    "id": "03-dart3-records",
    "num": 3,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Dart 3 Records: Típusos több-értékű visszatérés",
      "en": "Dart 3 Records: Typed Multi-Value Returns",
      "zh": "Dart 3 记录类型（Records）：轻量强类型多返回值"
    },
    "summary": {
      "hu": "Adj vissza több, névvel ellátott értéket egyszerre `({String station, int tempC})` Recorddal boilerplate osztály nélkül.",
      "en": "Return multiple typed fields with `({String station, int tempC})` Records and instant destructuring.",
      "zh": "用 `({String station, int tempC})` 记录类型优雅返回多值并一键解构。"
    },
    "agenticNote": {
      "hu": "A Records értékalapú `==` és `hashCode` támogatása tökéletes Riverpod `.family` kulcsokhoz (pl. `(tenantId, query)`)!",
      "en": "Records have automatic value equality (`==`/`hashCode`), making them ideal Riverpod `.family` parameter keys!",
      "zh": "Records 原生自带按值相等与哈希，是 Riverpod `.family` 复合参数键的完美之选！"
    },
    "code": "({String name, int tempC}) warmestPair() => (name: 'Park', tempC: -2);\n\nvoid main() {\n  final (:name, :tempC) = warmestPair();\n  print('$name is $tempC°C');\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "record",
            "v": "({String name, int tempC})"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Record struktúrált, immutábilis és 100%-ban típusellenőrzött — osztálydefiníció nélkül.",
          "en": "Records are anonymous, immutable, and 100% statically typed with zero boilerplate class.",
          "zh": "Record 匿名、不可变且具备完整静态类型安全，零样板类代码。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "destructure",
            "v": "name='Park', tempC=-2"
          }
        ],
        "out": [
          "Park is -2°C"
        ],
        "explain": {
          "hu": "A `final (:name, :tempC)` rövidített minta-kibontás közvetlenül beköti a helyi változókat.",
          "en": "Shorthand pattern destructuring `final (:name, :tempC)` binds both locals cleanly.",
          "zh": "简写解构语法 `final (:name, :tempC)` 一行绑定同名局部变量。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik fontos tulajdonságot kapja meg automatikusan minden Dart 3 Record?",
        "en": "Which key capability do Dart 3 Records get automatically out of the box?",
        "zh": "Dart 3 的 Record 开箱即自动获得哪项重要特性？"
      },
      "opts": [
        {
          "hu": "Értékalapú egyenlőség (`==`) és `hashCode`",
          "en": "Structural value equality (`==`) and `hashCode`",
          "zh": "按值结构相等（`==`）与 `hashCode`"
        },
        {
          "hu": "JSON szerializáció",
          "en": "Auto JSON encoding",
          "zh": "自动 JSON 编码"
        },
        {
          "hu": "Mutálhatóság",
          "en": "Mutability",
          "zh": "可变性"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ezért működnek hiba nélkül `Map` kulcsként és Riverpod `.family` paraméterként is!",
        "en": "Structural equality makes Records effortless `Map` keys and Riverpod `.family` arguments.",
        "zh": "按值相等使其天然可用作 `Map` 键和 Riverpod `.family` 复合键。"
      }
    }
  },
  {
    "id": "04-sealed-classes-patterns",
    "num": 4,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`sealed class` ADT-k és kimerítő `switch` kifejezések",
      "en": "`sealed class` ADTs & Exhaustive `switch` Expressions",
      "zh": "`sealed class` 代数数据类型与穷举 `switch` 表达式"
    },
    "summary": {
      "hu": "Modellezz állapotokat (`Loading`, `Data`, `Outage`, `Failure`) `sealed class`-szal, ahol a fordító ellenőrzi minden ág kezelését!",
      "en": "Model UI and agent states with `sealed class` so the compiler verifies every `switch` covers every case!",
      "zh": "用 `sealed class` 建模界面与智能体状态，让编译器保证每个 `switch` 分支穷举无遗漏！"
    },
    "agenticNote": {
      "hu": "Ha új `AgentEvent` alosztályt adsz hozzá (pl. `ApprovalRequired`), a `dart analyze` minden UI és service `switch`-et azonnal kijelöl!",
      "en": "Adding a new `AgentEvent` subclass makes `dart analyze` flag every UI and service `switch` automatically!",
      "zh": "新增 `AgentEvent` 子类时，`dart analyze` 立刻标出全项目每一处漏处理的 `switch`！"
    },
    "code": "sealed class WeatherResult {}\nfinal class Warmest extends WeatherResult { final String station; final int tempC; Warmest(this.station, this.tempC); }\nfinal class TotalOutage extends WeatherResult {}\n\nString describe(WeatherResult r) => switch (r) {\n  Warmest(:final station, :final tempC) => '$station ($tempC°C)',\n  TotalOutage() => 'NO_ACTIVE_SENSORS',\n};",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "sealed",
            "v": "closed algebraic hierarchy"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `sealed class` csak ugyanabban a könyvtárban bővíthető, így a fordító ismeri az összes lehetséges alosztályt.",
          "en": "`sealed` restricts subclasses to the same library so the compiler knows the complete set of variants.",
          "zh": "`sealed` 将子类限定在同库内，编译器完全掌握所有可能变体。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "switch_expr",
            "v": "exhaustive + pattern destructure"
          }
        ],
        "out": [
          "Park (-2°C)",
          "NO_ACTIVE_SENSORS"
        ],
        "explain": {
          "hu": "Ha kihagynád a `TotalOutage()` ágat, a Dart azonnal fordítási hibát ad — nulla elfelejtett UI állapot!",
          "en": "Omitting `TotalOutage()` is an instant compile error — zero forgotten UI states!",
          "zh": "若遗漏 `TotalOutage()` 分支将直接编译报错，彻底杜绝漏处理状态！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit nyerünk a `sealed class` használatával egy hagyományos `abstract class`-hoz képest?",
        "en": "What does `sealed class` give you over a plain `abstract class`?",
        "zh": "相比普通 `abstract class`，`sealed class` 带来什么核心优势？"
      },
      "opts": [
        {
          "hu": "Fordítási idejű kimerítő (exhaustive) `switch` ellenőrzést `default` ág nélkül",
          "en": "Compile-time exhaustiveness checking on `switch` without needing a catch-all `default`",
          "zh": "无需兜底 `default` 即可获得编译期 `switch` 穷举校验"
        },
        {
          "hu": "Gyorsabb hálózatot",
          "en": "Faster HTTP",
          "zh": "更快网络"
        },
        {
          "hu": "Automatikus SQLite mentést",
          "en": "Auto SQLite storage",
          "zh": "自动存 SQLite"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `sealed class` + `switch` kifejezés a Dart 3 legfontosabb eszköze a hibabiztos állapotgépekhez.",
        "en": "`sealed class` + `switch` expressions are Dart 3's premier tool for bulletproof state machines.",
        "zh": "`sealed class` 搭配 `switch` 表达式是 Dart 3 构建无缺陷状态机的王牌工具。"
      }
    }
  },
  {
    "id": "05-collections-spread-if",
    "num": 5,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Gyűjtemény-operátorok: Collection `if`, `for` és Spread (`...`)",
      "en": "Collection `if`, `for` & Null-Aware Spread (`...?`)",
      "zh": "集合内联 `if`、`for` 与空安全展开（`...?`）"
    },
    "summary": {
      "hu": "Építs deklaratív Flutter Widget-listákat és adat-transzformációkat közvetlenül lista-literálon belül!",
      "en": "Build declarative Flutter widget children and data lists inline using collection `if`, `for`, and `...?`.",
      "zh": "在列表字面量内直接用 `if`、`for` 和 `...?` 声明式组装 Flutter Widget 树。"
    },
    "agenticNote": {
      "hu": "A `for (final s in stations) if (s.tempC != null) s` tiszta, olvasható szűrést ad segéd-változók nélkül.",
      "en": "Inline `for`/`if` collection literals keep Flutter UI trees flat, readable, and easy for agents to edit.",
      "zh": "内联 `for`/`if` 集合语法让 Flutter 界面树扁平清晰，智能体修改不易出错。"
    },
    "code": "final stations = [('Hill', -7), ('Park', 0), ('Lake', null)];\nfinal active = [\n  for (final (name, t) in stations)\n    if (t != null) (name: name, tempC: t),\n];\nvoid main() => print(active);",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "pattern_for",
            "v": "destructures (name, t)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `for` ciklus közvetlenül szétbontja a Record elemeit és `if (t != null)` ágban előlépteti `t`-t nem-null `int`-re!",
          "en": "Pattern `for` destructures each Record and `if (t != null)` promotes `t` to non-null `int` automatically!",
          "zh": "模式 `for` 直接解构 Record，并在 `if (t != null)` 中自动将 `t` 提升为非空 `int`！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "active",
            "v": "Hill(-7), Park(0) kept; Lake dropped"
          }
        ],
        "out": [
          "[(name: Hill, tempC: -7), (name: Park, tempC: 0)]"
        ],
        "explain": {
          "hu": "A `0°C` megmarad, az offline `Lake` kiszűrődik egyetlen tiszta kifejezésben.",
          "en": "`0°C` is preserved while offline `Lake` is filtered cleanly in one expression.",
          "zh": "真实 `0°C` 完好保留，离线 `Lake` 一行过滤。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `...?maybeList` null-aware spread operátor egy Dart listában?",
        "en": "What does the null-aware spread `...?maybeList` do inside a Dart list?",
        "zh": "Dart 列表中的空安全展开 `...?maybeList` 起什么作用？"
      },
      "opts": [
        {
          "hu": "Ha `maybeList` nem null, beilleszti elemeit; ha `null`, nem tesz hozzá semmit hiba nélkül",
          "en": "Inserts elements if non-null; safely inserts nothing if `null`",
          "zh": "非空时展开插入全部元素，为 `null` 时安全忽略不报错"
        },
        {
          "hu": "Hibát dob null esetén",
          "en": "Throws on null",
          "zh": "为 null 时抛错"
        },
        {
          "hu": "Törli a listát",
          "en": "Clears the list",
          "zh": "清空列表"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Különösen praktikus opcionális Flutter Widget szekciók és MCP tool-tömbök összeállításánál.",
        "en": "Super clean for optional Flutter widget sections and conditional tool lists.",
        "zh": "非常适合条件拼接 Flutter Widget 与可选工具列表。"
      }
    }
  },
  {
    "id": "06-extension-types-zero-cost",
    "num": 6,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Dart 3 Extension Types: Nulla költségű domain típusok",
      "en": "Dart 3 Extension Types: Zero-Cost Domain Wrappers",
      "zh": "Dart 3 扩展类型（Extension Types）：零开销强领域类型"
    },
    "summary": {
      "hu": "Válaszd szét fordítási időben a `Celsius` és `TenantId` típusokat nulla futásidejű objektum-foglalással!",
      "en": "Prevent mixing up `TenantId` and `StationCode` strings at compile time with zero runtime wrapper cost.",
      "zh": "零运行时对象分配开销，在编译期彻底杜绝 `TenantId` 与普通字符串混用。"
    },
    "agenticNote": {
      "hu": "Az `extension type TenantId(String raw)` megakadályozza, hogy egy ágens véletlenül `stationCode`-ot adjon át `tenantId` helyett!",
      "en": "`extension type TenantId(String raw)` stops agents from swapping `stationCode` and `tenantId` arguments!",
      "zh": "`extension type TenantId(String raw)` 阻止智能体把 `stationCode` 错传给 `tenantId`！"
    },
    "code": "extension type const Celsius(int value) {\n  double toFahrenheit() => value * 9 / 5 + 32;\n}\n\nvoid main() {\n  const t = Celsius(0);\n  print('${t.value}°C = ${t.toFahrenheit()}°F');\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "runtime_cost",
            "v": "0 bytes wrapper (erased to int)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Futásidőben a `Celsius` tiszta `int` marad — nulla extra objektum a heapen, mégis teljes fordítási típusbiztonság!",
          "en": "At runtime `Celsius` erases to a raw `int` — zero heap wrapper yet full static type safety!",
          "zh": "运行期 `Celsius` 直接擦除为裸 `int`，零额外内存却享有完整静态类型保护！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "output",
            "v": "0°C = 32.0°F"
          }
        ],
        "out": [
          "0°C = 32.0°F"
        ],
        "explain": {
          "hu": "Az extension type-ok tiszta domain metódusokat adnak (`toFahrenheit()`) zéró overhead-del.",
          "en": "Extension types attach crisp domain helpers directly onto primitive types.",
          "zh": "零开销为原始类型挂载清晰的领域方法。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mennyi extra heap memóriát foglal egy Dart 3 `extension type Celsius(int value)` futásidőben?",
        "en": "How much extra heap memory does a Dart 3 `extension type Celsius(int value)` allocate at runtime?",
        "zh": "Dart 3 的 `extension type Celsius(int value)` 在运行期额外占用多少堆内存？"
      },
      "opts": [
        {
          "hu": "0 bájt — fordítási időben eltűnik a csomagolás, nyers `int` marad",
          "en": "0 bytes — compile-time wrapper erased straight to raw `int`",
          "zh": "0 字节——编译期直接擦除为原生 `int`"
        },
        {
          "hu": "64 bájt",
          "en": "64 bytes",
          "zh": "64 字节"
        },
        {
          "hu": "Dupla méret",
          "en": "Double size",
          "zh": "两倍大小"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ideális azonosítókhoz (`TenantId`, `RunId`), mértékegységekhez és JS/WASM interophoz.",
        "en": "Ideal for strongly-typed IDs (`TenantId`, `RunId`), units, and JS/WASM interop.",
        "zh": "非常适合强类型 ID、物理单位以及 JS/WASM 互操作。"
      }
    }
  },
  {
    "id": "07-json-typed-models",
    "num": 7,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Típusos JSON parszolás Dart 3 Pattern Matchinggel",
      "en": "Typed JSON Decoding with Dart 3 Pattern Matching",
      "zh": "用 Dart 3 模式匹配实现零样板强类型 JSON 解析"
    },
    "summary": {
      "hu": "Parszolj API és MCP JSON payloadokat kézi `is Map` láncok helyett tiszta Dart 3 `switch` map-mintákkal!",
      "en": "Validate and decode nested JSON payloads cleanly using Dart 3 map patterns without brittle casts.",
      "zh": "用 Dart 3 Map 模式匹配一行完成校验与强类型解构，告别脆弱强转。"
    },
    "agenticNote": {
      "hu": "A `case {'station': String name, 'temp_c': int? temp}` egyetlen kifejezésben ellenőrzi a kulcsokat ÉS a típusokat (`int?` -> `0` és `null` is OK)!",
      "en": "`case {'station': String name, 'temp_c': int? temp}` validates keys AND types in one step (`0` and `null` both pass)!",
      "zh": "单个 `case` 模式同步校验键存在性与 `int?` 类型，`0` 和 `null` 皆精准放行！"
    },
    "code": "Station parseJson(Object? raw) => switch (raw) {\n  {'station': String name, 'temp_c': int? temp} => Station(name, temp),\n  _ => throw const FormatException('Invalid station payload'),\n};\n\nvoid main() => print(parseJson({'station': 'Lake', 'temp_c': null}).name);",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "map_pattern",
            "v": "matches exact keys + types"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha a `'temp_c'` mező véletlenül sztring (`\"hot\"`) lenne, nem illeszkedik az `int?`-ra, és tiszta `FormatException`-t dob!",
          "en": "If `'temp_c'` arrives as a rogue string (`\"hot\"`), it fails `int?` and throws a clean `FormatException`!",
          "zh": "若 `'temp_c'` 错传为字符串，模式不匹配立即抛出清晰 `FormatException`！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "result",
            "v": "Station('Lake', null)"
          }
        ],
        "out": [
          "Lake"
        ],
        "explain": {
          "hu": "Nincs `as String` runtime kaszt-baleset — 100%-ban típusbiztos parszolás külső codegen nélkül is!",
          "en": "Zero unsafe `as` casts — clean, type-safe JSON parsing even without build_runner!",
          "zh": "零危险 `as` 强转，不靠代码生成也能写出极致优雅的安全 JSON 解析！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik a `case {'station': String name, 'temp_c': int? temp}` mintával, ha `{'station': 'Hill', 'temp_c': 'bad'}` érkezik?",
        "en": "What happens in `case {'station': String name, 'temp_c': int? temp}` if `{'station': 'Hill', 'temp_c': 'bad'}` arrives?",
        "zh": "当传入 `{'station': 'Hill', 'temp_c': 'bad'}` 时，该 Map 模式会如何处理？"
      },
      "opts": [
        {
          "hu": "Nem illeszkedik (mert `'bad'` nem `int?`), és a `_` hibaágra esik",
          "en": "Does not match (`'bad'` is not `int?`) and falls into the `_` error branch",
          "zh": "不匹配（`'bad'` 不是 `int?`），安全落入 `_` 错误分支"
        },
        {
          "hu": "0-ra alakítja `'bad'`-et",
          "en": "Coerces `'bad'` to 0",
          "zh": "转成 0"
        },
        {
          "hu": "Elfogadja",
          "en": "Accepts it",
          "zh": "直接接受"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Dart 3 map-minták tökéletesek MCP JSON-RPC és LLM tool-válaszok szigorú validálásához.",
        "en": "Dart 3 map patterns are tailor-made for validating MCP JSON-RPC and LLM tool payloads.",
        "zh": "Dart 3 Map 模式天生契合 MCP JSON-RPC 与大模型输出校验。"
      }
    }
  },
  {
    "id": "08-error-result-pattern",
    "num": 8,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`Result<T>` minta `sealed class`-szal (kivételek helyett)",
      "en": "Typed `Result<T>` with `sealed class` for Predictable Errors",
      "zh": "用 `sealed class` 构建强类型 `Result<T>` 错误流"
    },
    "summary": {
      "hu": "Kezeld az offline hálózati és LLM hibákat típusos `Ok<T>` / `Err<T>` visszatéréssel a meglepetés-kivételek helyett.",
      "en": "Model network and LLM failures as typed `Ok<T>` / `Err<T>` values instead of hidden exceptions.",
      "zh": "用 `Ok<T>` 与 `Err<T>` 显式建模网络与大模型失败，告别隐式异常崩溃。"
    },
    "agenticNote": {
      "hu": "A `Result<T>` kényszeríti a Flutter UI-t és az ágens-ciklust, hogy mind a siker, mind a hiba esetét kezelje!",
      "en": "`Result<T>` forces every Flutter screen and agent loop to handle failure paths explicitly!",
      "zh": "`Result<T>` 强制每个 Flutter 页面与智能体循环显式处理失败路径！"
    },
    "code": "sealed class Result<T> {}\nfinal class Ok<T> extends Result<T> { final T value; Ok(this.value); }\nfinal class Err<T> extends Result<T> { final String message; Err(this.message); }\n\nResult<int> requireOnline(int? t) => t == null ? Err('offline') : Ok(t);",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "adt",
            "v": "Result<T> = Ok | Err"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A generikus `sealed class Result<T>` a Rust/Kotlin mintáját hozza el natívan Dart 3-ba.",
          "en": "Generic `sealed class Result<T>` brings Rust-grade explicit error handling natively to Dart 3.",
          "zh": "泛型 `sealed class Result<T>` 将 Rust 级显式错误处理原生带入 Dart 3。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "check",
            "v": "0 -> Ok(0), null -> Err('offline')"
          }
        ],
        "out": [
          "Ok(0)",
          "Err('offline')"
        ],
        "explain": {
          "hu": "A hívó kimerítő `switch`-csel bontja ki az értéket vagy mutat barátságos hibaüzenetet.",
          "en": "Callers unwrap via exhaustive `switch`, rendering friendly error states cleanly.",
          "zh": "调用方通过穷举 `switch` 解包或呈现友好错误提示。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő előnye a `sealed class Result<T>` visszatérésnek a `throw Exception()`-nel szemben?",
        "en": "What is the key benefit of returning `sealed class Result<T>` vs throwing unchecked exceptions?",
        "zh": "返回 `sealed class Result<T>` 相比直接 `throw Exception()` 的核心优势是什么？"
      },
      "opts": [
        {
          "hu": "A hibaág látszik a típusban és a fordító kényszeríti a kezelését `switch`-ben",
          "en": "Failure is visible in the type signature and enforced by exhaustive `switch`",
          "zh": "错误显式体现在类型签名中，并由编译器强制穷举处理"
        },
        {
          "hu": "Nem használ RAM-ot",
          "en": "Zero RAM",
          "zh": "零内存"
        },
        {
          "hu": "Automatikusan újrapróbálkozik",
          "en": "Auto-retries",
          "zh": "自动重试"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A hivatalos Flutter Architecture Guide is a `Result<T>` mintát ajánlja Repository és Service rétegekben!",
        "en": "The official Flutter App Architecture Guide recommends `Result<T>` for repositories and services!",
        "zh": "Flutter 官方架构指南亦强烈推荐在仓库与服务层采用 `Result<T>`！"
      }
    }
  },
  {
    "id": "09-dart-test-matchers",
    "num": 9,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Unit tesztelés `package:test` / `flutter_test` segítségével",
      "en": "Unit Testing with `flutter_test` & Expressive Matchers",
      "zh": "使用 `flutter_test` 编写高速确定性单元测试"
    },
    "summary": {
      "hu": "Írj gyors, olvasható `group()` és `test()` állításokat, és futtasd a `dart analyze && flutter test` kaput!",
      "en": "Write crisp `group()` and `test()` suites gated by `dart analyze && flutter test`.",
      "zh": "编写清晰 `group()` 与 `test()` 套件，接入 `dart analyze && flutter test` 自动化门禁。"
    },
    "agenticNote": {
      "hu": "A `dart analyze && flutter test` milliszekundumok alatt validálja az ágens módosításait iOS/Android emulátor indítása nélkül!",
      "en": "`dart analyze && flutter test` verifies agent edits in seconds without booting any iOS or Android emulator!",
      "zh": "`dart analyze && flutter test` 无需启动手机模拟器即可秒级验证智能体代码补丁！"
    },
    "code": "import 'package:flutter_test/flutter_test.dart';\n\nvoid main() {\n  test('0°C beats -4°C while offline null is skipped', () {\n    final res = warmestReport([const Station('Hill', 0), const Station('Park', -4), const Station('Lake', null)]);\n    expect(res, isA<Warmest>().having((w) => w.tempC, 'tempC', 0));\n  });\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "matcher",
            "v": "isA<Warmest>().having(...)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `isA<T>().having(...)` pontos, ember és AI által is könnyen érthető hibaüzenetet ad eltérés esetén.",
          "en": "`isA<T>().having(...)` produces crystal-clear failure diagnostics for both humans and coding agents.",
          "zh": "`isA<T>().having(...)` 在失败时输出字段级精确诊断信息。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "gate",
            "v": "0 analyzer issues, all tests passed"
          }
        ],
        "out": [
          "00:01 +1: All tests passed!"
        ],
        "explain": {
          "hu": "Fej nélküli (headless) VM-ben fut, így tökéletes CI/CD és önjavító ágens-hurokhoz.",
          "en": "Runs headlessly in the Dart VM — ideal for CI/CD and self-healing agent loops.",
          "zh": "纯 Dart VM 无头运行，完美契合 CI 与自修复智能体闭环。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Szükséges-e futó Android/iOS emulátor a `flutter test` unit és widget tesztek futtatásához?",
        "en": "Do `flutter test` unit and widget tests require a running Android or iOS emulator?",
        "zh": "运行 `flutter test` 单元与 Widget 测试需要启动安卓或 iOS 模拟器吗？"
      },
      "opts": [
        {
          "hu": "Nem — fej nélkül, közvetlenül a hoszt gépen futnak milliszekundumok alatt",
          "en": "No — they run headlessly right on the host CPU in milliseconds",
          "zh": "不需要——直接在宿主机无头极速运行"
        },
        {
          "hu": "Igen, mindig",
          "en": "Yes, always",
          "zh": "总是需要"
        },
        {
          "hu": "Csak iOS-en",
          "en": "iOS only",
          "zh": "仅限 iOS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ezért tud egy AI kódoló ágens 20-szor is tesztelni egyetlen perc alatt Flutter projektben!",
        "en": "That is why a coding agent can iterate through `flutter test` dozens of times per minute!",
        "zh": "这让编码智能体每分钟就能迭代验证数十次 Flutter 改动！"
      }
    }
  },
  {
    "id": "10-analysis-options-lints",
    "num": 10,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Szigorú `analysis_options.yaml` szabályrendszer",
      "en": "Strict `analysis_options.yaml` Guardrails for Teams & Agents",
      "zh": "严格 `analysis_options.yaml` 静态规则防线"
    },
    "summary": {
      "hu": "Kapcsold be a `strict-casts`, `strict-inference`, `strict-raw-types` és `unawaited_futures` szabályokat!",
      "en": "Enable `strict-casts`, `strict-inference`, `strict-raw-types`, and `unawaited_futures` in `analysis_options.yaml`.",
      "zh": "开启严格类型推断与 `unawaited_futures` 规则，堵住异步遗漏隐患。"
    },
    "agenticNote": {
      "hu": "Az `unawaited_futures` azonnal elkapja, ha az ágens elfelejtett egy `await`-et egy adatbázis- vagy API-hívás elől!",
      "en": "`unawaited_futures` immediately catches missing `await` keywords in agent-authored async code!",
      "zh": "`unawaited_futures` 第一时间揪出智能体漏写的 `await`！"
    },
    "code": "# analysis_options.yaml\nanalyzer:\n  language:\n    strict-casts: true\n    strict-inference: true\n    strict-raw-types: true\nlinter:\n  rules:\n    - unawaited_futures\n    - prefer_const_constructors",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "strict",
            "v": "no implicit dynamic casts"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `strict-casts: true` megtiltja, hogy `dynamic` értékek észrevétlenül típusos változókba folyjanak.",
          "en": "`strict-casts: true` stops `dynamic` JSON values from silently slipping into typed variables.",
          "zh": "`strict-casts: true` 阻止 `dynamic` 值静默流入强类型变量。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "lint",
            "v": "unawaited_futures + const"
          }
        ],
        "out": [
          "Analyzing project... No issues found!"
        ],
        "explain": {
          "hu": "A `dart analyze --fatal-infos` minden lint figyelmeztetést kőkemény CI hibává tesz.",
          "en": "`dart analyze --fatal-infos` turns every lint hint into a hard CI & agent gate.",
          "zh": "`dart analyze --fatal-infos` 将每条 Lint 提示升级为硬性门禁。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen gyakori aszinkron hibát kap el az `unawaited_futures` lint szabály Dartban?",
        "en": "What common async bug does the `unawaited_futures` lint rule catch?",
        "zh": "`unawaited_futures` 规则专抓哪类常见异步缺陷？"
      },
      "opts": [
        {
          "hu": "Elfelejtett `await` kulcsszót egy `Future`-t visszaadó hívás előtt",
          "en": "Forgetting to `await` (or explicitly wrap in `unawaited()`) a `Future`-returning call",
          "zh": "忘记对返回 `Future` 的调用写 `await`（或显式 `unawaited()`）"
        },
        {
          "hu": "Végtelen `for` ciklust",
          "en": "Infinite `for` loops",
          "zh": "死循环"
        },
        {
          "hu": "Hiányzó pontosvesszőt",
          "en": "Missing semicolons",
          "zh": "漏分号"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Elfelejtett `await` miatt csendben elveszhetnek mentések és hibák — kapcsold be minden projektben!",
        "en": "Missing `await` silently drops writes and exceptions — enable `unawaited_futures` everywhere!",
        "zh": "漏写 `await` 会静默丢失写入与异常，务必全项目开启！"
      }
    }
  },
  {
    "id": "11-futures-async-wait",
    "num": 11,
    "track": "dart3_async",
    "tier": "free",
    "title": {
      "hu": "`Future`, `async`/`await` és Dart 3 Record `.wait`",
      "en": "`Future`, `async`/`await` & Typed Record `.wait`",
      "zh": "`Future`、`async`/`await` 与强类型 Record `.wait` 并发"
    },
    "summary": {
      "hu": "Futtass több eltérő típusú `Future`-t párhuzamosan a Dart 3 zseniális `(f1, f2, f3).wait` szintaxisával!",
      "en": "Await heterogeneous futures concurrently using Dart 3's typed `(f1, f2, f3).wait` Record extension!",
      "zh": "用 Dart 3 强类型 `(f1, f2, f3).wait` 并行等待不同返回类型的异步任务！"
    },
    "agenticNote": {
      "hu": "Ellentétben a `Future.wait<dynamic>`-kal, a `(fetchHill(), fetchPark(), fetchLake()).wait` megőrzi minden elem pontos típusát!",
      "en": "Unlike `Future.wait`, `(fetchHill(), fetchPark()).wait` preserves every individual return type statically!",
      "zh": "相比 `Future.wait`，Record `.wait` 完整保留每一路异步结果的精确静态类型！"
    },
    "code": "Future<int?> fetchSensor(String id) async => id == 'Lake' ? null : -2;\n\nFuture<void> main() async {\n  final (hill, park, lake) = await (fetchSensor('Hill'), fetchSensor('Park'), fetchSensor('Lake')).wait;\n  print('hill=$hill park=$park lake=$lake');\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "parallel",
            "v": "3 concurrent Futures -> typed Record"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mindhárom szenzor-kérés párhuzamosan indul, és a visszatérés egy típusos `(int?, int?, int?)` Record!",
          "en": "All three requests launch concurrently and resolve into a strongly typed `(int?, int?, int?)` Record!",
          "zh": "三路请求同时发出，解构后直接得到强类型 `(int?, int?, int?)`！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "elapsed",
            "v": "1x latency (not 3x)"
          }
        ],
        "out": [
          "hill=-2 park=-2 lake=null"
        ],
        "explain": {
          "hu": "Párhuzamos eszköz- és API-hívásoknál tiszta, típusbiztos fan-out 1 sorban.",
          "en": "Clean, type-safe parallel tool fan-out in a single readable line.",
          "zh": "一行代码写出优雅强类型的并发扇出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő előnye `(futureA, futureB).wait`-nek a `Future.wait([futureA, futureB])`-tel szemben?",
        "en": "What is the main advantage of `(futureA, futureB).wait` over `Future.wait([futureA, futureB])`?",
        "zh": "`(futureA, futureB).wait` 相比 `Future.wait([...])` 的核心优势是什么？"
      },
      "opts": [
        {
          "hu": "Megőrzi az eltérő visszatérési típusokat (pl. `(User, List<Reading>)`) kasztolás nélkül",
          "en": "Preserves distinct static types (e.g., `(User, List<Reading>)`) with zero unsafe casting",
          "zh": "无需强转即可完整保留各异步任务的独立静态类型"
        },
        {
          "hu": "Szekvenciálisan fut",
          "en": "Runs sequentially",
          "zh": "改为串行执行"
        },
        {
          "hu": "Letiltja a hibákat",
          "en": "Ignores errors",
          "zh": "忽略异常"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Dart 3 Record `.wait` minden párhuzamos API-hívásnál tisztább és biztonságosabb.",
        "en": "Dart 3 Record `.wait` makes concurrent heterogeneous awaits effortless and type-safe.",
        "zh": "Dart 3 Record `.wait` 让异构并发等待既简洁又类型安全。"
      }
    }
  },
  {
    "id": "12-streams-sse-llm",
    "num": 12,
    "track": "dart3_async",
    "tier": "free",
    "title": {
      "hu": "`Stream<String>` és `async*` élő LLM Token Streaminghez",
      "en": "`Stream<String>` & `async*` for Live LLM Token Streaming",
      "zh": "`Stream<String>` 与 `async*` 实时大模型流式输出"
    },
    "summary": {
      "hu": "Dolgozz fel SSE (Server-Sent Events) válaszfolyamokat `utf8.decoder`, `LineSplitter` és `yield` segítségével!",
      "en": "Transform raw HTTP byte streams into live LLM tokens via `utf8.decoder`, `LineSplitter`, and `async*`.",
      "zh": "用 `utf8.decoder`、`LineSplitter` 和 `async*` 将 HTTP 字节流实时转为大模型 Token 流。"
    },
    "agenticNote": {
      "hu": "A `StreamSubscription.cancel()` egyetlen érintéssel leállítja a hálózati LLM generálást a Flutter 'Stop' gombról!",
      "en": "Calling `subscription.cancel()` from Flutter's Stop button aborts the upstream LLM stream cleanly!",
      "zh": "点击 Flutter 停止按钮调用 `cancel()`，立即干净中断上游大模型生成！"
    },
    "code": "Stream<String> streamTokens(Stream<List<int>> bytes) async* {\n  await for (final line in bytes.transform(utf8.decoder).transform(const LineSplitter())) {\n    if (line.startsWith('data: ') && line != 'data: [DONE]') {\n      yield line.substring(6);\n    }\n  }\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "pipeline",
            "v": "bytes -> UTF-8 -> lines"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.transform(utf8.decoder).transform(const LineSplitter())` tökéletesen kezeli a csomagtöréseknél félbevágott UTF-8 karaktereket is!",
          "en": "Chaining `utf8.decoder` and `LineSplitter` handles split multi-byte UTF-8 chunks seamlessly!",
          "zh": "串联 `utf8.decoder` 与 `LineSplitter` 完美处理跨包截断的多字节中文/UTF-8 字符！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "yield",
            "v": "emits live SSE JSON chunks"
          }
        ],
        "out": [
          "Token: Park",
          "Token: (-2°C)"
        ],
        "explain": {
          "hu": "A Riverpod `StreamProvider` közvetlenül erre a `Stream<String>`-re tud feliratkozni!",
          "en": "Riverpod's `StreamProvider` consumes this `Stream<String>` directly with auto-dispose!",
          "zh": "Riverpod 的 `StreamProvider` 直接订阅该流并自动管理生命周期！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `utf8.decoder` + `LineSplitter` transzformereket használni nyers `String.fromCharCodes(chunk)` helyett?",
        "en": "Why use `utf8.decoder` + `LineSplitter` instead of `String.fromCharCodes(chunk)` on HTTP SSE streams?",
        "zh": "处理 HTTP SSE 字节流时为何必须用 `utf8.decoder` 与 `LineSplitter` 而非直接解码单包？"
      },
      "opts": [
        {
          "hu": "Helyesen kezeli a hálózati csomaghatáron kettévágott több-bájtos UTF-8 (magyar/中文) karaktereket és sorokat",
          "en": "Correctly buffers multi-byte UTF-8 characters and lines split across TCP packet boundaries",
          "zh": "正确缓冲跨越 TCP 包边界被截断的多字节中文/UTF-8 字符与行"
        },
        {
          "hu": "Csak ASCII-hoz jó",
          "en": "ASCII only",
          "zh": "仅支持 ASCII"
        },
        {
          "hu": "Gyorsítja a Wi-Fi-t",
          "en": "Speeds up Wi-Fi",
          "zh": "加速 Wi-Fi"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Magyar ékezetes és kínai UTF-8 karaktereknél a nyers csomag-dekódolás gyakran szétesne!",
        "en": "Multi-byte Hungarian and Chinese UTF-8 streams stay 100% glitch-free with `utf8.decoder`.",
        "zh": "确保中/匈等多字节 UTF-8 流式输出绝不乱码。"
      }
    }
  },
  {
    "id": "13-isolates-jank-free",
    "num": 13,
    "track": "dart3_async",
    "tier": "free",
    "title": {
      "hu": "`Isolate.run()`: 120 FPS UI nehéz JSON/RAG számítás közben",
      "en": "`Isolate.run()`: Keeping Flutter at 120 FPS During Heavy Compute",
      "zh": "`Isolate.run()`：重计算零掉帧保持 120 FPS 丝滑体验"
    },
    "summary": {
      "hu": "Tolja ki a nehéz JSON parszolást és vektor-keresést háttér-Isolate-ba egyetlen `Isolate.run()` hívással!",
      "en": "Offload heavy JSON parsing and local vector ranking to a background OS thread with one `Isolate.run()` call.",
      "zh": "一行 `Isolate.run()` 将重型 JSON 解析与本地向量计算卸载至后台独立线程。"
    },
    "agenticNote": {
      "hu": "A Flutter UI szálnak 8.3 ms (120 FPS) alatt kell rajzolnia minden képkockát — 10 000 RAG vektor pontozása mindig `Isolate.run()`-ba való!",
      "en": "Flutter's UI isolate has just 8.3 ms per frame at 120 FPS — always run 10k-vector RAG scoring in `Isolate.run()`!",
      "zh": "120 FPS 下每帧预算仅 8.3 毫秒，万级向量打分务必放入 `Isolate.run()`！"
    },
    "code": "import 'dart:isolate';\n\nFuture<List<int>> rankVectorsOffMainThread(List<double> query) {\n  return Isolate.run(() {\n    // Runs on a true parallel OS thread with its own memory heap:\n    return [42, 17, 9];\n  });\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "thread",
            "v": "dedicated OS worker Isolate"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Dart Isolate-oknak saját memóriájuk van (nincs megosztott mutálható heap és nincs adatverseny!).",
          "en": "Dart Isolates share no mutable memory, eliminating race conditions and mutex deadlocks!",
          "zh": "Dart Isolate 拥有独立内存堆，彻底杜绝共享可变状态竞态与死锁！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "ui_jank",
            "v": "0 dropped frames (120 FPS)"
          }
        ],
        "out": [
          "Top docs: [42, 17, 9] (0 dropped UI frames)"
        ],
        "explain": {
          "hu": "Az eredmény `Isolate.exit`-tel O(1) időben, nulla másolással tér vissza a fő UI szálra!",
          "en": "Results transfer back to the UI isolate in O(1) time via zero-copy `Isolate.exit`!",
          "zh": "结果通过零拷贝 `Isolate.exit` 以 O(1) 耗时瞬间交回主界面线程！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért van szükség `Isolate.run()`-ra, ha Dartban már létezik `async`/`await`?",
        "en": "Why do you need `Isolate.run()` when Dart already has `async`/`await`?",
        "zh": "既然 Dart 已有 `async`/`await`，为何还需要 `Isolate.run()`？"
      },
      "opts": [
        {
          "hu": "Az `async`/`await` az UI szálon fut (I/O-hoz jó); a CPU-intenzív munka lefagyasztaná az animációt Isolate nélkül",
          "en": "`async`/`await` shares the main UI thread (great for I/O); CPU-heavy work blocks frames unless offloaded to an Isolate",
          "zh": "`async`/`await` 仍在主 UI 线程运行（适合 I/O），CPU 密集计算必须用 Isolate 才不掉帧"
        },
        {
          "hu": "Az `async` nem működik Androidon",
          "en": "`async` doesn't work on Android",
          "zh": "安卓不支持 `async`"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有区别"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ökölszabály: hálózati/lemez I/O → `async`/`await`; CPU számítás > 5 ms → `Isolate.run()`!",
        "en": "Rule of thumb: I/O → `async`/`await`; CPU compute > 5 ms → `Isolate.run()`!",
        "zh": "黄金法则：I/O 用 `async`/`await`，超过 5ms 的 CPU 计算一律进 `Isolate.run()`！"
      }
    }
  },
  {
    "id": "14-simd-float32x4",
    "num": 14,
    "track": "dart3_async",
    "tier": "free",
    "title": {
      "hu": "Beépített `Float32x4List` SIMD vektor-gyorsítás Dartban",
      "en": "Built-In `Float32x4List` SIMD Vector Math in Dart",
      "zh": "Dart 内置 `Float32x4List` SIMD 向量计算加速"
    },
    "summary": {
      "hu": "Használd a `dart:typed_data` `Float32x4List` SIMD típusát 4x gyorsabb lokális on-device RAG hasonlósághoz!",
      "en": "Use `dart:typed_data`'s `Float32x4List` for 4x faster on-device RAG cosine scoring across mobile and desktop!",
      "zh": "利用标准库 `Float32x4List` 在移动端与桌面端获得 4 倍本地 RAG 余弦检索加速！"
    },
    "agenticNote": {
      "hu": "Egyetlen sor külső C++ vagy natív plugin nélkül 4-esével számol ARM NEON és x86 SSE regiszterekben!",
      "en": "Computes 4 floats per instruction on ARM NEON and x86 SSE with zero native C++ plugins!",
      "zh": "零原生 C++ 插件即可在 ARM NEON 与 x86 SSE 上单指令并行计算 4 个浮点数！"
    },
    "code": "import 'dart:typed_data';\n\ndouble dotSimd(Float32x4List a, Float32x4List b) {\n  var sum = Float32x4.zero();\n  for (var i = 0; i < a.length; i++) {\n    sum += a[i] * b[i];\n  }\n  return sum.x + sum.y + sum.z + sum.w;\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "simd",
            "v": "Float32x4 (4x f32 hardware lanes)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Float32x4` AOT-fordított Flutter alkalmazásban valódi hardveres SIMD regiszter-utasításokra fordul!",
          "en": "In AOT-compiled Flutter builds, `Float32x4` compiles directly to hardware SIMD instructions!",
          "zh": "在 AOT 编译的 Flutter 正式包中，`Float32x4` 直接编译为硬件 SIMD 指令！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "result",
            "v": "horizontal sum x+y+z+w"
          }
        ],
        "out": [
          "On-device dot product = 0.942"
        ],
        "explain": {
          "hu": "Tökéletes helyi on-device RAG keresőhöz iOS, Android és macOS Flutter appokban!",
          "en": "Powers snappy on-device RAG search on iOS, Android, and macOS!",
          "zh": "为全端 Flutter 应用赋予毫秒级端侧 RAG 检索能力！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hány `float32` értéket szoroz össze egyszerre egy `Float32x4` művelet (`a[i] * b[i]`)?",
        "en": "How many `float32` lanes does a single `Float32x4` multiply (`a[i] * b[i]`) process at once?",
        "zh": "单次 `Float32x4` 乘法同时处理多少个 `float32` 分量？"
      },
      "opts": [
        {
          "hu": "4-et egyszerre (x, y, z, w)",
          "en": "4 lanes simultaneously (x, y, z, w)",
          "zh": "同时处理 4 个通道（x, y, z, w）"
        },
        {
          "hu": "1-et",
          "en": "1",
          "zh": "1 个"
        },
        {
          "hu": "64-et",
          "en": "64",
          "zh": "64 个"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `Float32x4List` + `Isolate.run()` páros villámgyors és 100%-ban jank-mentes on-device AI-t ad.",
        "en": "`Float32x4List` inside `Isolate.run()` delivers blazing, jank-free on-device AI search.",
        "zh": "`Float32x4List` 配合 `Isolate.run()` 成就极速且零掉帧的端侧 AI 检索。"
      }
    }
  },
  {
    "id": "15-http-timeouts-cancel",
    "num": 15,
    "track": "dart3_async",
    "tier": "free",
    "title": {
      "hu": "Hibatűrő HTTP kliens: Timeout, Retry és `Cancellation`",
      "en": "Resilient HTTP Clients: Timeouts, Retries & Abort",
      "zh": "高可靠 HTTP 客户端：超时、退避重试与取消"
    },
    "summary": {
      "hu": "Védj minden LLM és API hívást `timeout()`, exponenciális backoff-fal és zárt `http.Client`-tel.",
      "en": "Guard every API and LLM call with hard timeouts, retry backoff, and clean client disposal.",
      "zh": "为每次接口与大模型调用配置硬超时、指数退避与资源释放。"
    },
    "agenticNote": {
      "hu": "Mobilhálózaton gyakori a 4G→Wi-Fi váltás: az idempotens retry + timeout megmenti az ágens munkamenetét!",
      "en": "Mobile networks drop during 4G→Wi-Fi handoffs — bounded timeouts and retries keep agents resilient!",
      "zh": "移动网络频繁切换，有界超时与退避重试保障移动端智能体永不假死！"
    },
    "code": "Future<Result<String>> fetchWithTimeout(Future<String> Function() req) async {\n  try {\n    final body = await req().timeout(const Duration(seconds: 10));\n    return Ok(body);\n  } on TimeoutException {\n    return Err('Request timed out after 10s');\n  }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "timeout",
            "v": "10s hard ceiling"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.timeout(const Duration(seconds: 10))` garantálja, hogy a spinner sosem forog végtelenségig.",
          "en": "`.timeout(const Duration(seconds: 10))` ensures users never stare at an infinite spinner.",
          "zh": "硬性 10 秒超时确保界面绝不会陷入无限加载圈。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "typed_err",
            "v": "on TimeoutException -> Err(...)"
          }
        ],
        "out": [
          "Ok(body) or Err('Request timed out')"
        ],
        "explain": {
          "hu": "A specifikus `on TimeoutException` elkapás tiszta `Err` állapotot ad a Flutter UI-nak.",
          "en": "Catching `on TimeoutException` specifically converts failure into a crisp UI `Err` state.",
          "zh": "精准捕获 `TimeoutException`，转化为友好的 UI 错误态。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes specifikus `on TimeoutException` blokkot használni a puszta `catch (e)` előtt?",
        "en": "Why catch specific exceptions like `on TimeoutException` before a generic fallback?",
        "zh": "为什么要在通用捕获前显式写 `on TimeoutException`？"
      },
      "opts": [
        {
          "hu": "Megkülönbözteti az újrapróbálható hálózati timeoutot a programozói hibáktól (pl. `TypeError`)",
          "en": "Distinguishes retryable network timeouts from programming bugs like `TypeError`",
          "zh": "区分可重试的网络超时与真正的代码逻辑 bug"
        },
        {
          "hu": "Gyorsabb a fordítás",
          "en": "Faster compile",
          "zh": "编译更快"
        },
        {
          "hu": "Törli a cache-t",
          "en": "Clears cache",
          "zh": "清空缓存"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A célzott hibakezelés tisztább UX-et és megbízhatóbb ágens-újrapróbálkozást ad.",
        "en": "Targeted catches enable smart retries and helpful user-facing recovery actions.",
        "zh": "精准分类异常才能做出正确的自动重试与用户提示。"
      }
    }
  },
  {
    "id": "16-dart-io-stdio-cli",
    "num": 16,
    "track": "dart3_async",
    "tier": "free",
    "title": {
      "hu": "`dart:io` CLI és Natív Bináris Fordítás (`dart compile exe`)",
      "en": "`dart:io` CLIs & AOT Native Binaries (`dart compile exe`)",
      "zh": "`dart:io` 命令行与 AOT 原生二进制编译"
    },
    "summary": {
      "hu": "Fordíts önálló natív Dart MCP szervert `dart compile exe bin/mcp.dart`-tal — 5 ms indítási idővel!",
      "en": "Compile standalone native Dart MCP servers via `dart compile exe` with ~5 ms startup time.",
      "zh": "用 `dart compile exe` 将 Dart MCP 服务器编译为独立原生可执行文件，5 毫秒极速启动。"
    },
    "agenticNote": {
      "hu": "Minden debug napló `stderr.writeln(...)`-be kerül, hogy a `stdout` 100%-ban tiszta JSON-RPC maradjon!",
      "en": "Route diagnostics to `stderr.writeln(...)` so `stdout` stays 100% pure JSON-RPC frames!",
      "zh": "诊断日志全部写入 `stderr`，保持 `stdout` 100% 纯净传输 JSON-RPC！"
    },
    "code": "import 'dart:convert';\nimport 'dart:io';\n\nFuture<void> main() async {\n  await for (final line in stdin.transform(utf8.decoder).transform(const LineSplitter())) {\n    stderr.writeln('[mcp] received ${line.length} bytes');\n    stdout.writeln(jsonEncode({'jsonrpc': '2.0', 'id': 1, 'result': {'ok': true}}));\n  }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "stdio",
            "v": "async line-delimited JSON-RPC"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `stdin.transform(utf8.decoder).transform(const LineSplitter())` nem-blokkoló módon olvassa az MCP üzeneteket.",
          "en": "Non-blocking async stream framing reads JSON-RPC lines cleanly.",
          "zh": "非阻塞异步流式读取逐行 JSON-RPC 请求帧。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "aot",
            "v": "dart compile exe -> native binary"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"ok\":true}}"
        ],
        "explain": {
          "hu": "A `dart compile exe` egyetlen önálló natív binárist állít elő Dart SDK függőség nélkül.",
          "en": "`dart compile exe` outputs a single self-contained native executable.",
          "zh": "`dart compile exe` 产出零依赖独立原生二进制文件。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik parancs fordít egy Dart MCP szervert önálló natív futtatható fájlba?",
        "en": "Which command compiles a Dart MCP server into a standalone native executable?",
        "zh": "哪条命令可将 Dart MCP 服务器编译为独立原生可执行文件？"
      },
      "opts": [
        {
          "hu": "`dart compile exe bin/mcp.dart`",
          "en": "`dart compile exe bin/mcp.dart`",
          "zh": "`dart compile exe bin/mcp.dart`"
        },
        {
          "hu": "`flutter build apk`",
          "en": "`flutter build apk`",
          "zh": "`flutter build apk`"
        },
        {
          "hu": "`dart pub get`",
          "en": "`dart pub get`",
          "zh": "`dart pub get`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Dart AOT fordítója macOS, Linux és Windows natív binárisokat is épít villámgyors indulással.",
        "en": "Dart AOT builds fast native executables for macOS, Linux, and Windows.",
        "zh": "Dart AOT 编译器直接产出全平台极速原生二进制。"
      }
    }
  },
  {
    "id": "17-ffi-native-c-interop",
    "num": 17,
    "track": "dart3_async",
    "tier": "free",
    "title": {
      "hu": "`dart:ffi`: Közvetlen C / SQLite / Rust Interop",
      "en": "`dart:ffi`: Direct Zero-Channel C & Rust Interop",
      "zh": "`dart:ffi`：零桥接开销直调 C 与 Rust 原生库"
    },
    "summary": {
      "hu": "Hívj nagy sebességű C vagy Rust natív könyvtárakat közvetlenül Dartból Platform Channel szerializáció nélkül.",
      "en": "Call high-speed C, SQLite, or Rust libraries directly from Dart with zero Platform Channel serialization.",
      "zh": "无需 Platform Channel 编解码，直接从 Dart 高速调用 C、SQLite 或 Rust 库。"
    },
    "agenticNote": {
      "hu": "Az on-device `llama.cpp` és `sqlite-vec` integrációk Flutterben `dart:ffi`-n keresztül futnak közel C sebességgel!",
      "en": "On-device `llama.cpp` and `sqlite-vec` engines integrate into Flutter via `dart:ffi` at native speed!",
      "zh": "端侧 `llama.cpp` 与 `sqlite-vec` 在 Flutter 中均经由 `dart:ffi` 以原生速度运行！"
    },
    "code": "import 'dart:ffi';\n\ntypedef NativeAdd = Int32 Function(Int32 a, Int32 b);\ntypedef DartAdd = int Function(int a, int b);\n\n// Lookup symbol from loaded DynamicLibrary:\n// final add = dylib.lookupFunction<NativeAdd, DartAdd>('add_i32');",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "ffi",
            "v": "NativeAdd -> DartAdd binding"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `dart:ffi` típusosan leképezi a C ABI (`Int32`) és a Dart (`int`) szignatúrát.",
          "en": "`dart:ffi` binds exact C ABI types (`Int32`) cleanly to Dart types (`int`).",
          "zh": "`dart:ffi` 将精确 C ABI 类型与 Dart 签名直接绑定。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "overhead",
            "v": "nanosecond direct C call"
          }
        ],
        "out": [
          "FFI call add_i32(-7, 5) => -2"
        ],
        "explain": {
          "hu": "Az `ffigen` csomag automatikusan generálja a Dart kötéseket bármely `.h` C fejlécfájlból!",
          "en": "`package:ffigen` auto-generates bindings straight from any C `.h` header file!",
          "zh": "`ffigen` 可直接从 C 头文件自动生成强类型 Dart 绑定！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen előnye van a `dart:ffi`-nek a hagyományos `MethodChannel`-lel szemben nagy teljesítményű natív könyvtáraknál?",
        "en": "What advantage does `dart:ffi` have over `MethodChannel` for high-throughput native libraries?",
        "zh": "对于高吞吐原生库，`dart:ffi` 相比传统 `MethodChannel` 有何优势？"
      },
      "opts": [
        {
          "hu": "Közvetlen szinkron/Isolate C hívás üzenet-szerializáció nélkül, és minden platformon egységes",
          "en": "Direct C calls with zero message serialization overhead across all platforms",
          "zh": "零消息序列化开销直接调用 C 符号，且跨全端统一"
        },
        {
          "hu": "Csak weben működik",
          "en": "Web only",
          "zh": "仅限 Web"
        },
        {
          "hu": "Automatikusan UI-t rajzol",
          "en": "Draws UI automatically",
          "zh": "自动绘制界面"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `dart:ffi` + `Isolate.run()` a sztenderd alapja a helyi AI inference és SQLite/Vector Flutter csomagoknak.",
        "en": "`dart:ffi` inside background Isolates powers local AI inference and SQLite/vector engines in Flutter.",
        "zh": "`dart:ffi` 结合后台 Isolate 是 Flutter 端侧大模型推理与本地向量库的基石。"
      }
    }
  },
  {
    "id": "18-completers-debounce",
    "num": 18,
    "track": "dart3_async",
    "tier": "free",
    "title": {
      "hu": "Debounce és `Timer` keresőmezőkhöz és ágens-javaslatokhoz",
      "en": "Debouncing Search & Agent Suggestions Cleanly",
      "zh": "搜索防抖与异步生命周期清理"
    },
    "summary": {
      "hu": "Várj 300 ms-ot gépelés után, mielőtt keresést vagy embedding lekérdezést indítasz, és zárd le a `Timer`-t `dispose()`-ban!",
      "en": "Debounce live search and RAG queries by 300 ms and always cancel timers cleanly in `dispose()`.",
      "zh": "用 300ms 防抖保护实时搜索与 RAG 接口，并在 `dispose()` 中及时取消定时器。"
    },
    "agenticNote": {
      "hu": "Debounce nélkül egy 20 betűs keresés 20 felesleges embedding API hívást indítana el — 10 soros `Debouncer` 95% költséget spórol!",
      "en": "Without debouncing, typing 20 characters fires 20 redundant RAG queries — a 10-line debouncer cuts API calls by 95%!",
      "zh": "没有防抖时输入 20 字会触发 20 次重复 RAG 请求，10 行防抖器立省 95% 成本！"
    },
    "code": "class Debouncer {\n  Timer? _timer;\n  void run(Duration delay, void Function() action) {\n    _timer?.cancel();\n    _timer = Timer(delay, action);\n  }\n  void dispose() => _timer?.cancel();\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "cancel",
            "v": "drops superseded keystrokes"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden új leütés törli az előző várakozó időzítőt, így csak a felhasználó megállása után fut le a lekérdezés.",
          "en": "Each new keystroke cancels the pending timer so only the settled query executes.",
          "zh": "每次新按键都取消前一次待执行任务，仅在停顿后发起查询。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "cleanup",
            "v": "dispose() prevents setState after unmount"
          }
        ],
        "out": [
          "Fired 1 RAG query instead of 20"
        ],
        "explain": {
          "hu": "A `dispose()` elkerüli a klasszikus Flutter `setState() called after dispose()` hibát!",
          "en": "Calling `dispose()` prevents the classic Flutter `setState() after dispose()` crash!",
          "zh": "调用 `dispose()` 彻底杜绝经典 `setState() after dispose()` 报错！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező `_timer?.cancel()` hívása a Flutter widget `dispose()` metódusában?",
        "en": "Why must you call `_timer?.cancel()` inside a Flutter widget's `dispose()` method?",
        "zh": "为什么必须在 Flutter Widget 的 `dispose()` 中调用 `_timer?.cancel()`？"
      },
      "opts": [
        {
          "hu": "Megakadályozza, hogy a képernyő bezárása után fusson le a callback és hibát vagy memóriaszivárgást okozzon",
          "en": "Prevents callbacks firing after unmount, avoiding crashes and memory leaks",
          "zh": "防止页面销毁后回调继续触发导致崩溃或内存泄漏"
        },
        {
          "hu": "Gyorsítja a navigációt",
          "en": "Speeds up routes",
          "zh": "加速路由"
        },
        {
          "hu": "Nem kötelező",
          "en": "Optional",
          "zh": "可选"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden `Timer`, `StreamSubscription` és `TextEditingController` bezárandó `dispose()`-ban (vagy Riverpod `ref.onDispose`-ban)!",
        "en": "Always clean up every `Timer`, `StreamSubscription`, and `Controller` in `dispose()` or `ref.onDispose`!",
        "zh": "所有定时器、流订阅与控制器都应在 `dispose()` 或 `ref.onDispose` 中清理！"
      }
    }
  },
  {
    "id": "19-widget-tree-composition",
    "num": 19,
    "track": "flutter_riverpod",
    "tier": "free",
    "title": {
      "hu": "Flutter Widget-fa, `const` Kompozíció és Layout Constraints",
      "en": "Flutter Widget Composition & Constraints Go Down",
      "zh": "Flutter Widget 组合与核心布局法则"
    },
    "summary": {
      "hu": "Értsd meg a Flutter aranyszabályát: *Constraints go down. Sizes go up. Parent sets position.*",
      "en": "Master Flutter's layout law: *Constraints go down. Sizes go up. Parent sets position.*",
      "zh": "吃透 Flutter 黄金布局法则：约束向下传递，尺寸向上回报，父级决定位置。"
    },
    "agenticNote": {
      "hu": "Kis, önálló `const StatelessWidget` osztályok (segédfüggvények helyett!) tisztábbá és gyorsabbá teszik az AI által generált UI-t.",
      "en": "Splitting UI into small `const StatelessWidget` classes (never helper methods returning Widgets!) keeps rebuilds surgical.",
      "zh": "将界面拆分为小巧 `const StatelessWidget`（而非返回 Widget 的辅助函数），让局部刷新精准高效。"
    },
    "code": "class StationTile extends StatelessWidget {\n  const StationTile({super.key, required this.name, required this.tempC});\n  final String name;\n  final int? tempC;\n\n  @override\n  Widget build(BuildContext context) => ListTile(\n    title: Text(name),\n    trailing: Text(tempC != null ? '${tempC}°C' : 'OFFLINE'),\n  );\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "key",
            "v": "super.key + const constructor"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Dart 3 `super.key` tömör és a `const` konstruktor engedi a Flutter elem-újrahasznosítást.",
          "en": "`super.key` keeps constructors crisp while `const` unlocks element reuse.",
          "zh": "`super.key` 简洁优雅，`const` 构造解锁元素级高效复用。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "null_ui",
            "v": "0 -> '0°C', null -> 'OFFLINE'"
          }
        ],
        "out": [
          "Rendered ListTile: Hill | 0°C",
          "Rendered ListTile: Lake | OFFLINE"
        ],
        "explain": {
          "hu": "Az UI rétegben is szigorúan `tempC != null` dönti el a megjelenítést!",
          "en": "Even in the UI layer, strict `tempC != null` displays `0°C` vs `OFFLINE` truthfully!",
          "zh": "界面层同样严格以 `tempC != null` 区分 `0°C` 与 `OFFLINE`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a Flutter elrendezési motorjának (layout) alapvető aranyszabálya?",
        "en": "What is the fundamental rule of Flutter's layout engine?",
        "zh": "Flutter 布局引擎的根本法则是什么？"
      },
      "opts": [
        {
          "hu": "Constraints go down. Sizes go up. Parent sets position.",
          "en": "Constraints go down. Sizes go up. Parent sets position.",
          "zh": "约束向下传递，尺寸向上回报，父级决定位置。"
        },
        {
          "hu": "HTML CSS Flexbox öröklődés",
          "en": "CSS cascade inheritance",
          "zh": "CSS 级联继承"
        },
        {
          "hu": "A gyermek dönti el a pozíciót",
          "en": "Child sets its own global position",
          "zh": "子级决定全局坐标"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez magyarázza meg, miért kell `Expanded` egy `Row`/`Column` belsejében lévő `ListView` vagy hosszú `Text` köré!",
        "en": "This explains why a `ListView` inside a `Column` needs `Expanded` to receive bounded height constraints!",
        "zh": "理解此法则就能瞬间明白为何 `Column` 内的 `ListView` 必须包裹 `Expanded`！"
      }
    }
  },
  {
    "id": "20-riverpod-async-notifier",
    "num": 20,
    "track": "flutter_riverpod",
    "tier": "free",
    "title": {
      "hu": "Riverpod: `AsyncNotifier` és Reaktív `AsyncValue` Állapot",
      "en": "Riverpod: `AsyncNotifier` & Exhaustive `AsyncValue` UI",
      "zh": "Riverpod：`AsyncNotifier` 与完备 `AsyncValue` 状态管理"
    },
    "summary": {
      "hu": "Kezeld típusosan a betöltés, adat és hiba állapotokat `ref.watch(weatherProvider).when(...)` segítségével!",
      "en": "Handle loading, data, and error UI states cleanly with Riverpod `AsyncNotifier` and `switch (asyncVal)`.",
      "zh": "用 Riverpod `AsyncNotifier` 与 `AsyncValue` 模式匹配优雅处理加载、数据与错误态。"
    },
    "agenticNote": {
      "hu": "A Riverpod automatikusan leiratkozik (`autoDispose`) amikor a képernyő bezárul, megelőzve az AI stream memóriaszivárgást!",
      "en": "Riverpod auto-disposes providers when screens pop, preventing leaked AI streams automatically!",
      "zh": "页面关闭时 Riverpod 自动销毁 Provider，彻底杜绝 AI 流式订阅泄漏！"
    },
    "code": "class WeatherController extends AutoDisposeAsyncNotifier<WeatherResult> {\n  @override\n  Future<WeatherResult> build() => ref.read(weatherRepoProvider).fetchWarmest();\n\n  Future<void> refresh() async {\n    state = const AsyncLoading();\n    state = await AsyncValue.guard(() => ref.read(weatherRepoProvider).fetchWarmest());\n  }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "di",
            "v": "ref.read(weatherRepoProvider)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Riverpod beépített tesztelhető DI konténer: widget tesztben 1 soros `overrides: [...]`-szal mockolható!",
          "en": "Riverpod doubles as a clean DI container — override `weatherRepoProvider` in 1 line inside `flutter test`!",
          "zh": "Riverpod 自带优雅依赖注入，单测中一行 `overrides` 即可轻松 Mock！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "guard",
            "v": "AsyncValue.guard catches errors cleanly"
          }
        ],
        "out": [
          "State: AsyncData(Warmest('Park', -2))"
        ],
        "explain": {
          "hu": "Az `AsyncValue.guard` automatikusan `AsyncError`-ba csomagolja a kivételeket `try/catch` nélkül.",
          "en": "`AsyncValue.guard` captures exceptions into `AsyncError` cleanly without manual `try/catch`.",
          "zh": "`AsyncValue.guard` 自动把异常包装成 `AsyncError`，零繁琐 `try/catch`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a különbség a `ref.watch()` és a `ref.read()` között Riverpodban?",
        "en": "What is the difference between `ref.watch()` and `ref.read()` in Riverpod?",
        "zh": "Riverpod 中 `ref.watch()` 与 `ref.read()` 有何区别？"
      },
      "opts": [
        {
          "hu": "`ref.watch` újraépíti a widgetet változáskor (`build`-ben); `ref.read` egyszer olvas (pl. gomb `onPressed`-ben)",
          "en": "`ref.watch` subscribes and rebuilds (use in `build`); `ref.read` reads once (use in `onPressed` callbacks)",
          "zh": "`ref.watch` 监听变化触发重建（用于 `build`）；`ref.read` 单次读取（用于按钮回调）"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有区别"
        },
        {
          "hu": "`ref.read` törli az adatot",
          "en": "`ref.read` deletes state",
          "zh": "`ref.read` 清空状态"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Soha ne hívj `ref.watch`-ot egy gomb `onPressed` eseménykezelőjében — oda `ref.read` való!",
        "en": "Never call `ref.watch` inside `onPressed` — use `ref.read` for event triggers!",
        "zh": "事件回调里一律用 `ref.read`，渲染逻辑里一律用 `ref.watch`！"
      }
    }
  },
  {
    "id": "21-listview-slivers-perf",
    "num": 21,
    "track": "flutter_riverpod",
    "tier": "free",
    "title": {
      "hu": "Nagy listák: `ListView.builder` és `CustomScrollView` Sliverek",
      "en": "Virtualizing Long Chats: `ListView.builder` & Slivers",
      "zh": "长对话虚拟列表：`ListView.builder` 与 Sliver 引擎"
    },
    "summary": {
      "hu": "Renderelj 10 000 ágens-üzenetet konstans memóriával lusta `ListView.builder` virtualizációval!",
      "en": "Render 10,000 agent messages at a locked 120 FPS using lazy `ListView.builder` virtualization.",
      "zh": "用惰性虚拟化 `ListView.builder` 在 120 FPS 下恒定内存渲染万条智能体对话。"
    },
    "agenticNote": {
      "hu": "Az AI chat-konzolokban `reverse: true` + `ListView.builder` azonnali alulról induló görgetést ad ugrálás nélkül!",
      "en": "`ListView.builder(reverse: true, ...)` anchors AI chat threads smoothly at the bottom without scroll jumps!",
      "zh": "AI 聊天界面配合 `ListView.builder(reverse: true)` 天然锚定底部且零跳动！"
    },
    "code": "ListView.builder(\n  reverse: true,\n  itemCount: messages.length,\n  itemBuilder: (context, i) {\n    final msg = messages[messages.length - 1 - i];\n    return MessageBubble(key: ValueKey(msg.id), msg: msg);\n  },\n)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "virtualized",
            "v": "only ~12 visible items built"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `ListView.builder` csak a képernyőn látható elemeket építi meg (szemben a sima `Column` / `ListView(children:)`-szel!).",
          "en": "`ListView.builder` instantiates only visible viewport items instead of all 10,000 at once!",
          "zh": "`ListView.builder` 仅构建视口内可见项，而非一次性创建全部万个节点！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "key",
            "v": "ValueKey(msg.id) preserves state"
          }
        ],
        "out": [
          "Rendered 12/10,000 bubbles at 120 FPS"
        ],
        "explain": {
          "hu": "A stabil `ValueKey(msg.id)` megőrzi az animációk és kijelölések állapotát új üzenetek érkezésekor.",
          "en": "Stable `ValueKey(msg.id)` preserves animation and text-selection state as new messages stream in.",
          "zh": "稳定的 `ValueKey(msg.id)` 在新消息涌入时完好保留动画与选中状态。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért lassú a `SingleChildScrollView(child: Column(children: items.map(...)))` 2000 chat-üzenetnél?",
        "en": "Why is `SingleChildScrollView(child: Column(children: ...))` slow for 2,000 chat messages?",
        "zh": "为何 2000 条消息时使用 `SingleChildScrollView + Column` 会严重卡顿？"
      },
      "opts": [
        {
          "hu": "Egyszerre mind a 2000 widgetet felépíti és elrendezi virtualizáció nélkül",
          "en": "Eagerly builds and lays out all 2,000 widgets at once with zero virtualization",
          "zh": "缺少虚拟化，一次性构建并布局全部 2000 个 Widget"
        },
        {
          "hu": "Nem támogatja a szöveget",
          "en": "No text support",
          "zh": "不支持文本"
        },
        {
          "hu": "Csak iOS-en lassú",
          "en": "Slow on iOS only",
          "zh": "仅 iOS 慢"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden dinamikus listához alapból `ListView.builder` vagy `SliverList.builder` használandó!",
        "en": "Always default to `ListView.builder` or `SliverList.builder` for dynamic lists.",
        "zh": "凡是动态长度列表，一律首选 `ListView.builder` 或 `SliverList.builder`。"
      }
    }
  },
  {
    "id": "22-gorouter-deep-links",
    "num": 22,
    "track": "flutter_riverpod",
    "tier": "free",
    "title": {
      "hu": "Deklaratív Navigáció: `GoRouter`, Deep Linkek és Auth Guard",
      "en": "Declarative Routing with `GoRouter`, Deep Links & Guards",
      "zh": "声明式路由 `GoRouter`：深度链接与鉴权守卫"
    },
    "summary": {
      "hu": "Támogass webes URL-eket, mobil deep linkeket és Pro jogosultság-átirányítást egyetlen `GoRouter` konfigurációval.",
      "en": "Support web URLs, mobile deep links, and Pro entitlement guards in one declarative `GoRouter` config.",
      "zh": "一套声明式 `GoRouter` 同时搞定 Web URL、移动端深度链接与 Pro 权限守卫。"
    },
    "agenticNote": {
      "hu": "A `redirect` guard automatikusan a fizetős kapura irányít, ha egy nem-Pro felhasználó közvetlenül `/labs/50` URL-t nyit meg!",
      "en": "A `redirect` guard intercepts direct `/labs/50` deep links cleanly if the user lacks Pro access!",
      "zh": "`redirect` 守卫在免费用户直达 `/labs/50` 深链时优雅引导至升级页！"
    },
    "code": "final router = GoRouter(\n  redirect: (ctx, state) {\n    final isProRoute = state.matchedLocation.startsWith('/pro');\n    return (isProRoute && !hasProAccess) ? '/upgrade' : null;\n  },\n  routes: [\n    GoRoute(path: '/', builder: (_, __) => const HomeScreen()),\n    GoRoute(path: '/pro/rag', builder: (_, __) => const RagLabScreen()),\n  ],\n);",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "guard",
            "v": "/pro/* -> /upgrade if free"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `redirect` visszaadott `null` értéke engedi tovább az eredeti útvonalat; sztring esetén átirányít.",
          "en": "Returning `null` from `redirect` allows navigation; returning a path redirects cleanly.",
          "zh": "`redirect` 返回 `null` 放行原路径，返回目标字符串则自动重定向。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "cross_platform",
            "v": "iOS + Android + Web + macOS"
          }
        ],
        "out": [
          "Navigated to /pro/rag (authorized)"
        ],
        "explain": {
          "hu": "Ugyanaz a router fut böngészőben URL-sávval és mobilon natív deep linkként!",
          "en": "One router serves browser URL bars and native mobile deep links alike.",
          "zh": "一套路由代码同步适配浏览器地址栏与移动端深度链接。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit kell visszaadnia a `GoRouter` `redirect` függvényének, ha a navigáció engedélyezett?",
        "en": "What should `GoRouter`'s `redirect` callback return when navigation is allowed to proceed?",
        "zh": "`GoRouter` 的 `redirect` 回调在允许放行时应返回什么？"
      },
      "opts": [
        {
          "hu": "`null`",
          "en": "`null`",
          "zh": "`null`"
        },
        {
          "hu": "`true`",
          "en": "`true`",
          "zh": "`true`"
        },
        {
          "hu": "`'/'`",
          "en": "`'/'`",
          "zh": "`'/'`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ha `state.matchedLocation`-t adnál vissza, végtelen átirányítási ciklust okozna — `null` jelzi az engedélyt!",
        "en": "Returning the current path loops forever — `null` signals 'no redirect needed'!",
        "zh": "返回当前路径会触发重定向死循环，返回 `null` 才表示无需跳转！"
      }
    }
  },
  {
    "id": "23-material3-design-tokens",
    "num": 23,
    "track": "flutter_riverpod",
    "tier": "free",
    "title": {
      "hu": "Material 3 `ThemeData`, `ThemeExtension` és Design Tokenek",
      "en": "Material 3 `ThemeData`, `ThemeExtension` & Design Tokens",
      "zh": "Material 3 主题与自定义 `ThemeExtension` 设计令牌"
    },
    "summary": {
      "hu": "Köss Figma design tokeneket (színek, térközök, sötét/világos mód) típusos `ThemeExtension` osztályba!",
      "en": "Bind Figma design tokens cleanly across Light & Dark modes using typed `ThemeExtension` classes.",
      "zh": "用强类型 `ThemeExtension` 将 Figma 设计令牌无缝映射到深浅双主题。"
    },
    "agenticNote": {
      "hu": "Soha ne égess be `Color(0xFF...)` értékeket a widgetekbe — `Theme.of(context).colorScheme` biztosítja az egységes sötét/világos megjelenést!",
      "en": "Never hardcode `Color(0xFF...)` inside widgets — reading `Theme.of(context)` guarantees crisp dark/light parity!",
      "zh": "切忌在组件内硬编码色值，统一读取 `Theme.of(context)` 确保深浅主题完美一致！"
    },
    "code": "final darkTheme = ThemeData(\n  useMaterial3: true,\n  colorScheme: ColorScheme.fromSeed(\n    seedColor: const Color(0xFF0284C7),\n    brightness: Brightness.dark,\n  ),\n);",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "m3",
            "v": "Material 3 tonal palettes"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `ColorScheme.fromSeed` WCAG AA kontraszt-arányú, harmonikus színpalettát generál minden komponenshez.",
          "en": "`ColorScheme.fromSeed` derives accessible, contrast-checked surface & accent roles automatically.",
          "zh": "`ColorScheme.fromSeed` 自动派生符合无障碍对比度的和谐色板。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "dark_mode",
            "v": "Brightness.dark"
          }
        ],
        "out": [
          "Theme initialized: Sky Blue M3 Dark"
        ],
        "explain": {
          "hu": "Egyetlen token-váltással az egész alkalmazás minden képernyője frissül.",
          "en": "Updating one seed token themes every screen across mobile, web, and desktop.",
          "zh": "修改单一令牌即可全端同步刷新所有页面视觉。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik Flutter osztály teszi lehetővé saját típusos design tokenek (pl. `agentAccent`) hozzáadását a `ThemeData`-hoz?",
        "en": "Which Flutter class lets you attach custom typed design tokens (like `agentAccent`) to `ThemeData`?",
        "zh": "哪个 Flutter 基类允许向 `ThemeData` 挂载自定义强类型设计令牌？"
      },
      "opts": [
        {
          "hu": "`ThemeExtension<T>`",
          "en": "`ThemeExtension<T>`",
          "zh": "`ThemeExtension<T>`"
        },
        {
          "hu": "`GlobalColorMap`",
          "en": "`GlobalColorMap`",
          "zh": "`GlobalColorMap`"
        },
        {
          "hu": "`CssSheet`",
          "en": "`CssSheet`",
          "zh": "`CssSheet`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `ThemeExtension<T>` még sima animált témaváltást (`lerp`) is támogat világos és sötét mód között!",
        "en": "`ThemeExtension<T>` even supports smooth animated `lerp` transitions when toggling dark/light mode!",
        "zh": "`ThemeExtension<T>` 还原生支持深浅主题切换时的丝滑 `lerp` 插值动画！"
      }
    }
  },
  {
    "id": "24-widget-testing-goldens",
    "num": 24,
    "track": "flutter_riverpod",
    "tier": "free",
    "title": {
      "hu": "Widget Tesztelés (`WidgetTester`) és Accessibility Semantics",
      "en": "Widget Testing (`WidgetTester`) & Accessibility Semantics",
      "zh": "Widget 交互测试（`WidgetTester`）与无障碍语义"
    },
    "summary": {
      "hu": "Teszteld az egész Weather Desk felületet gombnyomásokkal, Riverpod override-dal és `find.text` állításokkal!",
      "en": "Test full Flutter screens with taps, Riverpod provider overrides, and `WidgetTester` assertions.",
      "zh": "用 `WidgetTester` 模拟点击交互、Riverpod 注入覆盖并精准断言界面渲染。"
    },
    "agenticNote": {
      "hu": "Az önjavító Flutter ágens nemcsak fordít, hanem `tester.tap()`-pel valóban végigkattintja és ellenőrzi az elkészült képernyőt!",
      "en": "Self-healing Flutter agents run `tester.tap()` to verify rendered screens end-to-end in CI!",
      "zh": "自修复 Flutter 智能体可用 `tester.tap()` 在 CI 中端到端点击验真界面！"
    },
    "code": "testWidgets('shows OFFLINE for null sensor and 0°C for zero', (tester) async {\n  await tester.pumpWidget(const MaterialApp(home: Scaffold(\n    body: StationTile(name: 'Hill', tempC: 0),\n  )));\n  expect(find.text('0°C'), findsOneWidget);\n  expect(find.text('OFFLINE'), findsNothing);\n});",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "pump",
            "v": "renders widget tree headlessly"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `tester.pumpWidget` fej nélkül felépíti a teljes Widget- és RenderObject-fát milliszekundumok alatt.",
          "en": "`tester.pumpWidget` mounts the complete widget & render tree headlessly in milliseconds.",
          "zh": "`tester.pumpWidget` 毫秒级无头挂载完整 Widget 与渲染树。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "assert",
            "v": "'0°C' found, 'OFFLINE' absent"
          }
        ],
        "out": [
          "00:01 +1: All widget tests passed!"
        ],
        "explain": {
          "hu": "Bizonyítja, hogy az UI is pontosan megjeleníti a `0°C` mérést offline felirat helyett.",
          "en": "Proves the UI visually distinguishes `0°C` from `OFFLINE`.",
          "zh": "端到端验证界面正确显示 `0°C` 而非误判离线。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik metódus futtatja tovább az animációkat és időzítőket a következő képkockára egy Flutter Widget tesztben?",
        "en": "Which `WidgetTester` method advances animations/frames in a Flutter widget test?",
        "zh": "在 Flutter Widget 测试中哪个方法用于推进帧渲染与动画？"
      },
      "opts": [
        {
          "hu": "`await tester.pump()` / `await tester.pumpAndSettle()`",
          "en": "`await tester.pump()` / `await tester.pumpAndSettle()`",
          "zh": "`await tester.pump()` / `await tester.pumpAndSettle()`"
        },
        {
          "hu": "`sleep(1)`",
          "en": "`sleep(1)`",
          "zh": "`sleep(1)`"
        },
        {
          "hu": "`window.reload()`",
          "en": "`window.reload()`",
          "zh": "`window.reload()`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `pump()` pontosan egy képkockát lép; a `pumpAndSettle()` megvárja, amíg minden animáció lecseng.",
        "en": "`pump()` steps one frame; `pumpAndSettle()` waits until all scheduled animations settle.",
        "zh": "`pump()` 步进单帧，`pumpAndSettle()` 等待所有动画完成收尾。"
      }
    }
  },
  {
    "id": "25-local-storage-drift-secure",
    "num": 25,
    "track": "flutter_riverpod",
    "tier": "free",
    "title": {
      "hu": "Offline-First Adattárolás: Drift (SQLite) & Secure Storage",
      "en": "Offline-First Persistence: Drift SQLite & Secure Storage",
      "zh": "离线优先持久化：Drift（SQLite）与安全密钥存储"
    },
    "summary": {
      "hu": "Tárolj strukturált ágens-előzményeket típusos SQLite-ban, az API kulcsokat pedig kizárólag Keychain/Keystore-ban!",
      "en": "Store structured offline history in typed SQLite (Drift) while locking API keys inside OS Keychain/Keystore.",
      "zh": "用强类型 Drift SQLite 持久化离线记录，敏感 API 密钥一律存入系统级 Keychain/Keystore。"
    },
    "agenticNote": {
      "hu": "Soha ne ments `OPENAI_API_KEY`-t vagy JWT-t `SharedPreferences`-be (sima szöveg!) — mindig `FlutterSecureStorage`-t használj!",
      "en": "NEVER store API keys or JWTs in plain-text `SharedPreferences` — always use `FlutterSecureStorage`!",
      "zh": "严禁把 API 密钥或 JWT 存进明文 `SharedPreferences`，必须使用 `FlutterSecureStorage`！"
    },
    "code": "final storage = const FlutterSecureStorage();\nawait storage.write(key: 'byok_api_key', value: userKey);\nfinal savedKey = await storage.read(key: 'byok_api_key');",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "security",
            "v": "iOS Keychain / Android Keystore"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `FlutterSecureStorage` natív hardver-támogatott titkosítással védi a BYOK API kulcsokat és tokeneket.",
          "en": "`FlutterSecureStorage` encrypts tokens using iOS Keychain and Android Keystore natively.",
          "zh": "`FlutterSecureStorage` 调用 iOS 钥匙串与安卓 Keystore 硬件级加密保护密钥。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "nullable",
            "v": "String? (null if never set)"
          }
        ],
        "out": [
          "Loaded BYOK key securely from OS enclave"
        ],
        "explain": {
          "hu": "A `read()` típusa `Future<String?>` — ha nincs mentve kulcs, `null`-t ad és offline módra váltunk.",
          "en": "`read()` returns `Future<String?>`, falling back cleanly to offline mode when unset.",
          "zh": "`read()` 返回可空 `Future<String?>`，未配置时优雅切换离线模式。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hol tárold a felhasználó BYOK LLM API kulcsát egy Flutter mobilalkalmazásban?",
        "en": "Where should you store a user's BYOK LLM API key in a Flutter mobile app?",
        "zh": "在 Flutter 移动应用中，用户的 BYOK 大模型密钥应存放在哪里？"
      },
      "opts": [
        {
          "hu": "Titkosított `FlutterSecureStorage` (Keychain / Keystore)",
          "en": "Encrypted `FlutterSecureStorage` (iOS Keychain / Android Keystore)",
          "zh": "加密的 `FlutterSecureStorage`（iOS Keychain / Android Keystore）"
        },
        {
          "hu": "`SharedPreferences` sima szövegben",
          "en": "Plain-text `SharedPreferences`",
          "zh": "明文 `SharedPreferences`"
        },
        {
          "hu": "A forráskódban `const` sztringként",
          "en": "Hardcoded `const` in source",
          "zh": "硬编码在源码中"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A forráskódba égetett kulcsok kinyerhetők az APK/IPA-ból — csak biztonságos tároló vagy backend proxy elfogadható!",
        "en": "Hardcoded keys are trivially extracted from APK/IPA binaries — use secure storage or a backend proxy!",
        "zh": "硬编码在客户端包内的密钥极易被反编译提取，务必使用安全存储或后端代理！"
      }
    }
  },
  {
    "id": "26-responsive-adaptive-ui",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Reszponzív & Adaptív UI: Mobil, Tablet, Desktop, Web",
      "en": "Responsive & Adaptive Layouts: Mobile, Tablet & Desktop",
      "zh": "全端自适应布局：手机、平板与桌面无缝切换"
    },
    "summary": {
      "hu": "Válts automatikusan `NavigationBar` (mobil) és `NavigationRail` (desktop/tablet) között `LayoutBuilder` törésponttal!",
      "en": "Switch cleanly between `NavigationBar` on phones and `NavigationRail` on wide screens via `LayoutBuilder`.",
      "zh": "用 `LayoutBuilder` 响应式断点在手机底栏与桌面侧边导轨间优雅切换。"
    },
    "agenticNote": {
      "hu": "Egyetlen Flutter kódbázis 6 platformon (iOS, Android, macOS, Windows, Linux, Web) ad prémium ágens-munkaállomást!",
      "en": "One Flutter codebase delivers a crisp agent workbench across iOS, Android, macOS, Windows, Linux, and Web!",
      "zh": "一套 Flutter 代码即可在六大平台交付精致统一的智能体工作台！"
    },
    "code": "Widget build(BuildContext context) => LayoutBuilder(\n  builder: (context, constraints) {\n    final isWide = constraints.maxWidth >= 840;\n    return isWide ? const DesktopWorkbench() : const MobileWorkbench();\n  },\n);",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "breakpoint",
            "v": "maxWidth >= 840 (Material 3 Expanded)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `LayoutBuilder` a szülő tényleges szélességét méri (osztott képernyős iPaden és desktop ablakban is pontos!).",
          "en": "`LayoutBuilder` responds to actual parent bounds — working cleanly even in iPad Split View!",
          "zh": "`LayoutBuilder` 响应实际父容器宽度，连平板分屏窗口也丝滑适配！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "layout",
            "v": "DesktopWorkbench or MobileWorkbench"
          }
        ],
        "out": [
          "Adapted smoothly to 1280px desktop layout"
        ],
        "explain": {
          "hu": "Nincs `MediaQuery` felesleges újrarajzolás, csak tiszta constraint-alapú elrendezés.",
          "en": "Clean constraint-driven responsiveness without unnecessary global rebuilds.",
          "zh": "基于约束精准响应，避免多余全局重绘。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes gyakran `LayoutBuilder`-t használni `MediaQuery.sizeOf(context)` helyett egy komponensnél?",
        "en": "Why prefer `LayoutBuilder` over `MediaQuery.sizeOf(context)` inside reusable panels?",
        "zh": "在可复用面板组件中为何常首选 `LayoutBuilder` 而非 `MediaQuery.sizeOf`？"
      },
      "opts": [
        {
          "hu": "A komponens saját szülőjének elérhető szélességét méri, nem az egész képernyőt",
          "en": "Measures the widget's actual parent constraints rather than the whole device screen",
          "zh": "测量的是组件自身实际父约束尺寸，而非整块物理屏幕"
        },
        {
          "hu": "Nem működik weben",
          "en": "Doesn't work on web",
          "zh": "不支持 Web"
        },
        {
          "hu": "Színeket állít",
          "en": "Sets colors",
          "zh": "设置颜色"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Osztott képernyős nézetben vagy oldalsáv mellett csak a `LayoutBuilder` ismeri a valós rendelkezésre álló helyet.",
        "en": "Inside side panels or split views, only `LayoutBuilder` knows the true available space.",
        "zh": "在侧边栏或分屏场景中，只有 `LayoutBuilder` 掌握真实可用空间。"
      }
    }
  },
  {
    "id": "27-accessibility-semantics",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Akadálymentesség (`Semantics`) és Billentyűzet-navigáció",
      "en": "Accessibility (`Semantics`) & Keyboard Shortcuts",
      "zh": "无障碍语义（`Semantics`）与全键盘快捷键"
    },
    "summary": {
      "hu": "Adj pontos képernyőolvasó címkéket (`Semantics`) és 48x48dp érintési célokat minden interaktív vezérlőhöz!",
      "en": "Provide screen-reader `Semantics` labels, 48x48dp touch targets, and desktop keyboard shortcuts.",
      "zh": "为所有交互控件提供清晰 `Semantics` 语义标签、48×48dp 触控区与桌面快捷键。"
    },
    "agenticNote": {
      "hu": "A `Semantics` fa nemcsak a VoiceOver/TalkBack felhasználókat, hanem a UI-tesztelő és Accessibility ágenseket is segíti!",
      "en": "Rich `Semantics` trees help both VoiceOver/TalkBack users AND automated Flutter UI testing agents!",
      "zh": "完善的语义树同时赋能视障用户与自动化 Flutter UI 测试智能体！"
    },
    "code": "Semantics(\n  label: 'Hill station temperature: 0 degrees Celsius, online',\n  child: const StationTile(name: 'Hill', tempC: 0),\n)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "a11y",
            "v": "VoiceOver / TalkBack ready"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az explicit `Semantics(label: ...)` érthető mondatot olvas fel a nyers `0°C` ikon helyett.",
          "en": "Explicit `Semantics` reads a clear sentence instead of cryptic symbols.",
          "zh": "显式语义标签让读屏软件播报清晰完整信息。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "testable",
            "v": "find.bySemanticsLabel(...)"
          }
        ],
        "out": [
          "Semantics node verified in flutter test"
        ],
        "explain": {
          "hu": "A `flutter test` `find.bySemanticsLabel` segítségével automatikusan ellenőrzi az akadálymentességet!",
          "en": "`flutter test` verifies accessibility automatically via `find.bySemanticsLabel`!",
          "zh": "`flutter test` 可直接用 `find.bySemanticsLabel` 自动化回归无障碍质量！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi az ajánlott minimális érintési célméret (touch target) mobil Flutter alkalmazásokban?",
        "en": "What is the recommended minimum interactive touch target size in mobile Flutter apps?",
        "zh": "移动端 Flutter 应用推荐的最小交互触控目标尺寸是多少？"
      },
      "opts": [
        {
          "hu": "48 × 48 dp (Material) / 44 × 44 pt (iOS)",
          "en": "48 × 48 dp (Material) / 44 × 44 pt (iOS)",
          "zh": "48 × 48 dp（Material）/ 44 × 44 pt（iOS）"
        },
        {
          "hu": "12 × 12 dp",
          "en": "12 × 12 dp",
          "zh": "12 × 12 dp"
        },
        {
          "hu": "100 × 100 dp",
          "en": "100 × 100 dp",
          "zh": "100 × 100 dp"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `flutter_test` beépített `meetsGuideline(androidTapTargetGuideline)` ellenőrzővel automatikusan auditálja ezt!",
        "en": "`flutter_test` includes `meetsGuideline(androidTapTargetGuideline)` to audit tap sizes automatically!",
        "zh": "`flutter_test` 内置 `androidTapTargetGuideline` 自动审计触控区合规性！"
      }
    }
  }
];
