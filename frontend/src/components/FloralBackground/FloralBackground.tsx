import stepuchaTree from '../../assets/stepucha_tree.png';
import './FloralBackground.css';

type TreeTrunkSideProps = {
  side: 'left' | 'right';
};

function TreeTrunkSide({ side }: TreeTrunkSideProps) {
  return (
    <div className={`floral-background__side floral-background__side--${side} floral-background__ivy`}>
      <img
        src={stepuchaTree}
        alt=""
        className={`floral-background__trunk floral-background__trunk--${side}`}
        decoding="async"
      />
    </div>
  );
}

export function FloralBackground() {
  return (
    <div className="floral-background" aria-hidden="true">
      <TreeTrunkSide side="left" />
      <TreeTrunkSide side="right" />
    </div>
  );
}

export default FloralBackground;
