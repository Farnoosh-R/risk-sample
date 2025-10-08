import { Handle, Position } from "@xyflow/react";
import db from "../../../../db.json";
import { useEffect, useState } from "react";

const CustomNodeGW1 = ({ id, nodes, setNodes, rule, setRule}) => {
  const data = db.nodes;

  const handleDelete = () => {
    setNodes(nodes.filter((item) => item.id !== id));
  };
  const handleChangeRule = (e) => {
    setRule(e.target.value);
  };

// useEffect(() => {
  
// // setNode({...node, rule: rule})
// // console.log(node);

  
// }, [rule])

  return (
    <div className="custom-node">
      <p>customNodeGW1</p>
      <select value={rule} onChange={handleChangeRule}>
        {data.map((item) => (
          <option key={item.ruleId} value={item.ruleId}>
            {item.ruleId}
          </option>
        ))}
      </select>
      <button onClick={handleDelete}>delete node</button>
      <Handle type="source" position={Position.Top} />
      <Handle type="target" position={Position.Bottom} />
    </div>
  );
};
export default CustomNodeGW1;
