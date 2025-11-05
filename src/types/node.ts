export type CalcNode = {
  id: string; // unique id for the node
  value: number; // number result at this step
  operation?: string; // "+", "-", "*", "/" (undefined for root)
  parentId?: string; // optional
  children: CalcNode[]; // recursive tree
};
