import { Handle, Position } from "@xyflow/react";
import db from "../../../../db.json";

const CustomNodeGW1 = ({ id, nodes, setNodes }) => {
  const data = db.nodes;

  const handleDelete = () => {
    setNodes(nodes.filter((item) => item.id !== id));
  };
  const handleChangeRule = (e) => {
    setNodes(nodes.map((item) => 
      item.id === id ? {...item, rule: e.target.value} : item
    ))
  };

  const currentNode = nodes.find((item) => item.id === id)
  const currentRule = currentNode?.rule || ''

  return (
    <div className="custom-node">
      <p>customNodeGW1</p>
      <select value={currentRule} onChange={handleChangeRule}>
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
