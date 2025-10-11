import { Handle, Position } from "@xyflow/react";
import { useEffect, useRef, useState } from "react";
import db from "../../../../db.json";

const CustomNodeGW2 = ({ id, nodes, setNodes }) => {
  const data = db.nodes
  const currentNode = nodes.find((item) => item.id === id)
  const currentRule = currentNode?.rule || ''
  const currentColors = currentNode?.colors ?? {red: 0, yellow:0}
  const green = 100 - ((Number(currentColors.red) || 0) + (Number(currentColors.yellow) || 0));

//   const ref = useRef()
  
//  useEffect(() => {
//    if(ref.current){
//     ref.current.focus();
//    }
//  }, [])
  
  
  
  
  const handleDelete = () => {
    setNodes(nodes.filter((item) => item.id !== id));
  };

  const handleChangeColor = (e) => {
        
        setNodes((prev) => 
      prev.map((item) => {
        if (item.id !== id) return item;
        return {...item, colors: {...item.colors, [e.target.name]: e.target.value}}
        // const updatedColor = {...item.colors, [e.target.name]: cappedNum}
        // updatedColor.green = 100 - (Number(updatedColor.red) + Number(updatedColor.yellow));
        // return {...item, colors: updatedColor}
      })
    )
  };

  const handleBlurColor = (e) => {

    const cappedNum = isNaN(e.target.value) ? 0 : Math.round(Math.min(100, Math.max(0, Number(e.target.value))));
     
    setNodes((prev) => 
    prev.map((item) => 
    item.id === id ? {...item, colors: {...item.colors, [e.target.name]: cappedNum}} : item
    )
    )
  }

  const handleChangeRule = (e) => {
    setNodes(nodes.map((item) => 
      item.id === id ? {...item, rule: e.target.value} : item
    ))
  }


  




  return (
    <div className="custom-node">
      <p>customNodeGW2</p>
      <div className="flex gap-4">
        <select value={currentRule} onChange={handleChangeRule}>
          {data.map((item) => (
            <option key={item.ruleId} value={item.ruleId}>{item.ruleId}</option>
          ))}
        </select>
        <div className="flex items-center justify-center">
          <input
            type="number"
            value={currentColors.red}
            onChange={handleChangeColor}
            onBlur={handleBlurColor}
            name="red"
            className="w-[50px] bg-red-300"
            // ref={ref}
          />
          <input
            type="number"
            value={currentColors.yellow}
            onChange={handleChangeColor}
            onBlur={handleBlurColor}
            name="yellow"
            className="w-[50px] bg-yellow-200"
          />
          <input
            type="number"
            name="green"
            value={green}
            className="w-[50px] bg-green-300"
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
