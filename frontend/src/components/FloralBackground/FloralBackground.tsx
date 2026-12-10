import signLogo from '../../assets/sign-logo.webp';
import treeLeft from '../../assets/tree-left.webp';
import treeRight from '../../assets/tree-right.webp';
import './FloralBackground.css';

type TreeTrunkSideProps = {
  side: 'left' | 'right';
};

function TreeTrunkSide({ side }: TreeTrunkSideProps) {
  const isRight = side === 'right';
  const trunkSrc = isRight ? treeRight : treeLeft;

  return (
    <div className={`floral-background__side floral-background__side--${side} floral-background__ivy`}>
      <img
        src={trunkSrc}
        alt=""
        className={`floral-background__trunk floral-background__trunk--${side}`}
        decoding="async"
      />
      <div className={`floral-background__sign-stamp floral-background__sign-stamp--${side}`}>
        <img
          src={signLogo}
          alt=""
          className="floral-background__sign"
          decoding="async"
        />
      </div>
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
