type Props = {
  src: string;
  top: number;
  left: string;
  width: number;
  rotate?: number;
};

export default function Decoration({
  src,
  top,
  left,
  width,
  rotate = 0,
}: Props) {
  return (
    <img
      src={src}
      alt=""
      style={{
        position: "absolute",
        top: `${top}px`,
        left,
        width: `${width}px`,
        transform: `rotate(${rotate}deg)`,
      }}
    />
  );
}