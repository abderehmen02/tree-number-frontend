import { create } from "zustand";
import { CalcNode } from "../types/node";

type TreeNodesStore = {
  trees: CalcNode[] | null;
  updateTree: (tree: CalcNode) => void;
  setTrees: (trees: CalcNode[]) => void;
};
export const useTreeNodes = create<TreeNodesStore>((set) => ({
  setTrees: (trees) => set({ trees }),
  trees: null,
  updateTree: (newTree) => {
    set((store) => ({
      trees: store.trees?.map((tree) =>
        tree.id === newTree.id ? newTree : tree
      ),
    }));
  },
}));
