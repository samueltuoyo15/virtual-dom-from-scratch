declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }

  type Element = VirtualDomNodeBluePrintBluePrint | string;
}

interface VirtualDomNodeBluePrintBluePrint {
  type: string;
  props: Record<string, any>;
  children: (VirtualDomNodeBluePrintBluePrint | string)[];
}
