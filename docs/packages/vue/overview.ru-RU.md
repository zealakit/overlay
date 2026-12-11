# @zealakit/overlay-vue

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Headless-компоненты Popover, Tooltip, Dialog и ContextMenu для Vue. Предоставляют составные компоненты, реактивное позиционирование, многослойное закрытие, управление фокусом и низкоуровневые composable-функции. Визуальное оформление полностью на вашей стороне.

Стилизуйте части с помощью `class`, `style` и приведённых ниже хуков `data-*`. Контент остаётся в DOM с атрибутом `hidden` в закрытом состоянии, и контроллер сам управляет `hidden`, поэтому никогда не привязывайте его вручную; при использовании `animation` контент остаётся видимым до завершения анимации выхода.

> **Note**
> Overlay — это сфокусированный набор headless-примитивов для Popover, Tooltip, Dialog и ContextMenu. Он не содержит CSS и не рендерит стилизованную разметку, оставляя вам полный контроль над внешним видом. Select, Combobox, DatePicker, DropdownMenu, Menubar и палитра команд не реализованы.
>
> Overlay не заменяет полноценную UI-библиотеку или дизайн-систему. Используйте его, когда вам нужны доступные overlay-примитивы без подключения крупного UI-кита, или когда оверлеи вашей текущей библиотеки сложно перестилизовать.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-vue @zealakit/ui-engine

# or npm, yarn, ...
```

Peer-зависимости: `vue` `^3.5.0` (Vue-приложение уже предоставляет её), а также `@zealakit/overlay` и `@zealakit/ui-engine`. Только ESM. Компоненты представляют собой чистые render-функции, поэтому дополнительный шаг сборки не требуется.

## Popover

### Quick start

```vue
<script setup lang="ts">
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@zealakit/overlay-vue";
</script>

<template>
  <Popover placement="bottom-start" :offset="8">
    <PopoverTrigger>Edit profile</PopoverTrigger>
    <PopoverContent>
      <PopoverHeader>
        <PopoverTitle>Edit profile</PopoverTitle>
        <PopoverDescription>Update your profile information.</PopoverDescription>
      </PopoverHeader>
      <PopoverClose>Close</PopoverClose>
    </PopoverContent>
  </Popover>
</template>
```

### `Popover` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Управляемая видимость. Используйте `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `disabled` | `boolean` | `false` | Закрывает overlay и игнорирует trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Сторона и необязательный суффикс `-start` или `-end`. |
| `offset` / `alignOffset` | `number` | `0` | Зазор по основной оси и смещение по поперечной оси в пикселях. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Обработка коллизий и перепозиционирование при прокрутке и изменении размера. |
| `padding` | `number` | `0` | Отступ от границы коллизии. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Граница коллизии. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute`, либо `fixed` для fixed/sticky-якорей. |
| `dir` | `"ltr" \| "rtl"` | — | Применяется к элементу content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Закрывать по Escape или по основному нажатию снаружи. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` переносит в `document.body`, элемент задаёт контейнер, `false` рендерит на месте. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или объект конфигурации. |
| `arrow` | `boolean` | `false` | Позиционировать элемент стрелки. Рендерите компонент стрелки внутри content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Длина грани стрелки и отступ от краёв всплывающего элемента в пикселях. |
| `trapFocus` | `boolean` | `false` | Удерживать фокус, пока этот слой является верхним. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | — | Куда переходит фокус при открытии; по умолчанию не задано. |
| `restoreFocus` | `boolean` | `true` | Возвращать фокус на trigger при закрытии изнутри. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Вызывается при каждом изменении; `reason` — `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` или `programmatic`. Слот по умолчанию получает `{ open }`. |

> Внутри модального Dialog компоненты Popover и Tooltip переносятся в содержимое Dialog вместо `document.body`, чтобы ловушка фокуса Dialog включала их. Стили и `overflow` этого Dialog также применяются к ним. Явно заданная цель портала или отключение портала учитываются.

Корневой компонент не рендерит элемент. Он хранит состояние и делится им со своими частями, поэтому использование части вне корня выбрасывает понятную ошибку.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | Рендеримый тег. Используйте фокусируемый элемент. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются элементу. Устанавливает `type="button"`, `aria-expanded` и, пока открыто, `aria-controls`. |

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Рендеримый тег. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются в `div` контента. `role` и ловушка фокуса не добавляются; `PopoverTitle` и `PopoverDescription` связывают `aria-labelledby` и `aria-describedby`. |

`PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `PopoverClose` и `PopoverArrow` принимают `as` и пробрасывают остальные атрибуты. `PopoverClose` закрывает popover.

### Controlled usage

```vue
<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
</script>

<template>
  <Popover v-model:open="open" @open-change="(next, reason) => console.log(next, reason)">
    <PopoverTrigger>Edit profile</PopoverTrigger>
    <PopoverContent>Update your profile information.</PopoverContent>
  </Popover>
</template>
```

### Animation configuration

```vue
<Popover arrow :arrow-size="10" :animation="{ type: 'expand', duration: 220 }">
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
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` раскрывается от края якоря; `custom` определяется автоматически при передаче `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Направление движения; `auto` следует за итоговым placement. |
| `duration` | `number` | `160` | Миллисекунды. |
| `delay` | `number` | `0` | Миллисекунды. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` или любая CSS-функция времени. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS-классы или ключевые кадры Web Animations (массив или функция). |
| `...` | — | — | Передайте `true` для значений по умолчанию. Выход воспроизводит вход в обратном порядке; при reduced motion сохраняется только прозрачность. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `as`

Каждая часть рендерит разумный тег по умолчанию. Передайте `as`, чтобы изменить его, например `as="span"` для обёртки отключённой кнопки в фокусируемый элемент. Часть сохраняет свои id, ARIA-атрибуты и ref.

## Tooltip

### Quick start

```vue
<script setup lang="ts">
import { Tooltip, TooltipContent, TooltipTrigger } from "@zealakit/overlay-vue";
</script>

<template>
  <Tooltip placement="top" :delay="500">
    <TooltipTrigger>Edit profile</TooltipTrigger>
    <TooltipContent>Update your profile information.</TooltipContent>
  </Tooltip>
</template>
```

### `Tooltip` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Управляемая видимость. Используйте `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `disabled` | `boolean` | `false` | Закрывает overlay и игнорирует trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Сторона и необязательный суффикс `-start` или `-end`. |
| `offset` / `alignOffset` | `number` | `0` | Зазор по основной оси и смещение по поперечной оси в пикселях. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Обработка коллизий и перепозиционирование при прокрутке и изменении размера. |
| `padding` | `number` | `0` | Отступ от границы коллизии. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Граница коллизии. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute`, либо `fixed` для fixed/sticky-якорей. |
| `dir` | `"ltr" \| "rtl"` | — | Применяется к элементу content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Закрывать по Escape или по основному нажатию снаружи. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` переносит в `document.body`, элемент задаёт контейнер, `false` рендерит на месте. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или объект конфигурации. |
| `arrow` | `boolean` | `false` | Позиционировать элемент стрелки. Рендерите компонент стрелки внутри content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Длина грани стрелки и отступ от краёв всплывающего элемента в пикселях. |
| `delay` | `number` | `500` | Задержка открытия при наведении в миллисекундах. |
| `closeDelay` | `number` | `100` | Задержка перед закрытием после ухода курсора или фокуса. |
| `hoverableContent` | `boolean` | `true` | Оставлять открытым, пока курсор находится над content. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Вызывается при каждом изменении; `reason` — `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` или `programmatic`. Слот по умолчанию получает `{ open }`. |

Корневой компонент не рендерит элемент. Он хранит состояние и делится им со своими частями, поэтому использование части вне корня выбрасывает понятную ошибку.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | Рендеримый тег. Используйте фокусируемый элемент. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются элементу. Пока открыто, получает `aria-describedby`; клик закрывает, но никогда не открывает. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Рендеримый тег. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются в `div` контента с `role="tooltip"`. Контент не фокусируется. |

Наведение открывает после `delay`, фокус открывает сразу, а Escape или нажатие снаружи закрывает. Сенсорное наведение игнорируется. `TooltipArrow` принимает `as` и пробрасывает остальные атрибуты.

### Controlled usage

```vue
<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
</script>

<template>
  <Tooltip v-model:open="open" @open-change="(next, reason) => console.log(next, reason)">
    <TooltipTrigger>Edit profile</TooltipTrigger>
    <TooltipContent>Update your profile information.</TooltipContent>
  </Tooltip>
</template>
```

### Animation configuration

`Tooltip` принимает ту же опцию `animation`, что и Popover: передайте `true` или конфигурацию вроде `{ duration: 160 }`. См. [параметры Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ru-RU.md#popover).

### `as`

Каждая часть рендерит разумный тег по умолчанию. Передайте `as`, чтобы изменить его, например `as="span"` для обёртки отключённой кнопки в фокусируемый элемент. Часть сохраняет свои id, ARIA-атрибуты и ref.

## Dialog

### Quick start

```vue
<script setup lang="ts">
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@zealakit/overlay-vue";
</script>

<template>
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
</template>
```

### `Dialog` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Управляемая видимость. Используйте `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `disabled` | `boolean` | `false` | Закрывает overlay и игнорирует trigger. |
| `placement` | `Placement` | — | Диалоги не привязываются к якорю. |
| `dir` | `"ltr" \| "rtl"` | — | Применяется к элементу content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Закрывать по Escape или по основному нажатию снаружи. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` переносит в `document.body`, элемент задаёт контейнер, `false` рендерит на месте. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или объект конфигурации. |
| `modal` | `boolean` | `true` | Модальный режим: `aria-modal`, удержание фокуса, инертный фон, блокировка прокрутки. |
| `lockScroll` | `boolean` | `modal` | Блокировать прокрутку документа, пока диалог открыт. |
| `trapFocus` | `boolean` | `modal` | Удерживать фокус, пока этот слой является верхним. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | `"container"` при modal | Куда переходит фокус при открытии; `null` оставляет фокус на месте. |
| `restoreFocus` | `boolean` | `true` | Восстанавливать фокус при закрытии. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Вызывается при каждом изменении; `reason` — `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` или `programmatic`. Слот по умолчанию получает `{ open }`. |

Корневой компонент не рендерит элемент. Он хранит состояние и делится им со своими частями, поэтому использование части вне корня выбрасывает понятную ошибку.

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | Рендеримый тег. Используйте фокусируемый элемент. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются элементу. Устанавливает `aria-haspopup="dialog"`, `aria-expanded` и `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Рендеримый тег. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются в `div` контента с `role="dialog"`. Добавьте `DialogTitle` или `aria-label` для доступного имени. |

`DialogBackdrop` оборачивает viewport и content, поэтому backdrop, viewport и content переносятся через портал и переключаются как единое целое. `DialogHeader` и `DialogFooter` — обёртки для разметки; `DialogTitle` и `DialogDescription` связывают `aria-labelledby` и `aria-describedby`; `DialogClose` закрывает диалог. Все принимают `as`.

### Controlled usage

```vue
<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
</script>

<template>
  <Dialog v-model:open="open" @open-change="(next, reason) => console.log(next, reason)">
    <DialogTrigger>Edit profile</DialogTrigger>
    <DialogContent>Update your profile information.</DialogContent>
  </Dialog>
</template>
```

### Animation configuration

`Dialog` принимает ту же опцию `animation`, что и Popover: передайте `true` или конфигурацию вроде `{ duration: 160 }`. См. [параметры Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ru-RU.md#popover).

### `as`

Каждая часть рендерит разумный тег по умолчанию. Передайте `as`, чтобы изменить его, например `as="span"` для обёртки отключённой кнопки в фокусируемый элемент. Часть сохраняет свои id, ARIA-атрибуты и ref.

## ContextMenu

### Quick start

```vue
<script setup lang="ts">
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@zealakit/overlay-vue";
</script>

<template>
  <ContextMenu>
    <ContextMenuTrigger>Edit profile</ContextMenuTrigger>
    <ContextMenuContent>
      <ContextMenuItem @select="console.log('edit')">Edit</ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuItem disabled>Delete</ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
</template>
```

### `ContextMenu` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Управляемая видимость. Используйте `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `disabled` | `boolean` | `false` | Закрывает overlay и игнорирует trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Сторона и необязательный суффикс `-start` или `-end`. |
| `offset` / `alignOffset` | `number` | `0` | Зазор по основной оси и смещение по поперечной оси в пикселях. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Обработка коллизий и перепозиционирование при прокрутке и изменении размера. |
| `padding` | `number` | `0` | Отступ от границы коллизии. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Граница коллизии. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute`, либо `fixed` для fixed/sticky-якорей. |
| `dir` | `"ltr" \| "rtl"` | — | Применяется к элементу content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Закрывать по Escape или по основному нажатию снаружи. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` переносит в `document.body`, элемент задаёт контейнер, `false` рендерит на месте. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или объект конфигурации. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Вызывается при каждом изменении; `reason` — `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` или `programmatic`. Слот по умолчанию получает `{ open }`. |

Корневой компонент не рендерит элемент. Он хранит состояние и делится им со своими частями, поэтому использование части вне корня выбрасывает понятную ошибку.

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Рендеримый тег. Используйте фокусируемый элемент. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются элементу. Устанавливает `tabindex="0"`; правый клик, клавиша Context Menu и Shift+F10 открывают меню. |

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Рендеримый тег. |
| `...attrs` | `HTMLAttributes` | — | Пробрасываются в `div` контента с `role="menu"`. Стрелки, Home, End и typeahead перемещают фокус; меню не удерживает фокус. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Пропускается при навигации с клавиатуры и никогда не активируется. |
| `closeOnSelect` | `boolean` | `true` | Передайте `false`, чтобы меню оставалось открытым после выбора. |
| `as` | `string \| Component` | `"div"` | Рендеримый тег. |
| `@select` | `(event: MouseEvent) => void` | — | Вызывается при клике или активации с клавиатуры. Пункт рендерит `role="menuitem"`, `aria-disabled` и `data-disabled`; остальные атрибуты пробрасываются. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` и `ContextMenuShortcut` являются структурными. Подменю, чекбоксы и радиопункты не входят в этот пакет; для них используйте React.

### Controlled usage

```vue
<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
</script>

<template>
  <ContextMenu v-model:open="open" @open-change="(next, reason) => console.log(next, reason)">
    <ContextMenuTrigger>Edit profile</ContextMenuTrigger>
    <ContextMenuContent>Update your profile information.</ContextMenuContent>
  </ContextMenu>
</template>
```

### Animation configuration

`ContextMenu` принимает ту же опцию `animation`, что и Popover: передайте `true` или конфигурацию вроде `{ duration: 160 }`. См. [параметры Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ru-RU.md#popover).

### `as`

Каждая часть рендерит разумный тег по умолчанию. Передайте `as`, чтобы изменить его, например `as="span"` для обёртки отключённой кнопки в фокусируемый элемент. Часть сохраняет свои id, ARIA-атрибуты и ref.

## Composables

Компоненты построены на этих composable-функциях. Используйте их напрямую, когда вам нужна собственная разметка.

| Export | Purpose |
| --- | --- |
| `usePopover(options)` / `useTooltip(options)` / `useDialog(options)` / `useContextMenu(options)` | Composable-контроллеры поверх template ref. |
| `useOverlayComponent(kind, options)` | Обобщённая форма четырёх composable-функций. |
| `usePositioner(options)` | Реактивный позиционер, возвращающий результат в `shallowRef`. |
| `useLayer(options)` | Регистрирует слой на время монтирования; вложенные слои через `parent`. |
| `useOverlay(options)` | Неуправляемое состояние открытия из `usePositioner` и `useLayer`. |
| `useEscapeKey(handler, options?)` | Слушатель Escape с параметрами `enabled` и `target`. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Примитивы фокуса, реэкспортированные из core. |

```vue
<script setup lang="ts">
import { ref } from "vue";
import { usePopover } from "@zealakit/overlay-vue";

const trigger = ref<HTMLElement | null>(null);
const content = ref<HTMLElement | null>(null);
const { isOpen, close } = usePopover({ trigger, content, placement: "bottom-start" });
</script>

<template>
  <button ref="trigger" type="button">Edit profile</button>
  <div ref="content">
    Update your profile information.
    <button type="button" @click="close()">Close</button>
  </div>
</template>
```

Каждый параметр принимает `ref` или геттер (`MaybeRefOrGetter`), кроме колбэков. Возвращаемое значение содержит `isOpen` (`Ref<boolean>`), `controller`, `contentId`, `open()`, `close()`, `toggle()`, `setOpen()`, `update()` и `dispose()`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | Элемент, который служит якорем и вызывает overlay. |
| `content` | `HTMLElement` | **required** | Всплывающий элемент, которым вы владеете. Контроллер переключает `hidden` и `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | Элемент backdrop для Dialog. |
| `open` | `boolean` | — | Управляемая видимость; синхронизируйте внешнее состояние через `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `disabled` | `boolean` | `false` | Закрывает overlay и игнорирует триггеры. |
| `onOpenChange` | `(open, reason) => void` | — | Вызывается при каждом пользовательском или программном изменении. |
| `onSelect` | `(item, event) => void` | — | Только ContextMenu: пункт был активирован. |
| `portal` | `Element \| null` | — | Переместить content (и backdrop) сюда на время открытия. |
| `stack` | `LayerStack` | per-document | Использовать явный общий стек слоёв. |
| `parentLayer` | `LayerStackHandle \| null` | — | Родительский слой для вложенных оверлеев. |
| `boundaries` | `(Element \| null)[]` | — | Дополнительные элементы, которые считаются внутренними. |
| `placement` | `Placement` | `"bottom-start"` | Для Tooltip по умолчанию `top`. Dialog не привязывается. |
| `offset` | `number` | `0` | Зазор по основной оси в пикселях. |
| `alignOffset` | `number` | `0` | Смещение по поперечной оси в пикселях. |
| `flip` | `boolean` | `true` | Переворачиваться на противоположную сторону при нехватке места. |
| `shift` | `boolean` | `true` | Сдвигаться вдоль поперечной оси, чтобы оставаться видимым. |
| `padding` | `number` | `0` | Отступ от границы коллизии. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Граница коллизии. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute`, либо `fixed` для fixed/sticky-якорей. |
| `autoUpdate` | `boolean` | `true` | Перепозиционировать при прокрутке, изменении размера и раскладки. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Только Popover и Tooltip; элементом стрелки владеете вы. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или объект конфигурации. |
| `dir` | `"ltr" \| "rtl"` | — | Применяется к элементу content. |
| `dismissOnEscape` | `boolean` | `true` | Закрывать по Escape (только самый верхний слой). |
| `dismissOnOutsidePress` | `boolean` | `true` | Закрывать по основному нажатию снаружи. |
| `modal` | `boolean` | `true` | Только Dialog: инертный фон, удержание фокуса, блокировка прокрутки. |
| `lockScroll` | `boolean` | `true` | Только Dialog, пока включён `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog следует за `modal`; у Popover по умолчанию `false`. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: контейнер в модальном режиме. ContextMenu: первый пункт. Popover: нет. |
| `finalFocus` | `Element \| null` | — | Куда возвращается фокус при закрытии; по умолчанию trigger. |
| `restoreFocus` | `boolean` | `true` | Восстанавливать фокус при закрытии. |
| `delay` | `number` | `500` | Только Tooltip: задержка открытия в миллисекундах. |
| `closeDelay` | `number` | `100` | Только Tooltip: задержка закрытия в миллисекундах. |
| `hoverableContent` | `boolean` | `true` | Только Tooltip: оставлять открытым, пока курсор над content. |
| `labelledBy` / `describedBy` | `string` | — | Только Dialog: id для `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover и Dialog: переключать при клике по trigger. |
| `...` | — | — | Другие атрибуты не пробрасываются; задавайте их на своих элементах. |

## Lifecycle

- Во время рендера или SSR-настройки операции с DOM не выполняются; контроллеры создаются в `onMounted`.
- Каждый composable очищается в `onScopeDispose`; вне области действия вызовите возвращённый `dispose()`.
- `dispose()` идемпотентен, поэтому повторный вызов или перемонтирование ничего лишнего не делают.
- Вложенные оверлеи разделяют один стек слоёв с подсчётом ссылок на документ, поэтому Escape сначала закрывает самый верхний.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` или `"closed"`. |
| `data-open` / `data-closed` | Content | Флаги присутствия для CSS-селекторов. |
| `data-side` / `data-align` / `data-placement` | Content | Итоговое положение после flip и shift. |
| `data-animating` | Content | `"enter"` или `"exit"`, пока выполняется анимация. |
| `--overlay-transform-origin` | Content | Точка опоры у края якоря для анимации через классы. |
| `--overlay-arrow-*` | Panel or ancestor | Фон стрелки, толщина и цвет рамки. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## Nuxt

Импортировать пакет на сервере безопасно, а содержимое overlay становится интерактивным только после монтирования. Оборачивайте компоненты, создающие контроллеры вручную, в `<ClientOnly>`.

## Agent Skill

Добавьте [навык Overlay Vue](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) в каталог skills вашего агента, чтобы он следовал правилам компонентов, стилизации и доступности этого пакета.

## License

MIT © Zealakit
