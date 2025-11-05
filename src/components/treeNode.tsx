import { useState } from "react";
import { CalcNode } from "../types/node";

type TreeNodeProps = {
  node: CalcNode;
  onAddChild: (
    parentId: string,
    operation: string,
    rightNumber: number
  ) => void;
};

export default function TreeNode({ node, onAddChild }: TreeNodeProps) {
  const token = localStorage.getItem("token");
  const [showForm, setShowForm] = useState(false);

  const [operation, setOperation] = useState("+");
  const [rightNumber, setRightNumber] = useState(1);

  return (
    <div style={{ marginLeft: 20, padding: 8, borderLeft: "1px solid #aaa" }}>
      <div>
        <strong>{node.value}</strong>
        {node.operation && (
          <span style={{ marginLeft: 6, color: "#555" }}>
            ({node.operation})
          </span>
        )}
      </div>

      {token && (
        <div style={{ marginTop: 4 }}>
          {!showForm ? (
            <button onClick={() => setShowForm(true)}>➕ Add Operation</button>
          ) : (
            <div style={{ marginTop: 8 }}>
              <select
                value={operation}
                onChange={(e) => setOperation(e.target.value)}
              >
                <option value="+">+</option>
                <option value="-">-</option>
                <option value="*">*</option>
                <option value="/">/</option>
              </select>

              <input
                type="number"
                value={rightNumber}
                onChange={(e) => setRightNumber(Number(e.target.value))}
                style={{ width: 60, marginLeft: 6 }}
              />

              <button
                style={{ marginLeft: 6 }}
                onClick={() => {
                  onAddChild(node.id, operation, rightNumber);
                  setShowForm(false);
                }}
              >
                Add
              </button>

              <button
                style={{ marginLeft: 6 }}
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      )}

      <div style={{ marginTop: 10 }}>
        {node.children.map((child) => (
          <TreeNode key={child.id} node={child} onAddChild={onAddChild} />
        ))}
      </div>
    </div>
  );
}
