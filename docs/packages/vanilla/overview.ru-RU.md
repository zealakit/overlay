# @zealakit/overlay-vanilla

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Headless Popover, Tooltip, Dialog и ContextMenu для чистого TypeScript и JavaScript. Предоставляет декларативную разметку `data-*`, императивные контроллеры, позиционирование, стек слоёв, управление фокусом и привязку ARIA на элементах, которыми вы владеете. Визуальное оформление остаётся за вами.

Стилизуйте триггер и контент с помощью собственного CSS и приведённых ниже хуков `data-*`. Контроллер переключает `hidden` на контенте, поэтому задавайте анимации закрытия через `animation`, а не через `display: none`.

> **Note**
> Overlay — это сфокусированный набор headless-примитивов для Popover, Tooltip, Dialog и ContextMenu. Он не содержит CSS и не рендерит стилизованную разметку, поэтому вы полностью контролируете внешний вид. Select, Combobox, DatePicker, DropdownMenu, Menubar и command palette не реализованы.
>
> Overlay не заменяет полноценную UI-библиотеку или дизайн-систему. Используйте его, когда вам нужны доступные примитивы оверлеев без подключения большого UI-кита, или когда оверлеи в текущей библиотеке сложно перестилизовать.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-vanilla @zealakit/ui-engine

# or npm, yarn, ...
```

Peer-зависимости: `@zealakit/overlay` и `@zealakit/ui-engine`. Только ESM.

## Public API

| Export | Purpose |
| --- | --- |
| `initOverlays(root?)` | Преобразует разметку `[data-overlay]` в контроллеры; возвращает `{ get, refresh, destroy }`. |
| `createPopover(options)` | Немодальная привязанная панель с переключением по клику. |
| `createTooltip(options)` | Подсказка при наведении и фокусе с задержками и `role="tooltip"`. |
| `createDialog(options)` | Модальный или немодальный диалог с удержанием фокуса и блокировкой прокрутки. |
| `createContextMenu(options)` | Меню по правому клику и с клавиатуры с roving focus и typeahead. |
| `createOverlay(options)` | Низкоуровневый popover по клику поверх reference и плавающего элемента. |
| `createFloating(options)` | Базовый позиционер, записывающий `position`, `left`, `top` и `data-placement`. |
| `createLayerStack(options?)` | Реестр слоёв для одного документа: порядок, вложенность, маршрутизация Escape и внешних нажатий. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Примитивы фокуса для пользовательских оверлеев. |

## Markup

### Quick start

```html
<div data-overlay="popover" data-placement="bottom-start" data-offset="8">
  <button data-trigger type="button">Edit profile</button>
  <div data-content hidden>
    <h2 data-title>Edit profile</h2>
    <p data-description>Update your profile information.</p>
    <button data-close type="button">Close</button>
  </div>
</div>
```

```ts
import { initOverlays } from "@zealakit/overlay-vanilla";

const overlays = initOverlays();

document.addEventListener("overlay-change", (event) => {
  console.log((event as CustomEvent).detail); // { open, reason }
});
```

### Host attributes

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data-overlay` | `"popover" \| "tooltip" \| "dialog" \| "context-menu"` | **required** | Тип оверлея, создаваемого хостом. |
| `data-placement` | `Placement` | `"bottom-start"` | Для Tooltip по умолчанию `top`. Dialog не привязывается. |
| `data-offset` / `data-align-offset` / `data-padding` | `number` | `0` | Отступы и смещения в пикселях. |
| `data-flip` / `data-shift` / `data-auto-update` | `boolean` | `true` | Укажите `false`, чтобы отключить. |
| `data-strategy` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute`, или `fixed` для fixed/sticky якорей. |
| `data-dir` | `"ltr" \| "rtl"` | — | Применяется к элементу контента. |
| `data-dismiss-on-escape` / `data-dismiss-on-outside-press` | `boolean` | `true` | Укажите `false`, чтобы отключить. |
| `data-portal` | `"inline" \| "#selector"` | `document.body` | `inline` оставляет контент на месте; селектор выбирает контейнер. |
| `data-animation` / `data-animation-duration` | `"true" \| "fade" \| "expand"` / `number` | — | Выключено, если не задано. Длительность в миллисекундах. |
| `data-arrow-size` | `number` | `8` | Используется, когда в контенте есть `[data-arrow]`. |
| `data-delay` / `data-close-delay` / `data-hoverable-content` | `number` / `boolean` | `500` / `100` / `true` | Только для Tooltip. |
| `data-modal` / `data-lock-scroll` / `data-trap-focus` | `boolean` | `true` / `modal` / `modal` | Только для Dialog. |
| `data-initial-focus` / `data-restore-focus` | `"container" \| "first" \| "none"` / `boolean` | `"container"` при modal / `true` | Куда переходит фокус при открытии и возвращается ли он при закрытии. |
| `data-default-open` / `data-disabled` | `boolean` | `false` | Начальное состояние и отключённое состояние. |
| `...` | — | — | Остальные атрибуты остаются на хосте. Хост отправляет `overlay-change` с `{ open, reason }` и, для контекстных меню, `overlay-select` с `{ item, event }`; оба события всплывают. |

> Внутри модального Dialog, Popover или Tooltip портируется в контент Dialog вместо `document.body`, чтобы ловушка фокуса Dialog включала его. При этом на него распространяются стили и `overflow` Dialog. Явная цель портала или отключение портала учитываются.

### Child markers

| Attribute | Where | Purpose |
| --- | --- | --- |
| `[data-trigger]` | Прямой потомок хоста | Элемент, открывающий оверлей. При отсутствии используется скрытый замещающий элемент. |
| `[data-content]` | Прямой потомок хоста или внутри `[data-backdrop]` | Плавающий элемент; задайте ему `hidden` в разметке. |
| `[data-backdrop]` | Прямой потомок хоста | Обёртка Dialog. Может содержать контент, тогда оба портируются и переключаются как единое целое. |
| `[data-arrow]` | Внутри контента | Элемент стрелки для Popover и Tooltip; позиционируется контроллером. |
| `[data-title]` / `[data-description]` | Внутри контента | Получает id и связывает `aria-labelledby` / `aria-describedby` на контенте. |
| `[data-close]` | Внутри контента | Закрывает оверлей, которому принадлежит, при клике. |
| `[data-item]` | Внутри контента context-menu | Становится `role="menuitem"`; добавьте `data-disabled` для отключения и `data-keep-open`, чтобы оставаться открытым. |

`initOverlays()` пропускает хосты, у которых уже есть контроллер, поэтому повторный вызов безопасен. После добавления или удаления разметки вызовите `refresh()`; при удалении страницы вызовите `destroy()`. `get(idOrElement)` возвращает контроллер для хоста.

## Usage

### Quick start

```ts
import { createDialog } from "@zealakit/overlay-vanilla";

const dialog = createDialog({
  trigger: document.querySelector<HTMLElement>("#open")!,
  content: document.querySelector<HTMLElement>("#panel")!,
  onOpenChange: (open, reason) => console.log(open, reason),
});

document.querySelector("#close")?.addEventListener("click", () => dialog.close());
```

### Controller options

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | Элемент, который служит якорем и вызывает оверлей. |
| `content` | `HTMLElement` | **required** | Плавающий элемент под вашим управлением. Контроллер переключает `hidden` и `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | Элемент backdrop для Dialog. |
| `open` | `boolean` | — | Управляемая видимость; синхронизируйте внешнее состояние через `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `disabled` | `boolean` | `false` | Закрывает оверлей и игнорирует триггеры. |
| `onOpenChange` | `(open, reason) => void` | — | Вызывается при каждом пользовательском или программном изменении. |
| `onSelect` | `(item, event) => void` | — | Только для ContextMenu: пункт меню был активирован. |
| `portal` | `Element \| null` | — | Перемещает контент (и backdrop) сюда на время открытия. |
| `stack` | `LayerStack` | per-document | Использовать общий явный стек слоёв. |
| `parentLayer` | `LayerStackHandle \| null` | — | Родительский слой для вложенных оверлеев. |
| `boundaries` | `(Element \| null)[]` | — | Дополнительные элементы, считающиеся внутренней областью. |
| `placement` | `Placement` | `"bottom-start"` | Для Tooltip по умолчанию `top`. Dialog не привязывается. |
| `offset` | `number` | `0` | Отступ по основной оси в пикселях. |
| `alignOffset` | `number` | `0` | Смещение по поперечной оси в пикселях. |
| `flip` | `boolean` | `true` | Переворачивать на противоположную сторону при нехватке места. |
| `shift` | `boolean` | `true` | Сдвигать вдоль поперечной оси, чтобы оставаться видимым. |
| `padding` | `number` | `0` | Отступ от границы столкновений. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Граница столкновений. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute`, или `fixed` для fixed/sticky якорей. |
| `autoUpdate` | `boolean` | `true` | Перепозиционировать при прокрутке, изменении размера и раскладки. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Только для Popover и Tooltip; элемент стрелки принадлежит вам. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или конфигурация. |
| `dir` | `"ltr" \| "rtl"` | — | Применяется к элементу контента. |
| `dismissOnEscape` | `boolean` | `true` | Закрывать по Escape (только верхний слой). |
| `dismissOnOutsidePress` | `boolean` | `true` | Закрывать при основном нажатии снаружи. |
| `modal` | `boolean` | `true` | Только для Dialog: инертный фон, удержание фокуса, блокировка прокрутки. |
| `lockScroll` | `boolean` | `true` | Только для Dialog при `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog следует `modal`; для Popover по умолчанию `false`. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: контейнер при modal. ContextMenu: первый пункт. Popover: нет. |
| `finalFocus` | `Element \| null` | — | Куда возвращается фокус при закрытии; по умолчанию триггер. |
| `restoreFocus` | `boolean` | `true` | Восстанавливать фокус при закрытии. |
| `delay` | `number` | `500` | Только для Tooltip: задержка открытия в миллисекундах. |
| `closeDelay` | `number` | `100` | Только для Tooltip: задержка закрытия в миллисекундах. |
| `hoverableContent` | `boolean` | `true` | Только для Tooltip: оставаться открытым, пока указатель над контентом. |
| `labelledBy` / `describedBy` | `string` | — | Только для Dialog: id для `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover и Dialog: переключать при клике по триггеру. |
| `...` | — | — | Другие атрибуты не пробрасываются; задавайте их на своих элементах. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | Текущая видимость (только чтение). |
| `contentId` | `string` | — | Id, назначенный элементу контента. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | Изменяет видимость и вызывает `onOpenChange`. |
| `openAt(point, reason?)` | `void` | — | ContextMenu: открыть в точке `{ x, y }`; `null` привязывает к триггеру. |
| `setOpen(open)` | `void` | — | Синхронизирует управляемое состояние без вызова `onOpenChange`. |
| `setOptions(patch)` | `void` | — | Обновляет параметры после создания. |
| `update()` | `Promise<PositionerResult \| null>` | — | Перемерить позицию; возвращает `null`, пока закрыто. |
| `subscribe(listener)` | `() => void` | — | Вызывается сразу и при каждом изменении с `{ isOpen, placement, point }`. |
| `destroy()` | `void` | — | Идемпотентный метод; удаляет слушатели и восстанавливает атрибуты. |

По умолчанию контроллеры неуправляемые. Передайте `open` и вызывайте `setOpen()`, когда видимостью управляет ваше собственное состояние; `onOpenChange` по-прежнему сообщает о намерении пользователя.

### Controlled usage

```ts
let open = false;
const popover = createPopover({
  trigger,
  content,
  open,
  onOpenChange: (next) => {
    open = next;
    popover.setOpen(open);
  },
});
```

### Animation configuration

```ts
createPopover({
  trigger,
  content,
  arrow: { element: arrowEl, size: 10, padding: 8 },
  animation: { type: "expand", duration: 220 },
});
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` with a config | Укажите `false`, чтобы отключить анимацию. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` раскрывается от края якоря; `custom` определяется автоматически при наличии `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Направление движения; `auto` следует вычисленному placement. |
| `duration` | `number` | `160` | Миллисекунды. |
| `delay` | `number` | `0` | Миллисекунды. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` или любая CSS-функция времени. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS-классы или Web Animations keyframes (массив или функция). |
| `...` | — | — | Передайте `true` для значений по умолчанию. Закрытие воспроизводит вход в обратном порядке; при reduced motion сохраняется только прозрачность. |

### `createOverlay`

```ts
const overlay = createOverlay({
  reference: trigger,
  floating: panel,
  placement: "bottom-start",
  portal: document.body,
  onOpenChange: (open, reason) => console.log(open, reason),
});
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reference` | `Element` | **required** | Якорный элемент; клик по нему переключает оверлей, если `trigger` равен `"click"`. |
| `floating` | `HTMLElement` | **required** | Позиционируемый элемент. Скрыт, пока закрыт. |
| `trigger` | `"click" \| "none"` | `"click"` | `none` оставляет переключение вашему коду. |
| `placement` / `offset` / `alignOffset` / `flip` / `shift` / `padding` / `boundary` / `strategy` / `autoUpdate` | — | — | То же, что в параметрах контроллера выше; `placement` по умолчанию `"bottom"`. |
| `portal` | `Element \| null` | — | Перемещает `floating` сюда на время открытия; возвращает при закрытии. |
| `stack` / `boundaries` / `defaultOpen` / `dismissOnEscape` / `dismissOnOutsidePress` | — | — | То же, что в параметрах контроллера выше. |
| `onOpenChange` | `(open, reason?) => void` | — | `reason` при закрытии — причина закрытия, например `"escape-key"` или `"reference-press"`. |

`createOverlay` возвращает `isOpen`, `placement`, `open()`, `close(reason?)`, `toggle()`, `update()`, `subscribe(listener)` и `destroy()`. Это тонкая обёртка над контроллером popover.

## Lifecycle

- Создавайте контроллеры только после появления элементов и только в браузере; `initOverlays`, `createOverlay` и контроллеры ничего не делают или выбрасывают исключение без DOM.
- Защищайтесь от повторной инициализации: `initOverlays` пропускает уже инициализированные хосты, а ручные контроллеры должны создаваться по одному на триггер и переиспользоваться через `setOptions()`.
- Вызывайте `destroy()`, когда элементы удаляются. Метод идемпотентен и восстанавливает атрибуты, позицию в портале и фокус.
- Контроллеры используют один стек слоёв с подсчётом ссылок на документ, если вы не передали `stack`.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` или `"closed"`. |
| `data-open` / `data-closed` | Content | Флаги присутствия для CSS-селекторов. |
| `data-side` / `data-align` / `data-placement` | Content | Итоговый placement после flip и shift. |
| `data-animating` | Content | `"enter"` или `"exit"` во время выполнения анимации. |
| `--overlay-transform-origin` | Content | Начальная точка у края якоря для анимации на классах. |
| `--overlay-arrow-*` | Панель или предок | Фон, толщина рамки и цвет рамки стрелки. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## Agent Skill

Добавьте [Overlay Vanilla skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) в каталог skills вашего агента, чтобы он следовал правилам компонентов, стилизации и доступности этого пакета.

## License

MIT © Zealakit
