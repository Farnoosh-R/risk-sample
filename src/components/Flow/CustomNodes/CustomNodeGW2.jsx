import { Handle, Position } from "@xyflow/react";
import { useEffect, useState } from "react";
import db from "../../../../db.json";

const CustomNodeGW2 = ({ id, nodes, setNodes }) => {
  const data = db.nodes
  // console.log(data[0].ruleId);
  

  const [node, setNode] = useState(null);
  const [rule, setRule] = useState(data[0].ruleId || ''  )
  const [colorNum, setColorNum] = useState({
    red: 0,
    yellow: 0,
    green: "",
  });

  const handleDelete = () => {
    setNodes(nodes.filter((item) => item.id !== id));
  };

  const handleChange = (e) => {
    const cappedNum = Math.round(Math.min(100, Math.max(1, e.target.value)));
    setColorNum((prev) => {
      const update = { ...prev, [e.target.name]: cappedNum };
      const calcGreen = 100 - (update.red + update.yellow);
      return { ...update, green: calcGreen };
    });
  };

  const handleChangeRule = (e) => {
    setRule(e.target.value)
  }

  useEffect(() => {
    console.log(colorNum);
    console.log('my rule:' + rule);
    
  }, [rule]);

  return (
    <div className="custom-node">
      <p>customNodeGW2</p>
      <div className="flex gap-4">
        <select value={rule} onChange={handleChangeRule}>
          {data.map((item) => (
            <option key={item.ruleId} value={item.ruleId}>{item.ruleId}</option>
          ))}
        </select>
        <div className="flex items-center justify-center">
          <input
            type="text"
            onChange={handleChange}
            name="red"
            className="w-[30px] bg-red-300"
          />
          <input
            type="text"
            onChange={handleChange}
            name="yellow"
            className="w-[30px] bg-yellow-200"
          />
          <input
            type="text"
            name="green"
            value={colorNum.green}
            className="w-[30px] bg-green-300"
          />
        </div>
      </div>
      <button onClick={handleDelete}>delete node</button>
      <Handle type="source" position={Position.Top} />
      <Handle type="target" position={Position.Bottom} />
    </div>
  );
};
export default CustomNodeGW2;
