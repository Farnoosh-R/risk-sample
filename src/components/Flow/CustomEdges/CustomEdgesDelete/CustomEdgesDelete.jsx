import { BaseEdge, EdgeLabelRenderer, getStraightPath, useReactFlow } from "@xyflow/react";

const CustomEdgesDelete = ({id, sourceX, sourceY, targetX, targetY, edges, setEdges}) => {

// const {deleteElements} = useReactFlow();
const [edgePath, labelX, labelY] = getStraightPath({sourceX, sourceY, targetX, targetY});

  const handleDelete = () => {
    setEdges(edges.filter(edge => edge.id !== id));
  };

    return(
        <>
        <BaseEdge id={id} path={edgePath}/>
        <EdgeLabelRenderer>
            <button style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
            pointerEvents: 'all',
            cursor: "pointer",
          }} onClick={handleDelete}>delete</button>
        </EdgeLabelRenderer>
        </>
    )
}
export default CustomEdgesDelete;