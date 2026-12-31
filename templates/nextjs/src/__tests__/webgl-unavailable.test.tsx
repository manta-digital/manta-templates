import { render } from '@testing-library/react';
import { CosineTerrainCard } from '@/lib/ui-core/components/cards/CosineTerrainCard';
import { ThreeJSCard } from '@/lib/ui-core/components/cards/ThreeJSCard';

/**
 * jsdom has no WebGL, so Three.js throws here the same way it does in a
 * browser without WebGL. The cards must not pass that error on to React.
 */
describe('3D cards without WebGL', () => {
  let warn: jest.SpyInstance;

  beforeEach(() => {
    jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.spyOn(console, 'log').mockImplementation(() => {});
    warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each(['raw', 'card'] as const)('CosineTerrainCard (%s) renders and warns', (variant) => {
    const { container } = render(<CosineTerrainCard variant={variant} />);

    expect(container.firstChild).toBeInTheDocument();
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('CosineTerrainCard: WebGL is unavailable'),
      expect.any(Error)
    );
  });

  it.each(['blend', 'card'] as const)('ThreeJSCard (%s) renders and warns', (variant) => {
    const { container } = render(<ThreeJSCard variant={variant} />);

    expect(container.querySelector('canvas')).toBeInTheDocument();
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('ThreeJSCard: WebGL is unavailable'),
      expect.any(Error)
    );
  });
});
