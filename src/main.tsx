type VirtualDomNodeBluePrintBluePrint = {
  type: string;
  props: Record<string, any>;
  children: (VirtualDomNodeBluePrintBluePrint | string)[];
};

function s(
  type: string,
  props: Record<string, any>,
  ...children: (VirtualDomNodeBluePrintBluePrint | string)[]
): VirtualDomNodeBluePrintBluePrint {
  return { type, props, children };
}

function createElement(node: VirtualDomNodeBluePrintBluePrint | string): Node {
  // basically if the virtual dom is a simple string, then it's a text node
  if (typeof node === "string") {
    return document.createTextNode(node);
  }

  // if it's an element node, then create real html elements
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

/*
  The core VDOM function. Compares the old VDOM against the new VDOM
 and applies minimal changes to the Real DOM ($parent).
 */

function updateElement(
  $parent: Node,
  newNode?: VirtualDomNodeBluePrintBluePrint | string,
  oldNode?: VirtualDomNodeBluePrintBluePrint | string,
  index: number = 0,
): void {
  const $currentElement = $parent.childNodes[index];

  // 1. ADDITION: If there is a new node but no old node, append the new node.
  if (!oldNode) {
    $parent.appendChild(createElement(newNode!));
  }
  // If there is no new node but an old node exists, remove the current element.
  else if (!newNode) {
    $parent.removeChild($currentElement);
  }
  // If the node type or content has fundamentally changed.
  else if (changed(newNode, oldNode)) {
    $parent.replaceChild(createElement(newNode), $currentElement);
  }
  // Nodes are the same type, so reuse the current element.
  else if (typeof newNode === "object" && typeof oldNode === "object") {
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

const $root = document.getElementById("root");
const $reload = document.getElementById("reload");

// Inital rendering for the first time
updateElement($root!, fruitsC);

// Update/Diffing setup
$reload?.addEventListener("click", () => {
  updateElement($root!, fruitsB, fruitsA);
});
