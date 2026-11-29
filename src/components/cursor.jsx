import { useMouse } from "@uidotdev/usehooks";

const Cursor = (
  width = 0,
  height = 0,
  padding = 2,
  border = 4,
  color = "#fc035e",
) => {
  const [mouse] = useMouse();
  return (
    <span
      style={{
        top: `${mouse.y}px`,
        left: `${mouse.x}px`,
        width,
        height,
        padding,
        borderWidth: border,
        borderColor: color,
      }}
      className={`cursor-circle`}
    ></span>
  );
};
export default Cursor;
