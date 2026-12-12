# @zealakit/overlay-svelte

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Headless-компоненты Popover, Tooltip, Dialog и ContextMenu для Svelte 5.20 и новее. Предоставляет составные компоненты, позиционирование, многоуровневое закрытие, управление фокусом, а также низкоуровневые контроллеры и actions. Визуальное оформление остаётся полностью за вами.

Стилизуйте части с помощью `class`, `style` и приведённых ниже хуков `data-*`. Контент остаётся в DOM с атрибутом `hidden` в закрытом состоянии, и контроллер управляет `hidden`, поэтому никогда не привязывайте его самостоятельно; при использовании `animation` контент остаётся видимым до завершения анимации выхода.

> **Note**
> Overlay — это сфокусированный набор headless-примитивов для Popover, Tooltip, Dialog и ContextMenu. Он не содержит CSS и не рендерит стилизованную разметку, поэтому вы полностью контролируете внешний вид. Select, Combobox, DatePicker, DropdownMenu, Menubar и палитра команд не реализованы.
>
> Overlay не является заменой полноценной UI-библиотеки или дизайн-системы. Используйте его, когда вам нужны доступные примитивы оверлеев без подключения крупного UI-набора или когда оверлеи вашей текущей библиотеки сложно перестилизовать.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-svelte @zealakit/ui-engine

# or npm, yarn, ...
```

Peer-зависимости: `svelte` `^5.20.0` (приложение Svelte уже предоставляет его), а также `@zealakit/overlay` и `@zealakit/ui-engine`. Только Svelte 5; только ESM. Компоненты, контроллеры и actions используют одну точку входа — `@zealakit/overlay-svelte`. Компоненты поставляются в виде файлов `.svelte`, поэтому используйте Vite с `@sveltejs/vite-plugin-svelte` (SvelteKit уже включает его).

## Popover

### Quick start

```svelte
<script lang="ts">
  import {
    Popover,
    PopoverClose,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger,
  } from "@zealakit/overlay-svelte";
</script>

<Popover placement="bottom-start" offset={8}>
  <PopoverTrigger>Edit profile</PopoverTrigger>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Edit profile</PopoverTitle>
      <PopoverDescription>Update your profile information.</PopoverDescription>
    </PopoverHeader>
    <PopoverClose>Close</PopoverClose>
  </PopoverContent>
</Popover>
```

### `Popover` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Управляемая видимость. Используйте `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `disabled` | `boolean` | `false` | Закрывает оверлей и игнорирует trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Сторона плюс необязательный суффикс `-start` или `-end`. |
| `offset` / `alignOffset` | `number` | `0` | Зазор по главной оси и смещение по поперечной оси в пикселях. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Обработка коллизий и перепозиционирование при прокрутке и изменении размера. |
| `padding` | `number` | `0` | Отступ от границы коллизий. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Граница коллизий. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute` или `fixed` для fixed/sticky-якорей. |
| `dir` | `"ltr" \| "rtl"` | — | Применяется к элементу content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Закрывать по Escape или по основному нажатию снаружи. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` переносит в `document.body`, элемент выбирает контейнер, `false` рендерит на месте. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или конфигурация. |
| `arrow` | `boolean` | `false` | Позиционировать часть стрелки. Отрендерите компонент стрелки внутри content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Длина стороны стрелки и отступ от краёв всплывающего окна в пикселях. |
| `trapFocus` | `boolean` | `false` | Удерживать фокус, пока этот слой находится наверху. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | — | Куда переходит фокус при открытии; по умолчанию отсутствует. |
| `restoreFocus` | `boolean` | `true` | Возвращать фокус на trigger при закрытии изнутри. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Вызывается при каждом изменении; `reason` — `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` или `programmatic`. Сниппет children получает `{ open }`; другие пропы не пробрасываются. |

> Внутри модального Dialog компоненты Popover или Tooltip переносятся через portal в content элемента Dialog вместо `document.body`, чтобы ловушка фокуса Dialog включала их. Стили и `overflow` самого Dialog в этом случае также применяются к ним. Явно заданная цель или отключение portal учитываются.

Корневой компонент не рендерит элемент. Он хранит состояние и делится им со своими частями, поэтому использование части вне корневого компонента выбрасывает понятную ошибку.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Тег для рендеринга. Используйте фокусируемый элемент. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются на элемент. Устанавливает `type="button"`, `aria-expanded`, а при открытии — `aria-controls`. |

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Тег для рендеринга. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются на `div` элемента content. `role` и ловушка фокуса не добавляются; `PopoverTitle` и `PopoverDescription` связывают `aria-labelledby` и `aria-describedby`. |

`PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `PopoverClose` и `PopoverArrow` принимают `as` и пробрасывают остальные атрибуты. `PopoverClose` закрывает popover.

### Controlled usage

```svelte
<script lang="ts">
  let open = $state(false);
</script>

<Popover bind:open onOpenChange={(next, reason) => console.log(next, reason)}>
  <PopoverTrigger>Edit profile</PopoverTrigger>
  <PopoverContent>Update your profile information.</PopoverContent>
</Popover>
```

### Animation configuration

```svelte
<Popover arrow arrowSize={10} animation={{ type: "expand", duration: 220 }}>
  <PopoverTrigger>Edit profile</PopoverTrigger>
  <PopoverContent>
    Update your profile information.
    <PopoverArrow />
  </PopoverContent>
</Popover>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` with a config | Передайте `false`, чтобы отключить анимацию. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` раскрывается от края якоря; `custom` выводится автоматически, если задан `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Направление движения; `auto` следует вычисленному placement. |
| `duration` | `number` | `160` | Миллисекунды. |
| `delay` | `number` | `0` | Миллисекунды. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` или любая CSS-функция времени. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS-классы или ключевые кадры Web Animations (массив или функция). |
| `...` | — | — | Передайте `true` для значений по умолчанию. Выход проигрывает вход в обратном порядке; при reduced motion сохраняется только opacity. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `as`

Каждая часть рендерит разумный тег по умолчанию. Передайте `as`, чтобы изменить его, например `as="span"`, чтобы обернуть отключённую кнопку в фокусируемый элемент. Часть сохраняет свои id, ARIA-атрибуты и ref.

## Tooltip

### Quick start

```svelte
<script lang="ts">
  import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
  } from "@zealakit/overlay-svelte";
</script>

<Tooltip placement="top" delay={500}>
  <TooltipTrigger>Edit profile</TooltipTrigger>
  <TooltipContent>Update your profile information.</TooltipContent>
</Tooltip>
```

### `Tooltip` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Управляемая видимость. Используйте `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `disabled` | `boolean` | `false` | Закрывает оверлей и игнорирует trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Сторона плюс необязательный суффикс `-start` или `-end`. |
| `offset` / `alignOffset` | `number` | `0` | Зазор по главной оси и смещение по поперечной оси в пикселях. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Обработка коллизий и перепозиционирование при прокрутке и изменении размера. |
| `padding` | `number` | `0` | Отступ от границы коллизий. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Граница коллизий. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute` или `fixed` для fixed/sticky-якорей. |
| `dir` | `"ltr" \| "rtl"` | — | Применяется к элементу content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Закрывать по Escape или по основному нажатию снаружи. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` переносит в `document.body`, элемент выбирает контейнер, `false` рендерит на месте. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или конфигурация. |
| `arrow` | `boolean` | `false` | Позиционировать часть стрелки. Отрендерите компонент стрелки внутри content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Длина стороны стрелки и отступ от краёв всплывающего окна в пикселях. |
| `delay` | `number` | `500` | Задержка открытия при наведении в миллисекундах. |
| `closeDelay` | `number` | `100` | Задержка перед закрытием после ухода указателя или фокуса. |
| `hoverableContent` | `boolean` | `true` | Оставлять открытым, пока указатель находится над content. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Вызывается при каждом изменении; `reason` — `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` или `programmatic`. Сниппет children получает `{ open }`; другие пропы не пробрасываются. |

Корневой компонент не рендерит элемент. Он хранит состояние и делится им со своими частями, поэтому использование части вне корневого компонента выбрасывает понятную ошибку.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Тег для рендеринга. Используйте фокусируемый элемент. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются на элемент. В открытом состоянии получает `aria-describedby`; клик закрывает, но никогда не открывает. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Тег для рендеринга. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются на `div` элемента content с `role="tooltip"`. Контент не фокусируется. |

Наведение открывает после `delay`, фокус открывает сразу, а Escape или нажатие снаружи закрывает. Наведение касанием игнорируется. `TooltipArrow` принимает `as` и пробрасывает остальные атрибуты.

### Controlled usage

```svelte
<script lang="ts">
  let open = $state(false);
</script>

<Tooltip bind:open onOpenChange={(next, reason) => console.log(next, reason)}>
  <TooltipTrigger>Edit profile</TooltipTrigger>
  <TooltipContent>Update your profile information.</TooltipContent>
</Tooltip>
```

### Animation configuration

`Tooltip` принимает ту же опцию `animation`, что и Popover: передайте `true` или конфигурацию, например `{ duration: 160 }`. См. [опции Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ru-RU.md#popover).

### `as`

Каждая часть рендерит разумный тег по умолчанию. Передайте `as`, чтобы изменить его, например `as="span"`, чтобы обернуть отключённую кнопку в фокусируемый элемент. Часть сохраняет свои id, ARIA-атрибуты и ref.

## Dialog

### Quick start

```svelte
<script lang="ts">
  import {
    Dialog,
    DialogBackdrop,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
  } from "@zealakit/overlay-svelte";
</script>

<Dialog>
  <DialogTrigger>Edit profile</DialogTrigger>
  <DialogBackdrop>
    <div data-dialog-backdrop></div>
    <div data-dialog-viewport>
      <DialogContent>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>Update your profile information.</DialogDescription>
        <DialogClose>Cancel</DialogClose>
      </DialogContent>
    </div>
  </DialogBackdrop>
</Dialog>
```

### `Dialog` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Управляемая видимость. Используйте `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `disabled` | `boolean` | `false` | Закрывает оверлей и игнорирует trigger. |
| `placement` | `Placement` | — | Диалоги не привязываются к якорю. |
| `dir` | `"ltr" \| "rtl"` | — | Применяется к элементу content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Закрывать по Escape или по основному нажатию снаружи. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` переносит в `document.body`, элемент выбирает контейнер, `false` рендерит на месте. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или конфигурация. |
| `modal` | `boolean` | `true` | Модальный режим: `aria-modal`, удержание фокуса, инертный фон, блокировка прокрутки. |
| `lockScroll` | `boolean` | `modal` | Блокировать прокрутку документа, пока диалог открыт. |
| `trapFocus` | `boolean` | `modal` | Удерживать фокус, пока этот слой находится наверху. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | `"container"` в модальном режиме | Куда переходит фокус при открытии; `null` оставляет фокус на месте. |
| `restoreFocus` | `boolean` | `true` | Восстанавливать фокус при закрытии. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Вызывается при каждом изменении; `reason` — `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` или `programmatic`. Сниппет children получает `{ open }`; другие пропы не пробрасываются. |

Корневой компонент не рендерит элемент. Он хранит состояние и делится им со своими частями, поэтому использование части вне корневого компонента выбрасывает понятную ошибку.

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Тег для рендеринга. Используйте фокусируемый элемент. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются на элемент. Устанавливает `aria-haspopup="dialog"`, `aria-expanded` и `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Тег для рендеринга. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются на `div` элемента content с `role="dialog"`. Добавьте `DialogTitle` или `aria-label` для доступного имени. |

`DialogBackdrop` оборачивает viewport и content, поэтому backdrop, viewport и content переносятся через portal и переключаются как единое целое. `DialogHeader` и `DialogFooter` — обёртки компоновки; `DialogTitle` и `DialogDescription` связывают `aria-labelledby` и `aria-describedby`; `DialogClose` закрывает диалог. Все они принимают `as`.

### Controlled usage

```svelte
<script lang="ts">
  let open = $state(false);
</script>

<Dialog bind:open onOpenChange={(next, reason) => console.log(next, reason)}>
  <DialogTrigger>Edit profile</DialogTrigger>
  <DialogContent>Update your profile information.</DialogContent>
</Dialog>
```

### Animation configuration

`Dialog` принимает ту же опцию `animation`, что и Popover: передайте `true` или конфигурацию, например `{ duration: 160 }`. См. [опции Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ru-RU.md#popover).

### `as`

Каждая часть рендерит разумный тег по умолчанию. Передайте `as`, чтобы изменить его, например `as="span"`, чтобы обернуть отключённую кнопку в фокусируемый элемент. Часть сохраняет свои id, ARIA-атрибуты и ref.

## ContextMenu

### Quick start

```svelte
<script lang="ts">
  import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuSeparator,
    ContextMenuTrigger,
  } from "@zealakit/overlay-svelte";
</script>

<ContextMenu>
  <ContextMenuTrigger>Edit profile</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem onselect={() => console.log("edit")}>Edit</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem disabled>Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

### `ContextMenu` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Управляемая видимость. Используйте `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `disabled` | `boolean` | `false` | Закрывает оверлей и игнорирует trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Сторона плюс необязательный суффикс `-start` или `-end`. |
| `offset` / `alignOffset` | `number` | `0` | Зазор по главной оси и смещение по поперечной оси в пикселях. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Обработка коллизий и перепозиционирование при прокрутке и изменении размера. |
| `padding` | `number` | `0` | Отступ от границы коллизий. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Граница коллизий. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute` или `fixed` для fixed/sticky-якорей. |
| `dir` | `"ltr" \| "rtl"` | — | Применяется к элементу content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Закрывать по Escape или по основному нажатию снаружи. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` переносит в `document.body`, элемент выбирает контейнер, `false` рендерит на месте. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или конфигурация. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Вызывается при каждом изменении; `reason` — `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` или `programmatic`. Сниппет children получает `{ open }`; другие пропы не пробрасываются. |

Корневой компонент не рендерит элемент. Он хранит состояние и делится им со своими частями, поэтому использование части вне корневого компонента выбрасывает понятную ошибку.

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Тег для рендеринга. Используйте фокусируемый элемент. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются на элемент. Устанавливает `tabindex="0"`; правый клик, клавиша Context Menu и Shift+F10 открывают меню. |

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Тег для рендеринга. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются на `div` элемента content с `role="menu"`. Стрелки, Home, End и быстрый ввод перемещают фокус; меню не удерживает фокус. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Пропускается при навигации с клавиатуры и никогда не активируется. |
| `closeOnSelect` | `boolean` | `true` | Установите `false`, чтобы меню оставалось открытым после выбора. |
| `as` | `string` | `"div"` | Тег для рендеринга. |
| `onselect` | `(event: MouseEvent) => void` | — | Вызывается при клике или активации с клавиатуры. Элемент рендерит `role="menuitem"`, `aria-disabled` и `data-disabled`; остальные атрибуты пробрасываются. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` и `ContextMenuShortcut` являются структурными. Подменю, элементы-чекбоксы и радио-элементы не входят в этот пакет; используйте React для них.

### Controlled usage

```svelte
<script lang="ts">
  let open = $state(false);
</script>

<ContextMenu bind:open onOpenChange={(next, reason) => console.log(next, reason)}>
  <ContextMenuTrigger>Edit profile</ContextMenuTrigger>
  <ContextMenuContent>Update your profile information.</ContextMenuContent>
</ContextMenu>
```

### Animation configuration

`ContextMenu` принимает ту же опцию `animation`, что и Popover: передайте `true` или конфигурацию, например `{ duration: 160 }`. См. [опции Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ru-RU.md#popover).

### `as`

Каждая часть рендерит разумный тег по умолчанию. Передайте `as`, чтобы изменить его, например `as="span"`, чтобы обернуть отключённую кнопку в фокусируемый элемент. Часть сохраняет свои id, ARIA-атрибуты и ref.

## Controllers and actions

Компоненты построены на этих низкоуровневых API. Используйте их напрямую, когда вам нужна собственная разметка.

| Export | Purpose |
| --- | --- |
| `createPopover(options)` / `createTooltip(options)` / `createDialog(options)` / `createContextMenu(options)` | Контроллеры поверх общего контроллера оверлея. |
| `createPositioner(options)` | Readable-хранилище последней позиции плюс `update`, `setOptions`, `dispose`. |
| `createLayer(options)` | Readable-хранилище `{ id, isTopmost, handle }`. |
| `use:floating` | Позиционирует узел относительно `reference`. |
| `use:layer` | Регистрирует узел в стеке слоёв. |
| `use:overlay` | Композиция открытия/закрытия из `floating` и `layer`. |
| `use:outsideInteraction` / `use:escapeKey` / `use:portal` | Самостоятельные actions для внешнего нажатия, Escape и portal. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Примитивы фокуса, реэкспортированные из ядра. |

```svelte
<script lang="ts">
  import { onDestroy, onMount } from "svelte";
  import { createPopover, type PopoverController } from "@zealakit/overlay-svelte";

  let trigger: HTMLButtonElement;
  let content: HTMLDivElement;
  let popover: PopoverController | undefined;

  onMount(() => {
    popover = createPopover({ trigger, content, placement: "bottom-start" });
  });
  onDestroy(() => popover?.destroy());
</script>

<button bind:this={trigger} type="button">Edit profile</button>
<div bind:this={content}>Update your profile information.</div>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | Элемент, который служит якорем и вызывает оверлей. |
| `content` | `HTMLElement` | **required** | Всплывающий элемент, которым вы владеете. Контроллер переключает `hidden` и `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | Элемент backdrop для Dialog. |
| `open` | `boolean` | — | Управляемая видимость; отражайте внешнее состояние через `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `disabled` | `boolean` | `false` | Закрывает оверлей и игнорирует триггеры. |
| `onOpenChange` | `(open, reason) => void` | — | Вызывается при каждом пользовательском или программном изменении. |
| `onSelect` | `(item, event) => void` | — | Только ContextMenu: элемент был активирован. |
| `portal` | `Element \| null` | — | Переносит content (и backdrop) сюда в открытом состоянии. |
| `stack` | `LayerStack` | per-document | Использовать общий явный стек слоёв. |
| `parentLayer` | `LayerStackHandle \| null` | — | Родительский слой для вложенных оверлеев. |
| `boundaries` | `(Element \| null)[]` | — | Дополнительные элементы, которые считаются внутренними. |
| `placement` | `Placement` | `"bottom-start"` | Для Tooltip по умолчанию `top`. Dialog не привязывается к якорю. |
| `offset` | `number` | `0` | Зазор по главной оси в пикселях. |
| `alignOffset` | `number` | `0` | Смещение по поперечной оси в пикселях. |
| `flip` | `boolean` | `true` | Переворачивать на противоположную сторону, когда не хватает места. |
| `shift` | `boolean` | `true` | Сдвигать вдоль поперечной оси, чтобы оставаться видимым. |
| `padding` | `number` | `0` | Отступ от границы коллизий. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Граница коллизий. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute` или `fixed` для fixed/sticky-якорей. |
| `autoUpdate` | `boolean` | `true` | Перепозиционировать при прокрутке, изменении размера и изменении разметки. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Только Popover и Tooltip; элемент стрелки принадлежит вам. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или конфигурация. |
| `dir` | `"ltr" \| "rtl"` | — | Применяется к элементу content. |
| `dismissOnEscape` | `boolean` | `true` | Закрывать по Escape (только верхний слой). |
| `dismissOnOutsidePress` | `boolean` | `true` | Закрывать при основном нажатии снаружи. |
| `modal` | `boolean` | `true` | Только Dialog: инертный фон, удержание фокуса, блокировка прокрутки. |
| `lockScroll` | `boolean` | `true` | Только Dialog, при `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog следует `modal`; Popover по умолчанию `false`. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: контейнер при modal. ContextMenu: первый элемент. Popover: отсутствует. |
| `finalFocus` | `Element \| null` | — | Куда возвращается фокус при закрытии; по умолчанию trigger. |
| `restoreFocus` | `boolean` | `true` | Восстанавливать фокус при закрытии. |
| `delay` | `number` | `500` | Только Tooltip: задержка открытия в миллисекундах. |
| `closeDelay` | `number` | `100` | Только Tooltip: задержка закрытия в миллисекундах. |
| `hoverableContent` | `boolean` | `true` | Только Tooltip: оставлять открытым, пока указатель над content. |
| `labelledBy` / `describedBy` | `string` | — | Только Dialog: id для `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover и Dialog: переключать при клике по trigger. |
| `...` | — | — | Никакие другие атрибуты не пробрасываются; задавайте их на своих элементах. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | Текущая видимость (только чтение). |
| `contentId` | `string` | — | Id, назначенный элементу content. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | Изменить видимость и вызвать `onOpenChange`. |
| `openAt(point, reason?)` | `void` | — | ContextMenu: открыть в точке `{ x, y }`; `null` привязывает к trigger. |
| `setOpen(open)` | `void` | — | Отразить управляемое состояние без вызова `onOpenChange`. |
| `setOptions(patch)` | `void` | — | Обновить опции после создания. |
| `update()` | `Promise<PositionerResult \| null>` | — | Перемерить; в закрытом состоянии возвращает `null`. |
| `subscribe(listener)` | `() => void` | — | Вызывается сразу и при каждом изменении с `{ isOpen, placement, point }`. |
| `destroy()` | `void` | — | Идемпотентно; удаляет слушатели и восстанавливает атрибуты. |

## Lifecycle

- Компоненты создают свой контроллер после монтирования и уничтожают его вместе с компонентом; во время SSR ничего не выполняется.
- Создавайте ручные контроллеры в `onMount` и вызывайте `destroy()` в `onDestroy`. Это идемпотентная операция, поэтому повторный вызов или двойная инициализация ничего не делают.
- Actions выполняются только в браузере и очищаются при уничтожении узла.
- Слои разделяют один стек с подсчётом ссылок на документ.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` или `"closed"`. |
| `data-open` / `data-closed` | Content | Флаги присутствия для CSS-селекторов. |
| `data-side` / `data-align` / `data-placement` | Content | Итоговое значение placement после flip и shift. |
| `data-animating` | Content | `"enter"` или `"exit"` во время выполнения анимации. |
| `--overlay-transform-origin` | Content | Точка отсчёта от края якоря для анимаций на классах. |
| `--overlay-arrow-*` | Панель или предок | Фон, толщина рамки и цвет рамки стрелки. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## SvelteKit

Специальной точки входа для SvelteKit нет. Импорт пакета безопасен на сервере, и компоненты рендерят свою разметку во время SSR со скрытым (`hidden`) контентом.

## Agent Skill

Добавьте [Overlay Svelte skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) в каталог skills вашего агента, чтобы он следовал правилам компонентов, стилизации и доступности для этого пакета.

## License

MIT © Zealakit
