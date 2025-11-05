import React from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useTreeNodes } from "../store/tree";
export const TreeProvider = ({ children }: { children: React.ReactNode }) => {
  const { setTrees } = useTreeNodes();
  const { data } = useQuery({
    queryKey: ["all-trees"],
    queryFn: async () => {
      const allTreesRes = await axios.get("/tree-nodes/get-all-trees");
      const nodes = allTreesRes.data;
      setTrees(nodes.map((node: any) => ({})));
    },
  });
  return <>{children}</>;
};
