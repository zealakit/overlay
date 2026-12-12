# @zealakit/overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Независимое от фреймворка ядро позиционирования, слоёв, фокуса и DOM-контроллеров для Zealakit Overlay. Публикуется в npm как `@zealakit/overlay` для прямого headless-использования или в качестве peer-зависимости адаптеров фреймворков.

Core ничего не рендерит и не поставляет CSS. Контроллеры записывают только встроенные стили `position`, `left`, `top` и атрибуты `data-*`, поэтому весь внешний вид задаётся вашим CSS, а анимации закрытия завершаются корректно.

> **Note**
> Overlay — это сфокусированный набор headless-примитивов для Popover, Tooltip, Dialog и ContextMenu. Он не содержит CSS и не рендерит стилизованную разметку, поэтому визуальное оформление полностью остаётся за вами. Select, Combobox, DatePicker, DropdownMenu, Menubar и палитра команд не реализованы.
>
> Overlay не заменяет полноценную библиотеку UI или дизайн-систему. Используйте его, когда нужны доступные примитивы оверлеев без подключения крупного UI-кита или когда оверлеи в текущей библиотеке сложно перестилизовать.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/ui-engine
```

`@zealakit/overlay` не имеет runtime-зависимостей и объявляет `@zealakit/ui-engine` как peer-зависимость, чтобы все пакеты Zealakit на странице разделяли один стек слоёв, один стек фокуса и один live region.

## Public API

| Export | Purpose |
| --- | --- |
| `createPositioner(options)` | Позиционер с учётом коллизий: `setReference`, `setFloating`, `setOptions`, `update`, `subscribe`, `dispose`. |
| `computePosition`, `resolvePlacementCoordinates`, `parsePlacement`, `DEFAULT_PLACEMENT` | Синхронный расчёт placement без обработки коллизий. |
| `getArrowStyles`, `applyArrowStyles`, `resetArrowStyles`, `snapshotArrowStyles` | Хелперы геометрии стрелки для кастомных интеграций. |
| `createLayerStack`, `acquireSharedLayerStack`, `createLayerStackRegistry` | Упорядочивание слоёв и одна пара обработчиков Escape/outside на документ. |
| `createLayer` | Конечный автомат открытия/закрытия с подпиской. |
| `createOverlayController` | Общий DOM-контроллер для popover, tooltip, dialog и context menu. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Примитивы фокуса. |
| `acquireModalBackground` | Делает соседние элементы body инертными (inert) при открытом модальном окне; стекируется по документу. |
| `moveToPortal`, `restorePortal` | Перемещает элемент в целевой portal и возвращает его обратно. |
| `getMenuItems`, `moveMenuFocus`, `focusFirstMenuItem`, `focusLastMenuItem`, `focusMenuTypeahead`, `createTypeaheadBuffer` | Roving focus и typeahead для меню. |
| `lockBodyScroll` | Блокировка прокрутки body с подсчётом ссылок. |
| `runOverlayAnimation`, `createFadeKeyframes`, `createExpandKeyframes`, `normalizeAnimationConfig` | Исполнитель анимаций входа/выхода и вспомогательные функции. |
| `listen`, `isEscapeKey`, `isOutsidePress`, `isPointerOutside`, `isPrimaryPointer`, `isBrowser` | Хелперы событий и окружения. |
| `isSamePositionerResult` | Сравнение результатов позиционера для пропуска лишних обновлений. |

## Usage

### Quick start

```ts
import { createPositioner } from "@zealakit/overlay";

const positioner = createPositioner({
  reference: trigger,
  floating: panel,
  placement: "bottom-start",
  offset: 8,
});

positioner.subscribe(({ x, y, placement, strategy }) => {
  Object.assign(panel.style, { position: strategy, left: `${x}px`, top: `${y}px` });
  panel.dataset.placement = placement;
});

await positioner.update();
positioner.dispose();
```

### `createPositioner` options

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reference` | `ReferenceElement \| null` | — | Якорный элемент или виртуальный `{ getBoundingClientRect }`. |
| `floating` | `HTMLElement \| null` | — | Позиционируемый элемент. |
| `placement` | `Placement` | `"bottom"` | Сторона и необязательный суффикс `-start` или `-end`. |
| `offset` | `number` | `0` | Отступ по основной оси в пикселях. |
| `alignOffset` | `number` | `0` | Смещение по поперечной оси в пикселях. |
| `flip` | `boolean` | `true` | Переворачивать на противоположную сторону при переполнении. |
| `shift` | `boolean` | `true` | Сдвигать вдоль поперечной оси, чтобы элемент оставался видимым. |
| `padding` | `number` | `0` | Отступ от границы. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Граница коллизий. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute`, либо `fixed` для fixed/sticky якорей. |
| `autoUpdate` | `boolean` | `true` | Перепозиционировать при прокрутке, изменении размера и раскладки. |
| `arrow` | `{ element, padding? } \| null` | `null` | Измерять элемент стрелки и сообщать его смещение. |
| `...` | — | — | Позиционер принимает только эти опции и никогда не затрагивает фокус, ARIA или `hidden`. |

`update()` возвращает `null`, если элемент отсутствует или отсоединён от DOM, либо если его вытеснило более новое обновление. Подписчики получают только последнее измерение.

### Controller options

`createOverlayController({ kind, ... })` принимает `kind` (`"popover" | "tooltip" | "dialog" | "context-menu"`) и опции ниже.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | Элемент, который служит якорем и вызывает оверлей. |
| `content` | `HTMLElement` | **required** | Плавающий элемент, которым вы владеете. Контроллер переключает `hidden` и `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | Элемент подложки (backdrop) для Dialog. |
| `open` | `boolean` | — | Управляемая видимость; синхронизируйте внешнее состояние через `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `disabled` | `boolean` | `false` | Закрывает оверлей и игнорирует триггеры. |
| `onOpenChange` | `(open, reason) => void` | — | Вызывается при каждом пользовательском или программном изменении. |
| `onSelect` | `(item, event) => void` | — | Только ContextMenu: пункт меню был активирован. |
| `portal` | `Element \| null` | — | Перемещает content (и backdrop) сюда, пока оверлей открыт. |
| `stack` | `LayerStack` | per-document | Использовать явный общий стек слоёв. |
| `parentLayer` | `LayerStackHandle \| null` | — | Родительский слой для вложенных оверлеев. |
| `boundaries` | `(Element \| null)[]` | — | Дополнительные элементы, считающиеся внутренними. |
| `placement` | `Placement` | `"bottom-start"` | Для Tooltip по умолчанию `top`. Dialog не привязывается к якорю. |
| `offset` | `number` | `0` | Отступ по основной оси в пикселях. |
| `alignOffset` | `number` | `0` | Смещение по поперечной оси в пикселях. |
| `flip` | `boolean` | `true` | Переворачивать на противоположную сторону при нехватке места. |
| `shift` | `boolean` | `true` | Сдвигать вдоль поперечной оси, чтобы оставаться видимым. |
| `padding` | `number` | `0` | Отступ от границы коллизий. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Граница коллизий. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute`, либо `fixed` для fixed/sticky якорей. |
| `autoUpdate` | `boolean` | `true` | Перепозиционировать при прокрутке, изменении размера и раскладки. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Только Popover и Tooltip; элемент стрелки принадлежит вам. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или конфигурация. |
| `dir` | `"ltr" \| "rtl"` | — | Применяется к элементу content. |
| `dismissOnEscape` | `boolean` | `true` | Закрывать по Escape (только верхний слой). |
| `dismissOnOutsidePress` | `boolean` | `true` | Закрывать при основном нажатии снаружи. |
| `modal` | `boolean` | `true` | Только Dialog: инертный фон, удержание фокуса, блокировка прокрутки. |
| `lockScroll` | `boolean` | `true` | Только Dialog, когда `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog следует за `modal`; для Popover по умолчанию `false`. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: контейнер при modal. ContextMenu: первый пункт. Popover: нет. |
| `finalFocus` | `Element \| null` | — | Куда возвращается фокус при закрытии; по умолчанию trigger. |
| `restoreFocus` | `boolean` | `true` | Восстанавливать фокус при закрытии. |
| `delay` | `number` | `500` | Только Tooltip: задержка открытия в миллисекундах. |
| `closeDelay` | `number` | `100` | Только Tooltip: задержка закрытия в миллисекундах. |
| `hoverableContent` | `boolean` | `true` | Только Tooltip: оставлять открытым, пока указатель над content. |
| `labelledBy` / `describedBy` | `string` | — | Только Dialog: идентификаторы для `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover и Dialog: переключать при клике по trigger. |
| `...` | — | — | Другие атрибуты не пробрасываются; задавайте их на своих элементах самостоятельно. |

Контроллер задаёт `role`, `aria-expanded`, `aria-controls`, `aria-haspopup`, `hidden` и `data-state` для выбранного типа. Нажатия Escape и клики снаружи доходят только до самого верхнего слоя.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | Текущая видимость (только чтение). |
| `contentId` | `string` | — | Идентификатор, назначенный элементу content. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | Изменить видимость и вызвать `onOpenChange`. |
| `openAt(point, reason?)` | `void` | — | ContextMenu: открыть в точке `{ x, y }`; `null` привязывает к trigger. |
| `setOpen(open)` | `void` | — | Отразить управляемое состояние без вызова `onOpenChange`. |
| `setOptions(patch)` | `void` | — | Обновить опции после создания. |
| `update()` | `Promise<PositionerResult \| null>` | — | Перемерить позицию; возвращает `null`, когда закрыто. |
| `subscribe(listener)` | `() => void` | — | Вызывается сразу и при каждом изменении с `{ isOpen, placement, point }`. |
| `destroy()` | `void` | — | Идемпотентный метод; снимает слушатели и восстанавливает атрибуты. |

### Animation configuration

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` with a config | Передайте `false`, чтобы отключить анимацию. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` раскрывается от края якоря; `custom` выводится автоматически при передаче `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Направление движения; `auto` следует за итоговым placement. |
| `duration` | `number` | `160` | Миллисекунды. |
| `delay` | `number` | `0` | Миллисекунды. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` или любая CSS-функция времени. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS-классы или Web Animations keyframes (массив или функция). |
| `...` | — | — | Передайте `true` для значений по умолчанию. Выход проигрывает вход в обратном направлении; при reduced motion сохраняется только opacity. |

## Lifecycle

- Создавайте позиционеры и контроллеры только в браузере, после того как элементы появятся в DOM.
- Вызывайте `update()` или `setOptions()`, пока компонент смонтирован; оба метода безопасно вызывать повторно.
- Вызывайте `dispose()` или `destroy()` при размонтировании. Оба метода идемпотентны, поэтому повторный вызов или повторная инициализация ничего не делают.
- Импорт пакета безопасен при SSR; `createOverlayController` выбрасывает ошибку при отсутствии DOM.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` или `"closed"`. |
| `data-open` / `data-closed` | Content | Флаги присутствия для CSS-селекторов. |
| `data-side` / `data-align` / `data-placement` | Content | Итоговый placement после flip и shift. |
| `data-animating` | Content | `"enter"` или `"exit"` во время выполнения анимации. |
| `--overlay-transform-origin` | Content | Точка отсчёта от края якоря для анимации на классах. |
| `--overlay-arrow-*` | Panel or ancestor | Фон, ширина рамки и цвет рамки стрелки. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## License

MIT © Zealakit
