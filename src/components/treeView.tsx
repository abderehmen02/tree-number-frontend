import { useMutation } from "@tanstack/react-query";
import TreeNode from "./treeNode";
import { appConfig } from "../config/main";
import { useAuth } from "../store/auth";
import axios from "axios";
import { useTreeNodes } from "../store/tree";
import type { CalcNode } from "../types/node";
import { attachResultsToTree } from "../utils/nodes";
import { useNavigate } from "react-router-dom";

type TreeViewProps = {
  tree: CalcNode;
};

export default function TreeView({ tree }: TreeViewProps) {
  const { updateTree } = useTreeNodes();
  const { setToken } = useAuth();
  const navigate = useNavigate();
  // Use mutateAsync so callers can await and handle per-node loading
  const addNodeMutation = useMutation({
    mutationFn: async ({
      parentId,
      operation,
      rightNumber,
    }: {
      parentId: number;
      operation: string;
      rightNumber: number;
    }) => {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        `${appConfig.backendUrl}/tree-nodes/add-child-node`,
        {
          parentId,
          startingNode: tree.id,
          operation,
          value: rightNumber,
        },
        {
          headers: { Authorization: token ? `Bearer ${token}` : "" },
        }
      );

      // adapt to your API shape
      const newTree = res.data?.data?.newTree ?? res.data?.newTree ?? null;
      if (!newTree) throw new Error("Invalid response from server");
      // update local store
      updateTree(attachResultsToTree(newTree));
      return newTree;
    },
    onError(err: any) {
      if (err?.response?.status === 401) {
        setToken(null);
        localStorage.removeItem("token");
        alert("Please log in.");
      } else {
        console.error(err);
        alert(err.message ?? "Session expired! please login again");
        navigate("/signin");
      }
    },
  });

  // We pass a function that returns the mutation promise so TreeNode can await it
  const handleAddChild = (
    parentId: number,
    operation: string,
    rightNumber: number
  ) => addNodeMutation.mutateAsync({ parentId, operation, rightNumber });

  return (
    <TreeNode node={tree} parentValue={undefined} onAddChild={handleAddChild} />
  );
}
