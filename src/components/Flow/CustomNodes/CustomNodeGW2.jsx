import { Handle, Position } from "@xyflow/react";

const CustomNodeGW2 = ({id, nodes, setNodes}) => {

const handleDelete = () => {
    setNodes(nodes.filter((item) => item.id !== id))
}

  return (
    <div className="custom-node">
      <p>customNodeGW2</p>
      <div className="flex gap-4">
        <select name="" id="">
          <option value="">rule1</option>
          <option value="">rule2</option>
          <option value="">rule3</option>
        </select>
        <div className="flex items-center justify-center">
          <div className="bg-green-500 w-[20px] h-[10px]"></div>
          <div className="bg-red-500 w-[20px] h-[10px]"></div>
          <div className="bg-yellow-500 w-[20px] h-[10px]"></div>
        </div>
      </div>
      <button onClick={handleDelete}>delete node</button>
      <Handle type="source" position={Position.Top} />
      <Handle type="target" position={Position.Bottom} />
    </div>
  );
};
export default CustomNodeGW2;
