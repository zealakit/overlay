import assert from "node:assert/strict";
import { test } from "node:test";
import { defineComponent, h, nextTick, ref } from "vue";
import { mount } from "@vue/test-utils";
import { Dialog, DialogContent, DialogTrigger } from "../dist/index.js";

test("hardening P0.3: Vue v-if unmount clears active inert and scroll lock", async () => {
  const outside = document.createElement("button");
  document.body.append(outside);

  const show = ref(true);
  const Host = defineComponent({
    setup() {
      return () =>
        h(
          Dialog,
          { open: true, modal: true },
          {
            default: () =>
              show.value
                ? [h(DialogTrigger, null, () => "Open"), h(DialogContent, null, () => "Body")]
                : [],
          },
        );
    },
  });

  const wrapper = mount(Host, { attachTo: document.body });
  await nextTick();
  await nextTick();

  assert.equal(
    outside.hasAttribute("inert") || outside.getAttribute("aria-hidden") === "true",
    true,
    "expected outside sibling to be inert while modal is open",
  );
  assert.equal(document.documentElement.style.overflow, "hidden");

  show.value = false;
  await nextTick();
  await nextTick();

  assert.equal(outside.hasAttribute("inert"), false, "inert must clear when v-if becomes false");
  assert.notEqual(
    document.documentElement.style.overflow,
    "hidden",
    "scroll lock must clear when v-if becomes false",
  );

  wrapper.unmount();
  outside.remove();
});
