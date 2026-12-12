# @zealakit/overlay-react

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Headless-примитивы Popover, Tooltip, Dialog и ContextMenu для React. Предоставляют составные компоненты, позиционирование, многоуровневое закрытие, управление фокусом и низкоуровневые хуки. Визуальная стилизация полностью на вашей стороне.

Стилизуйте части через `className`, `style` и приведённые ниже `data-*` хуки. Закрытое содержимое размонтируется (или сохраняется с `keepMounted`), поэтому для анимаций закрытия требуется проп `animation`, чтобы оно сворачивалось корректно.

> **Note**
> Overlay — это сфокусированный набор headless-примитивов для Popover, Tooltip, Dialog и ContextMenu. Он не поставляет CSS и не рендерит стилизованную разметку, поэтому вы сохраняете полный контроль над внешним видом. Select, Combobox, DatePicker, DropdownMenu, Menubar и command palette не реализованы.
>
> Overlay не является заменой полноценной UI-библиотеки или дизайн-системы. Используйте его, когда вам нужны доступные примитивы оверлеев без подключения крупного кита или когда оверлеи в вашей текущей библиотеке сложно перестилизовать.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-react @zealakit/ui-engine

# or npm, yarn, ...
```

Peer-зависимости: `react` и `react-dom` `^18.0.0 || ^19.0.0` (React-приложение уже предоставляет их), а также `@zealakit/overlay` и `@zealakit/ui-engine`. Только ESM. Точки входа содержат `"use client"` для Next.js App Router.

## Popover

### Quick start

```tsx
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@zealakit/overlay-react";

export function EditProfile() {
  return (
    <Popover>
      <PopoverTrigger>Edit profile</PopoverTrigger>
      <PopoverContent side="bottom" align="start" sideOffset={8}>
        <PopoverHeader>
          <PopoverTitle>Edit profile</PopoverTitle>
          <PopoverDescription>Update your profile information.</PopoverDescription>
        </PopoverHeader>
        <PopoverClose>Close</PopoverClose>
      </PopoverContent>
    </Popover>
  );
}
```

### `Popover` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Управляемая видимость. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` принимает `trigger`, `outside-press`, `escape`, `close-button` или `programmatic`. |
| `dismissOnEscape` | `boolean` | `true` | Закрывать по Escape. |
| `dismissOnOutsidePress` | `boolean` | `true` | Закрывать по основному нажатию снаружи. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Направление для выравнивания start/end. |
| `parentLayer` | `LayerStackHandle \| null` | — | Родительский слой при вложении в пользовательский слой. |
| `children` | `ReactNode` | — | `Popover` не рендерит элемент, поэтому другие пропы не пробрасываются. |

Корневой компонент хранит состояние и сгенерированные id. Вложенные Popover наследуют родительский слой, поэтому Escape сначала закрывает дочерний.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Объединяет поведение триггера с единственным дочерним элементом вместо его оборачивания. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | Пробрасываются на нативный `button`. Устанавливает `aria-expanded` и, когда открыт, `aria-controls`. |

Ваш `onClick` выполняется первым; вызов `event.preventDefault()` подавляет переключение. Отключённый триггер не открывается.

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `anchor` | `Element \| null` | trigger | Явный опорный элемент. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Физическая сторона якоря. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | Следует `dir` для сторон top и bottom. |
| `sideOffset` | `number` | `0` | Зазор по основной оси в пикселях. |
| `alignOffset` | `number` | `0` | Смещение по поперечной оси в пикселях. |
| `collisionBoundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Граница коллизий. |
| `collisionPadding` | `number` | `0` | Отступ от границы. |
| `collisionAvoidance` | `{ flip?: boolean; shift?: boolean }` | `{ flip: true, shift: true }` | Независимое переключение flip и shift. |
| `positionMethod` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute`, или `fixed` для якорей fixed/sticky. |
| `arrow` | `boolean` | `false` | Рендерить стрелку по умолчанию. |
| `arrowSize` | `number` | `8` | Длина стороны стрелки в пикселях. |
| `arrowPadding` | `number` | `0` | Зазор между стрелкой и краями попапа. |
| `arrowClassName` / `arrowStyle` | `string` / `CSSProperties` | — | Класс и инлайн-стиль для стрелки по умолчанию. |
| `initialFocus` | `boolean` | `false` | Фокусировать первый фокусируемый элемент при открытии. |
| `trapFocus` | `boolean` | `false` | Удерживать фокус, пока этот слой верхний. |
| `restoreFocus` | `boolean` | `true` | Возвращать фокус триггеру при закрытии изнутри. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или конфигурация. |
| `portal` | `boolean \| Element \| null` | `true` | `true` переносит в `document.body`, элемент выбирает контейнер, `false` рендерит на месте. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Пробрасываются на `div` попапа; пропы позиционирования потребляются и не попадают в DOM. |

По умолчанию не добавляются `role`, `aria-modal` или ловушка фокуса; выберите роль, подходящую вашему содержимому. `PopoverTitle` и `PopoverDescription` связывают `aria-labelledby` и `aria-describedby`. Для продвинутой композиции экспортированы `PopoverPortal`, `PopoverPositioner` и `PopoverPopup`.

### Controlled usage

```tsx
const [open, setOpen] = useState(false);

<Popover open={open} onOpenChange={(next, reason) => setOpen(next)}>
  <PopoverTrigger>Edit profile</PopoverTrigger>
  <PopoverContent>Update your profile information.</PopoverContent>
</Popover>;
```

### Arrow and animation configuration

```tsx
<PopoverContent
  arrow
  arrowSize={10}
  animation={{ type: "expand", duration: 220 }}
  className="panel"
>
  Update your profile information.
</PopoverContent>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` with a config | Передайте `false`, чтобы отключить анимацию. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` раскрывается от края якоря; `custom` выводится автоматически, когда задан `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Направление движения; `auto` следует вычисленному размещению. |
| `duration` | `number` | `160` | Миллисекунды. |
| `delay` | `number` | `0` | Миллисекунды. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` или любая CSS-функция времени. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS-классы или ключевые кадры Web Animations (массив или функция). |
| `...` | — | — | Передайте `true` для значений по умолчанию. Выход проигрывает вход в обратном порядке; reduced motion сохраняет только прозрачность. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `asChild`

```tsx
<PopoverTrigger asChild>
  <MyButton>Edit profile</MyButton>
</PopoverTrigger>
```

`asChild` клонирует ровно один дочерний элемент и сохраняет ваши ref и обработчики. Пользовательские компоненты должны пробрасывать ref, чтобы попап мог позиционироваться относительно них.

## Tooltip

### Quick start

```tsx
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@zealakit/overlay-react";

export function SaveButton() {
  return (
    <TooltipProvider delay={500}>
      <Tooltip>
        <TooltipTrigger>Edit profile</TooltipTrigger>
        <TooltipContent side="top">Update your profile information.</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
```

### `TooltipProvider` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `delay` | `number` | `500` | Задержка открытия при наведении в миллисекундах. |
| `closeDelay` | `number` | `100` | Задержка перед закрытием после ухода указателя или фокуса. |
| `skipDelayDuration` | `number` | `300` | Интервал после открытия, в течение которого следующий Tooltip открывается мгновенно. |
| `disableHoverableContent` | `boolean` | `false` | Закрывать при уходе с триггера, даже если указатель переходит на содержимое. |
| `children` | `ReactNode` | — | Провайдер не рендерит элемент. Он необязателен; Tooltip без него использует значения по умолчанию. |

### `Tooltip` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Управляемая видимость. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` принимает `hover`, `focus`, `escape`, `outside-press`, `trigger` или `programmatic`. |
| `disabled` | `boolean` | `false` | Никогда не открывается. |
| `delay` / `closeDelay` / `disableHoverableContent` | — | provider value | Переопределяет провайдер для этого Tooltip. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Направление для выравнивания start/end. |
| `children` | `ReactNode` | — | `Tooltip` не рендерит элемент, поэтому другие пропы не пробрасываются. |

Наведение открывает после `delay`, фокус открывает сразу, а Escape или нажатие снаружи закрывает. Сенсорное наведение игнорируется. Tooltip не регистрирует слой, поэтому никогда не блокирует родительский Popover или Dialog.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Объединяет поведение триггера с единственным дочерним элементом. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | Пробрасываются на нативный `button`. Пока открыт, получает `aria-describedby`; клик закрывает, но никогда не открывает. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `anchor` | `Element \| null` | trigger | Явный опорный элемент. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Физическая сторона якоря. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | Следует `dir` для сторон top и bottom. |
| `sideOffset` | `number` | `0` | Зазор по основной оси в пикселях. |
| `alignOffset` | `number` | `0` | Смещение по поперечной оси в пикселях. |
| `collisionBoundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Граница коллизий. |
| `collisionPadding` | `number` | `0` | Отступ от границы. |
| `collisionAvoidance` | `{ flip?: boolean; shift?: boolean }` | `{ flip: true, shift: true }` | Независимое переключение flip и shift. |
| `positionMethod` | `"absolute" \| "fixed"` | automatic | Автоматически: `absolute`, или `fixed` для якорей fixed/sticky. |
| `arrow` | `boolean` | `false` | Рендерить стрелку по умолчанию. |
| `arrowSize` | `number` | `8` | Длина стороны стрелки в пикселях. |
| `arrowPadding` | `number` | `0` | Зазор между стрелкой и краями попапа. |
| `arrowClassName` / `arrowStyle` | `string` / `CSSProperties` | — | Класс и инлайн-стиль для стрелки по умолчанию. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или конфигурация. |
| `portal` | `boolean \| Element \| null` | `true` | `true` переносит в `document.body`, элемент выбирает контейнер, `false` рендерит на месте. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Пробрасываются на `div` попапа с `role="tooltip"`. Попап не фокусируется. |

### Controlled usage

```tsx
const [open, setOpen] = useState(false);

<Tooltip open={open} onOpenChange={(next, reason) => setOpen(next)}>
  <TooltipTrigger>Edit profile</TooltipTrigger>
  <TooltipContent>Update your profile information.</TooltipContent>
</Tooltip>;
```

### Arrow and animation configuration

```tsx
<TooltipContent arrow arrowSize={6} animation={{ duration: 120 }}>
  Update your profile information.
</TooltipContent>
```

Параметры такие же, как у [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ru-RU.md#arrow-and-animation-configuration).

### Disabled triggers

```tsx
<Tooltip>
  <TooltipTrigger asChild>
    <span tabIndex={0}>
      <button type="button" disabled>Edit profile</button>
    </span>
  </TooltipTrigger>
  <TooltipContent>Editing is unavailable.</TooltipContent>
</Tooltip>
```

Нативная отключённая кнопка не может получить фокус, поэтому оберните её в фокусируемый элемент. Используйте Popover, когда содержимое интерактивно.

## Dialog

### Quick start

```tsx
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@zealakit/overlay-react";

export function EditProfile() {
  return (
    <Dialog>
      <DialogTrigger>Edit profile</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Update your profile information.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <button type="submit">Save</button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

### `Dialog` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Управляемая видимость. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` принимает `trigger`, `outside-press`, `escape`, `close-button` или `programmatic`. |
| `modal` | `boolean` | `true` | Модальный режим: `aria-modal`, удержание фокуса, инертный фон, блокировка прокрутки. |
| `lockScroll` | `boolean` | `modal` | Блокировать прокрутку документа, пока открыт. |
| `dismissOnEscape` | `boolean` | `true` | Закрывать по Escape. |
| `dismissOnOutsidePress` | `boolean` | `true` | Закрывать по нажатию на фон или снаружи. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Направление, передаваемое попапу. |
| `parentLayer` | `LayerStackHandle \| null` | — | Родительский слой при вложении в пользовательский слой. |
| `children` | `ReactNode` | — | `Dialog` не рендерит элемент, поэтому другие пропы не пробрасываются. |

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Объединяет поведение триггера с единственным дочерним элементом. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | Пробрасываются на нативный `button`. Устанавливает `aria-haspopup="dialog"`, `aria-expanded` и `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `backdrop` | `boolean` | `modal` | Рендерить структурный фон (backdrop). |
| `initialFocus` | `"container" \| "first" \| Element \| (() => Element \| null) \| null` | `"container"` when modal | Куда попадает фокус при открытии; `null` оставляет фокус на месте. |
| `finalFocus` | `Element \| (() => Element \| null) \| null` | — | Куда возвращается фокус при закрытии; по умолчанию — триггер. |
| `restoreFocus` | `boolean` | `true` | Восстанавливать фокус при закрытии. |
| `keepMounted` | `boolean` | `false` | Сохранять закрытое содержимое в DOM как `hidden` для пользовательских переходов. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или конфигурация. |
| `portal` | `boolean \| Element \| null` | `true` | `true` переносит в `document.body`, элемент выбирает контейнер, `false` рендерит на месте. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Пробрасываются на `div` попапа с `role="dialog"`. |

Добавьте `DialogTitle` или `aria-label`; без них у диалога не будет доступного имени. `DialogHeader`, `DialogFooter` и `DialogClose` — вспомогательные компоненты для разметки и закрытия; кнопка закрытия автоматически не вставляется. Для продвинутой композиции экспортированы `DialogPortal`, `DialogBackdrop`, `DialogViewport` и `DialogPopup`.

### Controlled usage

```tsx
const [open, setOpen] = useState(false);

<Dialog open={open} onOpenChange={(next, reason) => setOpen(next)}>
  <DialogContent>
    <DialogTitle>Edit profile</DialogTitle>
  </DialogContent>
</Dialog>;
```

### Animation configuration

```tsx
<DialogContent animation={{ duration: 200 }}>
  <DialogTitle>Edit profile</DialogTitle>
</DialogContent>
```

Параметры такие же, как у [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ru-RU.md#arrow-and-animation-configuration). Диалог масштабируется из центра, а фон только плавно проявляется/исчезает.

### `keepMounted`

Закрытое содержимое размонтируется по умолчанию. С `keepMounted` оно остаётся как `hidden` с `data-state="closed"`. Удержание фокуса и блокировка прокрутки снимаются в момент закрытия диалога, поэтому анимации закрытия никогда не оставляют страницу в модальном состоянии.

## ContextMenu

### Quick start

```tsx
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@zealakit/overlay-react";

export function ProfileCard() {
  return (
    <ContextMenu>
      <ContextMenuTrigger>Edit profile</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onSelect={() => console.log("edit")}>Edit</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem disabled>Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
```

### `ContextMenu` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Управляемая видимость. |
| `defaultOpen` | `boolean` | `false` | Начальная видимость в неуправляемом режиме. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` принимает `trigger`, `outside-press`, `escape`, `select` или `programmatic`. |
| `disabled` | `boolean` | `false` | Оставляет нативное меню браузера без изменений. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Направление; инвертирует сторону подменю и клавиши-стрелки. |
| `parentLayer` | `LayerStackHandle \| null` | — | Родительский слой при вложении в пользовательский слой. |
| `children` | `ReactNode` | — | `ContextMenu` не рендерит элемент, поэтому другие пропы не пробрасываются. |

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Использовать существующий элемент в качестве цели. |
| `disabled` | `boolean` | `false` | Игнорировать вызов. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | Пробрасываются на фокусируемый `div`. Меню открывается по правому клику, клавише Context Menu и Shift+F10. |

Вызов указателем привязывается к курсору; вызов с клавиатуры — к триггеру. Задайте триггеру роль или метку, подходящую вашей цели.

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Физическая сторона якоря. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Следует `dir` для сторон top и bottom. |
| `sideOffset` / `alignOffset` / `collisionPadding` | `number` | `0` | Смещения и отступ от границы в пикселях. |
| `collisionBoundary` / `collisionAvoidance` / `positionMethod` | — | — | Так же, как в Popover. |
| `animation` | `boolean \| AnimationConfig` | — | Выключено, если не передано `true` или конфигурация. |
| `portal` | `boolean \| Element \| null` | `true` | `true` переносит в `document.body`, элемент выбирает контейнер, `false` рендерит на месте. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Пробрасываются на `div` попапа с `role="menu"`. Стрелки, Home, End и поиск по вводу перемещают фокус; меню не захватывает фокус. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Пропускается при навигации с клавиатуры и никогда не активируется. |
| `onSelect` | `(event) => void` | — | Получает событие с `preventDefault()` и `originalEvent`. |
| `closeOnSelect` | `boolean` | `true` | Передайте `false` или вызовите `event.preventDefault()`, чтобы оставить меню открытым. |
| `asChild` | `boolean` | `false` | Использовать собственный элемент в качестве пункта. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | Пробрасываются на `div` пункта с `role="menuitem"`. |

### `ContextMenuCheckboxItem` / `ContextMenuRadioGroup` / `ContextMenuRadioItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | — | Состояние пункта-чекбокса, управляемое или неуправляемое. |
| `onCheckedChange` | `(checked: boolean) => void` | — | Вызывается при переключении пункта-чекбокса. |
| `value` / `defaultValue` | `string` | — | Выбранное значение `RadioGroup`; `RadioItem` требует `value`. |
| `onValueChange` | `(value: string) => void` | — | Вызывается при изменении выбора radio. |
| `closeOnSelect` | `boolean` | `false` | Пункты checkbox и radio по умолчанию оставляют меню открытым. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | Пробрасываются с `role="menuitemcheckbox"` или `role="menuitemradio"` и `aria-checked`. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` и `ContextMenuShortcut` являются структурными компонентами. Подменю используют `ContextMenuSub` (`defaultOpen`, неуправляемый), `ContextMenuSubTrigger` и `ContextMenuSubContent`, который принимает те же пропы позиционирования, что и `ContextMenuContent`, и открывается вправо при LTR и влево при RTL.

### Controlled usage

```tsx
const [open, setOpen] = useState(false);

<ContextMenu open={open} onOpenChange={(next, reason) => setOpen(next)}>
  <ContextMenuTrigger>Edit profile</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Edit</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>;
```

### Animation configuration

```tsx
<ContextMenuContent animation={{ type: "expand", duration: 160 }}>
  <ContextMenuItem>Edit</ContextMenuItem>
</ContextMenuContent>
```

Параметры такие же, как у [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ru-RU.md#arrow-and-animation-configuration). У ContextMenu нет стрелки.

### `onSelect`

```tsx
<ContextMenuItem
  onSelect={(event) => {
    event.preventDefault(); // keep the menu open
    console.log(event.originalEvent);
  }}
>
  Edit
</ContextMenuItem>
```

Выбор пункта закрывает всё дерево меню. Escape и нажатия снаружи сначала закрывают только самое верхнее подменю.

## Hooks

| Export | Purpose |
| --- | --- |
| `usePositioner(options)` | Callback-ref и последний `PositionerResult`; принимает опции позиционера из core и явный `reference`. |
| `useLayer(options)` | Регистрирует слой на время монтирования: `element`, `reference`, `parent`, `boundaries`, `dismissOnEscape`, `dismissOnOutsidePress`, `onDismiss`. |
| `useOverlay(options)` | Неуправляемое состояние открытия, собранное из двух хуков выше; возвращает `isOpen`, `open`, `close`, `toggle`, ref и `floatingStyles`. |
| `useEscapeKey(handler, options?)` | Слушатель Escape с `enabled` и `target`. |
| `Portal` | Рендерит children в `document.body` или контейнер после монтирования; на сервере рендерит `null`. |

```tsx
const { referenceRef, floatingRef, result } = usePositioner({
  placement: "bottom-start",
  offset: 8,
});

<button ref={referenceRef}>Edit profile</button>;
<div
  ref={floatingRef}
  style={{ position: result?.strategy ?? "fixed", left: result?.x ?? 0, top: result?.y ?? 0 }}
/>;
```

Хуки создают объекты core в эффектах, никогда во время рендера, и безопасны в Strict Mode. Вспомогательные функции фокуса из core (`createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus`) реэкспортированы.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Popup, trigger | `"open"` или `"closed"`; `"closed"` наблюдаемо при `keepMounted` или `animation`. |
| `data-open` / `data-closed` | Popup | Флаги присутствия для CSS-селекторов. |
| `data-side` / `data-align` | Popup, arrow | Вычисленное размещение после flip и shift. |
| `data-animating` | Popup | `"enter"` или `"exit"` во время выполнения анимации. |
| `data-modal` / `data-non-modal` / `data-nested` / `data-nested-dialog-open` | Dialog popup | Режим и состояние вложенности. |
| `data-disabled` | Menu items | Устанавливается на отключённых пунктах. |
| `--popover-anchor-width` / `--popover-anchor-height` | Popover popup | Размер триггера для согласования ширины. |
| `--tooltip-anchor-width` / `--tooltip-anchor-height` | Tooltip popup | Размер триггера. |
| `--overlay-transform-origin` | Popup | Опорная точка края якоря для анимации на классах. |
| `--overlay-arrow-*` | Panel or ancestor | Фон, толщина рамки и цвет рамки стрелки. |

## Next.js App Router

Каждая точка входа содержит `"use client"`, поэтому импортируйте компоненты из клиентских компонентов. Импорт на сервере безопасен, а содержимое оверлея рендерится только после монтирования.

```tsx
"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@zealakit/overlay-react";
```

## Agent Skill

Добавьте [Overlay React skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) в каталог skills вашего агента, чтобы он следовал правилам компонентов, стилизации и доступности для этого пакета.

## License

MIT © Zealakit