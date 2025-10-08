import { ReactFlowProvider } from "@xyflow/react";
import Flow from "../../components/Flow/Flow";

const Diagram = () => {
  return (
    <>
      <h1 className="text-pink-400 mb-5">diagram page</h1>
      <ReactFlowProvider>
        <Flow />
      </ReactFlowProvider>
    </>
  );
};
export default Diagram;
