export const Point = ({ point, onClick }) => (
  <div
    onClick={() => !point.isClicked && onClick(point.id)}
    className={`point-circle ${point.isClicked ? 'fade-out' : ''}`}
    style={{
      top: `${point.top}%`,
      left: `${point.left}%`,
      zIndex: point.zIndex,
    }}
  >
    {point.id}
  </div>
);