import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CalcNode } from "../types/node";
import TreeNode from "./treeNode";
import { appConfig } from "../config/main";

type TreeViewProps = {
  tree: CalcNode;
};

export default function TreeView({ tree }: TreeViewProps) {
  const queryClient = useQueryClient();

  const addNodeMutation = useMutation({
    mutationFn: async ({
      parentId,
      operation,
      rightNumber,
    }: {
      parentId: string;
      operation: string;
      rightNumber: number;
    }) => {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `${appConfig.backendUrl}/tree-nodes/add-child-node`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : "",
          },
          body: JSON.stringify({
            parentId,
            startingNode: tree.id,
            operation,
            value: rightNumber,
          }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add node");
      return data;
    },
    onSuccess: () => {
      // Re-fetch tree from server
      //   queryClient.invalidateQueries({});
    },
  });

  return (
    <TreeNode
      node={tree}
      onAddChild={(parentId, operation, rightNumber) =>
        addNodeMutation.mutate({ parentId, operation, rightNumber })
      }
    />
  );
}
