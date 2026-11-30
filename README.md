# termtab (working name)

**Your dashboard, as a macOS Terminal — free, no permissions to fear.**

termtab is a Chrome extension that opens a dashboard in its own window, made to sit on your second monitor: a macOS desktop with a menu bar on top and every widget in its own Terminal window, with traffic lights that work, a `you — weather — zsh — 80×24` title and a zsh prompt line. Pick the widgets you want, drag windows to reorder them, and the layout is remembered. Your new tab page stays Chrome's own.

![termtab main layout](store/main.png)

Chrome Web Store: coming soon.

## Open the dashboard

Click the termtab icon in the toolbar, or press `Alt+Shift+T` (change it at `chrome://extensions/shortcuts`). The dashboard opens as an app-style window with no address bar. Drag it to any monitor and resize it; termtab remembers where it was and opens it there next time. If it is already open, the icon or the shortcut brings it to the front instead of opening another.

## Widgets

22 widgets in five groups. Add or remove them from **＋ Widgets**; each window's `⋯` opens its settings.

| Group | Widget | Data source |
|---|---|---|
| basics | Clock: big digits, date, ISO week | your computer |
| basics | Links: your own list of sites, with favicons | stored in the extension; icons from Google's favicon service |
| basics | Calculator: `bc`-style, keeps your last 5 results | your computer |
| basics | Search window (your browser's default search engine, or GitHub): always on above the grid, not a widget | your default search engine via Chrome, or github.com, when you press Enter |
| focus | Focus timer: 25/5 pomodoro, today's count, shared across tabs | your computer |
| focus | To-do: several named lists (`todo work`, `todo home`) | stored in the extension |
| focus | Notes: a scratchpad that saves as you type | stored in the extension |
| focus | Habits: tick each day of this week | stored in the extension |
| focus | Countdown: days left until a date | stored in the extension |
| focus | Ambient sound: rain, café, white or brown noise, synthesized with Web Audio | your computer |
| focus | Workday: progress to the end of your workday, weekend aware | your computer |
| info | Weather: now, hi/lo, next 12 h, tomorrow | [Open-Meteo](https://open-meteo.com) |
| info | Calendar: this month, today highlighted | your computer |
| info | World clocks: other time zones, working hours in green | your computer |
| info | Exchange rates: ECB reference rates | [Frankfurter](https://frankfurter.dev) |
| info | Crypto prices with 24 h change | [CoinGecko](https://www.coingecko.com) |
| news | Hacker News top stories | Hacker News API |
| news | DEV top posts this week | DEV API |
| news | GitHub trending: most-starred repos created this week | GitHub search API |
| news | On this day | Wikimedia feed API |
| fun | System info, neofetch style | your browser |
| fun | Fortune: a programmer quote from a cow | bundled quotes |
| fun | System monitor, `htop`-style CPU and memory bars | `chrome.system.cpu`, `chrome.system.memory` |

Above the grid: a greeting and a "today's focus" line that clears each day.

**Focus mode:** while a focus session runs, the news windows minimize themselves and come back when the break starts (switch it off in Preferences).

## Everything is free

There is no paid tier and nothing is locked. Features other dashboard extensions charge for are free here: the pomodoro timer, several to-do lists, ambient sound, focus mode, world clocks and countdowns.

## Permissions

| Permission | Why |
|---|---|
| `storage` | Keeps your layout, settings and cached widget data on your device |
| `alarms` | Ends a focus session on time even when the dashboard is closed |
| `search` | Sends what you type in the search window to your own default search engine (the one set in Chrome) |
| `system.cpu`, `system.memory` | The System monitor widget's CPU and memory bars |

None of these shows a warning when you install. There are no host permissions: every data source allows requests from an extension page on its own.

## Privacy

No accounts, no analytics, no tracking. Everything stays in `chrome.storage.local` on your device. Widgets that fetch data send only what that request needs (a city's coordinates for weather, the coins you picked for crypto), only while the widget is on and the dashboard is open. Details per widget: [PRIVACY.md](PRIVACY.md).

## Keyboard shortcuts

| Key | Action |
|---|---|
| `/` | Focus the search |
| `n` | Open notes |
| `t` | Start or pause the focus timer |
| `?` | Show the `man termtab` help window |
| `Esc` | Close windows, menus and the widget drawer |
| `Alt+←` / `Alt+→` | Move the focused window one place (on its title bar) |

## Install from source

1. Download or clone this repository.
2. Open `chrome://extensions` and switch on **Developer mode**.
3. Click **Load unpacked** and pick the repository folder.
4. Pin termtab to the toolbar (the puzzle-piece menu), then click its icon or press `Alt+Shift+T` to open the dashboard.

## Development

No build step: plain Manifest V3 with ES modules. Node 20 or newer.

```sh
npm test              # unit tests (node --test)
npm run screenshots   # store screenshots of ?demo=1 into store/ (headless Edge, or set CHROME_PATH)
npm run package       # dist/termtab-<version>.zip for the Chrome Web Store
npm run icons         # icons/icon-*.png and store/promo-440x280.png from the SVG drawing
```

`npm run icons` needs `npm install` first (it uses `@resvg/resvg-js`); the other scripts have no dependencies. Open `newtab.html?demo=1` in the extension to see every online widget with bundled sample data.

## Contributing

Contributions are always welcome: bug reports, ideas and pull requests alike. For code changes, please make sure `npm test` passes.

## License

[MIT](LICENSE)

---

## 한국어

**macOS 터미널 스타일 대시보드. 전부 무료, 걱정할 권한도 없어요.**

termtab은 보조 모니터에 띄워 두기 좋은 대시보드를 별도 창으로 열어 주는 Chrome 확장 프로그램이에요. 새 탭은 Chrome 기본 그대로 두고요. 시계, 집중 타이머, 할 일, 날씨, 뉴스 등 22개 위젯이 각각 터미널 윈도우로 열리고, 원하는 위젯만 골라 드래그로 배치할 수 있어요. 브라우저 언어가 한국어면 화면도 한국어로 나와요.

- 툴바의 termtab 아이콘을 누르거나 `Alt+Shift+T`를 누르면 열려요. 원하는 모니터로 옮기고 크기를 조절해 두면 다음에도 그 자리에 열려요. 이미 열려 있으면 새로 열지 않고 앞으로 가져와요.
- 유료 플랜이 없어요. 뽀모도로, 여러 개의 할 일 목록, 배경 소리, 집중 모드, 세계 시계, 카운트다운까지 모두 무료예요.
- 계정, 분석, 추적이 없어요. 데이터는 내 기기의 `chrome.storage.local`에만 저장돼요. 자세한 내용은 [PRIVACY.md](PRIVACY.md)를 보세요.
- 설치할 때 권한 경고가 뜨지 않아요 (`storage`, `alarms`, `search`, `system.cpu`, `system.memory`).

버그 제보, 아이디어, PR 등 어떤 기여든 언제나 환영해요.
