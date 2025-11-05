import { useQuery } from "@tanstack/react-query";
import { useTreeNodes } from "../store/tree";
import TreeView from "./treeView";
import axios from "axios";
import { appConfig } from "../config/main";
import { useAuth } from "../store/auth";
import CreateRootNode from "./createRootNode";
import { CalcNode } from "../types/node";
import { attachResultsToTree } from "../utils/nodes";

export const TreesView = () => {
  const { trees, setTrees } = useTreeNodes();
  const { token } = useAuth();
  console.log("trees", trees);
  const { data } = useQuery({
    queryKey: ["all-trees"],
    queryFn: async () => {
      console.log("fetching trees");
      const allTreesRes = await axios.get(
        `${appConfig.backendUrl}/tree-nodes/get-all-trees`
      );
      console.log("all trees res", allTreesRes);
      const nodes = allTreesRes.data.data.map((node: CalcNode) =>
        attachResultsToTree(node)
      );
      console.log("nodes", nodes);
      setTrees(
        nodes.map((node: any) => ({
          id: node.id,
          value: node.value,

          operation: node.operation,
          parentId: node.parentid,
          children: node.children,
        }))
      );
    },
  });
  console.log("token is", token);

  return (
    <div>
      {trees?.length && trees?.map((tree) => <TreeView tree={tree} />)}
      {trees === null && <div>loading...</div>}
      {trees?.length === 0 && <div>No trees yet</div>}

      {token && <CreateRootNode />}
    </div>
  );
};
