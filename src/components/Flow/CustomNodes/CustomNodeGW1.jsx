import { Handle, Position } from "@xyflow/react";

const CustomNodeGW1 = ({id, nodes, setNodes}) => {
  

  const handleDelete = () => {
    setNodes(nodes.filter((item) => item.id !== id))
  }

  return (
    <div className="custom-node">
      <p>customNodeGW1</p>
      <select name="" id="">
        <option value="">rule1</option>
        <option value="">rule2</option>
        <option value="">rule3</option>
      </select>
      <button onClick={handleDelete}>delete node</button>
      <Handle type="source" position={Position.Top} />
      <Handle type="target" position={Position.Bottom} />
    </div>
  );
};
export default CustomNodeGW1;
