import { CalcNode } from "../types/node";

export function attachResultsToTree(
  node: Omit<CalcNode, "result" | "children"> & { children: any[] },
  parentResult?: number
): CalcNode {
  let currentResult: number;

  if (parentResult === undefined) {
    // This is the root → result = its own value
    currentResult = node.value;
  } else {
    // Apply this node's operation to parent's result
    switch (node.operation) {
      case "+":
        currentResult = parentResult + node.value;
        break;
      case "-":
        currentResult = parentResult - node.value;
        break;
      case "*":
        currentResult = parentResult * node.value;
        break;
      case "/":
        currentResult = parentResult / node.value;
        break;
      default:
        currentResult = parentResult;
    }
  }

  return {
    ...node,
    result: currentResult,
    children: node.children.map((child) =>
      attachResultsToTree(child, currentResult)
    ),
  };
}
