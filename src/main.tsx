type VirtualDomNodeBluePrintBluePrint = {
  type: string;
  props: Record<string, any>;
  children: (VirtualDomNodeBluePrintBluePrint | string)[];
};

function helper(
  type: string,
  props: Record<string, any> | null,
  ...children: (VirtualDomNodeBluePrintBluePrint | string)[]
): VirtualDomNodeBluePrintBluePrint {
  return { type, props: props ?? {}, children };
}

function createElement(node: VirtualDomNodeBluePrintBluePrint | string): Node {
  if (typeof node === "string") {
    return document.createTextNode(node);
  }

  const $el = document.createElement(node.type);
  updateProps($el as HTMLElement, node.props);
  node.children.map(createElement).forEach($el.appendChild.bind($el));
  return $el;
}

function changed(
  node1: VirtualDomNodeBluePrintBluePrint | string,
  node2: VirtualDomNodeBluePrintBluePrint | string,
): boolean {
  if (typeof node1 !== typeof node2) return true;

  if (typeof node1 === "string" && node1 !== node2) return true;

  if (
    typeof node1 === "object" &&
    typeof node2 === "object" &&
    node1.type !== node2.type
  )
    return true;
  return false;
}

function updateElement(
  $parent: Node,
  newNode?: VirtualDomNodeBluePrintBluePrint | string,
  oldNode?: VirtualDomNodeBluePrintBluePrint | string,
  index: number = 0,
): void {
  const $currentElement = $parent.childNodes[index];

  if (!oldNode) {
    $parent.appendChild(createElement(newNode!));
  } else if (!newNode) {
    $parent.removeChild($currentElement);
  } else if (changed(newNode, oldNode)) {
    $parent.replaceChild(createElement(newNode), $currentElement);
  } else if (typeof newNode === "object" && typeof oldNode === "object") {
    updateProps($currentElement as HTMLElement, newNode.props, oldNode.props);

    const newLength = newNode.children.length;
    const oldLength = oldNode.children.length;

    for (let i = 0; i < newLength || i < oldLength; i++) {
      updateElement(
        $currentElement,
        newNode.children[i],
        oldNode.children[i],
        i,
      );
    }
  }
}

function updateProps(
  $el: HTMLElement,
  newProps: Record<string, any>,
  oldProps: Record<string, any> = {},
) {
  const allKeys = new Set([...Object.keys(newProps), ...Object.keys(oldProps)]);

  for (const key of allKeys) {
    const newValue = newProps[key];
    const oldValue = oldProps[key];

    if (!newValue) $el.removeAttribute(key);
    else if (newValue !== oldValue) $el.setAttribute(key, newValue);
  }
}

function renderToASCII(
  node: VirtualDomNodeBluePrintBluePrint | string,
  indent: string = "",
  isLast: boolean = true,
): string {
  let result = "";
  const prefix = indent + (isLast ? "└── " : "├── ");

  if (typeof node === "string") {
    result += prefix + `"${node}"\n`;
  } else {
    const propsKeys = Object.keys(node.props);
    const propsInfo =
      propsKeys.length > 0 ? ` (props: ${propsKeys.join(", ")})` : "";

    result += prefix + `<${node.type}>${propsInfo}\n`;

    const newIndent = indent + (isLast ? "    " : "│   ");
    const childCount = node.children.length;

    node.children.forEach((child, i) => {
      const isChildLast = i === childCount - 1;
      result += renderToASCII(child, newIndent, isChildLast);
    });
  }
  return result;
}

let isUpdateScheduled = false;
let pendingUpdate: {
  next: VirtualDomNodeBluePrintBluePrint | string;
  current: VirtualDomNodeBluePrintBluePrint | string;
} | null = null;

const $root = document.getElementById("root");
const $reload = document.getElementById("reload");
const $display = document.getElementById("vdom-display");

function displayTree(vdom: VirtualDomNodeBluePrintBluePrint | string) {
  if ($display) {
    if (typeof vdom === "string") {
      $display.textContent = vdom;
    } else {
      $display.textContent = renderToASCII(vdom);
    }
  }
}

function processUpdateBatch() {
  if (pendingUpdate) {
    updateElement($root!, pendingUpdate.next, pendingUpdate.current);
    currentVDOM = pendingUpdate.next;

    displayTree(currentVDOM);
  }
  isUpdateScheduled = false;
  pendingUpdate = null;
}

function scheduleUpdate(nextVDOM: VirtualDomNodeBluePrintBluePrint | string) {
  pendingUpdate = { next: nextVDOM, current: currentVDOM };

  if (!isUpdateScheduled) {
    isUpdateScheduled = true;
    requestAnimationFrame(processUpdateBatch);
  }
}

const fruitsA = (
  <ul>
    <li>Apple</li>
    <li>Banana</li>
    <li>Mango</li>
  </ul>
);

const fruitsB = (
  <ul>
    <li>Apple</li>
    <li>Banana</li>
    <li>Mango</li>
    <li>Grape</li>
  </ul>
);

const fruitsC = (
  <ul id="fruit-list-C" data-count="3">
    <li>Apple</li>
    <li>Banana</li>
    <li>Mango</li>
    <li>Grape</li>
  </ul>
);

const fruitsD = (
  <ul id="fruit-list-D" style="color: blue;">
    <li>Apple</li>
    <li>Banana</li>
    <li>Mango</li>
    <li>Grape</li>
  </ul>
);

let currentVDOM = fruitsC;

updateElement($root!, currentVDOM);
displayTree(currentVDOM);

$reload?.addEventListener("click", () => {
  const nextVDOM = currentVDOM === fruitsC ? fruitsD : fruitsC;
  scheduleUpdate(nextVDOM);
});
