import { useState } from "react";
import type { CalcNode } from "../types/node";

type TreeNodeProps = {
  node: CalcNode;
  parentValue?: number; // value of the parent node — required to show expression
  onAddChild: (
    parentId: number,
    operation: string,
    rightNumber: number
  ) => Promise<CalcNode>; // returns promise so caller can await
};

export default function TreeNode({
  node,
  parentValue,
  onAddChild,
}: TreeNodeProps) {
  const token = localStorage.getItem("token");
  const [showForm, setShowForm] = useState(false);
  const [operation, setOperation] = useState("+");
  const [rightNumber, setRightNumber] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // calculation string:
  // If we have a parent value and a rightValue on the node, display:
  // parentValue <op> rightValue = node.value
  // Otherwise show node.value only.
  const hasCalc =
    parentValue !== undefined &&
    node.operation !== undefined &&
    typeof node.value !== "undefined";

  const calcText = hasCalc
    ? ` ${node.operation} ${node.value} = ${node.result}`
    : `${node.value}`;

  // Handler used by Add button: it awaits the parent's add function
  const handleAddClick = async () => {
    setIsSubmitting(true);
    try {
      await onAddChild(node.id, operation, rightNumber);
      // on success, close form and reset values
      setShowForm(false);
      setRightNumber(1);
      setOperation("+");
    } catch (err) {
      // errors are handled in addNodeMutation onError; still show something here if needed
      console.error("Failed to add child:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="tree-node">
      <div className="node-box">
        <div className="node-main">
          <div className="node-value">{calcText}</div>

          {token && (
            <div className="node-controls">
              {!showForm ? (
                <button
                  className="btn add-btn"
                  onClick={() => setShowForm(true)}
                  aria-label="Add operation"
                >
                  ➕ Add Operation
                </button>
              ) : (
                <div className="add-panel">
                  <select
                    value={operation}
                    onChange={(e) => setOperation(e.target.value)}
                    className="select-op"
                    aria-label="operation"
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
                    className="num-input"
                    aria-label="right number"
                  />

                  <button
                    className={`btn confirm-btn ${
                      isSubmitting ? "loading" : ""
                    }`}
                    onClick={handleAddClick}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Adding..." : "Add"}
                  </button>

                  <button
                    className="btn cancel-btn"
                    onClick={() => setShowForm(false)}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* children: pass current node's value as parentValue for each child */}
      <div className="children-box">
        {node.children.map((child) => (
          <TreeNode
            key={child.id}
            node={child}
            parentValue={node.value}
            onAddChild={onAddChild}
          />
        ))}
      </div>
    </div>
  );
}
