export type CalcNode = {
  id: number; // unique id for the node
  value: number; // number result at this step
  operation?: string; // "+", "-", "*", "/" (undefined for root)
  parentId?: number; // optional
  children: CalcNode[]; // recursive tree
  result: number;
};
