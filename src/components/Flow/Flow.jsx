import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Background,
  Controls,
  ReactFlow,
  useReactFlow,
} from "@xyflow/react";
import { useCallback, useEffect, useState } from "react";
import CustomNodeGW1 from "./CustomNodes/CustomNodeGW1";
import CustomNodeGW2 from "./CustomNodes/CustomNodeGW2";
import CustomEdgesDelete from "./CustomEdges/CustomEdgesDelete/CustomEdgesDelete";

const Flow = () => {

const [rule, setRule] = useState('');
  const [colors, setColors] = useState([
    {
    red: 0,
    yellow: 0,
  }
  ]);


  const nodeTypes = {
    CustomNodeGW1: (props) => (
      <CustomNodeGW1 {...props} nodes={nodes} setNodes={setNodes} />
    ),
    CustomNodeGW2: (props) => (
      <CustomNodeGW2 {...props} nodes={nodes} setNodes={setNodes} />
    ),
  };
  const edgeTypes = {
    CustomEdgesDelete: (props) => (
      <CustomEdgesDelete {...props} edges={edges} setEdges={setEdges} />
    ),
  };

  const initialNodes = [
    // {
    //   id: "n1",
    //   data: { label: "Node 1" },
    //   position: { x: 50, y: 0 },
    //   color: '',
    //   rule: rule,
    //   type: "CustomNodeGW1",
    // },
    // {
    //   id: "n2",
    //   data: { label: "Node 2" },
    //   position: { x: 50, y: 100 },
    //   color: '',
    //   rule: rule,
    //   type: "CustomNodeGW2",
    // },
  ];
  const initialEdges = [
    // { id: "n1-n2", type: "CustomEdgesDelete", label: "t/f" },
  ];

  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const reactFlow = useReactFlow();

  const onNodesChange = useCallback(
    (changes) =>
      setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    []
  );

  const onEdgesChange = useCallback(
    (changes) =>
      setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    []
  );

  const onConnect = useCallback((params) =>
    setEdges((edges) =>
      addEdge({ ...params, type: "CustomEdgesDelete" }, edges)
    )
  );

  const addNodeGW1 = () => {
    let newNode = {
      id: `n${nodes.length + 1}`,
      data: { label: `Node${nodes.length + 1}` },
      position: { x: Math.random() * 200, y: Math.random() * 200 },
      // colors: "green",
      rule: rule,
      type: "CustomNodeGW1",
    };
    setNodes([...nodes, newNode]);
  };
  const addNodeGW2 = () => {
    let newNode = {
      id: `n${nodes.length + 1}`,
      data: { label: `Node${nodes.length + 1}` },
      position: { x: Math.random() * 200, y: Math.random() * 200 },
      colors: colors,
      rule: rule,
      type: "CustomNodeGW2",
    };
    setNodes([...nodes, newNode]);
  };
  const countNodes = () => {
    let count = reactFlow.getNodes().length
    console.log(count);
  }

  useEffect(() => {
    console.log('nodes are:', nodes);
    
  })

  return (
    <div className="w-[50vw] h-[70vh] bg-white">
      <button onClick={addNodeGW1}>create node GW1</button>
      <button onClick={addNodeGW2}>create node GW2</button>
      <button onClick={countNodes}>number of nodes</button>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
        >
          <Background />
          <Controls />
        </ReactFlow>
    </div>
  );
};
export default Flow;
